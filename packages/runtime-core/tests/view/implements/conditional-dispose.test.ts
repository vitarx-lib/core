/**
 * 验证条件分支卸载时，失效的子组件不再读取其响应式属性。
 */
import { computed, nextTick, ref, watch } from '@vitarx/responsive'
import { expect, it, vi } from 'vitest'
import { branch, createView, expr, onDispose, onError } from '../../../src/index.js'

it.each(['pre', 'sync'] as const)(
  '条件清空后先释放子组件，再处理其 %s 监听和文本更新',
  async flush => {
    const record = ref<{ label: string } | null>({ label: 'ready' })
    const errors = vi.fn(() => false)
    const read = vi.fn()
    const disposed = vi.fn()

    const child = (props: { record: { label: string } }) => {
      onError(errors)
      onDispose(disposed)
      const label = computed(() => {
        read()
        return props.record.label
      })
      watch(
        () => label.value,
        () => {},
        { flush }
      )
      return createView('span', { children: expr(() => label.value) })
    }
    const root = createView('div', {
      children: branch(
        () => (record.value ? 0 : null),
        [
          () =>
            createView(child, {
              get record() {
                return record.value!
              }
            })
        ]
      )
    })
    const container = document.createElement('div')
    root.mount(container)
    try {
      expect(container.textContent).toBe('ready')
      record.value = { label: 'updated' }
      if (flush === 'sync') expect(read).toHaveBeenCalledTimes(2)
      await nextTick()
      expect(container.textContent).toBe('updated')
      expect(read).toHaveBeenCalledTimes(2)

      record.value = null
      await nextTick()
      expect(container.textContent).toBe('')
      expect(disposed).toHaveBeenCalledOnce()
      expect(errors).not.toHaveBeenCalled()
      expect(read).toHaveBeenCalledTimes(2)
    } finally {
      root.dispose()
    }
  }
)

it('内层条件先失效时，先卸载外层条件子树', async () => {
  const visible = ref(true)
  const record = ref<{ label: string } | null>({ label: 'ready' })
  const read = vi.fn()
  const child = () =>
    createView('div', {
      children: branch(() => {
        read()
        return record.value!.label === 'ready' ? 0 : null
      }, [() => createView('span', { children: 'ready' })])
    })
  const root = createView('div', {
    children: branch(() => (visible.value ? 0 : null), [() => createView(child)])
  })
  const container = document.createElement('div')
  root.mount(container)
  try {
    expect(container.textContent).toBe('ready')
    record.value = null
    visible.value = false
    await nextTick()

    expect(container.textContent).toBe('')
    expect(read).toHaveBeenCalledOnce()
  } finally {
    root.dispose()
  }
})

it('前置监听清空条件后，同一轮剩余的旧子树监听不再运行', async () => {
  const visible = ref(true)
  const label = ref('ready')
  const read = vi.fn()
  const closing = ref(false)
  const close = watch(closing, () => {
    visible.value = false
  })
  const child = () => {
    watch(
      () => {
        read()
        return label.value
      },
      () => {}
    )
    return createView('span', { children: label })
  }
  const root = createView('div', {
    children: branch(() => (visible.value ? 0 : null), [() => createView(child)])
  })
  const container = document.createElement('div')
  root.mount(container)
  try {
    expect(container.textContent).toBe('ready')
    closing.value = true
    label.value = 'old subtree'
    await nextTick()

    expect(container.textContent).toBe('')
    expect(read).toHaveBeenCalledOnce()
  } finally {
    close.dispose()
    root.dispose()
  }
})
