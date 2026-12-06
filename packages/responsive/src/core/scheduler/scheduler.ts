import { logger } from '@vitarx/utils'

/**
 * 任务调度器 - 基于优先级和参数合并的任务执行系统（函数式实现）
 *
 * 核心功能：
 * - 三阶段任务队列：preFlush（准备阶段）→ main（执行阶段）→ postFlush（清理阶段）
 * - 待切换的结构视图优先于可能属于旧子树的准备和执行任务
 * - 微任务调度：基于 Promise 微任务的异步执行
 * - 同步执行支持：提供 flushSync 立即同步执行所有任务的能力
 *
 * 设计原理：
 * - 执行阶段捕获异常并记录，单任务异常不中断整体刷新流程
 */

/**
 * 任务函数类型定义
 * 接受任意参数并返回 void 的函数
 */
type Job = () => void
/**
 * 任务调度器类型定义
 * 接受一个任务函数并返回一个任务执行函数
 */
export type Scheduler = (job: () => void) => void
/**
 * 队列类型定义
 * 键为任务函数，值为参数数组或 undefined
 */
type QueueSet = Set<Job>

// =============================
// 配置参数
// =============================
/** 用于 nextTick 的已解析 Promise 实例 */
const resolvedPromise = Promise.resolve()

// =============================
// 任务队列
// =============================
/** 准备阶段队列 - 在主任务执行前运行，用于准备工作和前置处理 */
let preFlushQueue: QueueSet = new Set()

/** 结构视图队列 - 记录视图初始化顺序，先更新外层再处理尚未卸载的内层。 */
const viewQueue = new Map<Job, number>()

/** 等待本次信号传播完成的同步观察器。 */
const syncWatchQueue: QueueSet = new Set()

/** 计算属性会递归触发信号，只在最外层结束后运行同步观察器。 */
let signalDispatchDepth = 0

/** 主任务队列 - 组件更新等核心任务 */
let mainQueue: QueueSet = new Set()

/** 清理阶段队列 - 在主任务执行后运行，用于后置处理和清理工作 */
let postFlushQueue: QueueSet = new Set()

/** 当前是否正在执行刷新操作 */
let isFlushing = false

/** 是否已安排刷新操作但尚未执行 */
let isFlushPending = false

// =============================
// 微任务调度
// =============================
/**
 * 将回调推迟到下一个微任务执行
 * @param fn 可选的回调函数
 * @returns Promise<void> 在微任务阶段解析的 Promise
 */
export function nextTick(fn?: () => void): Promise<void> {
  return fn ? resolvedPromise.then(fn) : resolvedPromise
}

// =============================
// 内部辅助函数
// =============================
/**
 * 安排刷新操作
 *
 * 如果尚未安排刷新，则通过 nextTick 微任务安排一次刷新
 */
function scheduleFlush(): void {
  if (!isFlushPending) {
    isFlushPending = true
    nextTick(() => flushSync()).then()
  }
}

/**
 * 核心方法：将任务添加到指定队列
 *
 * 处理逻辑：
 * - 如果任务已存在且提供了参数处理器，则合并新旧参数
 * - 否则直接添加新任务或更新任务参数
 * - 添加后触发刷新调度
 *
 * @param queue 目标队列
 * @param job 任务函数
 */
function addJobToQueue<T extends Job>(queue: QueueSet, job: T): void {
  queue.add(job)
  scheduleFlush()
}

/**
 * 执行指定队列中的所有任务
 *
 * 执行策略：
 * - 循环处理队列，直到队列为空
 * - 每次循环获取当前队列快照并清空队列
 * - 执行快照中的任务，允许在执行过程中添加新任务
 * - 这种方式确保在执行过程中新添加的任务会在下一轮循环中处理
 *
 * @param queue 要执行的任务队列
 * @param beforeJob 常规任务执行前处理待切换的结构视图
 */
function flushJobMap(queue: QueueSet, beforeJob?: () => void): void {
  if (queue.size === 0) return

  // 循环处理，确保执行过程中添加的新任务也会被执行
  while (queue.size > 0) {
    // 获取当前队列快照并清空队列
    const jobs = Array.from(queue)
    queue.clear()

    // 执行快照中的任务
    for (const job of jobs) {
      beforeJob?.()
      runJob(job)
    }
    // 如果在执行过程中有新任务加入，它们会在下一轮循环中被处理
  }
}

/**
 * 执行单项任务
 *
 * 一个任务抛出的异常不能阻止其他任务或旧子树的清理。
 *
 * @param job 待执行的任务
 */
function runJob(job: Job): void {
  try {
    job()
  } catch (err) {
    logger.error('[Scheduler] Job execution error:', err)
  }
}

/**
 * 优先更新已有子树的视图
 *
 * 按初始化顺序处理，避免依赖触发顺序让旧子树先读取已失效的属性。
 */
function flushViewJobs(): void {
  while (viewQueue.size > 0) {
    const jobs = [...viewQueue].sort((first, second) => first[1] - second[1])
    viewQueue.clear()
    for (const [job] of jobs) runJob(job)
  }
}

// =============================
// 任务入队方法
// =============================
/**
 * 将任务添加到准备阶段队列
 *
 * @param job 要执行的任务函数
 */
export function queuePreFlushJob(job: Job): void {
  addJobToQueue(preFlushQueue, job)
}

/**
 * 开始一层信号传播
 *
 * 先收集依赖链上的结构更新，再执行同步观察器。
 *
 * @internal
 */
export function beginSignalDispatch(): void {
  signalDispatchDepth++
}

/**
 * 结束一层信号传播
 *
 * 最外层写入返回前，先切换结构，再执行尚未释放的同步观察器。
 *
 * @internal
 */
export function endSignalDispatch(): void {
  if (--signalDispatchDepth === 0) flushJobMap(syncWatchQueue, flushViewJobs)
}

/**
 * 调度同步观察器
 *
 * 在信号传播内收集任务，避免依赖通知顺序导致旧子树访问已失效的属性；
 * 写入返回前仍同步完成，传播之外的调用立即运行。
 *
 * @param job 同步观察任务
 * @internal
 */
export function queueSyncWatchJob(job: Job): void {
  if (signalDispatchDepth > 0) {
    syncWatchQueue.add(job)
  } else {
    job()
  }
}

/**
 * 调度可能替换现有子树的更新
 *
 * 供 runtime-core 调用。子树卸载先于旧子树的监听，普通文本仍用主任务队列。
 *
 * @param job 视图更新任务
 * @param order 视图初始化顺序
 */
export function queueViewJob(job: Job, order: number): void {
  viewQueue.set(job, order)
  scheduleFlush()
}

/**
 * 将任务添加到主任务队列
 * @param job 要执行的任务函数
 */
export function queueJob(job: Job): void {
  addJobToQueue(mainQueue, job)
}

/**
 * 将任务添加到清理阶段队列
 *
 * @param job 要执行的任务函数
 */
export function queuePostFlushJob(job: Job): void {
  addJobToQueue(postFlushQueue, job)
}

// =============================
// 任务移除方法
// =============================
/**
 * 移除任务的模式
 * - 'pre': 仅从准备阶段队列移除
 * - 'main': 仅从主任务队列移除
 * - 'post': 仅从清理阶段队列移除
 * - 'all': 从所有队列移除
 */
export type JobRemovalMode = 'pre' | 'main' | 'post' | 'all'
/**
 * 从指定队列中移除任务
 *
 * @param job 要移除的任务函数
 * @param mode 移除模式
 * @returns {boolean} 如果任务在指定队列中存在并被移除则返回 true，否则返回 false
 */
export function removeJob(job: Job, mode: JobRemovalMode = 'all'): boolean {
  switch (mode) {
    case 'pre':
      return preFlushQueue.delete(job)
    case 'main':
      return mainQueue.delete(job)
    case 'post':
      return postFlushQueue.delete(job)
    case 'all':
    default:
      const removedFromPre = preFlushQueue.delete(job)
      const removedFromView = viewQueue.delete(job)
      const removedFromSync = syncWatchQueue.delete(job)
      const removedFromMain = mainQueue.delete(job)
      const removedFromPost = postFlushQueue.delete(job)
      return (
        removedFromPre || removedFromView || removedFromSync || removedFromMain || removedFromPost
      )
  }
}

// =============================
// 刷新控制方法
// =============================
/**
 * 立即同步执行所有队列中的任务
 *
 * 注意：
 * - 此方法会绕过微任务队列，立即同步执行所有任务
 * - 适用于需要立即看到效果的场景，但可能阻塞主线程
 * - 如果正在刷新中，则跳过执行以避免并发问题
 */
export function flushSync(): void {
  if (isFlushing) return

  isFlushPending = false
  isFlushing = true

  try {
    // 准备任务也可能改变渲染条件，执行下一项前再次处理结构视图。
    flushViewJobs()
    flushJobMap(preFlushQueue, flushViewJobs)
    flushJobMap(mainQueue, flushViewJobs)
    flushViewJobs()
    flushJobMap(postFlushQueue)
  } finally {
    isFlushing = false
  }
}

/**
 * 清空所有队列和状态
 *
 * 警告：此方法会清除所有待执行任务，仅在特定场景（如测试或重置）中使用
 */
export function clearAllJobs(): void {
  preFlushQueue.clear()
  viewQueue.clear()
  syncWatchQueue.clear()
  mainQueue.clear()
  postFlushQueue.clear()
  isFlushPending = false
  isFlushing = false
}
