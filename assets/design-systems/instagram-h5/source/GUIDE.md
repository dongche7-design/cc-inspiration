# Instagram Design System · DSC H5
先读 product.json，对照用户任务、可复用资产和缺口。产品调研仅用于理解与选型，样式和行为另查界面证据。

独立 React 实现，源于 iOS 预览抽样。未包含原始设计稿、录屏、品牌商标文件或原版图标。演示照片由 AI 生成。Lucide 图形复用请保留随附许可。

设备预设见 devices.json。以 CSS 像素排版，按 acceptance 列表检查，区分同为 669 × 951 的两种内屏姿态。设备参数参考美团原型站，折痕避让和安全留白是 DSC 暂定策略，不代表真机校准结果。

资产导航见 library.json。types.json 按操作语义组织组件。patterns.json 收录可换内容的布局，templates 保存具体页面 ID。media.json 的 index 对应 visible.media，visible.icons 记录初始渲染的图形名称。deps 和 bindings 描述实现关系。示例可用 index.html?asset=GalleryLayout 预览。

1. 先按 rules/index.json 检索任务，按 rule.ID 读触发条件、例外与验收。implementation 只描述独立实现，cross-page 是抽样归纳，local 仅限当前场景。缺口见 rules/quality.json。选择任务结构，查 knowledge.json 的 links 和 docs/ 内的接口。入口为 components.mjs 的具名导出，需要 React 19。引入 theme.css，根容器添加 className="dsc"。直接打开 index.html?asset=Feed 或 index.html 预览。courses.jsx 演示不同业务，导入路径 dsc-system 指向 components.mjs。
2. 图片传 src 和 alt，列表传 items，操作传回调。用业务组件接入数据与持久化。默认数据仅供演示。切勿把页面文案、示例人物和模拟反馈当成业务能力。
3. Token 格式遵循 DTCG 2025.10。只在 primitive 保存原值，semantic 按跨场景角色复用，component 仅定义可独立覆盖的槽位。覆盖示例 .dsc.custom { --semantic-color-action-primary: #205486 }。模块和页面消费已有组件。间距、尺寸、字体为 393 宽 H5 近似映射。头像外圈渐变、网格图缝、装饰字体、阴影属于实现细节。
4. 图形 Icon 只作视觉提示。单次操作使用 IconButton，省略 active。切换操作传 active。Reaction 和 Bookmark 封装同一个 IconButton。按 scenario 选择用途，deps 仅描述代码依赖，tokenRefs 是可直接查询的完整变量路径。
5. 对照 evidence.json 中的场景与来源核验适配范围。主题只覆盖浅色与沉浸容器。未识别出独立品牌主色，不用图标渐变替代。
