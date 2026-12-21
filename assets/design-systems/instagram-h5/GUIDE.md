# Instagram H5 · 0.5.1

适合照片动态、作品网格和轻量讨论。遇到结算、多字段录入等任务时，只借用适合的局部组件。基于 iOS 观察独立实现，未附 Instagram 官方资源。

## 接入 React 19

1. 打开 [独立预览](index.html)，或在地址末尾加 `?asset=Feed`、`?asset=GalleryLayout`。保留同目录下的 demo.js 和 theme.css。演示照片由 AI 生成。
2. 从 [规则](knowledge.json) 按任务查 when、except 和 links，再到 [资产索引](assets.json) 的 assets 下按 ID 查 scenario、api、exportName、example 和 tokenRefs。模板只做示例。brand 风格和采样缺口在 [manifest](manifest.json)。
3. 将 components.mjs、theme.css、Lucide-LICENSE.txt 复制到目标工程。按 [课程示例](courses.jsx) 导入组件，在入口引入样式，并用 .dsc 包裹页面。

```jsx
import React from 'react'
import { Button } from './components.mjs'
import './theme.css'

export default function Selection({ onConfirm }) {
  return <main className="dsc"><Button onClick={onConfirm}>确认选择</Button></main>
}
```

在 [Token](tokens.json) 中核对三级引用。间距和字号按 393 宽的 H5 近似映射。按 [动效](motion.json) 区分演示和观察。操作按钮、切换状态和装饰图形按用户意图选用。用业务数据替换示例，检查窄屏、键盘、空态和操作回调。主题覆盖浅色与沉浸容器。

## 规则与例外

按已观察结构独立实现，非官方资源。示例内容须换成业务数据。

## 在上下文中试听音频

用户要试听一段内容且需要保留阅读上下文 → 把播放入口置于封面，分享入口独立，保留曲目说明。

边界 · 完整播放队列需要独立播放器，原生转速与时序未知。

验收 · 分别触发播放、暂停与转发，确认操作相互独立。

依据 · implementation · 用户图 2 与独立 H5 实现。私信卡片的方形封面叠在唱片前，暂停和转发分开。 · [规则 vinyl-preview](knowledge.json)

## 让空状态说明内容从何而来

当前区域没有记录或需要等待数据 → 以相关的线性图形定位对象，标题说明状态，短说明解释内容何时出现。

边界 · 有明确创建动作时可另设功能引导，不将首次引导一律视为空态。

验收 · 检查切换标签仍可用，图标对应当前对象，辅助文案解释来源。

依据 · implementation · 用户图 3、4 与独立 H5 实现。统计与评论记录均保留上层工具，内容区以线性图形、标题、说明居中呈现。 · [规则 empty-region](knowledge.json)

## 让影像成为浏览主体

主要任务是浏览图片或作品 → 同组封面保持一致的裁切方式。把作者、说明和操作放在对应媒体附近。

边界 · 需要逐项比较参数时，优先展示差异字段。

验收 · 替换为竖图和横图，主体仍可识别，说明与图片一一对应。

依据 · cross-page · 动态流以帖子为单元，发现页使用媒体网格，个人页将作品放在身份信息下方。 · [规则 media-first](knowledge.json)

## 区分内容操作与全局导航

同屏存在跨页面入口和单项动作 → 固定顶层导航位置，把对单项的操作留在内容区。

边界 · 仅更改当前列表排序时使用局部控件。

验收 · 对第二条内容反馈，第一条状态和底部选中项保持不变。

依据 · cross-page · 动态页和短视频都有底部导航，单项反馈靠近帖子或呈现在媒体右侧。 · [规则 action-level](knowledge.json)

## 按查找目标组织浏览入口

需要在一组对象中查找或缩小范围 → 明确目标时提供文本搜索。探索时可组合主题筛选与可浏览的结果。

边界 · 结果以文字为主时用列表，保留可辨认的主标题。

验收 · 清空查询后可恢复列表，无匹配时能修改条件。

依据 · cross-page · 发现、消息和设置中都能查找，承载结果的网格、会话和分组各不相同。 · [规则 find-content](knowledge.json)

## 按任务长度决定是否离开原页

从详情进入补充输入任务 → 短回复在原内容上打开面板。需要分步校验时按步骤展开，每步保留明确的推进动作。

边界 · 复杂表单不要塞入半高面板。

验收 · 取消短任务能回到原内容，长任务能辨认当前输入和下一步。

依据 · cross-page · 评论在底部面板内展开和发送，注册按多个页面推进。 · [规则 task-depth](knowledge.json)

## 数字与统计口径一起展示

同时阅读多个指标 → 数值紧邻指标名。占比补充比较对象和单位。

边界 · 分母不明确时先展示原数，不推算百分比。

验收 · 逐个检查数值、名称和单位，确认不会被读成相邻指标。

依据 · cross-page · 个人资料有身份统计，洞察页展示互动统计和受众占比。 · [规则 metric-context](knowledge.json)

## 将工具留在媒体边缘

媒体占据主要视口且需要随时操作 → 为工具预留稳定边缘，集中编辑工具可排在底部，少量即时反馈可沿侧边排列。

边界 · 与字幕、系统手势区或折痕冲突时调整位置。

验收 · 切换媒体和设备后主体可见，所有工具均可点到。

依据 · cross-page · 编辑工具位于画布下方，短视频动作在右侧，故事操作靠下。 · [规则 immersive-tools](knowledge.json)

## 用文字角色控制强调程度

浅色背景下需要区分主体与辅助信息 → 主信息用 semantic.color.text.primary，说明与时间用 semantic.color.text.secondary。用字重区分同字号层级。

边界 · 反白容器另查 semantic.color.text.inverse，重要状态不可仅靠弱色表达。

验收 · 替换长标题与时间后，能读清主体和辅助信息，变量均解析到当前主题。

依据 · cross-page · roles.js 记录加入和动态样本的标题、正文与说明笔画。字号及色值为 H5 近似映射。 · [规则 text-tone](knowledge.json)

## 让反馈在减少动态效果时仍然可辨

喜欢状态改变或在遮罩内打开面板 → 保留选中图形、计数或最终面板位置，动画只补充变化过程。

边界 · 未取得原生曲线，不能把演示时长当成实测值。

验收 · 开启减少动态效果后，图形和计数仍切换，面板可直接操作。

依据 · implementation · style.css 中 dsc-heart 和 dsc-slide 仅在 no-preference 生效。样本只能支持操作与面板场景。 · [规则 motion-feedback](knowledge.json)

## 为纯图标操作提供可读名称

操作没有可见文字 → 用动作名称标注按钮。切换型按钮同步选中状态。

边界 · 一次性操作省略 active，装饰图形不创建独立焦点。

验收 · 用键盘聚焦并触发，检查可访问名称和切换状态。

依据 · implementation · view.jsx 的 IconButton 使用 button、aria-label 和可选 aria-pressed。 · [规则 access-name](knowledge.json)

## 分别控制图形尺寸和按钮热区

紧凑区域需放置纯图标按钮 → 用按钮承载点击范围，图形在内部居中。

边界 · 带计数时允许宽度增长，不直接套用纯图形宽度。

验收 · 点击图形外、按钮内的区域仍触发该动作，邻近按钮没有重叠。

依据 · implementation · style.css 分别使用 component.Icon.size 与 component.IconButton.height，按钮另有最小宽度。 · [规则 icon-target](knowledge.json)

## 分开表达身份与临时状态

对象身份和当前状态同时出现 → 用头像和名称识别对象。在线、未读或进行中等短期状态单独展示。

边界 · 认证含义和授予条件需要业务依据，不从图形推断身份。

验收 · 状态消失后对象仍可识别，身份和状态不会相互覆盖。

依据 · cross-page · 个人页有头像和认证标记，消息列表有在线与未读标记，直播展示进行状态。 · [规则 identity-state](knowledge.json)

## 先判断是否可操作，再选择图形

需要用图形提示信息或触发动作 → 仅展示用 Icon。执行动作选 IconButton，再按含义选择图形。

边界 · 图形所在容器不能决定行为。需要说明后果时用文字按钮。

验收 · 装饰图形不可聚焦，可操作图形只对应一个按钮。

依据 · implementation · 动态样本包含点赞、计数和收藏。view.jsx 将 Icon 标记为 aria-hidden，两个切换变体复用 IconButton。 · [规则 icon-intent](knowledge.json)

## 区分计数反馈和个人标记

动作可撤销，界面需要反映当前状态 → 反馈与总数联动时选 Reaction，个人标记用 Bookmark。

边界 · 持久化和失败回滚需接入业务逻辑。

验收 · 连续切换两次恢复初始状态，个人标记不改变公开计数。

依据 · implementation · view.jsx 的 Reaction 更新选中态与数量，Bookmark 只切换标记。 · [规则 toggle-count](knowledge.json)

## 按切换范围选择控件

需要在多个选项间切换 → 同一集合过滤用筛选标签，当前区域切换视图用分页标签，跨顶层任务用底部导航。

边界 · 一次性命令使用按钮。

验收 · 切换当前区域时底部导航选中项不变。

依据 · cross-page · 发现页有筛选标签，短视频有顶部切换，两者与消息页均保留顶层导航。 · [规则 switch-scope](knowledge.json)

## 区分多个对象和一组多图

多张媒体需要组织为浏览单元 → 多个独立对象用网格。同一对象的多图用轮播并同步当前位置。

边界 · 横滑手势需额外实现。单图不展示分页指示。

验收 · 切换图片后选中圆点同步，切换对象时分页状态不串用。

依据 · implementation · 发现页展示三列媒体，动态页有页码圆点。view.jsx 的 Carousel 支持点图和圆点切换。 · [规则 media-collection](knowledge.json)

## 按阅读方式选择布局

需要用自己的数据生成集合页 → 视觉并览选 GalleryLayout，逐项阅读选 StreamLayout，按名称定位选 DirectoryLayout。

边界 · 正文前置、折叠或横滑要按需求重组。

验收 · 替换示例数据后逐项检查标题、检索和打开对象是否一致。

依据 · implementation · view.jsx 提供网格、纵向内容和列表三种独立布局，示例过滤逻辑仅用于演示。 · [规则 template-choice](knowledge.json)

## 从详情进入讨论并完成回复

当前任务是在内容详情中补充回复 → 保持讨论对象可识别，在面板内排列回复列表和输入区。

边界 · 原生拖动阈值与键盘避让参数未测得。

验收 · 检查进入、输入、发送和退出，确认回复归到当前对象。

依据 · observed · 评论入口进入带遮罩的半高面板，可展开并输入发送。 · [规则 reply-flow](knowledge.json)