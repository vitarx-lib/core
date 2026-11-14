/* 缓存视图切换回归：旧 Fragment 只能由旧视图提交阶段移除。 */
import { nextTick, shallowRef } from '@vitarx/responsive'
import {
  createFragmentView,
  createView,
  Freeze,
  type Component,
  type View
} from '@vitarx/runtime-core'
import { afterEach, describe, expect, it, vi } from 'vitest'
import type { VoidCallback } from '@vitarx/utils'
import { Transition } from '../src/index.js'

/**
 * 创建可追踪的双根页面
 *
 * 保留真实 Fragment 锚点，避免单元素节点的幂等 remove 掩盖重复移除。
 *
 * @param name - 页面标识
 * @returns 创建次数可追踪的页面组件
 */
function createPage(name: string): Component {
  return vi.fn((): View =>
    createFragmentView([
      createView('div', { children: name }),
      createView('div', { children: `${name}-tail` })
    ])
  )
}

afterEach((): void => {
  document.body.replaceChildren()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

describe('Freeze 缓存 Fragment 的 DOM 生命周期', () => {
  it.each(['none', 'out-in', 'in-out', 'default'] as const)(
    '%s 模式连续切换并复用缓存，不重复移除旧锚点',
    async mode => {
      const first = createPage('first')
      const second = createPage('second')
      const current = shallowRef<Component>(first)
      const error = vi.spyOn(console, 'error').mockImplementation(() => {})
      const frozen = createView(Freeze, {
        get is() {
          return current.value
        },
        include: [first, second],
        max: 2
      })
      const view =
        mode === 'none'
          ? frozen
          : createView(Transition, {
              mode: mode === 'default' ? undefined : mode,
              css: false,
              children: frozen
            })
      const host = document.createElement('div')
      document.body.appendChild(host)
      view.mount(host)
      for (let index = 0; index < 20; index++) {
        current.value = index % 2 === 0 ? second : first
        await nextTick()
        expect(error).not.toHaveBeenCalled()
        expect(host.childElementCount).toBe(2)
        expect(host.textContent).toBe(index % 2 === 0 ? 'secondsecond-tail' : 'firstfirst-tail')
      }
      expect(first).toHaveBeenCalledTimes(1)
      expect(second).toHaveBeenCalledTimes(1)
      view.dispose()
      expect(host.childNodes).toHaveLength(0)
    }
  )
})

it('in-out 复用缓存元素时，旧节点保留到离场回调完成', async () => {
  // 同步进入动画帧，仅由测试显式完成进入/离开钩子，避免依赖真实帧调度。
  vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback): number => {
    callback(0)
    return 0
  })
  const first: Component = () => createView('div', { children: 'first' })
  const second: Component = () => createView('div', { children: 'second' })
  const current = shallowRef<Component>(first)
  const entering: VoidCallback[] = []
  const leaving: VoidCallback[] = []
  const view = createView(Transition, {
    mode: 'in-out',
    css: false,
    onEnter: (_element, done) => {
      entering.push(done)
    },
    onLeave: (_element, done) => {
      leaving.push(done)
    },
    children: createView(Freeze, {
      get is() {
        return current.value
      },
      include: [first, second],
      max: 2
    })
  })
  const host = document.createElement('div')
  document.body.appendChild(host)
  view.mount(host)
  for (const page of [second, first, second, first]) {
    current.value = page
    await nextTick()
    expect(host.childElementCount).toBe(2)
    entering.shift()?.()
    expect(host.childElementCount).toBe(2)
    leaving.shift()?.()
    expect(host.childElementCount).toBe(1)
    expect(host.textContent).toBe(page === first ? 'first' : 'second')
  }
  view.dispose()
  expect(host.childNodes).toHaveLength(0)
})
