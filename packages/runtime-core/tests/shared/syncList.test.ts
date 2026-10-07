import { computed, nextTick, reactive, syncList } from '@vitarx/responsive'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createView, For } from '../../src/index.js'
import type { HostElementTag } from '../../src/types/index.js'

interface Row {
  id: number
  name: string
}

/**
 * syncList + For 集成测试
 *
 * 验证应用层 diff 回写范式的端到端效果：
 * 全量新对象数据经 syncList 消化进既有响应式数组后，
 * 行内容元素级更新、行复用不重建、无陈旧引用警告。
 */
describe('syncList + For', () => {
  let container: HTMLElement
  const testTag = 'div' as HostElementTag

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

  it('全量新对象同步：行内内容元素级更新，children 不重跑，无警告', async () => {
    const items = reactive<Row[]>([
      { id: 1, name: 'Alice' },
      { id: 2, name: 'Bob' }
    ])
    let buildCount = 0

    const view = createView(For<Row>, {
      each: items,
      key: item => item.id,
      children: item => {
        buildCount++
        // 模拟编译产物：行内信号表达式读取 item 属性
        return createView(testTag, { children: computed(() => item.name) })
      }
    })
    view.mount(container)
    expect(container.textContent).toBe('AliceBob')
    expect(buildCount).toBe(2)

    // 服务端全量新对象（不可变习惯的数据形态）经 syncList 消化
    syncList(
      items,
      [
        { id: 1, name: 'Alice-v2' },
        { id: 2, name: 'Bob' }
      ],
      'id'
    )
    await nextTick()

    // 行内容精确更新（元素级，For effect 都未重跑——嵌套属性写不触发索引/length 依赖）
    expect(container.textContent).toBe('Alice-v2Bob')
    // 行复用：children 只在建行时执行
    expect(buildCount).toBe(2)
    // 引用保持 → 无陈旧引用警告
    expect(console.warn).not.toHaveBeenCalled()

    view.dispose()
  })

  it('同步重排与增删：行走移动与按需构建，不整体重建', async () => {
    const items = reactive<Row[]>([
      { id: 1, name: 'Alice' },
      { id: 2, name: 'Bob' },
      { id: 3, name: 'Carol' }
    ])
    let buildCount = 0

    const view = createView(For<Row>, {
      each: items,
      key: item => item.id,
      children: item => {
        buildCount++
        return createView(testTag, { children: computed(() => item.name) })
      }
    })
    view.mount(container)
    expect(container.textContent).toBe('AliceBobCarol')
    expect(buildCount).toBe(3)

    // 重排（3,1）+ 新增（4）+ 删除（2）
    syncList(
      items,
      [
        { id: 3, name: 'Carol' },
        { id: 1, name: 'Alice' },
        { id: 4, name: 'Dave' }
      ],
      'id'
    )
    await nextTick()

    expect(container.textContent).toBe('CarolAliceDave')
    // 既有行 3、1 复用，仅新行 4 触发一次 children
    expect(buildCount).toBe(4)
    expect(console.warn).not.toHaveBeenCalled()

    view.dispose()
  })
})
