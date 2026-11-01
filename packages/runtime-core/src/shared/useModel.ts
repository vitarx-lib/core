import { IS_REF, isRef, type Ref, ShallowRef, shallowRef, watch, type UnwrapRef } from '@vitarx/responsive'
import { logger } from '@vitarx/utils'
import type { AnyProps } from '../types/index.js'

export type WithModelEvent<T extends AnyProps, K extends keyof T> = T & {
  [key in K extends string ? `onUpdate:${K}` : never]?: (value: UnwrapRef<T[K]>) => void
}

/**
 * ModelRef 承载的值类型：受控源（T[K]）为 Ref 信号时取解包值类型，否则原样
 *
 * 支持 `v-model={ref}` 直传 Ref 的入参形态（运行时经 isRef 判定后解包）。
 */
export type ModelRefValue<T extends AnyProps, K extends keyof T> = UnwrapRef<T[K]>

/** ModelRef 读写值的最终类型（对齐既有「剔除 void」的公开契约） */
type ResolvedModelValue<T extends AnyProps, K extends keyof T, V> =
  V extends void ? ModelRefValue<T, K> : Exclude<ModelRefValue<T, K>, void>

/**
 * ModelRef 类实现了一个双向绑定的属性代理，用于在组件Prop和响应式系统之间建立双向数据绑定。
 *
 * 核心功能：
 * - 提供对组件Prop的响应式访问（受控源为 Ref 时自动解包，支持 `v-model={ref}` 直传）
 * - 写入时经 `onUpdate:propName` 事件请求父级更新（受控回写语义）
 * - 父级接受后经 props 同步追平本地值（sync watch，受控源为单一事实源）
 *
 * 受控语义（对齐 Vue 受控 v-model）：
 * - **乐观写入**：写入后本地值立即更新并发出事件，不等父级确认；
 *   父级接受（props 更新）后由 watch 追平；父级拒绝（props 不变）时本地
 *   乐观值保留。
 * - **失步重发**：同值重复写入不再被无条件去重——先比对本地值与受控源
 *   （解包后的 props 值），已失步（上次写入被父级拒绝）则重发事件，保证
 *   重试必达（如「离开守卫拦截导航后重试同一路由」场景）；一致才静默。
 * - **默认值初始化回写**：prop 为 undefined 且传入 defaultValue 时，构造
 *   期直写本地值并显式 emit 一次（绕过去重）——这是非受控兜底模式的契约
 *   语义（将默认值同步进父级数据源），不是副作用。
 * - 去重统一使用 `Object.is`（`NaN === NaN` 为 false，`===` 会使 NaN 写入
 *   每次都误判为变更）。
 *
 * 泛型参数：
 * @template T - props 对象类型
 * @template K - 绑定的属性名
 * @template V - 值类型（约束为解包后的 T[K]；显式传入时须为受控源的解包类型）
 *
 * 构造函数参数：
 * @param props - 目标对象，包含要绑定的属性
 * @param propName - 要绑定的属性名，必须是 _props 的键
 * @param defaultValue - 可选，当属性不存在（undefined）时的默认值
 *
 * 特殊说明：
 * - 该类实现了 RefSignal 接口
 * - 会自动处理原始值是否为 RefSignal 的情况（读/写/监听均作用于解包后的值）
 */
export class ModelRef<
  T extends AnyProps,
  K extends keyof T,
  V extends ModelRefValue<T, K> = ModelRefValue<T, K>
> implements Ref<ResolvedModelValue<T, K, V>> {
  readonly [IS_REF] = true
  private readonly _ref: ShallowRef<ResolvedModelValue<T, K, V>>
  private readonly _props: T
  private readonly _propName: K
  private readonly _eventName: string
  constructor(props: T, propName: K, defaultValue?: V) {
    this._props = props
    this._propName = propName
    this._eventName = `onUpdate:${propName.toString()}`
    // 受控源为 Ref 时取解包值初始化（v-model={ref} 直传场景）
    this._ref = shallowRef(this._unwrap(props[propName]))
    // 双向绑定的关键：监听受控源（解包后）的变化追平本地值，保证父级接受
    // 写入（或父级主动修改）后本地值同步；Object.is 避免 NaN 误判抖动
    watch(
      () => this._controlledValue(),
      newValue => {
        if (!Object.is(this._ref.value, newValue)) this._ref.value = newValue
      },
      { flush: 'sync' }
    )
    // 非受控默认值初始化：直写本地值并显式回写一次（绕过 setter 去重——
    // 此时本地与受控源同为 undefined，走 setter 会被「同值且未失步」静默）
    if (arguments.length > 2 && this._ref.value === undefined) {
      this._ref.value = defaultValue!
      // 父级未监听事件且受控源为 Ref 时直写源值，与非受控 setter 路径对齐，
      // 避免默认值只落在本地、与 Ref 受控源脱钩
      this._writeSourceIfUncontrolled(defaultValue!)
      this._emitEvent(defaultValue!)
    }
  }

  /**
   * 解包受控源取值：Ref 信号取其当前值，其余原样返回
   *
   * 不使用 toValue——后者会把函数值当作 getter 调用，而函数类型的 prop
   * 是合法输入（如回调属性），误调用会产生副作用。
   *
   * @param value - props 属性原始值（可为 Ref 信号）
   * @returns 解包后的受控值
   */
  private _unwrap<R>(value: R | Ref<R, any>): R {
    return isRef(value) ? value.value : value
  }

  /**
   * 读取受控源当前值（props 属性为 Ref 时取解包值）
   *
   * @returns 受控源当前值
   */
  private _controlledValue(): T[K] {
    return this._unwrap(this._props[this._propName])
  }

  /**
   * 非受控路径直写受控源
   *
   * 仅当父级未监听更新事件且受控源为 Ref 时直写其值，维持
   * `v-model={ref}` 直传的双向语义；普通属性仅更新本地值（props 只读）。
   *
   * @param value - 待写入受控源的值
   * @return void
   */
  private _writeSourceIfUncontrolled(value: ResolvedModelValue<T, K, V>): void {
    if (typeof this._props[this._eventName] === 'function') return
    const propValue = this._props[this._propName]
    if (isRef(propValue)) propValue.value = value
  }

  /**
   * 发出更新事件（父级未监听时静默跳过；handler 异常不阻断写入链路）
   *
   * @param value - 新值
   * @return void
   */
  private _emitEvent(value: ResolvedModelValue<T, K, V>): void {
    const handler = this._props[this._eventName]
    if (typeof handler !== 'function') return
    try {
      handler(value)
    } catch (e) {
      logger.error(`[ModelRef] ${this._eventName} call failed`, e)
    }
  }

  /**
   * 获取属性的当前值
   *
   * @returns {any} 属性的当前值
   */
  get value(): ResolvedModelValue<T, K, V> {
    return this._ref.value
  }

  /**
   * 设置属性的新值
   *
   * 该setter会智能处理不同类型的属性值：
   * - 如果原始属性是Ref，则更新该Ref的值
   * - 如果原始属性是普通值，则直接更新属性并通知依赖
   *
   * 同值写入的甄别规则（受控回写语义的核心）：
   * - 本地值与受控源一致：纯重复写入，静默去重
   * - 本地值与受控源失步（上次写入被父级拒绝）：重发事件，本地乐观值保留
   *
   * @param {any} newValue - 要设置的新值
   */
  set value(newValue: ResolvedModelValue<T, K, V>) {
    if (Object.is(newValue, this._ref.value)) {
      // 同值：仅在「本地与受控源失步」（上次写入被父级拒绝）时重发事件
      if (Object.is(this._ref.value, this._controlledValue())) return
      this._emitEvent(newValue)
      return
    }
    this._ref.value = newValue
    this._writeSourceIfUncontrolled(newValue)
    this._emitEvent(newValue)
  }
}
/**
 * 创建一个支持双向绑定的属性引用
 *
 * 该函数用于创建一个特殊的 `ModelRef` 对象，它可以与组件的props属性进行双向绑定。
 * 当通过该`.value`修改值时，会自动触发 `onUpdate:propName` 事件。
 *
 * @template T - props对象的类型
 * @template K - props属性名的类型
 * @template V - 属性值的类型
 * @param {T} props - 组件的props对象
 * @param {K} propName - 需要进行双向绑定的属性名
 * @param {V} [defaultValue] - 可选，当属性不存在时的默认值
 * @returns { ModelRef } 返回一个 `ModelRef` 实例
 *
 * @example
 * ```jsx
 * import { ref, watch } from 'vitarx'
 * import { useModel, type WithModelEvent } from 'vitarx'
 *
 * interface MyInputProps {
 *   // modelValue 是 v-model 指令约定的属性名，无需显式声明更新事件
 *   modelValue: string
 *   // 自定义属性，需要显式声明更新事件
 *   customValue: string
 *   // 为 customValue 属性声明更新事件
 *   'onUpdate:customValue': (v: string) => void
 * }
 *
 * // 包装一个支持双向绑定的输入组件
 * function MyInput(props: MyInputProps) {
 *   const valueRef = useModel(props, 'modelValue')
 *   const customValueRef = useModel(props, 'customValue')
 *
 *   return <>
 *     <input value={valueRef.value} onInput={(e) => valueRef.value = e.target.value} />
 *     <input value={customValueRef.value} onInput={(e) => customValueRef.value = e.target.value} />
 *   </>
 * }
 *
 * // 在Props中显式声明更新事件不美观，可以使用 WithModelEvent 类型工具来简化
 * export type MyInputProps = WithModelEvent<{
 *   modelValue: string
 *   customValue: string
 * }, 'customValue'>
 * // 或者
 * function MyInput(props: WithModelEvent<MyInputProps, 'customValue'>){//...}
 *
 *
 * // 使用组件
 * function App() {
 *   const value = ref('initial')
 *   const customValue = ref('initial')
 *   watch(value,(newValue)=>{
 *     console.log('value changed:', newValue)
 *   })
 *   watch(customValue, (newValue) => {
 *     console.log('customValue changed:', newValue)
 *   })
 *   return <MyInput v-model={value} onUpdate:customValue={customValue} />
 * }
 *
 * // 巧用小妙招
 * function Foo(props: {show?: boolean}) {
 *
 *   const visible = useModel(props, 'show', false)
 *
 *   // 通过 useModel 来绕过 props 的只读限制
 *   return <div>
 *     {visible.value ? 'visible' : 'hidden'}
 *     <button onClick={() => { visible.value = !visible.value }}>Toggle</button>
 *   </div>
 * }
 * ```
 * @see {@linkcode ModelRef} - 实现双向绑定的属性代理的类
 */
export function useModel<
  T extends AnyProps,
  K extends keyof T,
  V extends ModelRefValue<T, K> = ModelRefValue<T, K>
>(props: T, propName: K, defaultValue?: V): ModelRef<T, K, V> {
  return new ModelRef(props, propName, defaultValue)
}
