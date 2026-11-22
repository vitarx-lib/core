/* 验证缓存页面冻结、恢复和销毁时传送内容的 DOM 生命周期。 */
import {
  createFragmentView,
  createView,
  Freeze,
  setRenderer,
  type View
} from '@vitarx/runtime-core'
import { nextTick, shallowRef } from '@vitarx/responsive'
import { expect, it } from 'vitest'
import { DOMRenderer } from '../../../core/index.js'
import { Teleport } from '../src/index.js'

setRenderer(new DOMRenderer())

it.each([false, true])('冻结页面会隐藏传送节点并恢复原实例（多根：%s）', async isFragment => {
  const host = document.body.appendChild(document.createElement('main'))
  const target = document.body.appendChild(document.createElement('aside'))
  target.id = 'freeze-teleport-target'
  const input = createView('input', {})
  const children = isFragment
    ? createFragmentView([input, createView('span', { children: '提示' })])
    : input
  const page = (): View =>
    createView('section', { children: createView(Teleport, { to: '#' + target.id, children }) })
  const current = shallowRef<typeof page | null>(page)
  const view = createView(Freeze, {
    get is() {
      return current.value
    }
  })
  try {
    view.mount(host)
    const element = target.querySelector('input')!
    expect(element).not.toBeNull()
    element.value = '草稿'
    for (let iteration = 0; iteration < 2; iteration++) {
      current.value = null
      await nextTick()
      expect(target.childNodes).toHaveLength(0)
      current.value = page
      await nextTick()
      expect(target.querySelector('input')).toBe(element)
      expect(element.value).toBe('草稿')
    }
    current.value = null
    await nextTick()
  } finally {
    view.dispose()
    host.remove()
    target.remove()
  }
  expect(target.childNodes).toHaveLength(0)
})
