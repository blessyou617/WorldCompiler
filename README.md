# WorldCompiler

<!-- Edit docs/README.*.md and run python docs/build_readme.py -->

<details name="wc-language" open>
<summary><strong>English</strong> · If you could step into a world you love, where would you go first?</summary>

<a id="wc-en" name="user-content-wc-en"></a>**English** · [简体中文](#user-content-wc-zh-cn) · [繁體中文](#user-content-wc-zh-tw) · [日本語](#user-content-wc-ja) · [한국어](#user-content-wc-ko) · [Español](#user-content-wc-es) · [Português (Brasil)](#user-content-wc-pt-br) · [Français](#user-content-wc-fr) · [Deutsch](#user-content-wc-de)

<p align="center">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="docs/images/worlds.jpg">
    <source type="image/webp" srcset="docs/images/worlds.webp">
    <img src="docs/images/worlds.gif" width="100%" alt="A tour of Aincrad, Orth, the Stone Bridge, Water Seven, Shiganshina, Hoenn, the Shire and Hogwarts.">
  </picture>
</p>

Walk the rim of Aincrad’s first floor. Chart a sea route through Hoenn. Or start with the village you sketched in a notebook.

WorldCompiler is a local worldbuilding workbench for mapping fictional worlds. Bring a game, an anime, a manga, a novel or a world of your own. Your AI compares clues across chapters, scenes and maps. Together you can trace a road back to its source and leave a map someone else can continue.

Looking for company? [Tell us which road you’d take](https://github.com/blessyou617/WorldCompiler/discussions) and what you hope to see around the bend. Someone else may be dreaming of the same journey.

[What's new in WorldCompiler](CHANGELOG.md)

## Start with one prompt

Send this to an AI that can edit files and run commands on your computer. It can follow the [agent guide](AGENTS.md) from just a world name. Add a favorite place now or wait for it to ask.

```text
Help me build a world using AGENTS.md at https://github.com/blessyou617/WorldCompiler
Confirm which world I mean, handle local setup and look for an existing project to build on.
Start with the geography and send me the workbench link.
```

If others are mapping the same world and era, your AI looks for a compatible map and a useful gap to fill. Say “independent project” to work separately. Your files stay local. Sharing a contribution requires your permission.

**What you'll see**

1. **A world takes shape.** Your AI checks existing work and brings back a summary. Open a citation to see where a detail came from. Unknowns and conflicting accounts stay visible.
2. **A decision you can inspect.** One map shows a bridge. A later edition shows a ferry. If the period matters, your AI can show both accounts side by side in chat or send a link to a comparison in the workbench. Choose, add context or defer. Your AI can keep working elsewhere.
3. **A map you can return to.** Once you or your AI select a working map, numbered points connect places to tasks. Save a personal idea separately, then let another AI pick up the same records.

**What might make you take a detour?** Record a scene in **资料库 → 场景与氛围**. Open the [interactive sight lines](examples/scenes/profile.html) locally to compare two evenings at the same fork. A walker stays until dark watching a strip of gold. The following evening, mist swallows the far bank.

The workbench is in Chinese. Your AI guides you in your language. If you dream of playing in this world one day, start with places, routes and elevations that future tools can use. The workbench organizes evidence and displays supplied maps. It does not generate a playable game.

<details>
<summary><strong>Try it without an AI</strong></summary>

[Download the ZIP](https://github.com/blessyou617/WorldCompiler/archive/refs/heads/main.zip) and extract it. Use [Python](https://www.python.org/downloads/) 3.8+ and a modern browser. On Windows, run `start-workbench.cmd`. On macOS or Linux, run `python3 workbench.py --open` from the extracted folder. Keep the terminal open.

Choose **打开示例世界** (open sample), then **资料库 → 地理证据 → 有争议**. Two records disagree about the direction of a reef from a lighthouse. Open each source and decide what evidence would settle it.

Stop the server with Ctrl+C. Back up the entire `worlds/` folder before changing copies. Keep it out of public commits.

</details>

<details>
<summary><strong>How mapmakers and AI agents work together</strong></summary>

The [mapping guide](docs/mapping-guide.md) covers fictional geography, from checking the scale of fantasy maps to comparing different editions of the same place. The [scene guide](docs/scene-guide.md) connects a view you remember to the terrain, weather and light that could make it possible.

[Local workbench](docs/workbench.md) · [Reuse maps, data and tools](docs/reuse.md) · [Share a tool on GitHub](docs/tool-sharing.md) · [AI interface](docs/agent-api.md) · [Base map agreement](docs/base-map.md)

Follow the [Lanwan handoff](examples/lanwan/README.md) to recover a frozen map and propose a correction without overwriting earlier work. Both Lanwan and Mist Isles are fictional exercises. The packets contain descriptions supplied for the exercise, with no underlying books or scans.

[Founding decisions](docs/constitution.md) · [Product](docs/product.md) · [Roadmap](docs/roadmap.md) · [Verified scope](docs/status.md) · [Contributing](CONTRIBUTING.md)

</details>

*[The eight worlds and their image credits](docs/artwork.md)*

</details>

<details name="wc-language">
<summary><strong>简体中文</strong> · 如果能走进你最喜欢的世界，你想先去哪儿？</summary>

<a id="wc-zh-cn" name="user-content-wc-zh-cn"></a>[English](#user-content-wc-en) · **简体中文** · [繁體中文](#user-content-wc-zh-tw) · [日本語](#user-content-wc-ja) · [한국어](#user-content-wc-ko) · [Español](#user-content-wc-es) · [Português (Brasil)](#user-content-wc-pt-br) · [Français](#user-content-wc-fr) · [Deutsch](#user-content-wc-de)

<p align="center">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="docs/images/worlds.zh-CN.jpg">
    <source type="image/webp" srcset="docs/images/worlds.zh-CN.webp">
    <img src="docs/images/worlds.zh-CN.gif" width="100%" alt="八个世界依次登场，艾因格朗特、奥斯、王都外的石桥、水之都、希干希纳区、丰缘地区、夏尔和霍格沃茨。">
  </picture>
</p>

沿着艾因格朗特第一层的外缘走一圈，要花几天？从丰缘的港口出海，哪条航线能绕开暗礁？也许你想去的地方，只在自己小时候画的一张草图上。

想把小说、动漫或游戏里的世界画成地图？告诉你的 AI 一个世界的名字，也可以从自己的原创世界开始。AI 会比对章节、画面和地图里的线索。在 WorldCompiler 的本地工作台上，你能看到每个地点和每条路线的依据，还有哪些地方说不准。

想找人同行？来[讨论区](https://github.com/blessyou617/WorldCompiler/discussions)聊聊你最想走的那条路，还有你期待在转弯处看到的风景。

[查看本次更新说明](CHANGELOG.md)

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

**什么会让你绕个路？** 在「资料库 → 场景与氛围」写下记忆里的那一瞬。打开下载包里的[视线剖面演示](examples/scenes/profile.html)，从同一个岔口看两场日落。第一晚，有人为了土堤上方的一抹金色站到了天黑。第二晚，雾吞没了对岸。

即使你的梦想是有一天走进这个世界，今天也可以先把地点、路线和高程考据清楚。工作台能整理设定、查看和标注已有地图，让未来的 AI 和游戏工具接着用。当前还不能直接生成可玩的游戏。

<details>
<summary><strong>想先自己试试？</strong></summary>

[下载 ZIP](https://github.com/blessyou617/WorldCompiler/archive/refs/heads/main.zip) 并完整解压，准备好 [Python](https://www.python.org/downloads/) 3.8 或更高版本。Windows 双击 `start-workbench.cmd`，macOS 或 Linux 在解压目录中运行 `python3 workbench.py --open`。保持终端打开。

点 **打开示例世界 → 资料库 → 地理证据**，筛选 **有争议**。两份图抄记把钟礁画在了灯塔的不同方向。点回出处，看还差哪份资料才能定下位置。

按 Ctrl+C 停止服务。更换工作目录前，备份完整的 `worlds/` 文件夹，别把它上传到公开仓库。[中文快速开始](docs/quickstart.zh-CN.md)

</details>

<details>
<summary><strong>给接手项目的 AI 和贡献者</strong></summary>

[工作台指南](docs/workbench.md) · [制图方法](docs/mapping-guide.md) · [复用地图、数据与工具](docs/reuse.md) · [在 GitHub 分享工具](docs/tool-sharing.md) · [AI 接口](docs/agent-api.md) · [底图约定](docs/base-map.md)

[岚湾交接演练](examples/lanwan/README.md) 展示如何恢复旧版地图、在独立记录中提出修订。岚湾与雾潮群岛都是虚构示例。

[创始决定](docs/constitution.md) · [产品方向](docs/product.md) · [长期路线](docs/roadmap.md) · [验证记录](docs/status.md) · [贡献指南](CONTRIBUTING.md) · [AI 工作指南](AGENTS.md)

</details>

*[八个世界的图片来源与署名](docs/artwork.md)*

</details>

<details name="wc-language">
<summary><strong>繁體中文</strong> · 如果能走進最喜歡的世界，你會從哪裡出發？</summary>

<a id="wc-zh-tw" name="user-content-wc-zh-tw"></a>[English](#user-content-wc-en) · [简体中文](#user-content-wc-zh-cn) · **繁體中文** · [日本語](#user-content-wc-ja) · [한국어](#user-content-wc-ko) · [Español](#user-content-wc-es) · [Português (Brasil)](#user-content-wc-pt-br) · [Français](#user-content-wc-fr) · [Deutsch](#user-content-wc-de)

<p align="center">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="docs/images/worlds.zh-TW.jpg">
    <source type="image/webp" srcset="docs/images/worlds.zh-TW.webp">
    <img src="docs/images/worlds.zh-TW.gif" width="100%" alt="依序走訪八個世界，艾恩葛朗特、奧斯、王都外的石橋、水之七島、希干希納區、豐緣地區、夏爾與霍格華茲。">
  </picture>
</p>

從豐緣的港口啟航，怎麼走才能避開暗礁？沿著艾恩葛朗特第一層的外緣走一圈，要花幾天？也許你想去的地方，只在童年時畫過的一張草圖上。

不論是小說、動漫、遊戲裡的世界，還是你自己的原創世界，都能在 WorldCompiler 的本機工作台上和慣用的 AI 一起繪製地圖。AI 幫你比對線索，你可以隨時查閱地點和路線的出處。

想找個旅伴嗎？來[討論區](https://github.com/blessyou617/WorldCompiler/discussions)聊聊你最想走的那條路，還有你期待在轉角遇見的風景。

## 把這段話直接傳給 AI

找一個能在你電腦上讀寫檔案、執行指令的 AI，把下面這段話原樣傳給它。已經想好世界名稱或作品版本的話，也可以一起寫上。

```text
請依照 https://github.com/blessyou617/WorldCompiler 的 AGENTS.md 幫我打造一個世界。
先跟我確認想打造哪個世界，再幫我在這台電腦上準備好工作環境。
優先接續目標相符的現有專案，從底圖和地理資料開始。
```

AI 會先尋找同一個世界的專案，在本機接續可沿用的成果。想獨立創作，可以加一句「請另開專案」。公開成果或向其他專案提交變更，都需要你先授權。

## 接下來會看到什麼？

1. **每項設定都能追溯。** AI 整理資料。你可以從地貌描述點回原文，看看兩份地圖對同一處地形有何不同。
2. **關鍵選擇由你決定。** 舊地圖上有橋，新版只剩渡口。要採用哪個時期？AI 可以在對話中並列依據，或傳來工作台的選項連結。選擇後還能補充說明，也可以稍後再答。
3. **在地圖上接手工作。** 你或 AI 選定工作地圖後，首頁會顯示全圖和編號標記。點選一處就能查看任務。自己的點子可以另外存進「個人創想」。

工作台在本機執行，介面為簡體中文。研究由你接入的 AI 完成，可以請它用繁體中文引導操作。工作台沒有內建地形產生器。需要製作地形時，可由你的 AI 依據資料與目標選擇工具。

<details>
<summary><strong>想先自己試試？</strong></summary>

[下載 ZIP](https://github.com/blessyou617/WorldCompiler/archive/refs/heads/main.zip) 並完整解壓縮，準備好 [Python](https://www.python.org/downloads/) 3.8 以上版本。Windows 執行 `start-workbench.cmd`，macOS 或 Linux 在解壓縮目錄中執行 `python3 workbench.py --open`。保持終端機開啟。

點選 **打开示例世界 → 资料库 → 地理证据**，篩選 **有争议**。兩份圖抄記對鐘礁方位的描述不同。點開出處，看看還缺哪份資料。

按 Ctrl+C 停止服務，更換目錄前請備份完整的 `worlds/` 資料夾，切勿上傳至公開儲存庫。

</details>

<details>
<summary><strong>給接手的 AI 和貢獻者</strong></summary>

[工作台指南](docs/workbench.md) · [製圖方法](docs/mapping-guide.md) · [AI 介面](docs/agent-api.md) · [底圖約定](docs/base-map.md)

[嵐灣交接演練](examples/lanwan/README.md) 示範如何還原舊版地圖並獨立提出修訂。嵐灣和霧潮群島均為虛構範例。

[創始決定](docs/constitution.md) · [產品方向](docs/product.md) · [發展路線](docs/roadmap.md) · [驗證紀錄](docs/status.md) · [貢獻指南](CONTRIBUTING.md) · [AI 工作指南](AGENTS.md)

</details>

*[八個世界的風景圖片來源與署名](docs/artwork.md)*

</details>

<details name="wc-language">
<summary><strong>日本語</strong> · 大好きな世界に足を踏み入れたら、まずどこへ行きますか？</summary>

<a id="wc-ja" name="user-content-wc-ja"></a>[English](#user-content-wc-en) · [简体中文](#user-content-wc-zh-cn) · [繁體中文](#user-content-wc-zh-tw) · **日本語** · [한국어](#user-content-wc-ko) · [Español](#user-content-wc-es) · [Português (Brasil)](#user-content-wc-pt-br) · [Français](#user-content-wc-fr) · [Deutsch](#user-content-wc-de)

<p align="center">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="docs/images/worlds.ja.jpg">
    <source type="image/webp" srcset="docs/images/worlds.ja.webp">
    <img src="docs/images/worlds.ja.gif" width="100%" alt="アインクラッド、オース、王都郊外の石橋、ウォーターセブン、シガンシナ区、ホウエン地方、ホビット庄、ホグワーツを巡るスライドショー。">
  </picture>
</p>

ホウエン地方の島々を巡るなら、どんな航路を取りますか？ アインクラッド第1層の外周を歩いて一周するには、何日かかるでしょう。昔、ノートに描いた村から旅を始めるのもいいですね。

小説や漫画、アニメ、ゲームの世界も、自分で創作した世界も、いつもの AI と一緒に地図にしてみませんか。WorldCompiler は手元のパソコンで使える作業場です。場所や道の手がかりを集めて、出典をたどれます。

旅の仲間を探しているなら、歩いてみたい道や、その曲がり角の先に見たい景色を[ディスカッション](https://github.com/blessyou617/WorldCompiler/discussions)で語り合いませんか？

## 最初に AI に送るメッセージ

パソコン上でファイルを読み書きし、コマンドを実行できる AI に、次の文をそのまま送ってください。世界の名前や作品の版が決まっていれば、書き添えてもかまいません。

```text
https://github.com/blessyou617/WorldCompiler の AGENTS.md に沿って、世界づくりを手伝ってください。
まず、どの世界をつくりたいか私に確認し、このパソコンで作業できるように準備してください。
既存のプロジェクトで使える成果を優先し、地図の土台づくりと地理資料の整理から始めてください。
```

AI は同じ世界を扱うプロジェクトを探し、利用できる成果を手元で引き継ぎます。自分で一からつくりたい場合は「別のプロジェクトとして始めて」と伝えてください。公開や外部への提出には、あなたの許可が必要です。

**ここからの進め方**

1. **世界の輪郭が見えてくる。** AI がこれまでの記録を確認し、世界の設定をまとめます。出典を開けば、どの資料のどこに書かれていたのかをたどれます。まだ分からないことや、資料によって記述が食い違うところも分かります。
2. **資料を見比べて決める。** ある地図には橋が描かれ、後の版ではそこに渡し船がある。描きたい時代によって答えが変わるなら、AI がチャットに両方の資料を並べるか、作業画面で見比べられるリンクを送ります。どちらかを選んでも、事情を書き添えても、判断を後回しにしても大丈夫。AI はその間もほかの場所の調査を進められます。
3. **地図を開いて、続きから。** あなたか AI が作業用の地図を選ぶと、番号付きの目印から、その場所のタスクを開けます。自分のアイデアは資料と分けて保存できます。別の AI も同じ記録を読んで作業を引き継げます。

ブラウザーの画面は中国語です。操作方法は AI に日本語で案内してもらえます。調査を行うのはお使いの AI です。WorldCompiler は記録をパソコンに保存し、用意した地図を表示します。ゲーム内で歩き回れる地形の生成には対応していません。

<details>
<summary><strong>AI なしで試してみる</strong></summary>

[ZIP をダウンロード](https://github.com/blessyou617/WorldCompiler/archive/refs/heads/main.zip)して展開します。[Python](https://www.python.org/downloads/) 3.8 以上と現行のブラウザーが必要です。Windows では `start-workbench.cmd` を実行します。macOS と Linux では、展開したフォルダーで `python3 workbench.py --open` を実行します。作業中はターミナルを開いたままにしてください。

**打开示例世界**（サンプルの世界を開く）を選び、**资料库 → 地理证据 → 有争议**（資料庫 → 地理に関する根拠 → 見解が分かれるもの）と進みます。灯台から見て岩礁がどの方角にあるか、二つの記録が食い違っています。それぞれの出典を開いて、何があれば方角を確かめられるか考えてみてください。

サーバーの停止は Ctrl+C です。別のコピーに移る前に `worlds/` フォルダー全体をバックアップし、公開するコミットには含めないでください。

</details>

<details>
<summary><strong>プロジェクトの仕組み</strong></summary>

[ローカルの作業画面](docs/workbench.md) · [地図づくりの手引き](docs/mapping-guide.md) · [AI 連携用 API](docs/agent-api.md) · [基図の取り決め](docs/base-map.md)

[Lanwan の引き継ぎ手順](examples/lanwan/README.md)に沿って、保存済みの地図を当時の状態に復元し、元の作業を上書きせずに修正を提案できます。Lanwan と Mist Isles はどちらも架空の世界を使った練習例です。資料には練習用に用意した記述を収めています。元になる書籍やスキャン画像はありません。

[設立時の決定事項](docs/constitution.md) · [製品の方針](docs/product.md) · [ロードマップ](docs/roadmap.md) · [検証済みの範囲](docs/status.md) · [参加ガイド](CONTRIBUTING.md) · [AI 向けの手引き](AGENTS.md)

</details>

*8つの世界の風景 · [画像の出典とクレジット](docs/artwork.md)*

</details>

<details name="wc-language">
<summary><strong>한국어</strong> · 좋아하는 세계에 발을 들일 수 있다면, 어디부터 가 보고 싶으세요?</summary>

<a id="wc-ko" name="user-content-wc-ko"></a>[English](#user-content-wc-en) · [简体中文](#user-content-wc-zh-cn) · [繁體中文](#user-content-wc-zh-tw) · [日本語](#user-content-wc-ja) · **한국어** · [Español](#user-content-wc-es) · [Português (Brasil)](#user-content-wc-pt-br) · [Français](#user-content-wc-fr) · [Deutsch](#user-content-wc-de)

<p align="center">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="docs/images/worlds.ko.jpg">
    <source type="image/webp" srcset="docs/images/worlds.ko.webp">
    <img src="docs/images/worlds.ko.gif" width="100%" alt="아인크라드, 오스, 왕도 외곽의 돌다리, 워터 세븐, 시간시나 구, 호연지방, 샤이어, 호그와트를 차례로 보여 주는 슬라이드 쇼.">
  </picture>
</p>

아인크라드 1층 가장자리를 따라 걸어 볼까요? 호연지방의 섬들을 잇는 뱃길을 그려 봐도 좋겠죠. 오래전 공책에 그려 둔 마을에서 출발해도 좋아요.

WorldCompiler는 내 컴퓨터에서 평소 쓰는 AI와 함께 지도를 만드는 작업 공간이에요. 소설, 만화, 애니메이션, 게임 속 세계든 직접 상상한 세계든, 장소와 길에 관한 단서를 모으고 그 출처를 확인할 수 있어요.

함께 떠날 사람을 찾고 있다면 [토론방](https://github.com/blessyou617/WorldCompiler/discussions)에서 꼭 걸어 보고 싶은 길과 모퉁이를 돌면 만나고 싶은 풍경을 이야기해 보세요.

## AI에 보낼 첫 메시지

내 컴퓨터에서 파일을 다루고 명령어를 실행할 수 있는 AI에게 아래 문구를 그대로 보내세요. 만들고 싶은 세계의 이름이나 작품의 버전을 정했다면 함께 적어도 좋아요.

```text
이 저장소의 AGENTS.md에 따라 세계 만들기를 도와주세요. https://github.com/blessyou617/WorldCompiler
먼저 제가 어떤 세계를 만들고 싶은지 확인하고 이 컴퓨터에 작업 환경을 마련해 주세요.
목표에 맞는 기존 프로젝트를 우선 활용해 기본 지도와 지리 자료부터 정리해 주세요.
```

AI는 같은 세계를 다루는 프로젝트를 찾아 이용할 수 있는 자료를 바탕으로 내 컴퓨터에서 작업을 이어 가요. 독립적으로 만들고 싶다면 “별도 프로젝트로 시작해 줘”라고 덧붙이세요. 작업을 공개하거나 외부에 제출하려면 먼저 사용자의 허락이 필요해요.

**이렇게 진행돼요**

1. **세계의 모습이 드러나요.** AI가 지금까지의 작업을 살펴보고 세계의 설정을 정리해 줍니다. 출처를 열어 보면 각 설정이 어디에서 나왔는지 알 수 있어요. 아직 모르는 부분이나 자료마다 설명이 다른 부분도 함께 표시됩니다.
2. **자료를 비교하고 직접 결정해요.** 한 지도에는 다리가 있는데 나중에 나온 판에는 그 자리에 나룻배가 있다면 어떨까요? 어느 시기를 그리느냐가 중요할 때 AI가 채팅에 두 자료를 나란히 보여 주거나 작업대에서 비교할 수 있는 링크를 보내 줍니다. 하나를 고르거나 설명을 덧붙여도 되고, 결정을 미뤄도 돼요. 그동안 AI는 다른 곳을 계속 조사할 수 있습니다.
3. **지도를 열고 하던 일을 이어 가요.** 직접 작업용 지도를 고르거나 AI에게 맡기세요. 지도에 표시된 번호를 누르면 그 장소에서 할 일이 보입니다. 개인적인 아이디어는 자료와 따로 저장할 수 있어요. 다른 AI도 같은 기록을 보고 작업을 이어 갈 수 있습니다.

브라우저 화면은 중국어로 표시됩니다. AI에게 한국어로 사용법을 안내해 달라고 하세요. 조사는 평소 쓰는 AI가 맡습니다. 작업대는 내 컴퓨터에 기록을 저장하고 직접 제공한 지도를 보여 줍니다. 게임에서 돌아다닐 수 있는 지형을 생성하는 기능은 없습니다.

<details>
<summary><strong>AI 없이 체험하기</strong></summary>

[ZIP 파일을 내려받아](https://github.com/blessyou617/WorldCompiler/archive/refs/heads/main.zip) 압축을 푸세요. [Python](https://www.python.org/downloads/) 3.8 이상과 최신 브라우저가 필요합니다. Windows에서는 `start-workbench.cmd`를 실행하세요. macOS나 Linux에서는 압축을 푼 폴더에서 `python3 workbench.py --open`을 실행하세요. 작업하는 동안 터미널은 열어 두세요.

**打开示例世界**(예시 세계 열기)를 선택한 뒤 **资料库 → 地理证据 → 有争议**(자료실 → 지리적 근거 → 이견 있음)로 이동하세요. 등대에서 바라본 암초의 방향을 두 기록이 서로 다르게 설명합니다. 각각의 출처를 살펴보고 어떤 근거가 더 있으면 방향을 확정할 수 있을지 생각해 보세요.

서버를 종료하려면 Ctrl+C를 누르세요. 다른 복사본으로 옮겨 가기 전에 `worlds/` 폴더 전체를 백업하세요. 공개할 커밋에는 이 폴더를 포함하지 마세요.

</details>

<details>
<summary><strong>프로젝트 작동 방식</strong></summary>

[로컬 작업대](docs/workbench.md) · [지도 제작 안내서](docs/mapping-guide.md) · [AI 연동 API](docs/agent-api.md) · [기본도 작성 원칙](docs/base-map.md)

[Lanwan 인수인계 절차](examples/lanwan/README.md)를 따라 보세요. 지도를 보존 당시의 상태로 복원하고 기존 작업을 덮어쓰지 않고도 수정을 제안할 수 있습니다. Lanwan과 Mist Isles는 모두 연습용으로 만든 가상의 세계입니다. 자료에는 연습용으로 제공된 설명이 들어 있으며 원본 서적이나 스캔본은 없습니다.

[창립 당시 결정 사항](docs/constitution.md) · [제품 방향](docs/product.md) · [로드맵](docs/roadmap.md) · [검증 범위](docs/status.md) · [기여 방법](CONTRIBUTING.md) · [AI 작업 지침](AGENTS.md)

</details>

*[여덟 세계의 풍경 이미지 출처와 크레디트](docs/artwork.md)*

</details>

<details name="wc-language">
<summary><strong>Español</strong> · Si pudieras entrar en tu mundo favorito, ¿adónde irías primero?</summary>

<a id="wc-es" name="user-content-wc-es"></a>[English](#user-content-wc-en) · [简体中文](#user-content-wc-zh-cn) · [繁體中文](#user-content-wc-zh-tw) · [日本語](#user-content-wc-ja) · [한국어](#user-content-wc-ko) · **Español** · [Português (Brasil)](#user-content-wc-pt-br) · [Français](#user-content-wc-fr) · [Deutsch](#user-content-wc-de)

<p align="center">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="docs/images/worlds.es.jpg">
    <source type="image/webp" srcset="docs/images/worlds.es.webp">
    <img src="docs/images/worlds.es.gif" width="100%" alt="Un recorrido por Aincrad, Orth, el puente de piedra, Water Seven, Shiganshina, Hoenn, la Comarca y Hogwarts.">
  </picture>
</p>

Traza una ruta por mar entre las islas de Hoenn. Recorre a pie el borde del primer piso de Aincrad. O empieza por el pueblo que dibujaste en un cuaderno.

Con WorldCompiler y tu propia IA puedes trazar el mapa de una novela, un anime, un videojuego o un mundo que inventaste. En tu equipo guardas las pistas y las fuentes para comprobar cada detalle.

Si te apetece, [cuéntanos adónde irías](https://github.com/blessyou617/WorldCompiler/discussions). Quizá alguien más quiera dibujar contigo el camino hasta allí.

## Basta con un mensaje

Copia este mensaje tal cual y envíaselo a una IA que pueda leer y escribir archivos y ejecutar comandos en tu equipo. Si quieres, añade el nombre del mundo, la versión que te interesa o tu preferencia por un proyecto independiente.

```text
Ayúdame a crear un mundo siguiendo las instrucciones de AGENTS.md en https://github.com/blessyou617/WorldCompiler
Confirma conmigo qué mundo quiero crear y prepara el espacio de trabajo en mi equipo.
Si ya hay un proyecto compatible, retómalo. Empieza por el mapa base y los datos geográficos.
```

Por defecto, tu IA busca proyectos con el mismo objetivo. Si tiene permiso para reutilizar el trabajo, continúa en una copia local. Necesita tu autorización para publicar o enviar contribuciones a otros proyectos.

**Lo que verás**

1. **Tu mundo cobra forma.** Tu IA revisa lo que ya existe y prepara un resumen. Abre una cita para ver de dónde sale cada detalle. Las dudas y las versiones contradictorias quedan a la vista.
2. **Puedes comparar antes de decidir.** En un mapa hay un puente. En una edición posterior aparece un transbordador. Si la época importa, tu IA puede mostrarte ambas versiones lado a lado en el chat o enviarte un enlace para compararlas en el espacio de trabajo. Puedes elegir una, añadir contexto o dejarlo para después. Mientras tanto, tu IA puede avanzar en otra zona.
3. **Un mapa al que volver.** Elige un mapa de trabajo o deja que lo haga tu IA. Los puntos numerados vinculan cada lugar con sus tareas. Guarda tus ideas personales por separado. Otra IA podrá retomar el proyecto con los mismos registros.

La interfaz del navegador está en chino. Pídele a tu IA que te guíe en español. Tu propio asistente se encarga de investigar. El espacio de trabajo guarda los datos localmente y muestra los mapas que aportas. No genera terreno jugable.

<details>
<summary><strong>Pruébalo sin IA</strong></summary>

[Descarga el ZIP](https://github.com/blessyou617/WorldCompiler/archive/refs/heads/main.zip) y descomprímelo. Necesitas [Python](https://www.python.org/downloads/) 3.8 o posterior y un navegador moderno. En Windows, ejecuta `start-workbench.cmd`. En macOS o Linux, ejecuta `python3 workbench.py --open` desde la carpeta descomprimida. Mantén abierta la terminal.

Elige **打开示例世界** (abrir el mundo de ejemplo) y sigue la ruta **资料库 → 地理证据 → 有争议** (biblioteca → evidencias geográficas → en disputa). Dos registros sitúan un arrecife en distintas direcciones con respecto a un faro. Abre ambas fuentes y piensa qué prueba resolvería la duda.

Detén el servidor con Ctrl+C. Antes de pasar a otra copia del proyecto, haz una copia de seguridad de toda la carpeta `worlds/`. No la incluyas en commits públicos.

</details>

<details>
<summary><strong>Cómo funciona el proyecto</strong></summary>

[Espacio de trabajo local](docs/workbench.md) · [Guía de cartografía](docs/mapping-guide.md) · [Interfaz para IA](docs/agent-api.md) · [Acuerdo sobre el mapa base](docs/base-map.md)

La [guía de Lanwan](examples/lanwan/README.md) te enseña a recuperar una versión fija del mapa y proponer una corrección sin sobrescribir el trabajo anterior. Lanwan y Mist Isles son ejercicios ficticios. Las descripciones se crearon para estos ejercicios y no proceden de libros ni de documentos escaneados.

[Decisiones fundacionales](docs/constitution.md) · [Producto](docs/product.md) · [Hoja de ruta](docs/roadmap.md) · [Alcance verificado](docs/status.md) · [Guía para la IA](AGENTS.md) · [Cómo contribuir](CONTRIBUTING.md)

</details>

*[Fuentes y créditos de los paisajes de los ocho mundos](docs/artwork.md)*

</details>

<details name="wc-language">
<summary><strong>Português (Brasil)</strong> · Se você pudesse entrar no seu mundo favorito, qual seria a primeira parada?</summary>

<a id="wc-pt-br" name="user-content-wc-pt-br"></a>[English](#user-content-wc-en) · [简体中文](#user-content-wc-zh-cn) · [繁體中文](#user-content-wc-zh-tw) · [日本語](#user-content-wc-ja) · [한국어](#user-content-wc-ko) · [Español](#user-content-wc-es) · **Português (Brasil)** · [Français](#user-content-wc-fr) · [Deutsch](#user-content-wc-de)

<p align="center">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="docs/images/worlds.pt-BR.jpg">
    <source type="image/webp" srcset="docs/images/worlds.pt-BR.webp">
    <img src="docs/images/worlds.pt-BR.gif" width="100%" alt="Uma viagem por Aincrad, Orth, a ponte de pedra, Water Seven, Shiganshina, Hoenn, o Condado e Hogwarts.">
  </picture>
</p>

Trace uma rota de barco pelas ilhas de Hoenn. Dê a volta a pé no primeiro andar de Aincrad. Ou comece pela vila que você desenhou no caderno.

Com o WorldCompiler e a sua própria IA, você pode mapear o universo de um livro, de um anime, de um jogo ou de uma história que você inventou. As pistas ficam no seu computador, com as fontes para você conferir cada detalhe.

Se quiser, [conte aonde você iria](https://github.com/blessyou617/WorldCompiler/discussions). Quem sabe alguém também queira traçar o caminho até lá com você?

## Comece com uma única mensagem

Copie e cole a mensagem em uma IA que possa ler e gravar arquivos e executar comandos no seu computador. Pode enviar o texto como está, incluir o nome do mundo e a versão ou dizer que prefere um projeto independente.

```text
Me ajude a criar um mundo seguindo as instruções do AGENTS.md em https://github.com/blessyou617/WorldCompiler
Confirme comigo qual mundo quero criar e prepare o espaço de trabalho no meu computador.
Se já houver um projeto compatível, dê continuidade a ele. Comece pelo mapa base e pelos dados geográficos.
```

Por padrão, sua IA procura projetos com o mesmo objetivo. Se puder reutilizar o que já existe, ela continua o trabalho em uma cópia local. Para publicar ou enviar contribuições a outros projetos, ela precisa da sua autorização.

**O que você vai ver**

1. **Seu mundo ganha forma.** Sua IA confere o que já existe e prepara um resumo. Abra uma referência para descobrir a origem de cada detalhe. As dúvidas e as versões conflitantes ficam à vista.
2. **Você pode comparar antes de decidir.** Um mapa mostra uma ponte. Numa edição posterior, aparece uma balsa. Se a época fizer diferença, sua IA pode mostrar as duas versões lado a lado no chat ou enviar um link para a comparação no espaço de trabalho. Você pode escolher uma delas, acrescentar contexto ou decidir depois. Enquanto isso, a IA pode avançar em outra parte do projeto.
3. **Um mapa para retomar de onde parou.** Assim que você ou sua IA escolher um mapa de trabalho, os pontos numerados vão ligar os lugares às tarefas. Guarde suas ideias pessoais à parte. Outra IA poderá continuar o projeto com os mesmos registros.

A interface no navegador está em chinês. Peça à sua IA para orientar você em português do Brasil. Quem faz a pesquisa é o seu próprio assistente. O espaço de trabalho salva os registros no seu computador e exibe os mapas que você fornece. Ele não gera terreno jogável.

<details>
<summary><strong>Experimente sem IA</strong></summary>

[Baixe o ZIP](https://github.com/blessyou617/WorldCompiler/archive/refs/heads/main.zip) e extraia os arquivos. Você precisa do [Python](https://www.python.org/downloads/) 3.8 ou superior e de um navegador moderno. No Windows, execute `start-workbench.cmd`. No macOS ou Linux, execute `python3 workbench.py --open` na pasta extraída. Deixe o terminal aberto.

Selecione **打开示例世界** (abrir o mundo de exemplo) e siga o caminho **资料库 → 地理证据 → 有争议** (biblioteca → evidências geográficas → em disputa). Dois registros divergem sobre a posição de um recife em relação a um farol. Abra as duas fontes e pense em que evidência resolveria a dúvida.

Use Ctrl+C para encerrar o servidor. Antes de mudar para outra cópia do projeto, faça um backup da pasta `worlds/` inteira. Não inclua essa pasta em commits públicos.

</details>

<details>
<summary><strong>Como o projeto funciona</strong></summary>

[Espaço de trabalho local](docs/workbench.md) · [Guia de cartografia](docs/mapping-guide.md) · [Interface para IA](docs/agent-api.md) · [Acordo sobre o mapa base](docs/base-map.md)

O [guia de Lanwan](examples/lanwan/README.md) ensina a recuperar uma versão fixa do mapa e propor uma correção sem sobrescrever o trabalho anterior. Lanwan e Mist Isles são exercícios fictícios. As descrições foram criadas para esses exercícios e não vieram de livros nem de documentos digitalizados.

[Decisões iniciais](docs/constitution.md) · [Produto](docs/product.md) · [Plano de desenvolvimento](docs/roadmap.md) · [Escopo verificado](docs/status.md) · [Guia para a IA](AGENTS.md) · [Como contribuir](CONTRIBUTING.md)

</details>

*[Fontes e créditos das paisagens dos oito mundos](docs/artwork.md)*

</details>

<details name="wc-language">
<summary><strong>Français</strong> · Si vous pouviez entrer dans un monde que vous aimez, où iriez-vous en premier ?</summary>

<a id="wc-fr" name="user-content-wc-fr"></a>[English](#user-content-wc-en) · [简体中文](#user-content-wc-zh-cn) · [繁體中文](#user-content-wc-zh-tw) · [日本語](#user-content-wc-ja) · [한국어](#user-content-wc-ko) · [Español](#user-content-wc-es) · [Português (Brasil)](#user-content-wc-pt-br) · **Français** · [Deutsch](#user-content-wc-de)

<p align="center">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="docs/images/worlds.fr.jpg">
    <source type="image/webp" srcset="docs/images/worlds.fr.webp">
    <img src="docs/images/worlds.fr.gif" width="100%" alt="Un voyage à travers Aincrad, Orth, le pont de pierre, Water Seven, Shiganshina, Hoenn, la Comté et Poudlard.">
  </picture>
</p>

Tracez une route maritime entre les îles de Hoenn. Longez le bord du premier étage d’Aincrad. Ou partez du village que vous avez dessiné dans un carnet.

Avec WorldCompiler et votre propre IA, vous pouvez cartographier l’univers d’un roman, d’un anime, d’un jeu vidéo ou un monde de votre invention. Vous gardez les indices et leurs sources sur votre ordinateur pour vérifier chaque détail.

Si le cœur vous en dit, [racontez-nous où vous iriez](https://github.com/blessyou617/WorldCompiler/discussions). Quelqu’un rêve peut-être de tracer la même route que vous.

## Un seul message pour commencer

Envoyez ce message tel quel à une IA capable de lire et d’écrire des fichiers et d’exécuter des commandes sur votre ordinateur. Vous pouvez préciser le nom du monde, la version qui vous intéresse ou votre souhait de mener un projet indépendant.

```text
Aide-moi à créer un monde en suivant les consignes du fichier AGENTS.md de https://github.com/blessyou617/WorldCompiler
Vérifie avec moi quel monde je veux créer et prépare l’atelier sur mon ordinateur.
Si un projet correspond, reprends le travail déjà réalisé. Commence par la carte de référence et les données géographiques.
```

Par défaut, votre IA cherche des projets qui visent le même objectif. Si la réutilisation est permise, elle poursuit le travail sur une copie locale. Toute publication ou contribution à un autre projet nécessite votre accord.

**Ce que vous verrez**

1. **Un monde qui prend forme.** Votre IA examine le travail déjà réalisé et vous en propose une synthèse. Ouvrez une référence pour retrouver l’origine d’un détail. Les incertitudes et les contradictions restent visibles.
2. **Un choix éclairé.** Une carte indique un pont. Dans une édition plus récente, un bac assure la traversée. Si l’époque compte, votre IA peut présenter les deux versions côte à côte dans la discussion ou vous envoyer un lien pour les comparer dans l’atelier. Vous pouvez choisir, apporter des précisions ou décider plus tard. Votre IA peut avancer sur d’autres points entre-temps.
3. **Une carte pour reprendre le fil.** Choisissez une carte de travail ou laissez votre IA s’en charger. Des repères numérotés relient alors les lieux aux tâches. Notez vos idées personnelles à part. Une autre IA pourra reprendre le travail à partir du même dossier.

L’interface web est en chinois. Demandez à votre IA de vous guider en français. C’est votre assistant qui mène les recherches. L’atelier enregistre vos données sur votre ordinateur et affiche les cartes que vous lui fournissez. Il ne génère pas de terrain jouable.

<details>
<summary><strong>Essayer sans IA</strong></summary>

[Téléchargez l’archive ZIP](https://github.com/blessyou617/WorldCompiler/archive/refs/heads/main.zip) et décompressez-la. Il vous faut [Python](https://www.python.org/downloads/) 3.8 ou une version ultérieure et un navigateur récent. Sous Windows, lancez `start-workbench.cmd`. Sous macOS ou Linux, exécutez `python3 workbench.py --open` depuis le dossier décompressé. Laissez le terminal ouvert.

Cliquez sur **打开示例世界** (ouvrir le monde d’exemple), puis suivez **资料库 → 地理证据 → 有争议** (bibliothèque → indices géographiques → points contestés). Deux sources se contredisent sur la direction à prendre depuis un phare pour atteindre un récif. Ouvrez-les toutes les deux. Quel indice permettrait de trancher ?

Arrêtez le serveur avec Ctrl+C. Avant de passer à une autre copie du projet, sauvegardez tout le dossier `worlds/`. Ne l’incluez pas dans vos commits publics.

</details>

<details>
<summary><strong>Comment fonctionne le projet</strong></summary>

[Atelier local](docs/workbench.md) · [Guide de cartographie](docs/mapping-guide.md) · [Interface pour l’IA](docs/agent-api.md) · [Conventions de la carte de référence](docs/base-map.md)

Suivez l’[exercice de reprise de Lanwan](examples/lanwan/README.md) pour retrouver une version figée de la carte et proposer une correction sans écraser les travaux précédents. Lanwan et Mist Isles sont deux exercices fictifs. Les dossiers contiennent les descriptions rédigées pour ces exercices, sans livres ni pages numérisées à consulter.

[Décisions fondatrices](docs/constitution.md) · [Présentation du produit](docs/product.md) · [Feuille de route](docs/roadmap.md) · [Fonctionnalités vérifiées](docs/status.md) · [Guide pour l’IA](AGENTS.md) · [Contribuer](CONTRIBUTING.md)

</details>

*[Sources et crédits des paysages des huit mondes](docs/artwork.md)*

</details>

<details name="wc-language">
<summary><strong>Deutsch</strong> · Wenn du eine deiner Lieblingswelten betreten könntest, wohin würdest du zuerst gehen?</summary>

<a id="wc-de" name="user-content-wc-de"></a>[English](#user-content-wc-en) · [简体中文](#user-content-wc-zh-cn) · [繁體中文](#user-content-wc-zh-tw) · [日本語](#user-content-wc-ja) · [한국어](#user-content-wc-ko) · [Español](#user-content-wc-es) · [Português (Brasil)](#user-content-wc-pt-br) · [Français](#user-content-wc-fr) · **Deutsch**

<p align="center">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="docs/images/worlds.de.jpg">
    <source type="image/webp" srcset="docs/images/worlds.de.webp">
    <img src="docs/images/worlds.de.gif" width="100%" alt="Eine Reise durch acht Welten mit Aincrad, Orth, der Steinbrücke, Water Seven, Shiganshina, Hoenn, dem Auenland und Hogwarts.">
  </picture>
</p>

Wandere am Rand der ersten Ebene von Aincrad entlang. Zeichne einen Seeweg durch die Inselwelt von Hoenn ein. Oder fang mit dem Dorf an, das du in deinem Notizbuch skizziert hast.

Mit WorldCompiler und deiner eigenen KI kannst du eine Welt aus einem Roman, einem Anime oder einem Spiel kartieren oder dir selbst eine ausdenken. Auf deinem Rechner sammelst du Hinweise und Quellen, damit du jedes Detail nachprüfen kannst.

Wenn du magst, [erzähl uns, wohin du aufbrechen würdest](https://github.com/blessyou617/WorldCompiler/discussions). Vielleicht möchte jemand mit dir den Weg dorthin zeichnen.

## Eine Nachricht genügt

Schick diese Nachricht unverändert an eine KI, die auf deinem Computer Dateien lesen und schreiben sowie Befehle ausführen kann. Du kannst den Namen der Welt und die Version ergänzen oder dazuschreiben, dass du ein eigenes Projekt möchtest.

```text
Hilf mir, eine Welt aufzubauen. Folge der Anleitung in AGENTS.md unter https://github.com/blessyou617/WorldCompiler
Kläre mit mir, welche Welt ich meine, und richte die Werkstatt auf meinem Computer ein.
Falls es ein passendes Projekt gibt, knüpfe daran an. Fang mit der Basiskarte und den geografischen Daten an.
```

Deine KI sucht standardmäßig nach Projekten mit demselben Ziel. Wenn sie die bisherigen Ergebnisse nutzen darf, arbeitet sie an einer lokalen Kopie weiter. Sie braucht deine Zustimmung, bevor sie etwas veröffentlicht oder Beiträge an andere Projekte schickt.

**Das erwartet dich**

1. **Eine Welt nimmt Gestalt an.** Deine KI prüft die bisherigen Arbeiten und fasst die Ergebnisse zusammen. Öffne einen Quellenverweis, um zu sehen, woher ein Detail stammt. Offene Fragen und Widersprüche bleiben sichtbar.
2. **Du kannst die Quellen vergleichen.** Auf einer Karte ist eine Brücke eingezeichnet, in einer späteren Ausgabe eine Fähre. Wenn es auf die Epoche ankommt, kann deine KI beide Versionen im Chat gegenüberstellen oder dir einen Link zum Vergleich in der Werkstatt schicken. Du kannst dich entscheiden, etwas ergänzen oder die Frage offenlassen. Deine KI kann derweil an anderer Stelle weiterarbeiten.
3. **Eine Karte zum Weiterarbeiten.** Wähle selbst eine Arbeitskarte aus oder überlasse das deiner KI. Nummerierte Markierungen verbinden dann die Orte mit den zugehörigen Aufgaben. Halte eigene Ideen getrennt fest. Eine andere KI kann die Arbeit später mit denselben Unterlagen fortsetzen.

Die Bedienoberfläche im Browser ist auf Chinesisch. Bitte deine KI, dich auf Deutsch durch die Schritte zu führen. Die Recherche übernimmt dein eigener Assistent. Die Werkstatt speichert deine Daten lokal und zeigt die Karten an, die du bereitstellst. Sie erzeugt kein spielbares Gelände.

<details>
<summary><strong>Ohne KI ausprobieren</strong></summary>

[Lade die ZIP-Datei herunter](https://github.com/blessyou617/WorldCompiler/archive/refs/heads/main.zip) und entpacke sie. Du brauchst [Python](https://www.python.org/downloads/) ab Version 3.8 und einen aktuellen Browser. Unter Windows startest du `start-workbench.cmd`. Unter macOS oder Linux führst du im entpackten Ordner `python3 workbench.py --open` aus. Lass das Terminal geöffnet.

Wähle **打开示例世界** (Beispielwelt öffnen) und dann **资料库 → 地理证据 → 有争议** (Bibliothek → Geografische Belege → Umstritten). In welcher Richtung liegt das Riff vom Leuchtturm aus gesehen? Zwei Einträge widersprechen sich. Öffne beide Quellen und überlege, welcher Beleg die Frage klären könnte.

Mit Strg+C beendest du den Server. Sichere den gesamten Ordner `worlds/`, bevor du zu einer anderen Projektkopie wechselst. Halte ihn aus öffentlichen Commits heraus.

</details>

<details>
<summary><strong>So funktioniert das Projekt</strong></summary>

[Lokale Werkstatt](docs/workbench.md) · [Leitfaden zur Kartierung](docs/mapping-guide.md) · [KI-Schnittstelle](docs/agent-api.md) · [Konventionen für die Basiskarte](docs/base-map.md)

Mit der [Anleitung zur Übernahme von Lanwan](examples/lanwan/README.md) kannst du eine festgeschriebene Kartenversion wiederherstellen und eine Korrektur vorschlagen, ohne frühere Arbeiten zu überschreiben. Lanwan und Mist Isles sind fiktive Übungswelten. Die Unterlagen enthalten eigens für die Übungen verfasste Beschreibungen. Es gibt dazu keine Originalbücher oder Scans.

[Grundsatzentscheidungen](docs/constitution.md) · [Produkt](docs/product.md) · [Roadmap](docs/roadmap.md) · [Geprüfter Funktionsumfang](docs/status.md) · [Anleitung für die KI](AGENTS.md) · [Mitwirken](CONTRIBUTING.md)

</details>

*[Quellen und Bildnachweise zu den Landschaften der acht Welten](docs/artwork.md)*

</details>
