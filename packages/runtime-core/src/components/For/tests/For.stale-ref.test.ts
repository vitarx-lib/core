import { nextTick, ref, shallowRef } from '@vitarx/responsive'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { HostElementTag } from '../../../types/index.js'
import { createView } from '../../../view/index.js'
import { For } from '../src/index.js'

interface Row {
  id: number
  name: string
}

/**
 * 陈旧引用警告（dev-only）语义测试
 *
 * vitarx 行更新模型：children 只在行创建时执行一次，复用行的内容更新
 * 通道只有「原地响应式修改」。本组用例钉死 dev 模式下对
 * 「key 命中复用 + 引用变化 + 浅层结构变化」的检测与静默边界。
 */
describe('For Component - Stale Reference Warning', () => {
  let container: HTMLElement
  const testTag = 'div' as HostElementTag

  /** 读取 console.warn 的调用参数（logger.warn 底层输出到 console.warn） */
  const getWarnCalls = (): string[] => (console.warn as any).mock.calls.map((c: any[]) => c[0])

  beforeEach(() => {
    container = document.createElement('div')
    document.body.appendChild(container)
    vi.spyOn(console, 'warn').mockImplementation(() => {})
  })

  afterEach(() => {
    document.body.removeChild(container)
    container.innerHTML = ''
    vi.restoreAllMocks()
  })

  it('应该在同 key 换引用且浅层结构变化时发出警告，且行内容保持旧快照', async () => {
    const items = shallowRef<Row[]>([
      { id: 1, name: 'Alice' },
      { id: 2, name: 'Bob' }
    ])

    const view = createView(For<Row>, {
      get each() {
        return items.value
      },
      key: item => item.id,
      children: item => createView(testTag, { children: item.name })
    })

    view.mount(container)
    expect(container.textContent).toBe('AliceBob')

    // Vue 不可变习惯：全量替换为新对象引用，同 key 且内容变化
    items.value = [
      { id: 1, name: 'Alice-v2' },
      { id: 2, name: 'Bob-v2' }
    ]
    await nextTick()

    // 钉死当前语义：行被复用、内容不更新（children 只执行一次）
    expect(container.textContent).toBe('AliceBob')
    // 单条聚合警告 + 更新姿势指引
    expect(console.warn).toHaveBeenCalledTimes(1)
    const msg = getWarnCalls()[0]
    expect(msg).toContain('data reference changed')
    expect(msg).toContain('Row content will NOT update')
    expect(msg).toContain('Mutate the item in place')
    expect(msg).toContain('Include mutable content in the key')
    expect(msg).toContain('Keep object references stable')
  })

  it('应该在同 key 换引用但浅层结构相同时保持静默', async () => {
    const items = shallowRef<Row[]>([{ id: 1, name: 'Alice' }])

    const view = createView(For<Row>, {
      get each() {
        return items.value
      },
      key: item => item.id,
      children: item => createView(testTag, { children: item.name })
    })

    view.mount(container)
    expect(container.textContent).toBe('Alice')

    // 全新对象引用，但顶层键值完全一致——无陈旧风险，不应打扰
    items.value = [{ id: 1, name: 'Alice' }]
    await nextTick()

    expect(container.textContent).toBe('Alice')
    expect(console.warn).not.toHaveBeenCalled()
  })

  it('应该对嵌套对象换引用按浅层语义判定为变化（仅比较顶层键值）', async () => {
    const items = shallowRef([{ id: 1, user: { name: 'Alice' } }])

    const view = createView(For<{ id: number; user: { name: string } }>, {
      get each() {
        return items.value
      },
      key: item => item.id,
      children: item => createView(testTag, { children: item.user.name })
    })

    view.mount(container)

    // 嵌套对象换引用：顶层键 user 的值（引用）不同 → 浅层判定为变化
    items.value = [{ id: 1, user: { name: 'Alice' } }]
    await nextTick()

    expect(console.warn).toHaveBeenCalledTimes(1)
  })

  it('应该在保持对象引用稳定的数组替换（重排/过滤）时保持静默', async () => {
    const a: Row = { id: 1, name: 'Alice' }
    const b: Row = { id: 2, name: 'Bob' }
    const items = shallowRef<Row[]>([a, b])

    const view = createView(For<Row>, {
      get each() {
        return items.value
      },
      key: item => item.id,
      children: item => createView(testTag, { children: item.name })
    })

    view.mount(container)
    expect(container.textContent).toBe('AliceBob')

    // 同引用重排：复用 + 移动，零警告
    items.value = [b, a]
    await nextTick()

    expect(container.textContent).toBe('BobAlice')
    expect(console.warn).not.toHaveBeenCalled()

    // 同引用过滤
    items.value = [a]
    await nextTick()

    expect(container.textContent).toBe('Alice')
    expect(console.warn).not.toHaveBeenCalled()
  })

  it('应该对原地修改属性保持静默（For 层不重跑，行内信号自治）', async () => {
    const items = ref<Row[]>([{ id: 1, name: 'Alice' }])

    const view = createView(For<Row>, {
      get each() {
        return items.value
      },
      key: item => item.id,
      children: item => createView(testTag, { children: item.name })
    })

    view.mount(container)

    // 深响应式数组原地改属性：不触发 For 的 length/索引依赖，
    // 更新由行内信号表达式自行处理，For 层完全无感知
    items.value[0].name = 'Alice-v2'
    await nextTick()

    expect(console.warn).not.toHaveBeenCalled()
  })

  it('应该在 key 携带可变内容时重建行且保持静默', async () => {
    const items = shallowRef<Row[]>([{ id: 1, name: 'Alice' }])

    const view = createView(For<Row>, {
      get each() {
        return items.value
      },
      // 可变内容纳入 key：内容变化即 key 变化，行走重建而非复用
      key: item => `${item.id}:${item.name}`,
      children: item => createView(testTag, { children: item.name })
    })

    view.mount(container)
    expect(container.textContent).toBe('Alice')

    items.value = [{ id: 1, name: 'Alice-v2' }]
    await nextTick()

    // key 变化 → 旧行移除、新行构建，内容正确更新
    expect(container.textContent).toBe('Alice-v2')
    expect(console.warn).not.toHaveBeenCalled()
  })

  it('应该在多行同时陈旧时只输出一条聚合警告', async () => {
    const items = shallowRef<Row[]>(
      Array.from({ length: 5 }, (_, i) => ({ id: i + 1, name: `row-${i + 1}` }))
    )

    const view = createView(For<Row>, {
      get each() {
        return items.value
      },
      key: item => item.id,
      children: item => createView(testTag, { children: item.name })
    })

    view.mount(container)

    items.value = items.value.map(item => ({ ...item, name: `${item.name}-v2` }))
    await nextTick()

    expect(console.warn).toHaveBeenCalledTimes(1)
    const msg = getWarnCalls()[0]
    expect(msg).toContain('5 reused item(s)')
    // 仅展示前 3 个 key@index 样例，其余计数
    expect(msg).toContain('"1" @ index 0')
    expect(msg).toContain('"3" @ index 2')
    expect(msg).toContain('...and 2 more')
  })

  it('应该在复用离场动画中的行（pendingRemoved）时同样检测引用变化', async () => {
    const items = shallowRef<Row[]>([
      { id: 1, name: 'A' },
      { id: 2, name: 'B' }
    ])

    const view = createView(For<Row>, {
      get each() {
        return items.value
      },
      key: item => item.id,
      // 拦截离场：不调用 done，行滞留在 pendingRemoved
      onLeave: () => {},
      children: item => createView(testTag, { children: item.name })
    })

    view.mount(container)
    expect(container.textContent).toBe('AB')

    // 移除 id=1 → 进 pendingRemoved
    items.value = [{ id: 2, name: 'B' }]
    await nextTick()
    expect(console.warn).not.toHaveBeenCalled()

    // id=1 以新对象引用回归 → 复用 pendingRemoved 中的行 → 检测到引用变化
    items.value = [
      { id: 2, name: 'B' },
      { id: 1, name: 'A-v2' }
    ]
    await nextTick()

    expect(console.warn).toHaveBeenCalledTimes(1)
    expect(getWarnCalls()[0]).toContain('data reference changed')
  })

  it('应该在深响应式数组（代理）场景下经 toRaw 对称化后正确判定', async () => {
    const items = ref<Row[]>([{ id: 1, name: 'Alice' }])

    const view = createView(For<Row>, {
      get each() {
        return items.value
      },
      key: item => item.id,
      children: item => createView(testTag, { children: item.name })
    })

    view.mount(container)

    // 新对象 + 内容变化：代理 vs 代理 → toRaw 后结构变化 → 警告
    items.value = [{ id: 1, name: 'Alice-v2' }]
    await nextTick()
    expect(console.warn).toHaveBeenCalledTimes(1)

    // 再次替换：基准是「行实际呈现的数据」（仍为初始 Alice），
    // 新内容 Alice-v2 与行呈现不一致 → 行依旧陈旧 → 继续警告
    items.value = [{ id: 1, name: 'Alice-v2' }]
    await nextTick()
    expect(console.warn).toHaveBeenCalledTimes(2)

    // 新对象 + 内容与行呈现一致（Alice）→ toRaw 后浅层结构一致 → 静默
    items.value = [{ id: 1, name: 'Alice' }]
    await nextTick()
    expect(console.warn).toHaveBeenCalledTimes(2)
  })
})
