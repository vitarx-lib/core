import { describe, expect, it, vi } from 'vitest'
import { nextTick, reactive, ref, syncList, watch } from '../../../src/index.js'

interface Row {
  id: number
  name: string
}

describe('signal/reactive/syncList', () => {
  it('应该按 key 回写同 key 行并保持对象引用稳定', () => {
    const target = reactive<Row[]>([
      { id: 1, name: 'Alice' },
      { id: 2, name: 'Bob' }
    ])
    const rowA = target[0]

    syncList(
      target,
      [
        { id: 1, name: 'Alice-v2' },
        { id: 2, name: 'Bob' }
      ],
      'id'
    )

    expect(target[0].name).toBe('Alice-v2')
    // 引用保持 = For 行复用的前提（保 DOM、保行内状态）
    expect(target[0]).toBe(rowA)
  })

  it('应该对值未变的属性零信号触发', async () => {
    const target = reactive<Row[]>([{ id: 1, name: 'Alice' }])
    const spy = vi.fn()
    watch(() => target[0].name, spy)
    expect(spy).toHaveBeenCalledTimes(0)

    // 全新对象但 name 未变：盲写经 Object.is 去重，不触发
    syncList(target, [{ id: 1, name: 'Alice' }], 'id')
    await nextTick()
    expect(spy).toHaveBeenCalledTimes(0)

    // name 变化：精确触发
    syncList(target, [{ id: 1, name: 'Alice-v2' }], 'id')
    await nextTick()
    expect(spy).toHaveBeenCalledTimes(1)
    // watch 回调第三参为 onCleanup 函数
    expect(spy).toHaveBeenCalledWith('Alice-v2', 'Alice', expect.any(Function))
  })

  it('应该新增新 key 的行并移除消失 key 的行', () => {
    const target = reactive<Row[]>([
      { id: 1, name: 'Alice' },
      { id: 2, name: 'Bob' }
    ])

    syncList(
      target,
      [
        { id: 1, name: 'Alice' },
        { id: 3, name: 'Carol' }
      ],
      'id'
    )

    expect(target.length).toBe(2)
    expect(target.map(r => r.id)).toEqual([1, 3])
    expect(target[1].name).toBe('Carol')
  })

  it('应该按 source 顺序重排既有行', () => {
    const target = reactive<Row[]>([
      { id: 1, name: 'Alice' },
      { id: 2, name: 'Bob' },
      { id: 3, name: 'Carol' }
    ])
    const row1 = target[0]
    const row3 = target[2]

    syncList(
      target,
      [
        { id: 3, name: 'Carol' },
        { id: 1, name: 'Alice' },
        { id: 2, name: 'Bob' }
      ],
      'id'
    )

    expect(target.map(r => r.id)).toEqual([3, 1, 2])
    // 重排是引用移动而非重建
    expect(target[0]).toBe(row3)
    expect(target[1]).toBe(row1)
  })

  it('应该清理 source 中已不存在的旧属性键', () => {
    const target = reactive([{ id: 1, name: 'Alice', deprecated: 'x' }])

    syncList(target, [{ id: 1, name: 'Alice' } as Row], 'id')

    expect('deprecated' in target[0]).toBe(false)
  })

  it('应该不受 source 原型链属性干扰（自有属性判定）', () => {
    const target = reactive([{ id: 1, name: 'Alice', stale: '旧值' }])
    // src 原型上存在 stale 属性但非自有——不应阻止 dst 清理同名旧键
    const src = Object.create({ stale: '原型值' }) as Record<string, unknown>
    src.id = 1
    src.name = 'Alice-v2'

    syncList(target, [src as unknown as Row], 'id')

    expect(target[0].name).toBe('Alice-v2')
    expect('stale' in target[0]).toBe(false)
    expect(target[0]).not.toHaveProperty('stale')
  })

  it('应该对嵌套对象做整体替换并触发属性信号', async () => {
    const target = reactive([{ id: 1, user: { name: 'Alice' } }])
    const spy = vi.fn()
    watch(() => target[0].user.name, spy)

    syncList(target, [{ id: 1, user: { name: 'Bob' } }], 'id')
    await nextTick()

    expect(target[0].user.name).toBe('Bob')
    expect(spy).toHaveBeenCalledTimes(1)
  })

  it('应该支持函数形式的 key', () => {
    const target = reactive<Row[]>([{ id: 1, name: 'Alice' }])

    syncList(target, [{ id: 1, name: 'Alice-v2' }], item => item.id)

    expect(target[0].name).toBe('Alice-v2')
  })

  it('应该兼容深 ref 数组作为 target', () => {
    const items = ref<Row[]>([{ id: 1, name: 'Alice' }])
    const rowA = items.value[0]

    syncList(items.value, [{ id: 1, name: 'Alice-v2' }], 'id')

    expect(items.value[0].name).toBe('Alice-v2')
    expect(items.value[0]).toBe(rowA)
  })

  it('应该在 target 非响应式时输出 dev 警告', () => {
    const warnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {})
    const target: Row[] = [{ id: 1, name: 'Alice' }]

    syncList(target, [{ id: 1, name: 'Alice-v2' }], 'id')

    // 数据仍被写入（降级为普通赋值），但发出警告
    expect(target[0].name).toBe('Alice-v2')
    expect(warnSpy).toHaveBeenCalledWith(expect.stringContaining('[syncList]'))
    warnSpy.mockRestore()
  })
})
