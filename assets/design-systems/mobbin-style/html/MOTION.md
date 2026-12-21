# Mobbin Style · 页面布局与动效 1.1

补充首屏序列、图标轮换、滚动入场、展示卡片切换、资源加载门控和页面进退场。HTML 与 React 共享同一套独立实现的动效内核；保留原有七类基础组件。官网来源为 [公开营销首页](https://mobbin.com/homepage)，源码与实时 DOM 于 2026-12-04 核对。

## 来源与范围

| 能力 | 依据 | 本包实现 |
| --- | --- | --- |
| 首屏标题 / 副标题入场 | 官网 CSS 实测绑定：500ms；三行延迟0/60/120ms；副标题180ms；从 .25em / 12px 上移与8px blur 恢复 | HeroIntro + HeroLine + HeroSupport；显式使用，支持重播 |
| 行内图标展开与轮换 | JS：1400ms + index×60 开槽；260ms 宽度展开；90ms 后图标进入；440ms缩放 .72→1.02→.995→1.001→1；首次2540ms，后续2040ms | HeroIconSlot；本地 Lucide 替代 App 图标；轮换目标改为确定性的轮流顺序，便于复用与测试；轮换动画保留缩放轮廓，简化透明度并省略图标层模糊；不复制原品牌素材 |
| 模块滚动入场 | 官网 Reveal：IntersectionObserver threshold .2；Y24px→0；1000ms，cubic-bezier(.19,1,.22,1)，可配置延迟 | Reveal / RevealGroup；进入一次；焦点进入时立即可见；无 JS 时内容可见 |
| 展示卡片内容切换 | 官网层切换：500ms，cubic-bezier(.22,1,.36,1)；上下8px，restScale .98 | MotionDeck preset=showcase；支持手动切换，未默认让所有卡片自动播放 |
| 首屏真实资源 loading → ready | 本次补充，不能把标题动画误称为已观察到的官网全屏预加载器 | LoadGate；Promise / 数据状态驱动；280ms 退出；默认10秒超时释放；错误也释放 |
| 整页 / 路由转场 | 本次补充，未获得官网路由统一出场时序的证据 | MotionDeck preset=page 或 PageTransition；进入360ms、退出180ms，方向连续；不接管 router / href |
| 功能与案例布局 | 官网六类功能展示、图文分栏、案例横滑结构 | FeatureGrid / Tile / Split、StoryRail / Card；普通站点布局适配，不宣称整站逐像素复刻 |

精确值和来源状态见 `motion-tokens.json`；证据 URL 与文件散列见 `evidence/sources.json`。实页 computed-style 与截图证明首屏动画绑定；时序主要取自官网实际 CSS / JS 声明，非逐帧录屏测量。官网完整 vendor 代码只留在本次研究目录，不作为本包运行依赖。

## HTML 接入

先加载基础 `mobbin.css` 和 `mobbin.js`，再加载 `mobbin-motion.css` 与 `mobbin-motion.js`。普通业务页面不需要 React、npm 或远程 CDN。要单 HTML 时把四份内容内联；单文件 `motion-preview.html` 已内嵌基础与动效 CSS / JS、Token 和本说明。

- 标题：`data-mb-hero` 容器内使用 `.mb-hero-line`、`.mb-hero-support`、`.mb-hero-slot`；图标层为 `data-mb-icon-layer`。行和槽位序号自动设置。
- 模块：`data-mb-reveal`；父容器可加 `data-mb-reveal-group`、`data-mb-stagger="100"`。通过 `data-mb-delay` 单独覆盖延迟。
- 内容切换：`data-mb-deck` + `.mb-scene-stack` + 各 `.mb-scene[data-mb-scene="唯一值"]`；初始 `data-mb-value`，其余层默认 hidden。`data-mb-preset="showcase"` 使用官网展示层节奏，默认 page 为新增整页节奏。
- 原生按钮可使用 `data-mb-go="某一页值|next|previous"`。不接管链接；已有 Tabs / router 继续拥有选中与导航逻辑，在回调中调用控制器 `go` 即可。
- 资源：`data-mb-load-gate` 容器包含 `[data-mb-loader]` 和 `[data-mb-load-content]`。加载器默认 hidden；显式 `waitFor(promise)` 才启动。`data-mb-auto-load="true"` 是可选的文档字体 / load 等待。

```js
MobbinMotion.init(container); // 可重复调用；不重复绑定。
const deck = MobbinMotion.controller(document.getElementById('my-deck'));
await deck.go('details', { focus: true });
await deck.go('overview', { instant: true }); // 键盘 / 高频场景。

const gate = MobbinMotion.controller(document.getElementById('my-load-gate'));
await gate.waitFor(loadMyExistingData()); // 真实 Promise，拒绝 / 超时均释放内容。
MobbinMotion.controller(document.getElementById('my-hero')).replay();
// 动态插入新组件后 init；移除大区域前 destroy，清理观察器 / 定时器。
MobbinMotion.destroy(container);
```

`mb:scenechange` 在逻辑页面改变时发出，detail 包含 from / value / direction；`mb:sceneend` 在当前最后一次转场完成后发出。过期请求不会覆盖新页面。`mb:ready` 表示门控已释放；`mb:loadtimeout` / `mb:loaderror` 可用于接入自己的错误与重试提示。

## React 接入

导入 `@mtkit/mobbin-ui/styles.css` 即包含动效样式；无需增加 Motion / GSAP。新增导出：HeroIntro、HeroLine、HeroSupport、HeroIconSlot、Reveal、RevealGroup、MotionDeck、MotionScene、PageTransition、LoadGate、FeatureGrid、FeatureTile、FeatureSplit、StoryRail、StoryCard。

```tsx
<HeroIntro replayKey={replay}>
  <h1 className="mb-hero-title">
    <HeroLine>让灵感<HeroIconSlot label="切换灵感图标">
      <Icon name="grid" /><Icon name="heart" />
    </HeroIconSlot>有迹可循。</HeroLine>
  </h1>
  <HeroSupport>原页面的介绍和操作</HeroSupport>
</HeroIntro>

<RevealGroup className="mb-feature-grid" stagger={100}>
  <FeatureTile>原页面的功能模块 A</FeatureTile>
  <FeatureTile>原页面的功能模块 B</FeatureTile>
</RevealGroup>

<MotionDeck value={page} preset="page" instant={keyboardAction}>
  <MotionScene value="overview"><Overview /></MotionScene>
  <MotionScene value="details"><Details /></MotionScene>
</MotionDeck>
// 按钮使用 setPage 更新受控 value，不同时加原生 data-mb-go。

<PageTransition pageKey={pathname}>{existingRouteContent}</PageTransition>
// 保留现有 router；pageKey 改变才转场。不要缓存带密码等敏感表单的旧页内容。

<LoadGate loading={pending} label="正在准备内容">
  {!pending && <HeroIntro>{page}</HeroIntro>}
</LoadGate>
```

MotionDeck 适合已有多层页面；PageTransition 适合路由给出单个新 children，会暂时保留上一份 React 内容以完成退出，之后卸载。原内容存在持续副作用时，优先使用已知场景的 MotionDeck，或将副作用提升到稳定的业务层。页面高度由布局控制，不对高度做逐帧动画。PageTransition 非路由管理器，不改变 URL 或处理业务权限。

LoadGate 是受控数据状态包装，不能为展示动效强迫用户等待。减少动态效果时仍等待真实数据，完成后即时释放；不要在生产代码使用演示的固定延时。先渲染 Skeleton / 保留高度，再在 ready 后挂载 HeroIntro，可衔接完整首屏序列。

## 交互、无障碍与性能

- 尊重系统 prefers-reduced-motion，并支持在带 `data-mb-motion-scope` 的容器设置 `data-mb-reduced="true"`。动画和淡入全部跳过；进行中的转场即时收尾，内容不会卡在半透明状态。
- 键盘触发原生翻页按钮时即时完成；移动焦点不等待动画。非活动层 hidden / inert / aria-hidden，避免离场页面仍可操作或重复朗读；需要时把焦点移到新标题。
- 首屏图标在离开视口、页面隐藏、悬停或聚焦时暂停；销毁时清理观察器、事件和计时器。循环只用于明确选择的图标区域，不附加到每个模块。
- 大部分只动画 transform / opacity。首屏标题沿用官网有限的8px模糊；行内图标开槽沿用一次性的宽度展开，这是为保留文字让位效果的明确例外，不用于列表 / 持续布局动画。
- JS 未执行时，正文和首屏默认可见；Reveal 只在成功启用观察器后标为待入场，键盘焦点进入立即显示。
- 这些能力显式启用；不要为高频筛选、每次按键或原本静态的所有内容强加动画。

## 预览

`preview.html` / HTML 包中的 `motion-preview.html` 可离线打开。顶部可以重播首屏、体验模拟慢请求、切换减少动态效果。模块支持重播与展示层切换；页面支持前进 / 后退和快速连续切换；资源区在 HTTP 下真实读取随包 JSON，在 file 模式使用内嵌示例数据。全部演示行为独立于核心库。
