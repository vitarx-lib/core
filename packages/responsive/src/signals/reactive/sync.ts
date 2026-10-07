import { hasOwnProperty, isFunction, logger } from '@vitarx/utils'
import { untracked } from '../../core/index.js'
import { isReactive } from '../shared/index.js'

/**
 * 列表同步的 key 配置
 *
 * 与 For 组件的 key prop 语义一致：
 * - 函数：接收列表项，返回唯一标识
 * - 字符串：作为对象属性名直接访问
 */
export type SyncKey<T> = keyof T | ((item: T) => unknown)

/**
 * 浅层回写源对象的全部自有属性到目标对象
 *
 * 作为元素级更新的通道：目标对象若为响应式代理，每次属性写入经
 * ReactiveProperty.setValue 的 Object.is 去重——值未变的属性零信号触发，
 * 因此无需先计算差异再写入，直接盲写即可，diff 成本被信号系统吸收。
 * 嵌套对象/数组整体替换（触发该属性的信号，行内表达式重跑后重新绑定新值），
 * 不做递归深写。
 *
 * @param dst - 目标对象（通常为响应式数组中的既有项，引用保持不变）
 * @param src - 源对象（新数据）
 */
const assignShallow = (dst: any, src: any): void => {
  const srcKeys = Object.keys(src)
  for (const key of srcKeys) {
    dst[key] = src[key]
  }
  // 清理源对象中已不存在的旧键，保证数据与源完全一致。
  // 必须用自有属性判定而非 in 操作符：in 会命中原型链，若 src 原型上
  // 存在同名属性，该键将既不被上方写入循环更新、也不被此处删除，成为悬挂旧值
  for (const key of Object.keys(dst)) {
    if (!hasOwnProperty(src, key)) delete dst[key]
  }
}

/**
 * 将新列表数据同步到既有响应式数组（元素级更新的应用层通道）
 *
 * vitarx 的列表更新模型中，行的内容更新通道是「原地响应式修改」。
 * 本工具把「服务端全量数据」自动消化进既有响应式数组，替代手写逐项回写：
 *
 * 1. 按 key 对齐：同 key 的行复用既有对象引用（保 DOM、保行内状态），
 *    并将新数据浅层回写——值变化的属性触发精确的元素级更新；
 * 2. 新 key 的行直接采用源对象，消失 key 的行被移除；
 * 3. 数组顺序对齐源列表（重排经 For 的 key diff 转为 DOM 移动，不重建）。
 *
 * 整个过程无 diff 计算：属性写入依赖信号系统的值去重，索引写入显式跳过
 * 值相同的项，只有真正变化的部分产生信号触发。
 *
 * @param target - 既有响应式数组（须为深度响应式：`reactive([])` 或深 `ref` 的数组，
 *                 浅响应式数组的项无属性信号，回写退化为普通赋值）
 * @param source - 新列表数据（原始对象即可，无需响应式）
 * @param key - 列表项唯一标识，函数或属性名（语义同 For 的 key prop，须唯一）
 * @returns void 同步结果直接体现在 target 上
 *
 * @example
 * ```ts
 * const items = ref(fetchUsers()) // 深响应式数组
 *
 * // 刷新数据：不替换数组引用，回写进既有结构
 * const fresh = await fetchUsers()
 * syncList(items.value, fresh, 'id')
 * ```
 */
export function syncList<T>(target: T[], source: readonly T[], key: SyncKey<T>): void {
  if (__VITARX_DEV__ && !isReactive(target)) {
    logger.warn(
      '[syncList] target is not a reactive array, writes will not trigger view updates. ' +
        'Use reactive([]) or a deep ref array instead.'
    )
  }

  const keyOf = isFunction(key) ? key : (item: T) => (item as any)[key]

  // untracked 包裹：防止本工具在 watch/effect 回调中被调用时，
  // 内部的读取（Object.keys/索引读取）意外建立响应式依赖
  untracked(() => {
    // 既有项 key -> 对象引用（回写载体，保持引用稳定即保行复用）
    const existing = new Map<unknown, T>()
    for (let i = 0; i < target.length; i++) {
      const item = target[i]
      existing.set(keyOf(item), item)
    }

    // 按 source 顺序构建新内容：同 key 回写复用，新 key 直接采用源对象
    const next: T[] = []
    for (let i = 0; i < source.length; i++) {
      const srcItem = source[i]
      const old = existing.get(keyOf(srcItem))
      if (old !== undefined) {
        assignShallow(old as any, srcItem)
        next.push(old)
      } else {
        next.push(srcItem)
      }
    }

    // 顺序与内容对齐 target：值相同的索引显式跳过（零信号触发），
    // 变化的索引写入触发 For 的索引依赖，尾部截断移除消失的行
    const len = next.length
    for (let i = 0; i < len; i++) {
      if (!Object.is(target[i], next[i])) {
        target[i] = next[i]
      }
    }
    if (target.length > len) {
      target.length = len
    }
  })
}
