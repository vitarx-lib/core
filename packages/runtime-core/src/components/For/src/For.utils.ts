import { toRaw } from '@vitarx/responsive'
import { hasOwnProperty, isFunction, isObject, logger } from '@vitarx/utils'
import type { CodeLocation, View } from '../../../types/index.js'
import type { ListView } from '../../../view/index.js'
import type { ForProps } from './For.core.js'

/**
 * 获取给定数组的最长递增子序列（Longest Increasing Subsequence, LIS）
 *
 * @param arr - 输入的数字数组，其中-1表示需要跳过的元素
 * @returns {number[]} 返回最长递增子序列的索引数组
 *
 * @example
 * // 示例：输入 [3, 4, -1, 5, 1]
 * // 输出 [0, 1, 3]（对应值为 [3, 4, 5]）
 *
 * @remarks
 * 该算法使用动态规划和二分查找实现，时间复杂度为 O(n log n)
 * - 使用数组 p 记录每个元素的前驱索引
 * - 使用数组 result 维护当前最长递增子序列的索引
 * - 通过二分查找优化子序列的更新过程
 * - 最后通过前驱数组重构完整的 LIS
 */
export function getLIS(arr: number[]): number[] {
  const p = arr.slice()
  const result: number[] = []

  let u: number, v: number, c: number

  for (let i = 0; i < arr.length; i++) {
    const value = arr[i]
    if (value === -1) continue

    if (result.length === 0 || arr[result[result.length - 1]] < value) {
      p[i] = result.length > 0 ? result[result.length - 1] : -1
      result.push(i)
      continue
    }

    u = 0
    v = result.length - 1

    while (u < v) {
      c = ((u + v) / 2) | 0
      if (arr[result[c]] < value) u = c + 1
      else v = c
    }

    if (value < arr[result[u]]) {
      if (u > 0) p[i] = result[u - 1]
      result[u] = i
    }
  }

  u = result.length
  v = result[u - 1]

  const seq = new Array<number>(u)
  while (u-- > 0) {
    seq[u] = v
    v = p[v]
  }

  return seq
}

/**
 * 确保 View 组件已正确挂载到 DOM 中，并同步其生命周期状态
 *
 * @param view - 需要处理的视图组件
 * @param listView - 列表视图组件，提供挂载上下文和状态
 * @param anchor - 挂载锚点视图，用于确定插入位置
 * @param cb - 挂载完成后的回调函数
 * @returns void
 *
 * @remarks
 * 该函数主要执行以下操作：
 * 1. 检查并初始化视图组件（如果需要）
 * 2. 根据锚点位置将视图挂载到 DOM
 * 3. 同步视图的 active 状态
 * 4. 执行挂载完成回调
 */
export function ensureMounted(
  view: View,
  listView: ListView,
  anchor: View | null,
  cb: ((view: View) => void) | undefined
): void {
  if (view.state !== listView.state) {
    if (view.isDetached) view.init(listView.ctx)
    if (listView.isMounted) {
      if (anchor) {
        view.mount(anchor.node, 'insert')
      } else {
        view.mount(listView.node, 'append')
      }
    }
  }
  if (listView.isActive !== view.isActive) {
    view[listView.isActive ? 'activate' : 'deactivate']()
  }
  cb?.(view)
}

/**
 * 标准化 key 解析器
 *
 * 将用户提供的 key 配置统一转换为 (item, index) => unknown 函数。
 * 当未提供 key 时，默认使用 item 自身作为 key（值比较），
 * 确保相同值的列表项在更新时能被正确复用和移动。
 *
 * @param key - 用户提供的 key 配置（函数、属性名字符串或 undefined）
 * @param location - 代码位置信息，用于错误提示
 * @param name - 组件名称，用于错误提示
 * @returns 标准化的 key 解析函数，保证对同一 (item, index) 输入返回相同结果
 */
export function normalizeKeyResolver<T>(
  key: ForProps<T>['key'] | undefined,
  location: CodeLocation | undefined,
  name: string
): (item: T, index: number) => unknown {
  if (!key) return item => item
  if (isFunction(key))
    return (item, index) => {
      try {
        return key(item)
      } catch (e) {
        if (__VITARX_DEV__) {
          logger.warn(`[${name}] key function error at index ${index}`, e, location)
        }
        return Symbol()
      }
    }
  return (item, index) => {
    if (!isObject(item)) return Symbol()
    if (key in item) {
      return item[key]
    } else {
      logger.warn(`[${name}] key "${String(key)}" not found at index ${index}`, location)
      return Symbol()
    }
  }
}

/**
 * 检查列表项的 key 是否重复，并在开发环境下提供详细的警告信息
 *
 * @param key - 待检查的 key 值
 * @param index - 当前 key 所在的索引位置
 * @param usedKeys - 已使用的 key 到首次出现索引的映射表，用于检测重复
 * @param name - 组件名称，用于错误信息提示
 * @param location - 代码位置信息，用于错误提示
 * @returns 不重复时返回原始 key，重复时返回唯一 Symbol 并记录到 usedKeys
 */
export function checkKey(
  key: unknown,
  index: number,
  usedKeys: Map<unknown, number>,
  name: string,
  location: CodeLocation | undefined
): unknown {
  const firstIndex = usedKeys.get(key)
  if (firstIndex !== undefined) {
    if (__VITARX_DEV__) {
      const errorMsg =
        `[${name}] Duplicate key "${String(key)}" detected\n` +
        `  Key "${String(key)}" was already used at index ${firstIndex}, now encountered at index ${index}.\n` +
        `  This can cause rendering issues and unexpected behavior.\n` +
        `  Please ensure your key function returns unique values for each item.\n` +
        `  Example: key={item => item.id}`
      logger.warn(errorMsg, location)
    }
    key = Symbol()
  }
  usedKeys.set(key, index)
  return key
}

/**
 * 浅层比较两个列表项的结构是否发生变化
 *
 * 仅供 dev 模式的陈旧引用检测使用（见 createStaleRefDetector），比较语义刻意保持「浅层」：
 * - 原始值：Object.is 判定（NaN 视为相等）
 * - 对象：先经 toRaw 对称化（避免「代理 vs 原始对象」混合来源时因代理包装而误报），
 *   再比较顶层键集合与键值
 * - 嵌套对象/数组仅比较引用、不递归——外层键值全等时行内容基本不可能陈旧，
 *   以此换取零递归成本与清晰的误报边界
 *
 * @param renderedItem - 旧数据项（行视图实际呈现的数据引用，即 record.item）
 * @param incomingItem - 新数据项（当前列表中同 key 位置上的对象）
 * @returns {boolean} 顶层结构或任一键值不同时返回 true
 */
export function shallowStructChanged(renderedItem: unknown, incomingItem: unknown): boolean {
  // 同引用必然无变化，同时天然覆盖「原地修改」这一推荐用法
  if (Object.is(renderedItem, incomingItem)) return false
  // 至少一方为非对象（原始值等）且值不相等，直接判定为变化
  if (!isObject(renderedItem) || !isObject(incomingItem)) return true
  const rawA = toRaw(renderedItem)
  const rawB = toRaw(incomingItem)
  // toRaw 后同源（同一原始对象的两个代理），视为无变化
  if (Object.is(rawA, rawB)) return false
  const keysA = Object.keys(rawA)
  const keysB = Object.keys(rawB)
  // 键数量不同意味着发生了属性新增或删除
  if (keysA.length !== keysB.length) return true
  for (const key of keysA) {
    if (!hasOwnProperty(rawB, key)) return true
    if (!Object.is(rawA[key], rawB[key])) return true
  }
  return false
}

/**
 * 陈旧引用检测器接口
 *
 * 仅在 dev 模式下创建（__VITARX_DEV__ 门控），用于收集一次更新周期内
 * 「key 命中复用但数据引用已变化」的行，并在周期结束时聚合输出一条警告。
 *
 * @internal
 */
export interface StaleRefDetector {
  /**
   * 检查单个复用行
   *
   * @param renderedItem - 行视图实际呈现的数据引用
   * @param incomingItem - 当前列表中同 key 位置的新数据
   * @param key - 命中的列表项 key
   * @param index - 新列表中的索引位置
   */
  check(renderedItem: unknown, incomingItem: unknown, key: unknown, index: number): void
  /** 输出本次更新周期收集到的聚合警告（无命中时静默） */
  flush(): void
}

/**
 * 创建陈旧引用检测器
 *
 * vitarx 的行更新模型是「行内信号表达式响应式 + item 不可变快照」：
 * children 只在行创建时执行一次，复用行的内容更新通道只有原地响应式修改。
 * 当用户以「换整个数组 + 新对象引用」的方式更新数据时，同 key 行会被静默复用、
 * 内容陈旧且无任何提示——这正是 Vue 不可变习惯带来的预期差。
 *
 * 本检测器在该场景发生且浅层结构确实变化时发出警告，并给出正确的更新姿势指引；
 * 生产构建中创建逻辑被 __VITARX_DEV__ 编译期消除，零运行时开销。
 *
 * @param name - 组件名称，用于警告信息
 * @param location - 代码位置信息，用于警告定位
 * @returns {StaleRefDetector} 检测器实例，仅 dev 模式有效
 */
export function createStaleRefDetector(
  name: string,
  location: CodeLocation | undefined
): StaleRefDetector {
  const staleItems: { key: unknown; index: number }[] = []
  return {
    check(renderedItem, incomingItem, key, index) {
      if (shallowStructChanged(renderedItem, incomingItem)) {
        staleItems.push({ key, index })
      }
    },
    flush() {
      if (!staleItems.length) return
      // preview 同时携带 key 与新列表中的索引，便于快速定位陈旧行
      const preview = staleItems
        .slice(0, 3)
        .map(({ key, index }) => `"${String(key)}" @ index ${index}`)
        .join(', ')
      const suffix =
        staleItems.length > 3 ? `, ...and ${staleItems.length - 3} more` : ''
      logger.warn(
        `[${name}] Detected ${staleItems.length} reused item(s) whose data reference changed ` +
          `(e.g. keys: [${preview}${suffix}]). ` +
          `Row content will NOT update because children runs only once per key.\n` +
          `To update a row, choose one of the following:\n` +
          `  1. Mutate the item in place (recommended, triggers fine-grained signal updates)\n` +
          `  2. Include mutable content in the key, e.g. key={item => item.id + ':' + item.version}\n` +
          `  3. Keep object references stable for unchanged items when replacing the array`,
        location
      )
    }
  }
}
