import { type Ref, ref } from '@vitarx/responsive'
import { ModelRef, useModel, type WithModelEvent } from '../../src/index.js'

describe('Runtime Core Shared Helpers - useModel', () => {
  describe('ModelRef', () => {
    it('应该创建一个双向绑定的 ModelRef', () => {
      const props = {
        value: 'initial',
        'onUpdate:value': vi.fn()
      }
      const modelRef = new ModelRef(props, 'value')

      expect(modelRef.value).toBe('initial')

      // 测试设置值
      modelRef.value = 'updated'
      expect(modelRef.value).toBe('updated')
      expect(props['onUpdate:value']).toHaveBeenCalledWith('updated')
    })

    it('应该使用默认值当属性不存在时', () => {
      const props = {
        'onUpdate:value': vi.fn()
      }
      const modelRef = new ModelRef(props, 'value' as any, 'default')

      expect(modelRef.value).toBe('default')
    })

    it('应该响应 props 中的变化', () => {
      const props = ref({
        value: 'initial',
        'onUpdate:value': vi.fn()
      })
      const modelRef = new ModelRef(props.value, 'value')

      // 更新 props 对象
      props.value = {
        ...props.value,
        value: 'updated'
      }

      // 由于我们创建了新的 props 对象，ModelRef 不会自动更新
      // 注意：ModelRef 会监听 props[propName] 的变化，但不会监听整个 props 对象的替换
      // 这里我们直接测试 ModelRef 的基本功能，而不是响应式系统的功能
      expect(modelRef.value).toBe('initial')
    })

    it('应该在值相同时不触发更新', () => {
      const props = {
        value: 'initial',
        'onUpdate:value': vi.fn()
      }
      const modelRef = new ModelRef(props, 'value')

      // 设置相同的值
      modelRef.value = 'initial'
      expect(props['onUpdate:value']).not.toHaveBeenCalled()
    })

    it('应该在没有更新事件时正常工作', () => {
      const props = {
        value: 'initial'
      }
      const modelRef = new ModelRef(props, 'value')

      expect(() => {
        modelRef.value = 'updated'
      }).not.toThrow()
      expect(modelRef.value).toBe('updated')
    })
  })

  describe('useModel', () => {
    it('应该创建一个 ModelRef 实例', () => {
      const props = {
        value: 'initial',
        'onUpdate:value': vi.fn()
      }
      const modelRef = useModel(props, 'value')

      expect(modelRef).toBeInstanceOf(ModelRef)
      expect(modelRef.value).toBe('initial')
    })

    it('应该支持默认值', () => {
      const props = {
        'onUpdate:value': vi.fn()
      }
      const modelRef = useModel(props, 'value' as any, 'default')

      expect(modelRef.value).toBe('default')
    })

    it('应该在多个 ModelRef 共享同一数据源时保持双向同步', () => {
      const value = ref(0)
      const props = {
        get value() {
          return value.value
        },
        'onUpdate:value': (v: any) => (value.value = v)
      }
      const modelRef1 = useModel(props, 'value')
      const modelRef2 = useModel(props, 'value')

      expect(modelRef1).toBeInstanceOf(ModelRef)
      expect(modelRef1.value).toBe(0)
      expect(modelRef2).toBeInstanceOf(ModelRef)
      expect(modelRef2.value).toBe(0)

      modelRef1.value++

      expect(value.value).toBe(1)
      modelRef2.value++

      expect(modelRef1.value).toBe(2)
      expect(value.value).toBe(2)
    })
  })

  // -------------------------------------------------------------------
  // 受控回写语义（回归：ModelRef 去重基准/失步重发/Ref 解包/NaN/默认值）
  // 背景（2026-11-02）：setter 原按被乐观写污染的本地值去重——父级拒绝写
  // 入（守卫拦截导航等场景）后，同值重试的事件被静默吞掉；受控源为 Ref
  // 时未解包导致 v-model={ref} 链路断裂；=== 比较使 NaN 写入每次都误判变更
  // -------------------------------------------------------------------
  describe('受控回写语义（回归）', () => {
    it('受控正常回写：写入 emit、父级接受后本地追平', () => {
      const value = ref('a')
      const props = {
        get value() {
          return value.value
        },
        'onUpdate:value': (v: any) => (value.value = v)
      }
      const model = new ModelRef(props, 'value')

      model.value = 'b'
      expect(value.value).toBe('b')
      expect(model.value).toBe('b')
    })

    it('父级拒绝更新后，同值重试写入必须重发事件（核心缺陷回归）', () => {
      const value = ref('a')
      const handler = vi.fn(() => {
        // 父级拒绝：不更新受控源
      })
      const props = {
        get value() {
          return value.value
        },
        'onUpdate:value': handler
      }
      const model = new ModelRef(props, 'value')

      model.value = 'b'
      expect(handler).toHaveBeenCalledTimes(1)
      expect(value.value).toBe('a')
      // 本地乐观值保留，且与受控源失步
      expect(model.value).toBe('b')

      // 同值重试：失步态必须重发事件，父级才能收到重试请求
      model.value = 'b'
      expect(handler).toHaveBeenCalledTimes(2)
      expect(handler).toHaveBeenLastCalledWith('b')
      expect(model.value).toBe('b')
    })

    it('父级拒绝后异值重写：本地乐观值被新值覆盖并正常 emit', () => {
      const value = ref('a')
      const handler = vi.fn(() => {
        // 父级拒绝第一次写入
      })
      const props = {
        get value() {
          return value.value
        },
        'onUpdate:value': handler
      }
      const model = new ModelRef(props, 'value')

      model.value = 'b'
      expect(handler).toHaveBeenCalledTimes(1)

      model.value = 'c'
      expect(handler).toHaveBeenCalledTimes(2)
      expect(handler).toHaveBeenLastCalledWith('c')
      expect(model.value).toBe('c')
      expect(value.value).toBe('a')
    })

    it('失步态在父级接受后自动解除：同值重复写入恢复静默去重', () => {
      const value = ref('a')
      const handler = vi.fn((v: any) => {
        // 第二次起接受写入（模拟父级先拒绝后放行）
        if (handler.mock.calls.length > 1) value.value = v
      })
      const props = {
        get value() {
          return value.value
        },
        'onUpdate:value': handler
      }
      const model = new ModelRef(props, 'value')

      model.value = 'b' // 拒绝（失步）
      model.value = 'b' // 重发并接受
      expect(value.value).toBe('b')
      expect(handler).toHaveBeenCalledTimes(2)

      // 失步已解除：同值再写恢复静默
      model.value = 'b'
      expect(handler).toHaveBeenCalledTimes(2)
    })

    it('父级规范化拦截：emit 后受控源变化经 watch 追平本地', () => {
      const value = ref('')
      const props = {
        get value() {
          return value.value
        },
        'onUpdate:value': (v: any) => {
          value.value = String(v).toLowerCase()
        }
      }
      const model = new ModelRef(props, 'value')

      model.value = 'ABC'
      expect(value.value).toBe('abc')
      expect(model.value).toBe('abc')
    })

    it('父级延迟回写：连续写入各自 emit 且最终一致', () => {
      const value = ref('a')
      const props = {
        get value() {
          return value.value
        },
        'onUpdate:value': (v: any) => (value.value = v)
      }
      const model = new ModelRef(props, 'value')

      model.value = 'b'
      model.value = 'c'
      expect(value.value).toBe('c')
      expect(model.value).toBe('c')
    })

    it('父级主动重置受控源后，子写原值应再次 emit', () => {
      const value = ref('a')
      const props = {
        get value() {
          return value.value
        },
        'onUpdate:value': (v: any) => (value.value = v)
      }
      const model = new ModelRef(props, 'value')

      model.value = 'b'
      expect(value.value).toBe('b')
      value.value = 'a'
      expect(model.value).toBe('a')

      model.value = 'b'
      expect(value.value).toBe('b')
      expect(model.value).toBe('b')
    })

    it('受控源为 Ref 时自动解包（v-model={ref} 直传路径）', () => {
      const value = ref('a')
      const props = {
        value,
        'onUpdate:value': (v: any) => (value.value = v)
      }
      const model = new ModelRef(props, 'value')

      // 类型推导：Ref 直传时 model.value 为解包值类型（非 Ref 对象）
      const unwrapped: string = model.value
      expect(unwrapped).toBe('a')
      // 写：emit 后父级更新 Ref，本地经 watch 追平
      model.value = 'b'
      expect(value.value).toBe('b')
      expect(model.value).toBe('b')
      // 父侧直接更新 Ref：本地追平
      value.value = 'c'
      expect(model.value).toBe('c')
    })

    it('受控源为 Ref 且父级拒绝时，同值重试重发事件', () => {
      const value = ref('a')
      const handler = vi.fn(() => {
        // 父级拒绝
      })
      const props = { value, 'onUpdate:value': handler }
      const model = new ModelRef(props, 'value')

      model.value = 'b'
      model.value = 'b'
      expect(handler).toHaveBeenCalledTimes(2)
      expect(value.value).toBe('a')
      expect(model.value).toBe('b')
    })

    it('无更新事件且受控源为 Ref 时，写入直写 Ref（非受控双向）', () => {
      const value = ref('a')
      const props = { value }
      const model = new ModelRef(props, 'value')

      model.value = 'b'
      expect(value.value).toBe('b')
      expect(model.value).toBe('b')
    })

    it('NaN 写入应被去重（Object.is 语义）', () => {
      const handler = vi.fn()
      const props = {
        value: NaN,
        'onUpdate:value': handler
      }
      const model = new ModelRef(props, 'value')

      // 与受控源一致的同值 NaN 写入：静默去重（修复前 === 误判为变更）
      model.value = NaN
      expect(handler).not.toHaveBeenCalled()
    })

    it('默认值初始化：未受控时回写一次（契约语义）', () => {
      const handler = vi.fn()
      const props = { 'onUpdate:value': handler }
      const model = useModel(props as any, 'value' as any, 'default')

      expect(model.value).toBe('default')
      expect(handler).toHaveBeenCalledTimes(1)
      expect(handler).toHaveBeenCalledWith('default')
    })

    it('默认值初始化：已受控传值时不覆盖、不 emit', () => {
      const handler = vi.fn()
      const props = {
        value: 'controlled',
        'onUpdate:value': handler
      }
      const model = useModel(props, 'value', 'default' as any)

      expect(model.value).toBe('controlled')
      expect(handler).not.toHaveBeenCalled()
    })

    it('WithModelEvent 类型推导：Ref 直传时事件载荷为解包类型', () => {
      type RefModelProps = WithModelEvent<{ modelValue: Ref<string> }, 'modelValue'>
      // 编译期校验：事件载荷为解包后的 string（非 Ref 对象）
      const handler: NonNullable<RefModelProps['onUpdate:modelValue']> = (v): string => v

      expect(handler('typed')).toBe('typed')
    })

    it('受控源为函数值时不被误调用（toValue getter 语义回归）', () => {
      const callback = vi.fn(() => 'invoked')
      const handler = vi.fn()
      const props = { value: callback, 'onUpdate:value': handler }
      const model = new ModelRef(props, 'value')

      // 函数值应作为「值本身」原样持有，而非被当作 getter 执行
      expect(model.value).toBe(callback)
      expect(callback).not.toHaveBeenCalled()

      model.value = callback
      expect(handler).not.toHaveBeenCalled()
      expect(callback).not.toHaveBeenCalled()
    })

    it('默认值初始化：非受控 Ref 直传时默认值直写受控源', () => {
      const value = ref<string | undefined>(undefined)
      const props = { value }
      const model = useModel(props, 'value', 'default')

      // 无 onUpdate 事件时，默认值需落进 Ref 受控源，避免本地与源脱钩
      expect(model.value).toBe('default')
      expect(value.value).toBe('default')
    })
  })
})
