## [4.1.6](https://github.com/vitarx-lib/core/compare/v4.1.5...v4.1.6) (2026-12-06)


### Bug Fixes

* **runtime-core:** 回滚 v4.1.5 的条件子树调度改动 ([3514a50](https://github.com/vitarx-lib/core/commit/3514a50037b79ee74352182ded673f94c9737160))
## [4.1.5](https://github.com/vitarx-lib/core/compare/v4.1.4...v4.1.5) (2026-12-06)


### Bug Fixes

* **runtime-core:** 修复条件子树卸载时序 ([bf742fa](https://github.com/vitarx-lib/core/commit/bf742fabb527482e3565b0b1f0a94be0288d9b51))
## [4.1.4](https://github.com/vitarx-lib/core/compare/v4.1.3...v4.1.4) (2026-11-22)


### Bug Fixes

* **teleport:** 修复冻结恢复时传送内容挂载和卸载问题 ([f7535f5](https://github.com/vitarx-lib/core/commit/f7535f50df927280ffcf3b656bbcdccfbf4a4e92))
## [4.1.3](https://github.com/vitarx-lib/core/compare/v4.1.2...v4.1.3) (2026-11-14)


### Bug Fixes

* **runtime-core:** 修复缓存视图复用中的 DOM 插入和移除问题 ([bac652d](https://github.com/vitarx-lib/core/commit/bac652d91a2a24b4f1028e6cf5fcf4a53fdbb7fb))
## [4.1.2](https://github.com/vitarx-lib/core/compare/v4.1.1...v4.1.2) (2026-11-07)


### Bug Fixes

* **runtime-core:** 修复组件默认属性及绑定属性解析问题 ([892ce6f](https://github.com/vitarx-lib/core/commit/892ce6f1aa561c8cb02d91d6842fbe75f54303c1))
## [4.1.1](https://github.com/vitarx-lib/core/compare/v4.1.0...v4.1.1) (2026-11-01)


### Bug Fixes

* **runtime-core:** 修复 ModelRef 受控回写去重与 Ref 直传解包缺陷 ([19846bb](https://github.com/vitarx-lib/core/commit/19846bb94a7614c92d15cea3ee4ae9d416eceb6a))
# [4.1.0](https://github.com/vitarx-lib/core/compare/v4.0.9...v4.1.0) (2026-10-07)


### Features

* **responsive:** 新增 syncList 列表数据同步工具 ([86136af](https://github.com/vitarx-lib/core/commit/86136af7bae5f0b5dd9199ac13dd440476c99a22))

## [4.0.9](https://github.com/vitarx-lib/core/compare/v4.0.8...v4.0.9) (2026-10-06)


### Features

* **runtime-core:** 新增 For 组件 dev 模式陈旧引用检测警告 ([1e99181](https://github.com/vitarx-lib/core/commit/1e991819e3c0cfe9820a58190586d1ba99eb1571))

## [4.0.8](https://github.com/vitarx-lib/core/compare/v4.0.7...v4.0.8) (2026-09-30)


### Bug Fixes

* **runtime-core:** 视图 dispose 后置空 hostNode，修复动态复用下列表残留 ([45ab531](https://github.com/vitarx-lib/core/commit/45ab53132dfd0b69aa9c862e2782376f4054a770))


### Features

* **runtime-dom:** 添加 onFocusout 事件支持 ([6de8104](https://github.com/vitarx-lib/core/commit/6de810446db5abc814abb3653c322abebe56876d))

## [4.0.7](https://github.com/vitarx-lib/core/compare/v4.0.6...v4.0.7) (2026-09-05)


### Bug Fixes

* **runtime-dom:** patch styles without replacing cssText ([7553019](https://github.com/vitarx-lib/core/commit/7553019f26be1f49f1b3c1cde11cd5e7a59c44f4))

## [4.0.6](https://github.com/vitarx-lib/core/compare/v4.0.6-alpha.0...v4.0.6) (2026-07-27)


### Features

* **utils:** 新增防抖和节流函数可取消功能 ([9fdb35c](https://github.com/vitarx-lib/core/commit/9fdb35cf45f223020e8ede6afef7f6cbc3d3aed9))

## [4.0.6-alpha.0](https://github.com/vitarx-lib/core/compare/v4.0.5...v4.0.6-alpha.0) (2026-07-26)


### Bug Fixes

* **computed:** 修复计算属性异常时脏标记处理逻辑 ([73d8add](https://github.com/vitarx-lib/core/commit/73d8add33b33c760c4ef016ec5f9605f5f3331de))
* **responsive:** 优化 ValueWatcher getter 异常处理逻辑 ([211f03d](https://github.com/vitarx-lib/core/commit/211f03dbb0d56957e46c7f9fe65c38c414d8a4de))
* **responsive:** 优化依赖值变化处理逻辑 ([6f9e965](https://github.com/vitarx-lib/core/commit/6f9e965684b445b37bd694d8cbcdc2e8bcfbbafd))
* **responsive:** 修复 EffectWatcher 重新执行时资源释放问题 ([f1f08fe](https://github.com/vitarx-lib/core/commit/f1f08feebffea7489da55a4d6219c6c933d36057))
* **responsive:** 捕获trigger中effect的执行错误 ([92c2539](https://github.com/vitarx-lib/core/commit/92c25395e364e05937605fcdb676c78bff441606))
* **runtime-core:** 修复 provide 返回 undefined 的行为 ([ee0c012](https://github.com/vitarx-lib/core/commit/ee0c0129629d4764df6e27af1d078a5246c7498f))
* **runtime-core:** 避免异步加载组件销毁后的内存泄漏 ([b9b0c96](https://github.com/vitarx-lib/core/commit/b9b0c962ba6e01d3d944d42109b16eba5f4531db))
* **scheduler:** 替换错误日志记录方式，提升错误处理能力 ([8babc1a](https://github.com/vitarx-lib/core/commit/8babc1abc90bba6d3900e1e1d40e9a3f6a891344))
* **scope:** 增加对已释放scope的效应添加和运行的错误处理 ([f972210](https://github.com/vitarx-lib/core/commit/f972210f9e92937f97bb9766fae5c2119aa1ce52))
* **style:** 修复包含复杂 CSS 值的样式字符串解析问题 ([4fea809](https://github.com/vitarx-lib/core/commit/4fea809e1ba4c00a0e5dcc6fd6d7efa17f8bfa28))
* **track:** ⚠️ 修复依赖链接复用避免无限循环问题 ([60a5327](https://github.com/vitarx-lib/core/commit/60a5327952682070ebca472e03b471230d23ac53))
* **watcher:** 修复响应式数据源的深度追踪逻辑 ([6ff09c1](https://github.com/vitarx-lib/core/commit/6ff09c177475e033210aee347da53ae8b9b56489))


### Features

* **reactive:** 增强对象响应式支持及边界情况处理 ([5c3f37b](https://github.com/vitarx-lib/core/commit/5c3f37bba270c4bd8dfceb7fcd837b9b8532873d))

## [4.0.5](https://github.com/vitarx-lib/core/compare/v4.0.4...v4.0.5) (2026-07-25)


### Bug Fixes

* **responsive:** 修复hasTrack在untrack中调用时未正常捕获信号访问，并将untrack改名为untracked ([ed9c0b8](https://github.com/vitarx-lib/core/commit/ed9c0b86d8639495a849af699f32b5da2fb51fbf))


### Features

* **core:** 新增并导出 untracked 功能 ([401ebf2](https://github.com/vitarx-lib/core/commit/401ebf2d59764429c522ee735dd6c40e45921ec5))

## [4.0.4](https://github.com/vitarx-lib/core/compare/v4.0.3...v4.0.4) (2026-07-06)


### Bug Fixes

* **runtime-core:** 修复 HMR 组件热更新异常BUG ([9a5f29b](https://github.com/vitarx-lib/core/commit/9a5f29bbf5686c38e2fcd772341e92efc56d0d59))

## [4.0.3](https://github.com/vitarx-lib/core/compare/v4.0.3-alpha.0...v4.0.3) (2026-07-06)


### Bug Fixes

* **runtime-core:** 修复 useRef 的示例代码错误 ([cd78545](https://github.com/vitarx-lib/core/commit/cd78545d8d5b7a29caa5c191fe6fade7f0f7fb9b))
* **runtime-core:** 修复 watch(ModelRef) 无效BUG ([76adace](https://github.com/vitarx-lib/core/commit/76adaceeeeefd1ef50c6ae0e9a96a09c68023e0f))
* **runtime-core:** 修正 ComponentPublicInstance 索引签名类型 ([3fbdd29](https://github.com/vitarx-lib/core/commit/3fbdd29263fe0342a6f3e3afdf865216123bcc86))
* **runtime-core:** 移除热更新判断中的 import.meta.hot 条件 ([ed37d2d](https://github.com/vitarx-lib/core/commit/ed37d2df598c04361487686ae49e7da6d0518485))
* **utils:** 修正 sleep 函数返回类型声明 ([e2688ac](https://github.com/vitarx-lib/core/commit/e2688ac6bde88a49e5f8b1d042074264375c2aaf))

## [4.0.3-alpha.0](https://github.com/vitarx-lib/core/compare/v4.0.2...v4.0.3-alpha.0) (2026-07-03)


### Bug Fixes

* **responsive:** 修正属性访问时的信号追踪调用 ([a1c7b42](https://github.com/vitarx-lib/core/commit/a1c7b42fc7d111548b2a9167a3a25890144df53b))

## [4.0.2](https://github.com/vitarx-lib/core/compare/v4.0.2-alpha.0...v4.0.2) (2026-06-12)


### Bug Fixes

* **runtime-core:** 为 HTML 固有元素属性添加响应式支持包装 ([0ac539a](https://github.com/vitarx-lib/core/commit/0ac539a7094574c9258e31f50e3b14af166f59b8))
* **runtime-core:** 修正VitarxManagedAttributes类型定义的条件判断 ([1717c4e](https://github.com/vitarx-lib/core/commit/1717c4e704a7ff650d7cee3e4d4ab63aef7a569c))

## [4.0.2-alpha.0](https://github.com/vitarx-lib/core/compare/v4.0.1...v4.0.2-alpha.0) (2026-06-11)


### Bug Fixes

* **runtime-core:** 修复元素创建和事件处理类型问题 ([fc74079](https://github.com/vitarx-lib/core/commit/fc740790b550d81dfdfe8a5615daa407d7320dcc))
* **runtime-dom:** 修复querySelector查询到多个元素导致的bug ([a5a68e4](https://github.com/vitarx-lib/core/commit/a5a68e49679891c2db2c88d58d6fdb99c2dc0e84))
* **runtime-ssr:** 修复render中createElement调用参数错误 ([7b94049](https://github.com/vitarx-lib/core/commit/7b94049dccdeb8fe333e343d2f276a0d06dfc8c2))
* **runtime-ssr:** 修正renderToStream函数context参数类型 ([9ee0e1a](https://github.com/vitarx-lib/core/commit/9ee0e1a6493e00a3de9be77c40d0b235036cf369))


### Features

* **renderer:** 支持MathML元素及命名空间继承 ([7f7fed3](https://github.com/vitarx-lib/core/commit/7f7fed3be9c532083d054fcf59a27b94eaed1a43))
* **runtime-dom:** 支持全局属性 role 并优化 class 类型定义 ([77dbb2b](https://github.com/vitarx-lib/core/commit/77dbb2bcd4f4fd8c953c8ca1e370579a7ce616c1))

## [4.0.1](https://github.com/vitarx-lib/core/compare/v4.0.0...v4.0.1) (2026-06-03)


### Bug Fixes

* **runtime-ssr:** 重构客户端水合和激活逻辑，修复片段占位符移位BUG ([c750e1b](https://github.com/vitarx-lib/core/commit/c750e1bb8e8db1ec072ddd7e728c7ac103670816))

# [4.0.0](https://github.com/vitarx-lib/core/compare/v4.0.0-beta.19...v4.0.0) (2026-05-27)


### Bug Fixes

* **runtime-core:** 添加缺失 is prop 的开发环境警告提示 ([1e5031d](https://github.com/vitarx-lib/core/commit/1e5031da7c1ef79eeb59203783c3f50f6fc4137d))

# [4.0.0-beta.19](https://github.com/vitarx-lib/core/compare/v4.0.0-beta.18...v4.0.0-beta.19) (2026-05-22)


### Bug Fixes

* **runtime-dom:** 修正 Teleport 组件注释占位符格式 ([0023043](https://github.com/vitarx-lib/core/commit/0023043058bdf10fe2ff8220a40b91c646fc67a3))


### Features

* **runtime-core:** 支持递归解包多层嵌套 Ref 并响应其变化 ([f10b514](https://github.com/vitarx-lib/core/commit/f10b514e81ed51506fe5191a6d77546365b6d9c9))
* **utils:** 添加假值类型 Falsy 定义 ([dcc384c](https://github.com/vitarx-lib/core/commit/dcc384cacf50280c2f1cdfd18ec25a573f2cd784))

# [4.0.0-beta.18](https://github.com/vitarx-lib/core/compare/v4.0.0-beta.17...v4.0.0-beta.18) (2026-05-10)


### Bug Fixes

* **runtime-core:** 修复开发环境中组件 props 的只读处理 ([c0402ca](https://github.com/vitarx-lib/core/commit/c0402cab10854d43a5ba426061946806c7bb1531))
* **runtime-core:** 移除只读包装避免冗余处理 ([53857e0](https://github.com/vitarx-lib/core/commit/53857e05c8b761ef5cd38ff76dbf6a35c5753955))
* **types:** 修正 class 属性类型并添加类型测试 ([441a548](https://github.com/vitarx-lib/core/commit/441a5487fbfd528836905e29e7ac09e540792c34))


### Features

* **runtime-core:** 优化 useModel 双向绑定的错误处理与类型支持 ([bcc9d2f](https://github.com/vitarx-lib/core/commit/bcc9d2f0dc22f198195eee9d6633f12eaf44516a))
* **runtime-core:** 添加视图响应式停用方法 ([0edeccb](https://github.com/vitarx-lib/core/commit/0edeccbd19e770705fc7e195f1bde1575633db9d))

# [4.0.0-beta.17](https://github.com/vitarx-lib/core/compare/v4.0.0-beta.16...v4.0.0-beta.17) (2026-05-10)


### Bug Fixes

* **runtime-core:** 修复元素属性类型推导异常 ([3c90498](https://github.com/vitarx-lib/core/commit/3c904980fdd3c731dcf09e892be1cb1074872613))

# [4.0.0-beta.16](https://github.com/vitarx-lib/core/compare/v4.0.0-beta.15...v4.0.0-beta.16) (2026-05-07)


### Bug Fixes

* **runtime-core:** 修正动态视图子元素解析方式 ([74b5f90](https://github.com/vitarx-lib/core/commit/74b5f9007ef3ddc2889401b9af4a9c7d3c7fcf4a))


### Features

* **view:** 支持 DynamicView 渲染数组类型数据 ([901313b](https://github.com/vitarx-lib/core/commit/901313b3030a0f4bd83592c90d8b531467436b24))

# [4.0.0-beta.15](https://github.com/vitarx-lib/core/compare/v4.0.0-beta.14...v4.0.0-beta.15) (2026-05-06)


### Bug Fixes

* **runtime-core:** 修复 helpers.ts 中的 isRef 判断逻辑 ([a07d5aa](https://github.com/vitarx-lib/core/commit/a07d5aaa2e851c2a9e90ae30a54b270074fff6b1))
* **runtime-core:** 修复 InstanceRef 类型声明不明确 ([92d6426](https://github.com/vitarx-lib/core/commit/92d6426d48aed17df32ad71dd0c60e93cbf56e89))
* **runtime-core:** 修正子元素解析时的类型断言 ([a2cb822](https://github.com/vitarx-lib/core/commit/a2cb822b39ec4f6fef62500aed616bb9778ae9ee))
* **runtime-dom:** 修复 v-show 指令的 display 样式恢复逻辑 ([79198b8](https://github.com/vitarx-lib/core/commit/79198b891bd0540f12fcf5629567de8d2dea7ffb))
* **scripts:** 修复 TypeScript 校验命令配置 ([7f88f70](https://github.com/vitarx-lib/core/commit/7f88f70f06a7dce3055df4db2b8626cbd7102789))
* **transition:** 优化注释内容 ([b72eb0f](https://github.com/vitarx-lib/core/commit/b72eb0f167b76a94ce890ab54fba81b6f3cad004))
* **types:** 修正组件属性类型声明和泛型约束 ([007fe8f](https://github.com/vitarx-lib/core/commit/007fe8ffbd78f29acbabf11cadb19fbacfc78071))


### Features

* **runtime-core:** 实现 useChildren 和 useFastChild 组件子视图归一化功能 ([afaf0a1](https://github.com/vitarx-lib/core/commit/afaf0a1835fff17186de81aaa435395552e77ad9))
* **runtime-core:** 支持 builder 函数设置 displayName 属性 ([51c2b97](https://github.com/vitarx-lib/core/commit/51c2b979e28649b9ef305c668260b3913d44b36f))
* **runtime-core:** 新增组件函数位置信息参数 ([b1a8404](https://github.com/vitarx-lib/core/commit/b1a84043146c99a9fba841b19dbddcf11adf9665))
* **runtime-core:** 添加动态视图的 value 访问器 ([e232d9b](https://github.com/vitarx-lib/core/commit/e232d9bcaa76e2c4e223da99b8c0d5d472fb0d05))

# [4.0.0-beta.14](https://github.com/vitarx-lib/core/compare/v4.0.0-beta.13...v4.0.0-beta.14) (2026-05-02)


### Bug Fixes

* **runtime-core:** 优化 For 组件的 key 计算与重复检测 ([c35d39f](https://github.com/vitarx-lib/core/commit/c35d39f12fe4077db00e2a6f201e419d9494c9c2))
* **runtime-core:** 修正服务端渲染时组件隐藏逻辑 ([4c06815](https://github.com/vitarx-lib/core/commit/4c0681556cc2faac27481b39470ca7d8ab8be8f6))
* **signals:** 修正 ComputedGetter 的参数类型 ([e64fed4](https://github.com/vitarx-lib/core/commit/e64fed4a18fd3807d03efbe13cbaa6f9690e1f9d))


### Features

* **runtime-core:** 新增 useApp API 及相关测试覆盖 ([905fd8c](https://github.com/vitarx-lib/core/commit/905fd8ce4c17ac479cd734eba1b9b197a7064397))
* **utils:** 添加 toArray 工具函数及其测试用例 ([3130fa4](https://github.com/vitarx-lib/core/commit/3130fa42b31c05bf051a3cace9875977617b9394))



# [4.0.0-beta.13](https://github.com/vitarx-lib/core/compare/v4.0.0-beta.12...v4.0.0-beta.13) (2026-04-23)


### Bug Fixes

* **ssr:** 修复 v-html 和 v-text 指令的 SSR 渲染属性残留BUG ([8e8dc9c](https://github.com/vitarx-lib/core/commit/8e8dc9cd8d37d9822a8c49d363c3643f29ed265e))



# [4.0.0-beta.12](https://github.com/vitarx-lib/core/compare/v4.0.0-beta.11...v4.0.0-beta.12) (2026-04-09)


### Bug Fixes

* **runtime-core:** 调整动态视图占位符锚点管理逻辑 ([6fef436](https://github.com/vitarx-lib/core/commit/6fef43692605e37e844873f6b2de61bc7c4c01f4))
* **runtime-dom:** 修复 data 属性赋值方式 ([c807f2c](https://github.com/vitarx-lib/core/commit/c807f2c66e0eebffa13f3d914ddb843b7aeffb3f))
* **runtime-dom:** 修正 Teleport 组件注释内容格式 ([5eb32f4](https://github.com/vitarx-lib/core/commit/5eb32f41263093605911f26d7df141033dcf27c6))


### Features

* **runtime-dom:** 添加 Head 组件用于管理文档头部元素 ([402be6b](https://github.com/vitarx-lib/core/commit/402be6b965b1124212bbdada4850c88470beab04))



# [4.0.0-beta.11](https://github.com/vitarx-lib/core/compare/v4.0.0-beta.10...v4.0.0-beta.11) (2026-03-26)


### Bug Fixes

* **responsive:** 修复只读代理中函数绑定错误 ([e6d9f95](https://github.com/vitarx-lib/core/commit/e6d9f95f3e13c85aa47c134347d36e4b8176d245))
* **responsive:** 修复只读集合方法返回值为代理对象 ([ffa8eee](https://github.com/vitarx-lib/core/commit/ffa8eee7e5629d657e2d2dead5d81d7df239f26c))
* **runtime-core:** 修复 dynamic 视图中的 effect 重置问题 ([594711b](https://github.com/vitarx-lib/core/commit/594711be010370d3a559d3b33cb3defef0761255))
* **runtime-core:** 修复 ViewBuilder 类型参数允许为 null 的问题 ([01bc985](https://github.com/vitarx-lib/core/commit/01bc985c6b4d95ffcf751e565f97f88d6fe5755c))
* **runtime-core:** 修正 Lazy 组件缓存中加载状态的删除时机 ([9a9450a](https://github.com/vitarx-lib/core/commit/9a9450ab9341755ef2053d807b7586d6532cd6aa))


### Features

* **readonly:** 实现集合类型的只读代理及缓存机制 ([517186e](https://github.com/vitarx-lib/core/commit/517186ee655eebbdbd0e5026926363a01ae59a0a))



# [4.0.0-beta.10](https://github.com/vitarx-lib/core/compare/v4.0.0-beta.9...v4.0.0-beta.10) (2026-03-22)


### Bug Fixes

* **lazy:** 移除未使用变量并优化错误日志输出 ([7484c9c](https://github.com/vitarx-lib/core/commit/7484c9ce24595ba6a2428515b05f82df04bd04ef))
* **responsive:** 修复reactive嵌套集合不兼容BUG ([362fb09](https://github.com/vitarx-lib/core/commit/362fb094ec0ea76f972190cc43c35f48cb3da44f))
* **runtime-core:** 优化 provide 函数错误处理逻辑 ([9f4f0c1](https://github.com/vitarx-lib/core/commit/9f4f0c121c513fddf37e183208bf7abb4ef64c6d))
* **runtime-core:** 修复 Freeze 组件中注释视图的字符串转换问题 ([09bc14d](https://github.com/vitarx-lib/core/commit/09bc14db83881997a71909f6c934c226e1753596))
* **runtime-core:** 修复 props 属性有效性检查逻辑 ([bbb79ac](https://github.com/vitarx-lib/core/commit/bbb79ac5e902f459341cae8b8236038ebf6a80f4))
* **runtime-core:** 修复合并特殊属性错误 ([6b8b0e3](https://github.com/vitarx-lib/core/commit/6b8b0e3b0c71329ce6c6989bdde4c0e5221f0e51))
* **runtime-core:** 修复属性值获取逻辑中的空值判断 ([3dee7fd](https://github.com/vitarx-lib/core/commit/3dee7fd6d841546a8b3b64f5cde350ca18e8f01e))
* **runtime-core:** 修改 BindAttributes 类型定义，避免类型校验不通过 ([6361112](https://github.com/vitarx-lib/core/commit/6361112ba9c2edf7e408fb968506bd487fd7b2e0))
* **runtime-dom:** 修复Teleport、Transition等组件未导出问题 ([c6e8c84](https://github.com/vitarx-lib/core/commit/c6e8c846fed57e7e59cef2770914e62f76536804))
* **runtime-dom:** 修正className类型定义 ([2977b6c](https://github.com/vitarx-lib/core/commit/2977b6cb5f8a53f193fe41b1e9034007deaa5141))
* **runtime-ssr:** 修复 class 属性序列化逻辑 ([5743c9b](https://github.com/vitarx-lib/core/commit/5743c9b1bdf55a413623264787fc034210a96048))
* **runtime-ssr:** 修正HTML属性排除逻辑 ([399cff3](https://github.com/vitarx-lib/core/commit/399cff353b020a6fa93ab88cf0599c606131f733))
* **utils:** 修复 delay 函数中任务类型检查 ([5b0b4d5](https://github.com/vitarx-lib/core/commit/5b0b4d5d21576bbfaca549c03fb1608c2c02821e))


### Features

* **Freeze:** 支持通过key使同组件缓存不同实例 ([30c40f2](https://github.com/vitarx-lib/core/commit/30c40f268074b6e69ab67c311b157630a1f601d0))
* **runtime-core:** 支持 Dynamic 组件基于 key 缓存多个实例 ([7a4fd86](https://github.com/vitarx-lib/core/commit/7a4fd860d69ca0e16b84cb9caaf5f23a417a694a))



# [4.0.0-beta.9](https://github.com/vitarx-lib/core/compare/v4.0.0-beta.8...v4.0.0-beta.9) (2026-03-15)


### Bug Fixes

* **runtime-core:** 修复 Dynamic 组件处理 falsy is 值的逻辑 ([6d53c5d](https://github.com/vitarx-lib/core/commit/6d53c5d51d08b1a12c1b6d07ed73e20c23ee4ed5))
* **runtime-core:** 修复 Freeze 组件中 props.is 类型处理 ([5347442](https://github.com/vitarx-lib/core/commit/5347442d1d7486e669f03b4518e2d8865ce7aca9))
* **runtime-core:** 处理onViewSwitch回调中的异常 ([ae65252](https://github.com/vitarx-lib/core/commit/ae65252f4f49b2f6d9e45a45e13a3dc05adb3083))
* **runtime-core:** 规范v-bind属性类型并优化绑定处理 ([706a70e](https://github.com/vitarx-lib/core/commit/706a70e37d37d0b895ac8d96020d2cf736553fb9))


### Features

* **lazy:** 优化懒加载组件实现，添加获取加载器的辅助函数 ([51129de](https://github.com/vitarx-lib/core/commit/51129deaa46565c54c64989aa62f58745240ffbd))
* **lazy:** 添加获取加载中组件的功能 ([f962a0c](https://github.com/vitarx-lib/core/commit/f962a0c7b319c2e876f11439be83394623037762))
* **runtime-dom:** 在 runtime-dom 中添加 v-show 属性支持 ([4fafa9b](https://github.com/vitarx-lib/core/commit/4fafa9b59a3975925f259e3a7f4816958674db74))
* **runtime-dom:** 新增 v-html 和 v-text 指令类型支持 ([6fea116](https://github.com/vitarx-lib/core/commit/6fea116da44f8a01c6923bbc40245d5d568a15fa))



# [4.0.0-beta.8](https://github.com/vitarx-lib/core/compare/v4.0.0-beta.7...v4.0.0-beta.8) (2026-03-14)


### Bug Fixes

* **logger:** 将日志级别由字符串改为数字枚举，修复日志输出级别限制无效问题 ([9087fdb](https://github.com/vitarx-lib/core/commit/9087fdb5337fcfd55b5b8417c90e2afbc5447fce))
* **renderer:** 优化节点插入和替换逻辑避免无父节点错误 ([5d13214](https://github.com/vitarx-lib/core/commit/5d13214a2c768a40aa5210b2adf37f19eacc8d30))
* **runtime-core:** 修复createView函数的类型检查和props处理 ([b26ea55](https://github.com/vitarx-lib/core/commit/b26ea55bd5f3840a3fa9422d492529bba3a67ee7))
* **runtime-core:** 修复Freeze组件中缓存视图的DOM移除顺序问题 ([cb8c971](https://github.com/vitarx-lib/core/commit/cb8c971566240787988383946cd064361f3601c1))
* **runtime-core:** 修复动态视图切换事件重复提交问题 ([173854a](https://github.com/vitarx-lib/core/commit/173854a85e249ee5fe924bac6a48d4f1e2ac57f7))
* **runtime-dom:** 修复 Teleport 组件的激活状态判断和错误提示格式 ([c79cdb4](https://github.com/vitarx-lib/core/commit/c79cdb4008aeb76d099716b773b1062f9d6f5824))
* **transition:** 兼容服务端渲染 ([1741f89](https://github.com/vitarx-lib/core/commit/1741f892cdb6c440963e1e818e6320b2daa3991e))


### Features

* **Freeze:** 重构 Freeze 组件为动态组件缓存方案 ([3f7e269](https://github.com/vitarx-lib/core/commit/3f7e269e62f178bc7b079f7a1cc4911d702acf48))
* **runtime-core:** 增强 Dynamic 组件支持及添加视图缓存功能 ([d8c5a59](https://github.com/vitarx-lib/core/commit/d8c5a59ddca0051d82bf0a0a0909474c849e61cb))
* **runtime-core:** 支持 Dynamic 组件的视图缓存策略 ([1ff3fd7](https://github.com/vitarx-lib/core/commit/1ff3fd767c4c8ca02abcd71568ba9074f58ba4bf))
* **runtime-core:** 改进视图切换事务处理器注册逻辑 ([96568b8](https://github.com/vitarx-lib/core/commit/96568b81d3a0bca96089715a3b1bbc7228b20754))
* **runtime-core:** 添加isComponent类型检查函数 ([0de4f4f](https://github.com/vitarx-lib/core/commit/0de4f4ff2a63f575afd7865c7530e9ffa2e7933f))



# [4.0.0-beta.7](https://github.com/vitarx-lib/core/compare/v4.0.0-beta.6...v4.0.0-beta.7) (2026-03-12)


### Features

* **Lazy:** 增加懒加载组件缓存支持和预加载功能 ([1fa0546](https://github.com/vitarx-lib/core/commit/1fa05466145a7637e7dc6f81a9fbcd9dde66657b))



# [4.0.0-beta.6](https://github.com/vitarx-lib/core/compare/v4.0.0-beta.5...v4.0.0-beta.6) (2026-03-11)


### Bug Fixes

* **responsive:** 修复只读代理中 get 方法的 receiver 使用 ([caf734e](https://github.com/vitarx-lib/core/commit/caf734e2ed59f66ea4a3187a4d8ebe8bed848566))
* **runtime-core:** 修复v-bind处理不支持数组类型的问题 ([ae5294d](https://github.com/vitarx-lib/core/commit/ae5294dfa4e6f85a072691fc7967dd69a4e8d2ee))
* **runtime-core:** 将开发环境中的对象冻结改为只读处理，修复冻结原始对象BUG ([8c6da5e](https://github.com/vitarx-lib/core/commit/8c6da5e43bd35fc9122c5e48e29f1d7da2dba829))


### Features

* **runtime-core:** 支持热模块替换时组件自动解析 ([723fa6d](https://github.com/vitarx-lib/core/commit/723fa6d4eb999e3d39b562808f41f9ed2d9d6bb4))
* **runtime-core:** 新增useInstance，useView别名，支持allowEmpty参数，优化开发体验 ([570fcee](https://github.com/vitarx-lib/core/commit/570fcee666215cc80df5ae1ba71ffc304627e05c))
* **watcher:** 添加 watchPostEffect 和 watchSyncEffect 函数 ([c40f70c](https://github.com/vitarx-lib/core/commit/c40f70c33e4375ade74998a67570c8fe8a20e780))



# [4.0.0-beta.5](https://github.com/vitarx-lib/core/compare/v4.0.0-beta.4...v4.0.0-beta.5) (2026-03-10)


### Bug Fixes

* **runtime-core:** 修复Dynamic.ts中属性描述符配置 ([5b1ca84](https://github.com/vitarx-lib/core/commit/5b1ca844717bd8979314e2d8ad4962190325ad13))
* **runtime-core:** 修复开发环境中组件属性冻结逻辑 ([58d0cd9](https://github.com/vitarx-lib/core/commit/58d0cd966db4e67ee9915478dc8815ca7122cbeb))
* **runtime-core:** 修正v-bind属性处理和props冻结逻辑 ([91ca0b0](https://github.com/vitarx-lib/core/commit/91ca0b0fe74f34d4ba4ba9d8288341ca7649e00b))
* **runtime-core:** 绑定插件对象的install方法 ([88ba96d](https://github.com/vitarx-lib/core/commit/88ba96d712e60045a7e0dbbdc136c25267536711))
* **runtime-dom:** 修复属性移除逻辑处理 ([e686d40](https://github.com/vitarx-lib/core/commit/e686d40036e7b58ba5626e58d03b98bda37af485))
* **runtime-dom:** 修复布尔属性赋值逻辑 ([014a6cb](https://github.com/vitarx-lib/core/commit/014a6cbf9fd734713d5958f191e4cf5da96f02cc))



# [4.0.0-beta.4](https://github.com/vitarx-lib/core/compare/v4.0.0-beta.3...v4.0.0-beta.4) (2026-03-06)


### Bug Fixes

* **types:** 修复 Reactive、ShallowReactive 等核心类型未导出问题 ([113096b](https://github.com/vitarx-lib/core/commit/113096b7b88696dfa6eec86db1d284fe6200da8d))



# [4.0.0-beta.3](https://github.com/vitarx-lib/core/compare/v4.0.0-beta.2...v4.0.0-beta.3) (2026-03-05)


### Bug Fixes

* **build:** 修复测试环境下被误判为SSR环境 ([831f224](https://github.com/vitarx-lib/core/commit/831f22482b4f3a7b714343bd68b8b8f9ebbd5960))



# [4.0.0-beta.2](https://github.com/vitarx-lib/core/compare/v4.0.0-beta.1...v4.0.0-beta.2) (2026-03-05)


### Bug Fixes

* **build:** 统一 CommonJS 文件扩展名为 .cjs ([446eeb3](https://github.com/vitarx-lib/core/commit/446eeb32327c946b1c3328b95f289fa0ab7ff440))
* **dynamic:** 优化视图初始化与更新逻辑并增强类型警告 ([8ba372c](https://github.com/vitarx-lib/core/commit/8ba372c6d21106e972b8342b34db3dc9e1902aaf))
* **runtime:** 修复创建App时渲染器初始化逻辑 ([b39dc5a](https://github.com/vitarx-lib/core/commit/b39dc5a9375d7602bf7fdb38542488719354e908))



# [4.0.0-beta.1](https://github.com/vitarx-lib/core/compare/v4.0.0-beta.0...v4.0.0-beta.1) (2026-03-02)


### Bug Fixes

* **reactive:** 修复isNestingObject判断逻辑 ([db84a1b](https://github.com/vitarx-lib/core/commit/db84a1b4aadce8798ec452154369386d12b0edeb))
* **reactive:** 在开发环境中增加响应式目标校验 ([798fb4b](https://github.com/vitarx-lib/core/commit/798fb4b44c22e55ea88bf9f7319140c106da86bc))
* **runtime-core:** 修复 For 组件中节点复用逻辑 ([ac8b4f7](https://github.com/vitarx-lib/core/commit/ac8b4f7de7cd9bd8089d5a011d78337dc2178b47))
* **runtime-core:** 修复视图状态管理和错误信息问题 ([c8a97f4](https://github.com/vitarx-lib/core/commit/c8a97f43306dba59e4a3de78a0318858f74eacbf))
* **runtime-core:** 修正 key 函数示例中的参数用法错误 ([aa19851](https://github.com/vitarx-lib/core/commit/aa198517ae25e23cd22bd9988d78fd5ae9de5e23))
* **runtime-dom:** 修复 TransitionGroup 组件的动画处理 ([2d0f53d](https://github.com/vitarx-lib/core/commit/2d0f53d7b2743aa29fea638a933e40c62a3686a7))
* **signal:** 修复信号跟踪状态判断逻辑 ([14c6420](https://github.com/vitarx-lib/core/commit/14c6420c2e51ace589b26c9b792fc90f775762b1))
* **utils:** 修正日志源代码位置信息格式 ([df459bd](https://github.com/vitarx-lib/core/commit/df459bd1b992fc5496956e4498c79490c4a7afdf))


### Features

* **singal:** 新增 `untrack` api，允许在执行函数时临时停止依赖跟踪 ([8401bba](https://github.com/vitarx-lib/core/commit/8401bbac08c1b76023a0b8284453ed9fd07623ed))



# [4.0.0-beta.0](https://github.com/vitarx-lib/core/compare/v4.0.0-alpha.5...v4.0.0-beta.0) (2026-02-28)


### Bug Fixes

* **hmr:** 修复当前视图实例声明方式并完善测试用例 ([a2c0aec](https://github.com/vitarx-lib/core/commit/a2c0aecddc1d9e82c45539caa161105d5d31ad78))
* **release:** 改进版本选择交互体验 ([3c85ad8](https://github.com/vitarx-lib/core/commit/3c85ad8ae8a8cd0986badcd3c085c385929f25b0))
* **release:** 改进版本选择交互体验 ([b0a7e40](https://github.com/vitarx-lib/core/commit/b0a7e40354ba534f3962bab668bc93118f3587f0))
* **runtime-core:** 修复 For 组件 props 验证参数 ([6a7fdb4](https://github.com/vitarx-lib/core/commit/6a7fdb47fc94f9082ef33d92f72a325696c179ed))
* **scripts:** 优化发布脚本的构建交互和包变化判断 ([12b164d](https://github.com/vitarx-lib/core/commit/12b164d534f48a30206c6905ab5f4303bbc8af1a))
* **vite-plugin:** 修复AST转换中babel模块兼容性问题 ([53ba449](https://github.com/vitarx-lib/core/commit/53ba44930e806c7527e73ca19b6ed45752efa3a9))
* **vite-plugin:** 处理箭头函数表达式体的 HMR 注入问题 ([0aabb7d](https://github.com/vitarx-lib/core/commit/0aabb7db29435c648ae26e87c7fa1fa563bdccc3))


### Features

* **vite-plugin:** 添加 IfBlock、Switch 和 Match 编译宏组件类型支持 ([cc06fb3](https://github.com/vitarx-lib/core/commit/cc06fb38c6d584c232a14cb4b7608a8cd66ed42b))



# [4.0.0-alpha.5](https://github.com/vitarx-lib/core/compare/v4.0.0-alpha.4...v4.0.0-alpha.5) (2026-02-27)


### Bug Fixes

* **runtime-dom:** 修复 mount 方法中 container 参数类型校验 ([2908ba5](https://github.com/vitarx-lib/core/commit/2908ba544d7fce5abef157ee3c84bafb0a422758))
* **vite-plugin:** 修正 Switch 组件中 when 条件的引用处理 ([63b15a4](https://github.com/vitarx-lib/core/commit/63b15a4ce57ed53fc133442a760c05e4aeac282a))


### Features

* **vite-plugin:** 优化 children 属性与子元素冲突处理逻辑 ([4e41b30](https://github.com/vitarx-lib/core/commit/4e41b30208c755355ab2d85ef1416d3355424ef2))
* **vite-plugin:** 添加编译宏组件的全局类型声明 ([1b9f424](https://github.com/vitarx-lib/core/commit/1b9f424c26453340fb90796c901bc00022f3ce07))



# [4.0.0-alpha.4](https://github.com/vitarx-lib/core/compare/v4.0.0-alpha.3...v4.0.0-alpha.4) (2026-02-26)



# [4.0.0-alpha.3](https://github.com/vitarx-lib/core/compare/v4.0.0-alpha.2...v4.0.0-alpha.3) (2026-02-26)


### Bug Fixes

* **build:** 添加跳过构建选项以优化构建流程 ([3192290](https://github.com/vitarx-lib/core/commit/3192290bc085bab2d3ba0c5d5fd8c5c6bb46b647))
* **computed:** 修复立即计算的初始化注释错误 ([1f619a1](https://github.com/vitarx-lib/core/commit/1f619a12ab90dfbd5ef221d388d879f51e9d1848))
* **config:** 修复vitest配置中的全局变量定义 ([817b3ab](https://github.com/vitarx-lib/core/commit/817b3abaa6be134754803afc33fe0e59456e7e74))
* **config:** 修复版本定义的键名错误 ([6f4f97d](https://github.com/vitarx-lib/core/commit/6f4f97d979ee4c5bb27a2da8a6fb20fff247bb7c))
* **context:** 修复异步上下文方法未正确等待异步任务 ([9498f58](https://github.com/vitarx-lib/core/commit/9498f587eb6ecbebb488dbda3430fb26770be150))
* **core:** 优化作用域和信号收集的活动状态恢复 ([793d9f9](https://github.com/vitarx-lib/core/commit/793d9f9e730b4ab2eb77fb386aafd12e99ade090))
* **effect:** 修复 dispose 方法中作用域链表移除顺序问题 ([e3c3e52](https://github.com/vitarx-lib/core/commit/e3c3e527ea03cf61c69b6a2b81ac1186e2983ea4))
* **effect:** 修复 Effect 类构造函数的访问权限 ([d2d0808](https://github.com/vitarx-lib/core/commit/d2d08087bddc8530132c803317e4627d82e262e5))
* **For:** 验证 key 类型并警告缺失 key 的风险 ([ca37680](https://github.com/vitarx-lib/core/commit/ca376805cf258acfaa96d774dcd672e2b011e850))
* **logger:** 修复日志消息空格格式问题 ([7107c91](https://github.com/vitarx-lib/core/commit/7107c91ee6cc1fe3eaff809eacc260519e43a62c))
* **observer:** 修复Watcher在非激活状态时运行副作用的问题 ([61049bb](https://github.com/vitarx-lib/core/commit/61049bbc2c199de54060e62f570ca9a2fa5b9bf2))
* **ref:** 修正响应式引用类型定义 ([40c7ed0](https://github.com/vitarx-lib/core/commit/40c7ed06a9a1e28a34a1b171085d81a6e37bea5c))
* **release:** 优化版本发布脚本的版本检查逻辑 ([73de1ab](https://github.com/vitarx-lib/core/commit/73de1ab71825ebc8a40b7719a50290e3c06c0a19))
* **renderer:** 修复片段节点中子节点插入逻辑 ([49ce524](https://github.com/vitarx-lib/core/commit/49ce524ddb2b93a62c2ff8a67c30c7651f764870))
* **renderer:** 修正文档片段注释类型名称 ([d4af90b](https://github.com/vitarx-lib/core/commit/d4af90bece8e80dbac212e022697bec5082f628e))
* **responsive:** 优化 getter 依赖变化比较描述 ([2649443](https://github.com/vitarx-lib/core/commit/26494436aa764320879bc4258e8d108ba466253d))
* **responsive:** 优化信号依赖收集和 watcher 绑定逻辑，修复收集过程中触发回调问题 ([5b643ae](https://github.com/vitarx-lib/core/commit/5b643aefb526608c83b0f7e4945311adc3375561))
* **responsive:** 优化对象属性代理的信号跟踪和触发逻辑 ([c4aab98](https://github.com/vitarx-lib/core/commit/c4aab98f5dbb524fc606151bb86e4f65dad99fe7))
* **responsive:** 修复 reactive object 中值设置的无效比较 ([734b6af](https://github.com/vitarx-lib/core/commit/734b6af4dfc9441b5260f5bb06491264a8754018))
* **responsive:** 修复 ref property 初始化时的类型校验 ([27fceb1](https://github.com/vitarx-lib/core/commit/27fceb14eca218a24cc6f9ad2d765bcfbcf13b88))
* **responsive:** 修复 RefSignal 的 getter 访问方式 ([f9ca2c2](https://github.com/vitarx-lib/core/commit/f9ca2c2b195a0aaf1415515e475d10325e0c247d))
* **responsive:** 修复 ValueWatcher 中 collectSignal 返回值问题 ([dcaedbb](https://github.com/vitarx-lib/core/commit/dcaedbbb676ac234bfa4f81d6e9a11be12957782))
* **responsive:** 修复tsconfig文件中类型声明的包含路径 ([d95029a](https://github.com/vitarx-lib/core/commit/d95029aa1cd3245794d6761b46bda84cd8f5e633))
* **responsive:** 修复Watcher资源释放的内存泄漏问题 ([2367ca1](https://github.com/vitarx-lib/core/commit/2367ca15a913662fa8b0d12a00e1fc7a2ee1b769))
* **responsive:** 修复一次性监听回调的异常处理问题 ([e659658](https://github.com/vitarx-lib/core/commit/e6596587e198e646d7b8aa4d687998262a1e036a))
* **responsive:** 修复依赖收集时触发追踪的问题 ([a9fe0a5](https://github.com/vitarx-lib/core/commit/a9fe0a5819fc89be8c6ab933b78be8eda78bb831))
* **responsive:** 修复对象信号触发类型错误 ([575a91b](https://github.com/vitarx-lib/core/commit/575a91b93f807a7d26d7c93bed8880b054de4ec7))
* **responsive:** 修复比较值与回调执行逻辑 ([68ad974](https://github.com/vitarx-lib/core/commit/68ad974e06460b628bb7f9b71ba6633a85b7e728))
* **responsive:** 修复浅引用信号值更新触发顺序 ([77aef71](https://github.com/vitarx-lib/core/commit/77aef71d4138fcf6e32bcf9b189d5f6dd154d99f))
* **responsive:** 修复链表dispose时回调触发顺序问题 ([da4038d](https://github.com/vitarx-lib/core/commit/da4038dae0383a1696133f44b92998ac12366f83))
* **responsive:** 修复默认导入路径指向错误 ([64fb8a4](https://github.com/vitarx-lib/core/commit/64fb8a4ecc3fd712172fd63ff25b6fd398cfdbc8))
* **responsive:** 修改 EffectScope 上下文符号标识 ([24361e2](https://github.com/vitarx-lib/core/commit/24361e2e8e8ded07d0fdb2b38c1e861ce32f1ca2))
* **responsive:** 修改代理对象类型为 Reactive ([bc42d1a](https://github.com/vitarx-lib/core/commit/bc42d1a56a37f86ecf98a1413d5537fc592c01cb))
* **responsive:** 修改只读引用警告信息 ([b252ba1](https://github.com/vitarx-lib/core/commit/b252ba158fe61814f908c9213863ff8b985d4369))
* **responsive:** 修正 package.json 中的模块路径 ([4fc7893](https://github.com/vitarx-lib/core/commit/4fc7893fb26a2b57ddab1288477e8856aee65d3e))
* **responsive:** 修正 ReactiveWatcher 运行方法调用 ([1a805ea](https://github.com/vitarx-lib/core/commit/1a805eafa4484a10b9d266f06a946621949e4500))
* **responsive:** 修正 readonly 模块中 DeepReadonly 导入路径 ([bb559bd](https://github.com/vitarx-lib/core/commit/bb559bd97d977b9c27d6ca29b1ea84d07fdb6dce))
* **responsive:** 修正 readSignal 函数的返回类型声明 ([d3a9ce4](https://github.com/vitarx-lib/core/commit/d3a9ce40fcf1ad784dcca39043c25bb408e90782))
* **responsive:** 修正 resume 状态检查逻辑 ([8c090f8](https://github.com/vitarx-lib/core/commit/8c090f83bb6a95342443efc71fd619025e594851))
* **responsive:** 修正 SignalWatcher 中的初始值读取 ([2903b65](https://github.com/vitarx-lib/core/commit/2903b658640c198f45ce9615416390a6430ee3d2))
* **responsive:** 修正 toRef 函数的类型定义 ([f2a8840](https://github.com/vitarx-lib/core/commit/f2a8840dbfce8b8dba81f51a582c8c9953b64fd4))
* **responsive:** 修正 unwrap.ts 中 unref 函数参数类型 ([c0c1d73](https://github.com/vitarx-lib/core/commit/c0c1d7317b494c6dc2e48e48c644448de1706799))
* **responsive:** 修正 ValueWatcher 构造函数参数类型 ([8429df9](https://github.com/vitarx-lib/core/commit/8429df9507f35dea4c64d6892a3549e465eabf68))
* **responsive:** 修正 watcher 调度逻辑和导入路径 ([6ef4858](https://github.com/vitarx-lib/core/commit/6ef4858ba1cda647e8a8ab86b43459a036d2f910))
* **responsive:** 修正ComputedGetter泛型参数类型定义 ([b48c5c7](https://github.com/vitarx-lib/core/commit/b48c5c7deb81538ec8cc081290f075944353cd5a))
* **responsive:** 修正依赖变化比较函数描述 ([c984c11](https://github.com/vitarx-lib/core/commit/c984c11306818fb65f1871a1a35550e23b962a63))
* **responsive:** 修正响应式依赖调度调用 ([e766206](https://github.com/vitarx-lib/core/commit/e766206c524249afe6ff3b67f87fb7a3a74d4d1b))
* **responsive:** 修正暂停状态判断逻辑 ([b561e82](https://github.com/vitarx-lib/core/commit/b561e82bd3e8e39260fc25ce9003384868891099))
* **responsive:** 修正示例代码中的类型注释错误 ([c21376e](https://github.com/vitarx-lib/core/commit/c21376ef56ee64a5c54da66a7f00c0e32d9eeafe))
* **responsive:** 调整导出顺序和导出类型声明 ([ae60a3d](https://github.com/vitarx-lib/core/commit/ae60a3dddca87aa41bcfbf535d12af56cfbb8c0e))
* **runtime-core:** 优化 For 组件中无 key 时的警告逻辑 ([6fca816](https://github.com/vitarx-lib/core/commit/6fca81664dc458e3237f8e2cc44d3b914a4709dc))
* **runtime-core:** 优化 Lazy 组件的 delay 和 timeout 默认值处理 ([63e83fa](https://github.com/vitarx-lib/core/commit/63e83faafd3576e6ec7705a4998d16b2c4db6191))
* **runtime-core:** 优化 Switch 视图更新逻辑并支持父组件视图切换接管 ([7b20c45](https://github.com/vitarx-lib/core/commit/7b20c4556b1cab80be44c75a7612631eaf376982))
* **runtime-core:** 优化hostNode访问错误信息格式 ([af815f6](https://github.com/vitarx-lib/core/commit/af815f6ec068cf1a59724ac8d9f76d8af20e3c7d))
* **runtime-core:** 优化指令名称查找提示 ([b22d7ec](https://github.com/vitarx-lib/core/commit/b22d7ec81e69b9fc2a304c186e05c7663f825e75))
* **runtime-core:** 优化指令错误日志格式 ([88f0916](https://github.com/vitarx-lib/core/commit/88f091664c8a63c98b1001b534309979dd743519))
* **runtime-core:** 优化视图初始化和挂载错误信息格式 ([e1c0e11](https://github.com/vitarx-lib/core/commit/e1c0e11d496edda71aba02a136d429667622257e))
* **runtime-core:** 优化组件错误报告逻辑 ([e88d4a6](https://github.com/vitarx-lib/core/commit/e88d4a6849644dd803fa6652f2f0317dc4ee27d4))
* **runtime-core:** 修复 beforeMount 生命周期钩子清理错误 ([0e7ed9a](https://github.com/vitarx-lib/core/commit/0e7ed9a73df21c25ba010d4077447086358f9a2e))
* **runtime-core:** 修复 dynamic 视图提交时未处理取消状态的问题 ([0b63baf](https://github.com/vitarx-lib/core/commit/0b63baf62e58ae83bf9704f6789bad76f244072b))
* **runtime-core:** 修复 effect 执行及依赖追踪逻辑 ([9c2297d](https://github.com/vitarx-lib/core/commit/9c2297df50a5d61c6607059ac59f77c274d94ba9))
* **runtime-core:** 修复 effect 状态更新逻辑错误 ([6617e32](https://github.com/vitarx-lib/core/commit/6617e321159967fa04da8ebe4486addc56cb89bb))
* **runtime-core:** 修复 For 组件中 moveDOM 的错误调用 ([7fbb0dd](https://github.com/vitarx-lib/core/commit/7fbb0ddfee7aa791072e8b88d41807e051b82899))
* **runtime-core:** 修复 For 组件中的重复键警告和生命周期钩子调用 ([6895bcc](https://github.com/vitarx-lib/core/commit/6895bcc950b94cd9714cc94e18c876f992f306b3))
* **runtime-core:** 修复 For 组件视图初始化判断逻辑 ([2a2e66a](https://github.com/vitarx-lib/core/commit/2a2e66ad6f98b62c0341b215cb9d8a20d550f087))
* **runtime-core:** 修复 For 组件视图激活状态同步逻辑 ([c295bdf](https://github.com/vitarx-lib/core/commit/c295bdf82fb10ae83f4c9ad8dd120dec6f07564b))
* **runtime-core:** 修复 Fragment 创建时类型转换问题 ([501a47f](https://github.com/vitarx-lib/core/commit/501a47febc5cac841c7f244697596c8e2d63b364))
* **runtime-core:** 修复 fragment 销毁时 hostNode 未清空问题 ([d4f7a4a](https://github.com/vitarx-lib/core/commit/d4f7a4a43cbe72f386285d46adc28b9fcdad39ff))
* **runtime-core:** 修复 Fragment 销毁时节点未移除问题 ([1a99507](https://github.com/vitarx-lib/core/commit/1a99507a254189c7bcf8b4d4f9ae246329985fa6))
* **runtime-core:** 修复 Freeze 组件中缓存视图节点操作错误 ([51f0a77](https://github.com/vitarx-lib/core/commit/51f0a7719a4e40546a1d56017c425834560d4a42))
* **runtime-core:** 修复 HostElement 类型索引签名 ([65704b7](https://github.com/vitarx-lib/core/commit/65704b70c3f920cb5f9c1dc5fef96b646a98f773))
* **runtime-core:** 修复 hostNode 移除遗漏问题 ([fe1a07c](https://github.com/vitarx-lib/core/commit/fe1a07cea5c05aa85cfdbb5faee8a83b8431b5cc))
* **runtime-core:** 修复 Lazy 组件的属性合并逻辑 ([90df7fc](https://github.com/vitarx-lib/core/commit/90df7fcae916a22e7ec5793188b60e314fe614c6))
* **runtime-core:** 修复 onScopeDispose 调用参数问题 ([26b7044](https://github.com/vitarx-lib/core/commit/26b7044aecb6aae76dede83f6cbfbdf319fbd39f))
* **runtime-core:** 修复 PlainText 组件中 number 类型判断错误 ([5e3b678](https://github.com/vitarx-lib/core/commit/5e3b678e911bb73280eb49a137f9edc0d92d9b54))
* **runtime-core:** 修复 replaceView 视图替换逻辑的异常处理 ([957abb1](https://github.com/vitarx-lib/core/commit/957abb150a5587e8c0774061c55db6eef3931d06))
* **runtime-core:** 修复 show 指令的类型声明和清理逻辑 ([7eb4ade](https://github.com/vitarx-lib/core/commit/7eb4ade4b91afcd91098c1678d9538dc3d183793))
* **runtime-core:** 修复 Suspense 计数器处理逻辑 ([a643333](https://github.com/vitarx-lib/core/commit/a643333e46162fee74208001102f13d2158436a7))
* **runtime-core:** 修复 switch 组件中 effect 变量命名错误 ([f7d44be](https://github.com/vitarx-lib/core/commit/f7d44be6191a8d20cd0b92730d6f326b9034c3bd))
* **runtime-core:** 修复 useModel 中属性变化监听逻辑 ([4ba59f0](https://github.com/vitarx-lib/core/commit/4ba59f0f22d05d5e92020ed7cd9e8d7554750488))
* **runtime-core:** 修复 useModel 双向绑定同步更新问题 ([3a6ee0c](https://github.com/vitarx-lib/core/commit/3a6ee0c32bfcd577fdf03a8b5ba516893b80ea5f))
* **runtime-core:** 修复 version 属性返回值的问题 ([4f89af4](https://github.com/vitarx-lib/core/commit/4f89af4494334073a0a691369367c903de59b53a))
* **runtime-core:** 修复 ViewBuilder 类型泛型默认值 ([836a665](https://github.com/vitarx-lib/core/commit/836a6656f709b57d9d064522d9b0ff1cf1c0f2b7))
* **runtime-core:** 修复 viewEffect 激活状态下的调度逻辑 ([3af0446](https://github.com/vitarx-lib/core/commit/3af0446612f584762001615bcd2772db675f99a1))
* **runtime-core:** 修复 VModelValue 类型定义以支持泛型推断 ([91decaf](https://github.com/vitarx-lib/core/commit/91decaf56c0c1915772b33e702679b662db4a554))
* **runtime-core:** 修复Dynamic.ts中属性不可枚举的问题 ([226e6ca](https://github.com/vitarx-lib/core/commit/226e6ca4a046210a3b54eec1f93055d5094d7426))
* **runtime-core:** 修复For组件中重复键检测传参错误 ([2455d46](https://github.com/vitarx-lib/core/commit/2455d469b0aa76b763ace21d6c27cd34cb1b8e4b))
* **runtime-core:** 修复provide向上查找时的冗余判断 ([9814d2e](https://github.com/vitarx-lib/core/commit/9814d2eed3b2ffed57011537a0901907080b7f88))
* **runtime-core:** 修复svg元素判断的类型断言问题 ([e9a7695](https://github.com/vitarx-lib/core/commit/e9a76955fac4f066a1ab5063c2c0c439d9e0bd88))
* **runtime-core:** 修复tracker中缓存和清理逻辑错误 ([7913d29](https://github.com/vitarx-lib/core/commit/7913d29cc65c1b01170836dfbcfcb03b754a2b4f))
* **runtime-core:** 修复切换视图时缓存视图的初始化问题 ([ce2dd72](https://github.com/vitarx-lib/core/commit/ce2dd7213487526640638ac579095d05f03e0f7d))
* **runtime-core:** 修复列表中移动子视图时的重复添加问题 ([61813e5](https://github.com/vitarx-lib/core/commit/61813e5ff4d9a0d2a7d73c0adc5c732962274bef))
* **runtime-core:** 修复创建视图时未传递位置信息的问题 ([5d267e6](https://github.com/vitarx-lib/core/commit/5d267e6751463c2d2b0f759f568c993efd6d8a95))
* **runtime-core:** 修复副作用停止时状态未重置的问题 ([e761181](https://github.com/vitarx-lib/core/commit/e7611810dcbc933c2a2b1b99041c23114a63e92e))
* **runtime-core:** 修复动态视图创建参数传递问题 ([a0f339d](https://github.com/vitarx-lib/core/commit/a0f339de46863bdecc4b501934e2beed27858792))
* **runtime-core:** 修复动态视图初始化及切换逻辑 ([b562f22](https://github.com/vitarx-lib/core/commit/b562f226eb664f8e76bfa6be83df73f7783681ea))
* **runtime-core:** 修复动态视图初始化条件判断 ([9543467](https://github.com/vitarx-lib/core/commit/954346703a0f2b2f4d34674ea0251179191e4feb))
* **runtime-core:** 修复子视图传递children属性判断逻辑 ([15f5887](https://github.com/vitarx-lib/core/commit/15f58873e5db165f3412c3fbcf99c31513f08519))
* **runtime-core:** 修复执行函数时作用域绑定问题 ([14b1bdb](https://github.com/vitarx-lib/core/commit/14b1bdb2719c8dbfbb513e06b6fd5d83e0ffea3b))
* **runtime-core:** 修复指令名称赋值及调用时异常处理 ([50967eb](https://github.com/vitarx-lib/core/commit/50967eb85c317cd8c7a50ed723cbbc34d95d3997))
* **runtime-core:** 修复指令绑定对象在开发环境被冻结 ([ce9ad35](https://github.com/vitarx-lib/core/commit/ce9ad35d0206c703765eeb347c1d5941f47e7607))
* **runtime-core:** 修复测试环境中渲染器导入路径 ([70348ec](https://github.com/vitarx-lib/core/commit/70348ec5f2f8b4712e88468f2c4ab7cfc0993c4d))
* **runtime-core:** 修复生命周期钩子重复调用问题 ([e7e479c](https://github.com/vitarx-lib/core/commit/e7e479c4bc19a97dc59c602d024f5578cef44a22))
* **runtime-core:** 修复视图初始化与挂载状态校验逻辑 ([0159af3](https://github.com/vitarx-lib/core/commit/0159af3694ad3191ae376241984ffaf75a025528))
* **runtime-core:** 修复视图类型判断函数返回值类型 ([c0d41dd](https://github.com/vitarx-lib/core/commit/c0d41ddde360bb3a5efd062d21101473eae886c9))
* **runtime-core:** 修复视图类型判断条件 ([bb224c9](https://github.com/vitarx-lib/core/commit/bb224c9c6789da3850c17d9f58ccde0bf6668b78))
* **runtime-core:** 修复视图节点引用与挂载方式问题 ([4c60ab9](https://github.com/vitarx-lib/core/commit/4c60ab96a369658d79b068e1e2681ea3cd1962c4))
* **runtime-core:** 修复视图销毁时hostNode未清理问题 ([8f5da07](https://github.com/vitarx-lib/core/commit/8f5da0705acc8e323d83de8dce6a7700d4eee2b1))
* **runtime-core:** 修复组件失败时视图创建方式，避免循环依赖 ([2d5d117](https://github.com/vitarx-lib/core/commit/2d5d11758315a47514220dfbb530bbcdf456b4f2))
* **runtime-core:** 修复组件校验属性时缺少位置信息参数 ([1f3a994](https://github.com/vitarx-lib/core/commit/1f3a99454a21a1f2009c168a7233ee9d21f65934))
* **runtime-core:** 修正 createView 函数中无效类型错误抛出类型 ([ed8e06a](https://github.com/vitarx-lib/core/commit/ed8e06aaae0666e11cfc9154849529fad2220752))
* **runtime-core:** 修正 effects 处置方法调用 ([ad74bb9](https://github.com/vitarx-lib/core/commit/ad74bb9db73159b485dbbd690bed5409794322a4))
* **runtime-core:** 修正 Freeze 组件中视图类型判断逻辑 ([8aebdff](https://github.com/vitarx-lib/core/commit/8aebdffa067fd128469790f80b820500bae83db8))
* **runtime-core:** 修正 HostElementTagMap 中 svg 类型定义 ([b0abb43](https://github.com/vitarx-lib/core/commit/b0abb436b2d3a6d97a925e60fc4f52e71144eddf))
* **runtime-core:** 修正 isSwitchView 类型检查逻辑 ([9506285](https://github.com/vitarx-lib/core/commit/9506285c4f53a937d7a69349f4cb59e83affd826))
* **runtime-core:** 修正 Lazy 组件异步任务取消逻辑 ([3d01bf1](https://github.com/vitarx-lib/core/commit/3d01bf1e790fc18c46402e8ae77f5f18852b1eb6))
* **runtime-core:** 修正 onViewSwitch 警告信息 ([84960df](https://github.com/vitarx-lib/core/commit/84960df11946bddbbadbe7e6c7bfd9299aef4786))
* **runtime-core:** 修正 PlainText 注释内容 ([c89865f](https://github.com/vitarx-lib/core/commit/c89865f719ff4be4d1ba140fb9828f77cb7d6ac2))
* **runtime-core:** 修正 Teleport 组件子元素类型错误提示 ([5602c86](https://github.com/vitarx-lib/core/commit/5602c86167463d7a5ec5bf291bfa2e9c08249e3a))
* **runtime-core:** 修正 useRef 类型引用错误 ([a0be17a](https://github.com/vitarx-lib/core/commit/a0be17a9a615e2f866b0ac61dc675d008612666e))
* **runtime-core:** 修正 viewEffect 返回值描述错误 ([117f978](https://github.com/vitarx-lib/core/commit/117f978df8dac821da15a29cd088070cbe86d0b3))
* **runtime-core:** 修正directive类型注释中的参数名称 ([02e6aff](https://github.com/vitarx-lib/core/commit/02e6aff7e34d5952fad49d3ed424f1b852afe572))
* **runtime-core:** 修正getSSRProps返回类型定义 ([7b565c1](https://github.com/vitarx-lib/core/commit/7b565c13d3046bf70af589cd8e3952269bc55767))
* **runtime-core:** 修正JSXElementAttributes类型推导逻辑 ([7927f1d](https://github.com/vitarx-lib/core/commit/7927f1db740ba0fcd466fafe082c9cc646be1b13))
* **runtime-core:** 修正PlainText中动态视图属性引用 ([ba5812b](https://github.com/vitarx-lib/core/commit/ba5812bf65c296fa5847f6245d8fe601a1ea0ded))
* **runtime-core:** 修正replaceView函数的条件判断逻辑 ([ba2cb53](https://github.com/vitarx-lib/core/commit/ba2cb5355dde0727474d089223a1560ed21951f8))
* **runtime-core:** 修正svg元素的类型定义 ([33204f3](https://github.com/vitarx-lib/core/commit/33204f3a3be99875d82ae22377780135802de16b))
* **runtime-core:** 修正全局错误处理器调用参数格式 ([54c8a8c](https://github.com/vitarx-lib/core/commit/54c8a8cd18d8ac36859a467f3d59759052b3e807))
* **runtime-core:** 修正动态视图状态不匹配错误信息 ([2515a95](https://github.com/vitarx-lib/core/commit/2515a9524535d4e46ca7d5fa5a58bc835dc5b439))
* **runtime-core:** 修正合并函数参数顺序错误 ([02b4dee](https://github.com/vitarx-lib/core/commit/02b4deeb7901cd764a0741ab84d1660bce8a49a4))
* **runtime-core:** 修正属性值获取逻辑中的判断条件 ([16fd384](https://github.com/vitarx-lib/core/commit/16fd38451cba8adaf340bc47cd9d11e50de97756))
* **runtime-core:** 修正挂载时元素未找到的错误信息 ([64db452](https://github.com/vitarx-lib/core/commit/64db45294e02f75e38013e7861de1705ed4527db))
* **runtime-core:** 修正指令映射表注释错误 ([89a3dc4](https://github.com/vitarx-lib/core/commit/89a3dc4f1e40218647125cd67ae008aaac213f60))
* **runtime-core:** 修正指令类型的 SSR 属性返回值类型 ([0929bd0](https://github.com/vitarx-lib/core/commit/0929bd0e15bc16fcdef003b0fe3b8593f0437cab))
* **runtime-core:** 修正未处理异常日志格式 ([3adaa17](https://github.com/vitarx-lib/core/commit/3adaa1753d9a0a85eff9b85abe79dd45bd8d41a9))
* **runtime-core:** 修正注入错误信息提示文字 ([73a3699](https://github.com/vitarx-lib/core/commit/73a369952dea8d3485e40e18d69a46db1b422cb2))
* **runtime-core:** 修正测试配置setup文件路径 ([68a068c](https://github.com/vitarx-lib/core/commit/68a068c1b449b5c6bce70d9fe4bba5099be40a70))
* **runtime-core:** 修正视图切换处理器及示例代码 ([79a213e](https://github.com/vitarx-lib/core/commit/79a213e8bd15ae92497f74d0952f34011adbc96c))
* **runtime-core:** 修正视图初始化状态判断条件 ([d1e8926](https://github.com/vitarx-lib/core/commit/d1e8926c090ac6ae0558dd9ee969bc8820f64154))
* **runtime-core:** 修正视图实例渲染和挂载状态校验逻辑 ([a77044d](https://github.com/vitarx-lib/core/commit/a77044d3f0346f3388f37c5f1bad66b024c8574b))
* **runtime-core:** 修正视图工厂中视图构建判断逻辑 ([418b9c2](https://github.com/vitarx-lib/core/commit/418b9c28957755e7572425bcdb949fa070f1e1fe))
* **runtime-core:** 修正视图激活与停用状态校验错误提示 ([978c5a7](https://github.com/vitarx-lib/core/commit/978c5a749834b38db3a38173ef60dfd23f330bfa))
* **runtime-core:** 修正视图状态初始化错误 ([953e65d](https://github.com/vitarx-lib/core/commit/953e65dadfe2b6565d70d10af375637af4cc9500))
* **runtime-core:** 修正组件名称显示和日志格式问题 ([7392b0e](https://github.com/vitarx-lib/core/commit/7392b0eae54f1f27baa8963859db82b0fa063d66))
* **runtime-core:** 修正钩子回调函数错误提示信息 ([ae58ce6](https://github.com/vitarx-lib/core/commit/ae58ce61e9aaf105110724a8aaa180c532173474))
* **runtime-core:** 允许选择函数返回 null 并支持动态视图定位信息 ([5a61d4a](https://github.com/vitarx-lib/core/commit/5a61d4aaccc6ac59d586d10d85313cfce355a00d))
* **runtime-core:** 删除 For 组件检查中多余的开发环境错误抛出 ([1410887](https://github.com/vitarx-lib/core/commit/141088759170f654d17628ad0b776b44bfbee946))
* **runtime-core:** 取消开发环境中对组件props的冻结 ([179e0f3](https://github.com/vitarx-lib/core/commit/179e0f3a60f0c50997c73265dc946156735a8584))
* **runtime-core:** 增加列表视图子项类型校验 ([8b773b1](https://github.com/vitarx-lib/core/commit/8b773b1715bd940bd94ae85531d61597afaa7afc))
* **runtime-core:** 增加属性设置时的错误捕获与上报 ([e63e781](https://github.com/vitarx-lib/core/commit/e63e7817bb6880d55b323c6f2cc23a0047d43ff0))
* **runtime-core:** 增强For组件重复键警告信息 ([90e4f1c](https://github.com/vitarx-lib/core/commit/90e4f1cfac7bc6af5c205cc0d82511d0154549b7))
* **runtime-core:** 增强组件props校验的错误和警告处理 ([6b3d1a4](https://github.com/vitarx-lib/core/commit/6b3d1a4fc221bd314e6c1283d28eb7c83b1a3fb2))
* **runtime-core:** 处理布尔类型避免重复判断和异常情况 ([95b9229](https://github.com/vitarx-lib/core/commit/95b9229feef1d100575c7e5871683f73432cef6d))
* **runtime-core:** 处理空style和class输入的边界情况 ([15aebbb](https://github.com/vitarx-lib/core/commit/15aebbb3c70e51cf31096e5739f5a4858433efff))
* **runtime-core:** 提示缺少 For 组件的 key 属性 ([e667946](https://github.com/vitarx-lib/core/commit/e667946e080b9c32022b9d68a51b92bee197e9b3))
* **runtime-core:** 改进PlainText文本类型及警告信息 ([d9089be](https://github.com/vitarx-lib/core/commit/d9089be08ca0c2de144085bd01f5493d7baf5408))
* **runtime-core:** 更正 Suspense 组件中 onResolved 的注释描述 ([6e686a4](https://github.com/vitarx-lib/core/commit/6e686a42933959fecf49c6c228cf166868b30692))
* **runtime-core:** 添加view:build错误类型支持 ([07b264e](https://github.com/vitarx-lib/core/commit/07b264ebc0f47033da14df875ccca2db78a133bf))
* **runtime-core:** 添加组件属性校验及调整错误报告逻辑 ([5dc966d](https://github.com/vitarx-lib/core/commit/5dc966d58f43588d999fa05494c6c69fa4bb3996))
* **runtime-core:** 添加组件运行错误捕获与错误来源定义 ([70e9151](https://github.com/vitarx-lib/core/commit/70e9151fd15a595e51491a30294569ac6873a90c))
* **runtime-core:** 移除INTRINSIC_ATTRIBUTES中多余的key属性 ([8e9aa62](https://github.com/vitarx-lib/core/commit/8e9aa6250b5597e5c5d5e04dde60685de29beff3))
* **runtime-core:** 统一组件上下文错误提示信息 ([6084748](https://github.com/vitarx-lib/core/commit/608474802bc156d3fefc813a5e7bf0415779c5f0))
* **runtime-dom:** 优化 show 指令的响应式显示逻辑 ([aa30f3d](https://github.com/vitarx-lib/core/commit/aa30f3d32922722f803375e6461924eb690c6b97))
* **runtime-dom:** 优化html和text指令的更新逻辑 ([bb39da3](https://github.com/vitarx-lib/core/commit/bb39da318b08ed4a9bb94a33613d525bfb11c5a2))
* **runtime-dom:** 修复 HostContainer 接口声明 ([e6cda19](https://github.com/vitarx-lib/core/commit/e6cda19896afb32f7d7e139bc40044192151efcc))
* **runtime-dom:** 修复 HostContainerNode 接口定义错误 ([40b7997](https://github.com/vitarx-lib/core/commit/40b7997bd494420fa1f9a4ff0be3749c3d02dcae))
* **runtime-dom:** 修复 Transition 组件的 css 属性默认值处理 ([a1091e2](https://github.com/vitarx-lib/core/commit/a1091e2e5a75dc25e4eced41d455d2e42511b8c7))
* **runtime-dom:** 修复恢复片段节点时的条件判断 ([2539c2c](https://github.com/vitarx-lib/core/commit/2539c2c3a8cc90de58773ccf2e7b0bbe57631a84))
* **runtime-dom:** 修复插入子节点的错误位置 ([31e820e](https://github.com/vitarx-lib/core/commit/31e820ee4ea87dc4dda59c906c99658b4924da6f))
* **runtime-dom:** 修复片段创建和恢复逻辑兼容ListView ([64dd3ba](https://github.com/vitarx-lib/core/commit/64dd3ba2fd0487f3b20c4aed37770ad7cb49c8fc))
* **runtime-dom:** 修复节点插入重复挂载问题 ([bbe20f8](https://github.com/vitarx-lib/core/commit/bbe20f8c1ff91621b91313d1ca8c2aa5c431b038))
* **runtime-dom:** 修复运行时渲染器与驱动器的重复设置问题 ([ec6be1a](https://github.com/vitarx-lib/core/commit/ec6be1af1243e91e54906fc822384bcb7e037096))
* **runtime-dom:** 修正 package.json 入口文件及 tsconfig 排除配置 ([0e498fd](https://github.com/vitarx-lib/core/commit/0e498fd4028c1bc50492cf56787efdde0162677f))
* **runtime-dom:** 修正 Teleport 组件注释视图显示问题 ([7f40dfb](https://github.com/vitarx-lib/core/commit/7f40dfb126a1924a702c3723ff2b6baa6ab0a9b3))
* **runtime-dom:** 修正 Transition 组件中的生命周期函数调用 ([bf93a0c](https://github.com/vitarx-lib/core/commit/bf93a0c999491e15657af37f54522df3c2eae009))
* **runtime-dom:** 修正 TransitionGroup 组件挂载状态判断 ([6c0ae4a](https://github.com/vitarx-lib/core/commit/6c0ae4ad6a7a84e12f1a376c8e85201bb43a9e68))
* **runtime-dom:** 修正 tsconfig 包含文件配置 ([6292410](https://github.com/vitarx-lib/core/commit/62924104e12af1d03d6d1456eb0dd6cbc94213db))
* **runtime-dom:** 修正TransitionGroup中key属性类型检查 ([e4ad304](https://github.com/vitarx-lib/core/commit/e4ad304f90151a3084c89425a10a7b2c70bd963c))
* **runtime-dom:** 修正插入元素时锚点处理逻辑 ([ffc5797](https://github.com/vitarx-lib/core/commit/ffc5797597564b851969360e4d193002e1a8d1da))
* **runtime-dom:** 移除插入警告信息中的冗余警告标签 ([ffafb21](https://github.com/vitarx-lib/core/commit/ffafb21899580fb0faae40e76c6cb6b3dabba9b0))
* **runtime-ssr:** 修复hydrate函数中容器变量命名错误 ([be28092](https://github.com/vitarx-lib/core/commit/be2809234da943f8394822be689e71025ca15cfd))
* **runtime-ssr:** 修复isSSR函数在非Node环境的判断逻辑 ([624f4ca](https://github.com/vitarx-lib/core/commit/624f4ca4cd761e6ad65fe92da8b20e2fc508ccf4))
* **runtime-ssr:** 修复客户端工具函数的DOM节点获取逻辑 ([1f9e307](https://github.com/vitarx-lib/core/commit/1f9e30793e6e37b0050c2c45f7d61ccff6b1c491))
* **runtime-ssr:** 修复渲染为流的模块导入和运行模式判断 ([27b0e17](https://github.com/vitarx-lib/core/commit/27b0e17a3aceb62c264894b1c9d6a75a854f84b5))
* **runtime-ssr:** 修正 vitest 配置中的 setup 文件路径 ([8209174](https://github.com/vitarx-lib/core/commit/8209174010173fcd6da253d7e646926518301667))
* **runtime-ssr:** 修正测试辅助工具的 SSRContext 导入路径 ([637447e](https://github.com/vitarx-lib/core/commit/637447e2b6607685f7eded57c1b4e885e23981b8))
* **runtime-ssr:** 调整模块入口文件路径并更新tsconfig排除项 ([a848c84](https://github.com/vitarx-lib/core/commit/a848c8466d3e0505d8632a06acbdba0a0dbeb809))
* **runtime-ssr:** 防止浏览器环境中重复设置渲染器 ([502ff5d](https://github.com/vitarx-lib/core/commit/502ff5d554beff7ade3d854bc3724d503ff6494a))
* **scope:** 修复移除effect时检查逻辑 ([00cc105](https://github.com/vitarx-lib/core/commit/00cc1055e85979192ab66753ef89bcb156101e6d))
* **scripts:** 修复 release 脚本中过滤变更包的拼接方式 ([cda0494](https://github.com/vitarx-lib/core/commit/cda0494164cb174f6d5d7ff8696da4a8646ede84))
* **scripts:** 修复生成CHANGELOG时版本范围错误 ([a42edf0](https://github.com/vitarx-lib/core/commit/a42edf0b485c7f14b4a2c070215a502dd67c7f99))
* **scripts:** 处理缺少测试目录时的警告提示 ([649a68a](https://github.com/vitarx-lib/core/commit/649a68a00dc35041c1e0d7dcb155abdc5ce8dbd1))
* **signals:** 修复 computed 脏标记注释格式问题 ([cffa216](https://github.com/vitarx-lib/core/commit/cffa216a225bea1f97d98e92f98dda45c717c684))
* **signal:** 修复 isRef 函数的判断逻辑 ([df8046d](https://github.com/vitarx-lib/core/commit/df8046da915de4de0d3b446fe4944c3ffb8fcac4))
* **signal:** 修复 isRefSignal 导出后的格式问题 ([ec93c42](https://github.com/vitarx-lib/core/commit/ec93c420d18fb2357d0494743714cdcce853dbc6))
* **signal:** 修复 set 操作触发器传递参数问题 ([dec21b3](https://github.com/vitarx-lib/core/commit/dec21b3b13ad6236c3a8535f5d8c86b77571f6f0))
* **signal:** 修复 toRef 函数返回类型及只读 ref 标识 ([a554a8d](https://github.com/vitarx-lib/core/commit/a554a8d58fb710f81f1c8ad7c6136e8d4b876872))
* **signal:** 修复函数式 signal 相关属性命名及类型定义 ([e376fa2](https://github.com/vitarx-lib/core/commit/e376fa216c01da1b76e0b77fb8e8e23279e8829e))
* **signal:** 修正 isRef 函数以支持 RefWrapper 类型判断 ([910cb9c](https://github.com/vitarx-lib/core/commit/910cb9cb7965ac9ee56a1f3b5e98f61d5b1bc93f))
* **signal:** 将核心 Signal 函数由箭头函数改为普通函数，修复arguments.length错误 ([51532ee](https://github.com/vitarx-lib/core/commit/51532ee769a1dc1dce4450ed5712871026559357))
* **teleport:** 修复激活状态判断及日志格式化 ([3e08684](https://github.com/vitarx-lib/core/commit/3e08684f59f0459739e2c3bad4ecfd5a5e7ba4b3))
* **teleport:** 修正Teleport组件props类型及激活逻辑 ([818af9e](https://github.com/vitarx-lib/core/commit/818af9ec826be9151d5f030169cc5a27c65e6705))
* **transition-group:** 修正强制重排调用以确保样式生效 ([11204f6](https://github.com/vitarx-lib/core/commit/11204f660657272ff7c070a5b46608dd88e47af5))
* **TransitionGroup:** 完善 key 属性类型检查及警告提示 ([57c5802](https://github.com/vitarx-lib/core/commit/57c5802a9c1aa058c326c42cab47f554e9db2d2c))
* **transition:** 修复 Transition 组件属性和锚点创建逻辑 ([1915600](https://github.com/vitarx-lib/core/commit/1915600a35a8ee3d13b3174cb2892b00d1dbcd35))
* **transition:** 修复动画开始时取消已有动画的问题 ([133bc90](https://github.com/vitarx-lib/core/commit/133bc904e8d827ebf9e967e858aef0175eb632db))
* **transition:** 修复带连接符名称的css前缀拼接问题 ([bddda3d](https://github.com/vitarx-lib/core/commit/bddda3da841249b737872b90cd43b8038e0a3398))
* **Transition:** 修复过渡组件初始化和挂载逻辑 ([036610a](https://github.com/vitarx-lib/core/commit/036610a38fb9a644ee5f10ea02594b3eedef736a))
* **transition:** 修复过渡组件首次展示触发逻辑 ([21ec0b6](https://github.com/vitarx-lib/core/commit/21ec0b65a1c530ded5973f5d8cc12137f21e3136))
* **transition:** 修正过渡类型默认值并更新相关类型定义 ([8400e73](https://github.com/vitarx-lib/core/commit/8400e73b67d4b2e702031c8f750c654336557392))
* **transition:** 修正非挂载状态的判断逻辑 ([5fb40c9](https://github.com/vitarx-lib/core/commit/5fb40c939fedf0288516f843c396ef4a3501cf1a))
* **transition:** 补充 Transition 组件的返回类型注释 ([e95e300](https://github.com/vitarx-lib/core/commit/e95e300200312a3d0905cbd3d777227afabde068))
* **tsconfig:** 删除多余的global.d.ts引用 ([f7a04c2](https://github.com/vitarx-lib/core/commit/f7a04c2efc27883d13b1ee08ee7deb9538883599))
* **types:** 修复 DeepReadonly 类型中的只读数组定义错误 ([05a7f0d](https://github.com/vitarx-lib/core/commit/05a7f0db2f117ba8c6197995ebe00d15461d0c7d))
* **types:** 修复 DeepReadonly 类型支持特定原始类型 ([ca89c94](https://github.com/vitarx-lib/core/commit/ca89c94c689718e8afff01ff0ec6b252b050d352))
* **types:** 修正 ToRef 类型判断逻辑 ([80057fd](https://github.com/vitarx-lib/core/commit/80057fd783a081f03ce24a4aa07f1e7529efc464))
* **types:** 修正类型导出方式及子元素类型定义 ([88f57b0](https://github.com/vitarx-lib/core/commit/88f57b0774ac2afcd979a1d720565847f6369051))
* **types:** 移除 AnyPrimitive 类型中的 symbol 类型 ([4b103c3](https://github.com/vitarx-lib/core/commit/4b103c389e74ce24a70dc53e80ec9f1dc6f7469b))
* **types:** 移除未使用的 __VERSION__ 声明 ([78c3971](https://github.com/vitarx-lib/core/commit/78c39712ea6134367e02b53d899311634b15b9ea))
* **typings:** 修正 __VERSION__ 声明类型为字符串 ([9fa2dcd](https://github.com/vitarx-lib/core/commit/9fa2dcd604a41d89a77fdb8e01448f8c0fa78059))
* **utils:** 修复 deepMergeObject 使用的对象类型检测 ([c8aab7f](https://github.com/vitarx-lib/core/commit/c8aab7f2e308677580deee0171298b859fe34dd0))
* **utils:** 修复popProperty函数泛型约束 ([a1f66ac](https://github.com/vitarx-lib/core/commit/a1f66ac1531263b42401a6a03734eeebfd570ada))
* **utils:** 修复默认日志配置中的环境变量判断 ([56cd67f](https://github.com/vitarx-lib/core/commit/56cd67f35d9c7ae4f1c720102151a297e85ca88b))
* **utils:** 修正 isFunction 类型定义 ([9894e2e](https://github.com/vitarx-lib/core/commit/9894e2e63904c9273cae6da57a51b2d7b855c848))
* **utils:** 修正 package.json 中的模块入口路径 ([77bf472](https://github.com/vitarx-lib/core/commit/77bf47210b9077afb0def6c6c6edb0e2b9bdfa6a))
* **utils:** 修正deepMergeObject参数错误提示信息 ([b5997db](https://github.com/vitarx-lib/core/commit/b5997db21a35593a44334c9762f30b4c8c1e1048))
* **utils:** 修正日志信息格式中的位置描述 ([af8241f](https://github.com/vitarx-lib/core/commit/af8241f32824cc10a6c778a7a66502d81ec4bb5b))
* **utils:** 修正日志前缀与消息间多余空格 ([3c1b470](https://github.com/vitarx-lib/core/commit/3c1b4701613aacd0015ff52925d714e4bc07d6d2))
* **utils:** 修正日志源信息格式错误 ([7486d98](https://github.com/vitarx-lib/core/commit/7486d98930ca39f751545da307338396d6a118a8))
* **view:** 修复SwitchView错误处理和状态校验问题 ([192801f](https://github.com/vitarx-lib/core/commit/192801ffb84c76ace5c741f40c250e96a3223569))
* **vitarx:** 修正版本号赋值及注释格式 ([304303b](https://github.com/vitarx-lib/core/commit/304303b4d2e7fc3ad7cd4b731eb41aca6984fa97))
* **watcher:** 修复 watcher 实例化时的冗余代码 ([1964f14](https://github.com/vitarx-lib/core/commit/1964f146cb0f04960f6488eced7f3aa5135373bb))
* **watcher:** 修复初始值赋值的同步问题 ([4a26d5e](https://github.com/vitarx-lib/core/commit/4a26d5e0cb0368aa7aed15e4e00287e7e103b4b0))
* **watcher:** 修复暂停状态下任务调度问题 ([2c6e656](https://github.com/vitarx-lib/core/commit/2c6e656de320f9fc3078135e8501a76572a32436))
* **watcher:** 修复构造函数访问权限问题 ([430d1af](https://github.com/vitarx-lib/core/commit/430d1af1d09d6af1ae0dc2080374fa655af2cbb5))
* **watcher:** 导出遗漏的 watchEffect api ([d71be25](https://github.com/vitarx-lib/core/commit/d71be255add7c23f71f66c416631f561b3ce0738))


### Features

* **app:** 优化应用挂载与配置初始化逻辑 ([5fab384](https://github.com/vitarx-lib/core/commit/5fab3848d58519414584c6f707c3018e86726142))
* **app:** 添加应用版本号管理功能 ([ee2e0c5](https://github.com/vitarx-lib/core/commit/ee2e0c58b60e5a14faa82069bd96f9f0614021a6))
* **build:** 支持外部依赖配置以优化打包 ([062f49d](https://github.com/vitarx-lib/core/commit/062f49dd9cbdec9193a0ce2b05badd33b2137afd))
* **config:** 添加 SSR 相关的全局定义变量 ([3eb3bd2](https://github.com/vitarx-lib/core/commit/3eb3bd2204f05050095d968630572b93f7d4e57e))
* **core:** 优化副作用调度支持多种调度模式 ([08328f6](https://github.com/vitarx-lib/core/commit/08328f60b4ed005adeb25ec670f622743539f600))
* **depend:** 实现响应式依赖收集与触发机制 ([edde508](https://github.com/vitarx-lib/core/commit/edde50848cbbf974f62e565aedaf25e2db2a95c9))
* **depend:** 添加isWithSignal和isWithEffect依赖判断函数 ([b472ffc](https://github.com/vitarx-lib/core/commit/b472ffc5d141f7a6f3e3334d3e7aebc3d53f6d98))
* **depend:** 添加开发模式下信号依赖跟踪功能 ([135f9bd](https://github.com/vitarx-lib/core/commit/135f9bdcd2eabc226d45ba1c134999b04b1985df))
* **effect:** 支持副作用自动添加到当前或指定作用域 ([0a79bfb](https://github.com/vitarx-lib/core/commit/0a79bfb0dff88eb7282b9f2d122614f8bb00c712))
* **effect:** 添加异常抛出和处理机制 ([190f9df](https://github.com/vitarx-lib/core/commit/190f9dfb16c8854f714b73378176c0070fc2edd1))
* **env:** 添加 __VERSION__ 常量声明 ([b435c36](https://github.com/vitarx-lib/core/commit/b435c36703a542e42f482ff01939c8e310b9fc87))
* **env:** 添加服务端渲染环境标志 ([24b74c8](https://github.com/vitarx-lib/core/commit/24b74c8cb2963058d2162576f2cdbff12d45bf7e))
* **for:** 实现 For 组件及其子元素差异比较与最小移动策略 ([941b7a1](https://github.com/vitarx-lib/core/commit/941b7a12eafd757febc928bc0b57d94f31a2da20))
* **observer:** 优化 ValueWatcher 实现和依赖收集机制 ([4eb6158](https://github.com/vitarx-lib/core/commit/4eb615874dcd3c5786e7325ada111b7ea0bf23d7))
* **observer:** 实现通用响应式数据观察功能 ([3462b5e](https://github.com/vitarx-lib/core/commit/3462b5e5c8e7c28d096c03a3e46475a359a76a61))
* **observer:** 新增 SignalWatcher 用于监听 Signal 变化 ([4ee375e](https://github.com/vitarx-lib/core/commit/4ee375e064d786dc801fd630f8577037b90b0877))
* **observer:** 添加 ValueWatcher 响应式值观察器类 ([3d55178](https://github.com/vitarx-lib/core/commit/3d5517870edd2236ea3df9966543361e37f3822a))
* **observer:** 添加 watcher 清理机制及执行钩子 ([f97972b](https://github.com/vitarx-lib/core/commit/f97972b3f4f8361027d761aed326b4a85bd2eb47))
* **ref:** 为 Ref 对象添加原始值转换支持 ([3a1723c](https://github.com/vitarx-lib/core/commit/3a1723ce1595d913ba0a1037daab10bd5946601f))
* **release:** 添加发布脚本实现自动化版本发布流程 ([2b050d4](https://github.com/vitarx-lib/core/commit/2b050d4ca18171931c6af852540ad4472f8b4fbd))
* **release:** 添加发布脚本实现自动化版本发布流程 ([1bc03f1](https://github.com/vitarx-lib/core/commit/1bc03f1d2806177801a656c2426f13caa347f0db))
* **responsive:** 增加主队列刷新模式支持 ([e0eaaf7](https://github.com/vitarx-lib/core/commit/e0eaaf7190129f0975486bd3b70ef9b7076023e6))
* **responsive:** 定义 Watcher 相关类型和选项接口 ([b93da7c](https://github.com/vitarx-lib/core/commit/b93da7c0314d088a690eb01ca0cc84bbb8ce1322))
* **responsive:** 实现对象响应式代理处理器 ([ee12940](https://github.com/vitarx-lib/core/commit/ee12940fb9b0e2b4a4049d07608642a9f4da0e02))
* **responsive:** 实现数组类型的响应式代理处理类 ([3ffcfb9](https://github.com/vitarx-lib/core/commit/3ffcfb9f6dcc004a3fa44c9ae1493d872994eea6))
* **responsive:** 实现集合类型的响应式代理处理器 ([bda7518](https://github.com/vitarx-lib/core/commit/bda75180da3cb4862e23aed69012ce2a3809e9c2))
* **responsive:** 导出 ReactiveObject 以支持响应式对象 ([1f7ac5e](https://github.com/vitarx-lib/core/commit/1f7ac5e428e0f262db88eb99ece9c0b814a6fc74))
* **responsive:** 新增 BaseProxyHandler 抽象类实现 ProxyHandler 接口 ([882af50](https://github.com/vitarx-lib/core/commit/882af501cb1ef49f887bdf2757282780f39e0b1c))
* **responsive:** 新增响应式信号接口及相关类型定义 ([6cb90ee](https://github.com/vitarx-lib/core/commit/6cb90eea60778ae796db466191fd560a156d2c2c))
* **responsive:** 添加 CollectionSignal 类型定义 ([a5df789](https://github.com/vitarx-lib/core/commit/a5df78954290305fcae6932ce628b233f3eb76f4))
* **responsive:** 添加 EffectOptions 支持作用域配置 ([f1e0242](https://github.com/vitarx-lib/core/commit/f1e0242b8aca11b8f9062b3dd9d5706a02b01ba6))
* **responsive:** 添加 schedule 方法支持强制重新计算 ([be0ed4f](https://github.com/vitarx-lib/core/commit/be0ed4fae8a5730cbb7fa26832c344a1ddae848e))
* **responsive:** 添加onScopeDispose方法支持作用域销毁回调 ([75b5229](https://github.com/vitarx-lib/core/commit/75b522923af7fe7ab438979fb2eab418bf0a815f))
* **responsive:** 添加响应式信号辅助方法 ([7307977](https://github.com/vitarx-lib/core/commit/7307977a9eb79e5bc2228edb6872ef2e2a5dbc3b))
* **responsive:** 添加响应式观察者及任务调度模块 ([6e9fea0](https://github.com/vitarx-lib/core/commit/6e9fea0dc2d75519ee49cbfab9ec564d9a0db1da))
* **responsive:** 添加对常量模块的导出 ([b7be4ce](https://github.com/vitarx-lib/core/commit/b7be4cef29a9489dbc3b77f76718bab2af5c9638))
* **responsive:** 添加浅层响应式对象创建函数 ([79824a2](https://github.com/vitarx-lib/core/commit/79824a2652189672ee6ab3609b33e8c07ccefe48))
* **responsive:** 添加用于获取包装原始值的符号常量 ([625ffef](https://github.com/vitarx-lib/core/commit/625ffefac8970408b7d0e29290d94899c9374e26))
* **responsive:** 添加类型定义支持响应式调试和观察者 ([61ad726](https://github.com/vitarx-lib/core/commit/61ad726fe355dd051a9416e63101cf65d32d8e98))
* **runtime-core:** 优化 ComponentView 组件视图类设计与实现 ([563d7fd](https://github.com/vitarx-lib/core/commit/563d7fdfb332980ee16c37a8be198e4a1aa1a547))
* **runtime-core:** 优化 For 组件实现并添加重复 key 警告 ([2a69327](https://github.com/vitarx-lib/core/commit/2a6932755eb093f8ecaab135a60739892e18bcdd))
* **runtime-core:** 优化组件挂载流程，确保子组件挂载后调用 mounted 方法 ([d3b130f](https://github.com/vitarx-lib/core/commit/d3b130f1fd843a0f615ecd542e93ac7faacbf5be))
* **runtime-core:** 优化组件挂载生命周期流程 ([743f4f7](https://github.com/vitarx-lib/core/commit/743f4f720f2fd9c0a3066ea79bb60351b05e1517))
* **runtime-core:** 合并默认属性和传入属性 ([8f4645e](https://github.com/vitarx-lib/core/commit/8f4645e4745ca630041c123a2591a75a62b6bd17))
* **runtime-core:** 增强 ListView 类并完善链表操作 ([727a59a](https://github.com/vitarx-lib/core/commit/727a59aed19b008b31a56baf96f43ed6e1e1f2e3))
* **runtime-core:** 增强视图工厂函数及新增视图创建函数 ([3060d80](https://github.com/vitarx-lib/core/commit/3060d8040f91540ea576009bb296d917ae26dd2d))
* **runtime-core:** 完善 For 组件类型定义与增强键值警告 ([f035909](https://github.com/vitarx-lib/core/commit/f0359092d0e92dff8568b14718c3694ba54b0a9c))
* **runtime-core:** 定义组件属性验证函数 ([9b6985b](https://github.com/vitarx-lib/core/commit/9b6985bda01a0c3266443abaa4e4c856f527230d))
* **runtime-core:** 实现 Freeze 组件缓存和复用功能 ([aa665e0](https://github.com/vitarx-lib/core/commit/aa665e0bd6ec44301ef1274eafae4abcb73d2173))
* **runtime-core:** 实现 Suspense 组件支持异步加载占位显示 ([d059fd6](https://github.com/vitarx-lib/core/commit/d059fd61f62294bc4d428ebfd3dd28a52474ac18))
* **runtime-core:** 实现 Teleport 组件以支持跨节点渲染 ([0929b12](https://github.com/vitarx-lib/core/commit/0929b12d09be6e9d0d04f5d871ba65b586ebf155))
* **runtime-core:** 实现只读响应式属性缓存优化 ([bcbaf76](https://github.com/vitarx-lib/core/commit/bcbaf7606327e5883193502452c5f0025661c514))
* **runtime-core:** 实现视图创建与解析核心模块 ([7b83b3b](https://github.com/vitarx-lib/core/commit/7b83b3beb129c3c4f8807d90c2b9f560fa5b4e17))
* **runtime-core:** 实现通用render函数支持组件和视图渲染 ([4760b66](https://github.com/vitarx-lib/core/commit/4760b66cde2177f1cb0f316ae57e1a8742a479ea))
* **runtime-core:** 导出 components 模块 ([23da559](https://github.com/vitarx-lib/core/commit/23da559056ad90f2dc9dafe64571acf9bce2bf1f))
* **runtime-core:** 导出常量模块 ([cd3a2bf](https://github.com/vitarx-lib/core/commit/cd3a2bf6971746c40f87e298d4a6e02da575ec00))
* **runtime-core:** 支持传入未知属性 ([aec8659](https://github.com/vitarx-lib/core/commit/aec86594d67824db1257d2c7bfbae8afebaba80e))
* **runtime-core:** 支持动态视图缓存及memo属性 ([47e93a0](https://github.com/vitarx-lib/core/commit/47e93a00cf0054c5037b243b15324a9d2f83b60b))
* **runtime-core:** 支持扩展平台宿主容器节点类型 ([b1f2c06](https://github.com/vitarx-lib/core/commit/b1f2c06e57252e0daae2040c8b636cc2c1ac3f9f))
* **runtime-core:** 新增 For 组件支持列表循环渲染 ([577a787](https://github.com/vitarx-lib/core/commit/577a787b545f9d8a8fa11fdf0bc6e8090d67125e))
* **runtime-core:** 新增Lazy组件实现惰性加载功能 ([2425044](https://github.com/vitarx-lib/core/commit/24250440e66fe7171e34e0651a6340b527aff338))
* **runtime-core:** 新增通用视图创建工厂函数 h ([eaee33a](https://github.com/vitarx-lib/core/commit/eaee33a1bf5aa75caa12bf010903b67a2864aef9))
* **runtime-core:** 添加 effect 模块的导出 ([30b61dd](https://github.com/vitarx-lib/core/commit/30b61dda6cfb9bc21b524bf970b1419615e04539))
* **runtime-core:** 添加 For 组件实现动态列表渲染 ([9f8400f](https://github.com/vitarx-lib/core/commit/9f8400fc9d7268eaf0ef8c778566f1ea94257719))
* **runtime-core:** 添加 ForView 列表渲染组件实现与说明 ([7458022](https://github.com/vitarx-lib/core/commit/7458022a29c0cfe5e23f53c75777685b8539c903))
* **runtime-core:** 添加 FragmentView 类管理子视图生命周期 ([d293969](https://github.com/vitarx-lib/core/commit/d293969920dea21ba01c17de4c3d7c12a7b6ee81))
* **runtime-core:** 添加 isComponentView 类型检查函数 ([652033e](https://github.com/vitarx-lib/core/commit/652033e9b8edb6b04fca00791e95a0b7b99afb2d))
* **runtime-core:** 添加 isForView 工具函数 ([41d860e](https://github.com/vitarx-lib/core/commit/41d860e2f7010a2de440021cfb572c32b7e5b6e5))
* **runtime-core:** 添加 Suspense 组件入口导出 ([f784669](https://github.com/vitarx-lib/core/commit/f78466946254af1191e793d27caa00f9fb6252cf))
* **runtime-core:** 添加v-if系列条件渲染指令类型定义 ([2957438](https://github.com/vitarx-lib/core/commit/29574385868c50c1f31c04823fbd67728677f648))
* **runtime-core:** 添加列表视图类型并更新视图状态注释 ([ca8acdd](https://github.com/vitarx-lib/core/commit/ca8acdde62d2d15943fc8d2f1a5861948b5be9d2))
* **runtime-core:** 添加合并props功能 ([30bd61b](https://github.com/vitarx-lib/core/commit/30bd61b63245419ff1602831f97c3ec808b27bed))
* **runtime-core:** 添加子元素有效性检查函数 ([2a4c2e7](https://github.com/vitarx-lib/core/commit/2a4c2e7b6eb318a5b47831beb4eb70ebbcd251be))
* **runtime-core:** 添加宿主平台片段节点接口定义 ([85661d0](https://github.com/vitarx-lib/core/commit/85661d0b283edbee2fd0f04b2af89f5fbefc1bc1))
* **runtime-core:** 添加懒加载组件支持 ([ae40fcf](https://github.com/vitarx-lib/core/commit/ae40fcf691da8005309485c2b61851163cd7b4c3))
* **runtime-core:** 添加指令名称属性支持 ([14cfeb7](https://github.com/vitarx-lib/core/commit/14cfeb7336935c6a08a05fd0233e1d876fdd07f4))
* **runtime-core:** 添加检查渲染器实例的辅助函数 ([3871875](https://github.com/vitarx-lib/core/commit/38718750c089bb8fa2a8cd59bd4bef70be196827))
* **runtime-core:** 添加检查节点驱动是否存在的功能 ([a9b9c28](https://github.com/vitarx-lib/core/commit/a9b9c28f8e2436088cab484040c3a30138853019))
* **runtime-core:** 添加渲染上下文支持 ([3d0ba13](https://github.com/vitarx-lib/core/commit/3d0ba13df012b7d7d164c4b55883e0ec62726652))
* **runtime-core:** 添加视图构建辅助函数及完善文档注释 ([31c121a](https://github.com/vitarx-lib/core/commit/31c121ae297819ff9a3cde93bf1b4b570ba7d67b))
* **runtime-core:** 添加视图渲染工具函数 ([3ae7bbd](https://github.com/vitarx-lib/core/commit/3ae7bbd2e3bb5f83068188e20baf991cdb615f7e))
* **runtime-core:** 添加视图移动功能 ([01c96d4](https://github.com/vitarx-lib/core/commit/01c96d43e5e7e1ef6ea6b83d3b0cb77c1030ef28))
* **runtime-core:** 添加组件属性验证支持 ([fb7a8fb](https://github.com/vitarx-lib/core/commit/fb7a8fbc53dae296bca128c6ce82a824851ab51c))
* **runtime-core:** 添加组件生命周期钩子函数及视图切换处理器 ([56332cf](https://github.com/vitarx-lib/core/commit/56332cf36d105f3e6fc5cf62bac5254a062667ec))
* **runtime-core:** 重构视图系统，统一 View 与 VNode 概念 ([e12a1a2](https://github.com/vitarx-lib/core/commit/e12a1a2e3190193241756265f618a7f8cfc4d071))
* **runtime-dom:** 创建工厂函数以初始化应用实例 ([9324e99](https://github.com/vitarx-lib/core/commit/9324e99e8867b21fd9a38da645d5c332ee9ae553))
* **runtime-dom:** 导出 getDuration 函数以便外部使用 ([d91d4c9](https://github.com/vitarx-lib/core/commit/d91d4c9e8e77f82bf6e6d71823fa313e1f3c9c2a))
* **runtime-dom:** 新增 WebApp 以支持字符串选择器挂载 ([ae981a4](https://github.com/vitarx-lib/core/commit/ae981a4c535f2e628733f459ef078c1b417ee053))
* **runtime-dom:** 注册 show、html 和 text 指令 ([39bd769](https://github.com/vitarx-lib/core/commit/39bd769488722b0417c514695f1f0dac2ca87327))
* **runtime-dom:** 添加 v-html 和 v-text 指令及其单元测试 ([16ed92c](https://github.com/vitarx-lib/core/commit/16ed92c50e136da01981dc444ed456118cf3527c))
* **runtime-ssr:** 优化客户端激活和视图渲染逻辑 ([4fbae0c](https://github.com/vitarx-lib/core/commit/4fbae0c3969ba7777829b0ce2ede6ba964b807e8))
* **runtime-ssr:** 添加 SSR 应用的异步水合方法 ([680bf76](https://github.com/vitarx-lib/core/commit/680bf76f3d4dec980c4f42b58666318b1b163fde))
* **signal-collection:** 新增响应式集合代理基础设施 ([75949de](https://github.com/vitarx-lib/core/commit/75949de48d5a03dcc4e1c9cd76a6b3288b827264))
* **signals:** 添加 peek 和 raw 属性用于无跟踪读取值 ([69079fb](https://github.com/vitarx-lib/core/commit/69079fb1b03969d3e2ec7e5bdf348299aab74e95))
* **signal:** 实现响应式 ref 和相关辅助函数 ([c8888f6](https://github.com/vitarx-lib/core/commit/c8888f650acc45be2ea52268dabec93125b1827a))
* **signal:** 新增 markNonSignal 用于标记非响应式对象 ([de40020](https://github.com/vitarx-lib/core/commit/de40020315deb7f8628a9e0735ed69eb327a92a6))
* **signal:** 新增响应式信号类型定义与工具类型 ([580e433](https://github.com/vitarx-lib/core/commit/580e4332a3992f9fc956c4f4fcc8ca1e4c860826))
* **signal:** 新增计算属性功能模块 ([0636094](https://github.com/vitarx-lib/core/commit/063609412b78b8ee5dcb3440d205552d42e16d05))
* **signal:** 添加依赖收集与跟踪机制 ([700156c](https://github.com/vitarx-lib/core/commit/700156c2ceba7e87eeffcb74534537a7b2c26070))
* **signal:** 添加信号跟踪检测API并完善相关测试 ([ef7b9f5](https://github.com/vitarx-lib/core/commit/ef7b9f5a99e9b3dd0d406f296557cc648f0e56e1))
* **signal:** 添加函数信号类型判断功能 ([01ac36b](https://github.com/vitarx-lib/core/commit/01ac36b8ee28467035ec06f2c64a55a1fb8901f4))
* **signal:** 添加获取信号值类型辅助工具 ([d9e8b1b](https://github.com/vitarx-lib/core/commit/d9e8b1bd1c90251119e7046589e8e93517f8c783))
* **signal:** 重构并扩展函数式 Signal 的创建函数 ([7321a63](https://github.com/vitarx-lib/core/commit/7321a6328e6f341d543100886f41715b8f8e5e7f))
* **ssr:** 优化 SSR 应用挂载及水合逻辑 ([036db58](https://github.com/vitarx-lib/core/commit/036db58fe405ba0c3996b51da44377b4d9f4b492))
* **Suspense:** 优化异步加载组件切换逻辑并添加单元测试和文档 ([8f1347e](https://github.com/vitarx-lib/core/commit/8f1347e37158419cfec5552d6a1266b4e134795d))
* **teleport:** 实现 Teleport 组件及相关单元测试和文档 ([f34bed6](https://github.com/vitarx-lib/core/commit/f34bed6d9c90985aa458815b49f83ae3065e9e16))
* **TransitionGroup:** 完善组件注释及移动动画实现细节 ([a323cc4](https://github.com/vitarx-lib/core/commit/a323cc409565ba0fbc3f47a2255a0f5de2742f46))
* **Transition:** 实现 Transition 组件及其类型和工具函数 ([11cbcec](https://github.com/vitarx-lib/core/commit/11cbcec7b74a44aa19fe60b27a5488ed8d2338ad))
* **transition:** 添加 TransitionGroup 组件支持元素组过渡动画 ([6b4e11f](https://github.com/vitarx-lib/core/commit/6b4e11f4ab5e3dd804085e3f79f829a87f48186e))
* **types:** 增加 RawValue 类型支持并更新 Reactive 与 Readonly 类型 ([9ce112e](https://github.com/vitarx-lib/core/commit/9ce112e3c8c01e9df3673c5effdfa16c17fab0f3))
* **utils:** 添加 hasOwnProperty 方法判断对象属性 ([d3dda70](https://github.com/vitarx-lib/core/commit/d3dda70645ba6e4a0f5d751bf21392980a535b79))
* **utils:** 添加日志自定义处理器及消息格式化功能 ([6842eac](https://github.com/vitarx-lib/core/commit/6842eac19599e908d16f85d3b399b801cd6aed47))
* **utils:** 添加获取调用栈字符串的工具函数 ([142da50](https://github.com/vitarx-lib/core/commit/142da509bd5f2ff5fbb7918f403780c74f47305b))
* **vitarx:** 注入并导出运行时版本信息 ([3ede737](https://github.com/vitarx-lib/core/commit/3ede73776e96690c2fb29fdaa02d4afd3b3f0b34))
* **vite-plugin:** 优化 ref 变量处理逻辑，支持别名和 toRefs 解构识别 ([f408fda](https://github.com/vitarx-lib/core/commit/f408fda9df156127ce710580c81899d37d8f15aa))
* **vite-plugin:** 初始化vite-plugin包并添加基础配置 ([b8ced82](https://github.com/vitarx-lib/core/commit/b8ced820a2d2a506e6bed78576fbe4bcb83dffe8))
* **vite-plugin:** 完善 JSX/TSX 转换及支持 HMR 功能 ([80ea7a4](https://github.com/vitarx-lib/core/commit/80ea7a4fb470450c4ff0d9838cd4ad42d27a52ff))
* **vite-plugin:** 实现 JSX 控制流和指令的完整编译逻辑 ([d494c87](https://github.com/vitarx-lib/core/commit/d494c87349bf6d0b8f9c772625eb308f52a936af))
* **vite-plugin:** 实现 JSX 转换与导入注入功能 ([97b6b01](https://github.com/vitarx-lib/core/commit/97b6b013e7f04866a1e3f4049bee753618465ae3))
* **vite-plugin:** 实现Vitarx的模块热更新管理系统 ([2f14869](https://github.com/vitarx-lib/core/commit/2f14869c0782f856ec484c933c3b4f9cddaaf04d))
* **vite-plugin:** 重构转换上下文和错误处理模块 ([81bb78d](https://github.com/vitarx-lib/core/commit/81bb78d6d3115dd17e1960e154339bc86cedcb45))
* **watcher:** 添加观察器配置选项接口 ([14b21ca](https://github.com/vitarx-lib/core/commit/14b21caa9d3606b9ffb237fea30c8544555799c9))


### Reverts

* Revert "refactor(runtime-core): 优化app的mount方法实现" ([0ce52c4](https://github.com/vitarx-lib/core/commit/0ce52c479c5d5aa581626c755499721aabc70a68))



