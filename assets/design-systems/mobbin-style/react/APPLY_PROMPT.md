# 使用 Mobbin Style 修改 React 项目

请使用 CC 的灵感中保存的 Mobbin Style 设计系统，修改我指定的 React 项目 / 页面。

先读取系统 manifest、GUIDE.md、react/README.md 与目标项目的 package.json、现有组件和样式。保留目标项目的构建方式、路由、数据、文案、资源、事件和组件 API，不用独立预览工程覆盖业务仓。

优先在目标项目安装 manifest 中记录的本地 `@mtkit/mobbin-ui` npm 包，导入组件与 `@mtkit/mobbin-ui/styles.css`。如果目标工程不能安装本地包，再复制必要源码、类型、CSS、Token 与许可，使用项目现有依赖组织代码；不要擅自迁移框架。

按需要使用 Button / IconButton、Icon、Card 子组件、SearchInput、Tabs 子组件、Badge 与 Header，不为凑齐组件而增加业务模块。主 CTA 黑色，卡片24px，标准控件44px；使用该 React 分支的 Token，保留 focus、disabled、loading、error、selected 等状态。HTML 分支的作用域与运行时不应同时接入 React 分支。

原业务已有的查询、表单提交、菜单、路由和异步请求继续工作；不要同时触发 onSearch 和 form onSubmit 导致重复请求，也不要以预览里的假保存 / 假通知代替真实业务。字体使用系统栈替代 Saans，图标使用本地图标；不假装是 Mobbin 官方源码。

完成后运行目标项目适用的类型检查 / 构建和必要行为测试，再验证桌面与移动端布局、键盘和关键业务流程。交付实际改动文件、预览和仍未验证的依赖，不只给实现计划。

需要首屏、布局或动效时，先读 MOTION.md 与 tokens/motion-tokens.json。按需组合 HeroIntro / HeroLine / HeroSupport / HeroIconSlot、Reveal / RevealGroup、FeatureGrid / FeatureTile / FeatureSplit、StoryRail / StoryCard、MotionDeck / MotionScene / PageTransition 与 LoadGate。保留已有 router，PageTransition 的 pageKey 由 pathname 或页面状态驱动；键盘导航可传 instant。MotionDeck 使用受控 value，不再加 data-mb-go。LoadGate 的 loading 绑定真实异步状态，处理业务错误和超时，不复制演示固定延时。

官网可核对的是首屏、Reveal 和展示层参数；加载门控与整页转场是本包补充实现。不要默认给所有模块加动画；尊重 prefers-reduced-motion，处理快速切换、离场内容 inert / hidden、焦点和销毁清理。预览工程通过 ?view=motion 查看实际 React 组件。
