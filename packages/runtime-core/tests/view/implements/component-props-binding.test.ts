/* 职责：守护组件绑定属性的解析结果，不依赖 JSX 编译器或 DOM 挂载。 */
import { describe, expect, it, vi } from 'vitest'
import { reactive, ref } from '@vitarx/responsive'
import { createView } from '../../../src/index.js'

interface ProbeProps {
  text?: string
  excluded?: string
  onChange?: () => void
}

/**
 * 创建无默认属性的探针组件
 *
 * 普通函数组件应直接获得解析后的绑定属性。
 *
 * @param props - 组件输入属性
 * @returns 文本内容
 */
function Probe(props: ProbeProps): string {
  return props.text ?? ''
}

/**
 * 创建带默认属性的探针组件
 *
 * 用于确认修复不改变默认属性合并优先级。
 *
 * @param props - 组件输入属性
 * @returns 文本内容
 */
function DefaultProbe(props: ProbeProps): string {
  return props.text ?? ''
}
DefaultProbe.defaultProps = { text: '默认文本', excluded: '默认字段' }

describe('ComponentView 绑定属性解析', () => {
  it('无默认属性时保留对象绑定的值与回调', (): void => {
    const onChange = vi.fn()
    const view = createView(Probe, { 'v-bind': { text: '绑定文本', onChange } })
    expect(view.props.text).toBe('绑定文本')
    expect(view.props.onChange).toBe(onChange)
    expect(onChange).not.toHaveBeenCalled()
    expect(view.props).not.toHaveProperty('v-bind')
  })

  it('数组绑定只排除指定字段', (): void => {
    const view = createView(Probe, {
      'v-bind': [{ text: '绑定文本', excluded: '不应传入' }, ['excluded']]
    })
    expect(view.props.text).toBe('绑定文本')
    expect(view.props).not.toHaveProperty('excluded')
  })

  it('显式属性优先于绑定来源', (): void => {
    const view = createView(Probe, {
      text: '显式文本',
      'v-bind': { text: '绑定文本', excluded: '保留字段' }
    })
    expect(view.props.text).toBe('显式文本')
    expect(view.props.excluded).toBe('保留字段')
  })

  it('绑定来源更新后仍读取最新属性', (): void => {
    const source = reactive({ text: '初始文本' })
    const view = createView(Probe, { 'v-bind': source })
    expect(view.props.text).toBe('初始文本')
    source.text = '更新文本'
    expect(view.props.text).toBe('更新文本')
  })

  it('组件引用独立保留且不混入普通属性', (): void => {
    const reference = ref(null)
    const view = createView(Probe, { ref: reference, 'v-bind': { text: '绑定文本' } })
    expect(view.ref).toBe(reference)
    expect(view.props.text).toBe('绑定文本')
    expect(view.props).not.toHaveProperty('ref')
  })

  it('默认属性仍被输入属性覆盖，未传字段回落默认值', (): void => {
    const view = createView(DefaultProbe, { 'v-bind': { text: '绑定文本' } })
    expect(view.props.text).toBe('绑定文本')
    expect(view.props.excluded).toBe('默认字段')
    expect(createView(DefaultProbe, null).props.text).toBe('默认文本')
    expect(createView(Probe, null).props).toEqual({})
  })
})
