# CC 的灵感

在 Codex 中查找灵感网站，或者直接从总入口调用随包提供的 15 个设计 Skill。下载仓库 ZIP 并解压，或克隆仓库。在仓库根目录运行：

```sh
python3 install.py
```

打开新的 Codex 对话。第一次安装只需安装总入口，子 Skill 的指令与资产已随包收录。已有安装可使用 `python3 install.py --replace`，安装器会保留旧目录备份。

[查看全部 15 个设计 Skill 的来源和版本](references/sources.md)

## 调用示例

- `用 $cc-inspiration 的 PC Liquid glass 做一个桌面网页导航和滑块。`
- `用 $cc-inspiration 的 SwiftUI liquid-glass 为 iOS 26+ 生成播放器工具栏。`
- `用 $cc-inspiration 的 Mobbin Style 改这个 HTML。`
- `用 $cc-inspiration 推荐适合情绪记录的设计 Skill。`

PC Liquid glass 默认使用 CC 确认的 gentpan 参数：导航只在确认后移动；拖动时滑块拉长，释放后柔和回弹。[打开离线样例](assets/design-skills/liquid-glass-web/assets/pc-liquid-glass.html) · [查看参数](assets/design-skills/liquid-glass-web/references/cc-default.md)

## 设计 Skill

| 名称 | 标识 | 随包入口 |
|---|---|---|
| Mobbin Style | `mobbin-style` | [SKILL.md](assets/design-systems/mobbin-style/SKILL.md) |
| Instagram H5 | `instagram-h5` | [SKILL.md](assets/design-systems/instagram-h5/SKILL.md) |
| Duolingo iOS | `duolingo-ios` | [SKILL.md](assets/design-systems/duolingo-ios/SKILL.md) |
| Headspace iOS | `headspace-ios` | [SKILL.md](assets/design-systems/headspace-ios/SKILL.md) |
| Turo iOS | `turo-ios` | [SKILL.md](assets/design-systems/turo-ios/SKILL.md) |
| How We Feel iOS | `how-we-feel-ios` | [SKILL.md](assets/design-systems/how-we-feel-ios/SKILL.md) |
| Ahead iOS | `ahead-ios` | [SKILL.md](assets/design-systems/ahead-ios/SKILL.md) |
| Muse iOS | `muse-ios` | [SKILL.md](assets/design-systems/muse-ios/SKILL.md) |
| Savee iOS | `savee-ios` | [SKILL.md](assets/design-systems/savee-ios/SKILL.md) |
| stoic. iOS | `stoic-ios` | [SKILL.md](assets/design-systems/stoic-ios/SKILL.md) |
| Bond iOS | `bond-ios` | [SKILL.md](assets/design-systems/bond-ios/SKILL.md) |
| FARFETCH iOS | `farfetch-ios` | [SKILL.md](assets/design-systems/farfetch-ios/SKILL.md) |
| Instagram Web | `instagram-web` | [SKILL.md](assets/design-systems/instagram-web/SKILL.md) |
| iOS 26+ Apple SwiftUI liquid-glass | `swiftui-liquid-glass` | [SKILL.md](assets/design-skills/swiftui-liquid-glass/SKILL.md) |
| PC Liquid glass | `liquid-glass-web` | [SKILL.md](assets/design-skills/liquid-glass-web/SKILL.md) |

Mobbin Style 提供 HTML 和 React 实现，Instagram H5 提供 React 实现。10 套 iOS 产品研究提供设计参考，Instagram Web 收录旧版表单样例。两个 Liquid Glass Skill 分别面向桌面网页与原生 SwiftUI。

原创内容和第三方材料的许可说明见 [LICENSE](LICENSE) 和 [第三方声明](THIRD_PARTY_NOTICES.md)。
