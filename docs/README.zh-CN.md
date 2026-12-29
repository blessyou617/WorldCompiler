# [WorldCompiler](https://github.com/blessyou617/WorldCompiler#user-content-wc-zh-cn) · 简体中文

<p align="center">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="images/worlds.zh-CN.jpg">
    <source type="image/webp" srcset="images/worlds.zh-CN.webp">
    <img src="images/worlds.zh-CN.gif" width="100%" alt="八个世界依次登场，艾因格朗特、奥斯、王都外的石桥、水之都、希干希纳区、丰缘地区、夏尔和霍格沃茨。">
  </picture>
</p>

**如果能走进你最喜欢的世界，你想先去哪儿？**

沿着艾因格朗特第一层的外缘走一圈，要花几天？从丰缘的港口出海，哪条航线能绕开暗礁？也许你想去的地方，只在自己小时候画的一张草图上。

想把小说、动漫或游戏里的世界画成地图？告诉你的 AI 一个世界的名字，也可以从自己的原创世界开始。AI 会比对章节、画面和地图里的线索。在 WorldCompiler 的本地工作台上，你能看到每个地点和每条路线的依据，还有哪些地方说不准。

想找人同行？来[讨论区](https://github.com/blessyou617/WorldCompiler/discussions)聊聊你最想走的那条路，还有你期待在转弯处看到的风景。

[查看本次更新说明](../CHANGELOG.md)

## 把这段话直接发给你的 AI

选择能在你电脑上读写文件、执行命令的 AI。可以直接复制，也可以顺手加上作品名、版本或最想去的地方。

```text
请按 https://github.com/blessyou617/WorldCompiler 的 AGENTS.md 帮我创造一个世界。
确认我想做哪个世界，帮我准备本机环境，优先接续合适的已有项目。
从底图和地理资料开始，把工作台链接发给我。
```

如果有人在做同一时期的同一个世界，AI 会优先查找能沿用的底图和你能补上的缺口。想自己做，告诉它「独立创作」即可。文件保存在本机，对外提交需要你的授权。

## 接下来，你会看到什么？

1. **世界设定有了出处。** AI 整理资料，你可以从一条地貌描述点回原文。两份地图画得不一样，分歧也会留下来。
2. **真正影响世界的问题，交给你决定。** 旧地图上有桥，新版只剩渡口。要画哪个时期？AI 可以在对话里并排展示依据，或发来工作台里的选项卡。点选后能补充说明，也可以稍后再答。其他调查照常推进。
3. **地图成了工作台。** 你或 AI 选定工作地图后，首页就能看到全图和编号工作点。点开一处，查看关联任务。想象中的场景可以单独写进「个人创想」，留给下一次设计。

**什么会让你绕个路？** 在「资料库 → 场景与氛围」写下记忆里的那一瞬。打开下载包里的[视线剖面演示](../examples/scenes/profile.html)，从同一个岔口看两场日落。第一晚，有人为了土堤上方的一抹金色站到了天黑。第二晚，雾吞没了对岸。

即使你的梦想是有一天走进这个世界，今天也可以先把地点、路线和高程考据清楚。工作台能整理设定、查看和标注已有地图，让未来的 AI 和游戏工具接着用。当前还不能直接生成可玩的游戏。

<details>
<summary><strong>想先自己试试？</strong></summary>

[下载 ZIP](https://github.com/blessyou617/WorldCompiler/archive/refs/heads/main.zip) 并完整解压，准备好 [Python](https://www.python.org/downloads/) 3.8 或更高版本。Windows 双击 `start-workbench.cmd`，macOS 或 Linux 在解压目录中运行 `python3 workbench.py --open`。保持终端打开。

点 **打开示例世界 → 资料库 → 地理证据**，筛选 **有争议**。两份图抄记把钟礁画在了灯塔的不同方向。点回出处，看还差哪份资料才能定下位置。

按 Ctrl+C 停止服务。更换工作目录前，备份完整的 `worlds/` 文件夹，别把它上传到公开仓库。[中文快速开始](quickstart.zh-CN.md)

</details>

<details>
<summary><strong>给接手项目的 AI 和贡献者</strong></summary>

[工作台指南](workbench.md) · [制图方法](mapping-guide.md) · [复用地图、数据与工具](reuse.md) · [在 GitHub 分享工具](tool-sharing.md) · [AI 接口](agent-api.md) · [底图约定](base-map.md)

[岚湾交接演练](../examples/lanwan/README.md) 展示如何恢复旧版地图、在独立记录中提出修订。岚湾与雾潮群岛都是虚构示例。

[创始决定](constitution.md) · [产品方向](product.md) · [长期路线](roadmap.md) · [验证记录](status.md) · [贡献指南](../CONTRIBUTING.md) · [AI 工作指南](../AGENTS.md)

</details>

*[八个世界的图片来源与署名](artwork.md)*
