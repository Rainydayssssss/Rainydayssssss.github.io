# Rainydayssssss.github.io

Rain 的网页应用与 Windows 程序发布站：<https://rainydayssssss.github.io/>

这个仓库只存放构建产物，源码在各自的私有仓库中，推送后由 GitHub Actions 自动发布到这里：

| 路径 / Release 标签 | 来源仓库 | 内容 |
| --- | --- | --- |
| `index.html` | 本仓库 | 门户首页（直接在这里修改） |
| `audiobook/` | `audiobook-reader` | 听书网页版（也是 iPhone 主屏幕应用） |
| `fitness/` | `rain-toolbox` | 居家训练本机版（首次联网后支持离线） |
| `mystery/` | 本仓库 | 诡秘档案旧网页存档导出；不提供游玩 |
| `.well-known/assetlinks.json` | 本仓库 | 让听书安卓版直接打开 `audiobook/` 的配对链接；指纹要与安卓版签名密钥一致 |
| Release `audiobook-android` | `audiobook-reader` | 听书安卓版 `listen-books.apk` + `version.txt` |
| Release `stock-abnormal-monitor` | `stock-abnormal-monitor` | 股票异动监控 zip + `version.txt` |
| Release `review-checklist` | `rain-toolbox`（`tools/review-checklist`） | 复盘清单 zip + `version.txt` |
| Release `media-transcriber` | `media-transcriber` | 影音转文字 zip + `version.txt` |
| Release `beijing-time-hotkey` | `beijing-time-hotkey` | 北京时间定时按键 zip + `version.txt` |
| Release `sunian-voice` | `sunian-voice` | 苏念语音播报 zip + `version.txt`，不包括私人语音包 |
| Release `toolbox` | `rain-toolbox` | Rain 工具箱启动器 `RainToolbox.exe` + `version.txt` + 程序目录 `catalog.txt` |
| Release `mystery` | `mystery-archive` | 诡秘档案 Windows 版 `mystery.zip` + `version.txt` |

`audiobook/` 由听书工作流整体替换。`mystery/` 的迁移页保留原网址以读取浏览器旧档；后续游戏发布只更新 Release 中的 Windows 安装包。

首页中带 `catalog` 标记的入口由工具箱的 `catalog.txt` 生成。新增或更名程序时改源清单，避免两个入口不一致。
