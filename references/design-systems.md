# 设计系统的调用与新增

## 调用

1. 从 `references/design-systems.json` 的未归档 items 按 id、name、aliases 找系统；读该项 manifest。入口索引与 manifest 的路径都相对于 Skill 目录，manifest 内部资产路径相对于 manifest 所在的系统目录。
2. 读 manifest.guide。只取所需分支：普通 HTML 读 targets.html；React 读 targets.react；只需要设计规范 / Token / 图标时读 shared。缺失某个分支意味着该系统暂不提供该能力，不要假设有。
3. 目标项目已有框架和样式约定时沿用它；优先复制所需样式、图标或安装本地 npm 包。不要在 Skill 的系统源资产中直接开发业务页面。产物写入用户指定项目；需要单 HTML 时按该系统的提示词内联资源。
4. 保留原有内容、链接、ID、数据和事件选择器，处理原 CSS 与内联样式覆盖，避免重复接管 Tabs / 表单 / 菜单等已有逻辑。来源示例的文案、品牌、假数据和假保存不是目标项目的内容。
5. 按系统的验证说明检查组件状态与目标原流程。回执说明采用的系统、交付路径和实测范围；系统的历史验证记录不等于目标业务页面已验收。

脚本 `scripts/design_systems.py resolve NAME --target html|react|foundations|reference` 给出持久绝对路径与相应命令，不会安装包或改写项目。只要求查看 / 下载时返回对应入口。

## 区分实现与参考

- 先按 id、name、aliases 精确匹配。Instagram 的 iOS 观察对应独立 H5 实现，Instagram Web 是单独的历史表单样例。指定原生 iOS 时需另做原生接入。
- kind 为 implementation 时只使用 targets 中存在的技术栈。独立演示页不能代替普通 HTML 组件。先读 shared 中的品牌资料或 manifest.brand，再依据场景使用语义 Token，保留第三方许可。
- kind 为 reference 时读 GUIDE.md 和 manifest.reference 中的 rules、tokens、interactions。列出适用条件和例外。按用户要求在现有工程中独立实现，注明哪些行为需要另做。legacy 仅限历史样例查阅。
- 品牌观察在 brand.style 里。按场景选择 rules，核对 evidence 和 gaps。保留用户自己的标志与素材。

## 索引结构

`references/design-systems.json` 顶层保留 `schema_version` 和 `items`。每项包含：

- `id`：稳定小写短标识，如 mobbin-style。
- `name`、`aliases`、`summary`、`tags`：发现与展示信息；总结应说明风格优势与适用场景。
- `manifest`：相对于 Skill 的路径，例如 `assets/design-systems/<id>/manifest.json`。
- `added_at`、`updated_at`、`archived`：采用用户时区日期；归档不删除资产。

每套系统在 `assets/design-systems/<id>/` 独立保存。manifest 的结构如下；路径均是其目录内的真实相对路径，不依赖另一个聊天的工作区或临时 HTTP 端口：

- `schema_version`、`id`、`name`、`version`、`description`。
- `source`：原始 URL、采样日期、范围和来源 / 补充规则的区分。
- `guide`：系统使用说明。
- `shared`：设计规范、Token、原始证据、图标与许可等实际存在的相对路径。
- `targets`：按技术栈列出可用分支；每个分支的 `files` 是命名路径映射，`commands` 是可选的开发命令。按实际能力填写，不要求每套系统都有 HTML 和 React。
- `downloads`：可选的 ZIP / npm 包等相对路径。
- `components`、`caveats`、`verification`：实际组件范围、字体 / 图标替代、已验证与未验证的边界。

## 新增与更新

- “把这个网站收藏起来”默认只记入灵感库；“整理成设计系统 / 把这套系统加进来”才执行系统收录。只有网址没有规范或源码时，先按明确请求提取 / 构建资产，未实现的能力不注册成可调用包。
- 先重读两个索引，按系统 ID 和来源判重。不同风格系统分目录保存；同源重要版本按用户的版本意图更新或另建，不覆盖其他系统。
- 将用户授权的可复用文件复制进本 Skill 的系统目录；不复制 node_modules、认证信息、缓存或无关业务数据。保留源码、规范、构建配置、锁文件、分发包、图标许可和必要验证记录；不要只保留工作区路径或软链接。
- 写本系统的 guide 与 manifest，然后对原索引局部追加 / 更新，保留未知字段、其他系统和原灵感笔记。
- 为本系统生成 `integrity.json`：顶层 `{ "algorithm": "sha256", "files": { "相对路径": "SHA256" } }`，记录除该文件本身外的系统文件。仅在收录或明确更新该系统时重建，不用自动刷新覆盖未审查的变化。
- 运行 `scripts/design_systems.py check --integrity`，读取相关条目并检查所有实际路径。新增后使用通用 list / resolve 验证检索与能力选择；无需改 Skill 来硬编码新系统名称。

## 路由例子

- “CC的灵感，找几个参考网站”：查 library，返回入口和一句话优势；明确要求搜索新网站时再查外部来源。
- “我的设计系统有哪些”：列 design-systems 索引，不展开所有源码。
- “用 Mobbin Style 改这个 HTML”：读该系统 manifest → HTML prompt / CSS / JS / 片段，实际改目标文件。
- “用 Mobbin Style 开发 React 页面”：读同一系统的 React API / 源码 / npm 包，在目标 React 工程中接入。
- “新增一套 XX Style”：新建另一套独立资产和 manifest，注册后自动参与列表与检索。
