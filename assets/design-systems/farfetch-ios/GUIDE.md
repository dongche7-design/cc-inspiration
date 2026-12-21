# FARFETCH iOS · 时尚电商

仅供 iOS 风格研究。变量包括样本值和独立映射，不能视为官方规范。

大写宽体标题与衬线导语建立杂志节奏，进入交易后切换为紧凑无衬线信息。大面积白底，黑色操作，促销信息局部用红。

适合精品目录、策展和多规格选购。商品图与价格信息要齐备。涵盖订单确认与取消入口，未覆盖完整退货或暗色主题。

## 用在新页面时

- **基调**　克制、精确、编辑感

- **导航**　优惠目录与精选列表将标题居中，返回和购物操作占据两侧。筛选另起一行。

- **图标**　小图标以同粗细线条和干净转角绘制，避免多层底板。

- **配色**　用黑白建立品牌，浅灰划分信息。促销色只用于特定价格或状态。

- **迁移建议**　从新品牌字母中寻找可共享的笔画，统一黑色笔宽，留足字腔。长标题减少附属信息。

- **避用项**　避免双 F 结构、额外彩色渐变和装饰投影。

- 商品目录与精选列表　用黑白建立品牌，浅灰划分信息。促销色只用于特定价格或状态。 依据已核对的 iOS 场景作风格参考。颜色用途需与系统变量核实；原图及角色留在证据中。

- 商品目录与精选列表　浅色背景上展示裁切一致的商品图，让单品占据主要视觉面积，标题、折扣和收藏留在独立区域。 依据已核对的 iOS 场景作风格参考。颜色用途需与系统变量核实；原图及角色留在证据中。

## 按任务选规则

### 编辑与交易

**适用场景**　内容引导选购

**做法**　用衬线导语讲主题，比较单品时切回短行无衬线。

**例外**　纯列表可直接展示规格

**检查**　商品名称与价格可快速扫读

### 突出当前决定

**适用场景**　存在主次行动

**做法**　黑底只承载推进动作，次要路径用描边或文本。

**例外**　支付方式可并列

**检查**　用户能找到当前步骤的主要操作

### 筛选有反馈

**适用场景**　选项互斥

**做法**　移动选中点，保留结果入口及条件分组。

**例外**　多选条件改用可累加的色块

**检查**　同时仅一个选项处于选中状态

### 空内容仍可行动

**适用场景**　列表暂无数据

**做法**　解释内容如何出现，并提供返回浏览入口。

**例外**　加载失败优先恢复操作

**检查**　无数据时仍有可执行动作

### 商品图的留白

**适用场景**　同一商品有多个角度

**做法**　列表保持双列基线，详情把单品置于大块白底。

**例外**　主题摄影可满幅

**检查**　图片主体边缘不被裁掉

### 促销与正文

**适用场景**　存在优惠

**做法**　用局部红色和文字说明差额，辅助说明降低字重。

**例外**　普通标价用深色

**检查**　移除颜色后仍能辨别优惠

### 状态连续

**适用场景**　规格变更

**做法**　只替换当前规格、价格与库存，保持确认区稳定。

**例外**　没有录屏，不能推定曲线

**检查**　切换尺码后对应价格同步更新

### 选择可辨认

**适用场景**　选项状态改变

**做法**　用下划线或圆点提供颜色以外的标记。

**例外**　读屏语义需在实现中验证

**检查**　灰度下仍可判断当前项

### 分离点击目标

**适用场景**　收藏与查看详情并存

**做法**　为收藏保留独立位置，不让卡片动作抢占。

**例外**　触区大小无法从截图确认

**检查**　点击收藏不会进入详情

### 保持可识别

**适用场景**　目录包含多个品牌

**做法**　保留品牌名，代表图辅助辨认。

**例外**　图片缺失时优先保留名称

**检查**　隐藏缩略图仍可区分选项

### 行尾表达行为

**适用场景**　选择设置项

**做法**　进入新层级用箭头，原地切换用单选标记。

**例外**　自由输入另配输入控件

**检查**　用户能区分继续浏览与立即选中

### 关联信息同排

**适用场景**　变体影响报价

**做法**　用选中带对齐变体、价格与库存，保留下方提交。

**例外**　只有一种规格可省选择

**检查**　选中项对应报价清楚

### 索引与比较

**适用场景**　用户在多个对象之间选择

**做法**　按名称定位用分组索引，按外观比较用双列。

**例外**　高密度参数需另建比较表

**检查**　信息层次与浏览目标一致

### 加购前后

**适用场景**　商品进入购物袋

**做法**　详情展示选定规格，购物袋分列费用与总价。

**例外**　售后需要独立跟踪

**检查**　核对页显示数量与规格

### 独立偏好

**适用场景**　用户可自由组合多个偏好

**做法**　独立开关对齐行尾，说明文本保持在原位。

**例外**　互斥条件改用单选

**检查**　切换一项后其他项保持不变

### 纠错时保留上下文

**适用场景**　字段提交失败

**做法**　在原字段下说明原因，让用户直接改正。

**例外**　全局网络错误需单独处理

**检查**　错误内容仍可编辑

### 多选反馈

**适用场景**　允许累加条件

**做法**　用边框和字重标出已选项，确认后回显摘要。

**例外**　只有两个互斥项时考虑页签

**检查**　摘要与实际选择相符

### 有依赖的步骤

**适用场景**　后一步依赖前一步

**做法**　已完成项给出摘要与勾号，未具备条件的入口弱化。

**例外**　并行可填项不必锁住

**检查**　可回看已选信息

### 待生效进度

**适用场景**　结果有等待期

**做法**　将已得与待得区分，按需展开计算说明。

**例外**　不确定进度不显示虚假百分比

**检查**　用户可读出已得数量

### 异步操作确认

**适用场景**　操作需要等待

**做法**　保持当前上下文，等待结束后用回执明确结果和后续动作。

**例外**　没有原生计时证据

**检查**　重复触发不会生成两笔结果

### 快速定位

**适用场景**　同类名称数量较多

**做法**　保留可扫读分组和侧边索引，定位后仍显示组名。

**例外**　少量选项优先平铺

**检查**　用户可以跨组返回

### 同一信息多单位

**适用场景**　对照相同项目

**做法**　保持行顺序，切换当前单位并转换数值。

**例外**　系统未给出换算关系时不补全

**检查**　往返切换没有累积误差

## 变量参考

| 用途 | 变量 | 参考值 |
| --- | --- | --- |
| canvas | `color.surface.canvas` | #ffffff |
| subtle | `color.surface.subtle` | #f6f6f6 |
| input | `color.surface.input` | #e7e7e7 |
| action | `color.action.primary` | #222222 |
| disabled | `color.action.disabled` | #c7c7c7 |
| primary | `color.text.primary` | #222222 |
| secondary | `color.text.secondary` | #959595 |
| inverse | `color.text.inverse` | #ffffff |
| quiet | `color.icon.inactive` | #bfbfbf |
| off | `color.control.off` | #d4d4d4 |
| border | `color.border.subtle` | #e9e9e9 |
| edge | `color.border.input` | #737373 |
| success | `color.feedback.success` | #3b7e71 |
| invalid | `color.feedback.error` | #a92f33 |
| offer | `color.feedback.offer` | #ea6967 |
| sale | `color.text.discount` | #b62c33 |
| active | `color.progress.current` | #b65340 |
| pending | `color.progress.pending` | #d2968a |
| overlay | `opacity.overlay.default` | 0.4 |
| space.form.inset | `space.form.inset` | 24 |
| space.control.stack | `space.control.stack` | 5.333333333333333 |
| size.control.compact | `size.control.compact` | 36 |
| size.switch.width | `size.switch.width` | 51 |
| size.switch.height | `size.switch.height` | 31 |
| size.icon.small | `size.icon.small` | 16 |
| size.icon.large | `size.icon.large` | 48 |
| size.border.default | `size.border.default` | 1 |
| size.border.selected | `size.border.selected` | 2 |
| font.weight.regular | `font.weight.regular` | 400 |
| font.weight.strong | `font.weight.strong` | 700 |
| font.size.editorial | `font.size.editorial` | 22 |
| font.size.compact | `font.size.compact` | 12 |
| space.page.inset | `space.page.inset` | 16 |
| space.content.tight | `space.content.tight` | 4 |
| space.content.related | `space.content.related` | 8 |
| space.section.default | `space.section.default` | 24 |
| size.control.default | `size.control.default` | 44 |
| size.control.large | `size.control.large` | 48 |
| size.icon.default | `size.icon.default` | 20 |
| radius.control.default | `radius.control.default` | 6 |
| font.size.heading | `font.size.heading` | 24 |
| font.size.subheading | `font.size.subheading` | 18 |
| font.size.body | `font.size.body` | 16 |
| font.size.caption | `font.size.caption` | 14 |
| font.family.body | `font.family.body` | Arial |
| font.family.editorial | `font.family.editorial` | Georgia |

[查看结构化数据](manifest.json)　reference 包含规则、变量和交互示例。brand.style 记录证据和缺口。按实际任务与适用条件选择，用自己的内容验证。
