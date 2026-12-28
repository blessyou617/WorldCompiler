# WorldCompiler

[English](../README.md) · [简体中文](README.zh-CN.md) · **繁體中文** · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · [Português (Brasil)](README.pt-BR.md) · [Français](README.fr.md) · [Deutsch](README.de.md)

<p align="center">
  <a href="images/hoenn.jpg"><img src="images/hoenn.jpg" width="54%" alt="《寶可夢》豐緣地區的火山、海岸與東側群島"></a>
  <a href="images/aincrad.jpg"><img src="images/aincrad.jpg" width="45%" alt="《刀劍神域》的浮游城艾恩葛朗特"></a>
</p>

**如果能走進最喜歡的世界，你會從哪裡出發？**

從豐緣的港口啟航，怎麼走才能避開暗礁？沿著艾恩葛朗特第一層的外緣走一圈，要花幾天？也許你想去的地方，只在童年時畫過的一張草圖上。

WorldCompiler 讓你和自己的 AI 一起考證這個世界。給它一個名字，讓它去比對資料，逐步把地點和路線標在地圖上。

## 複製這段話，換上世界名稱

把整段交給能在你電腦上讀寫檔案、執行指令的 AI，讓它準備工作環境。

```text
我想用 https://github.com/blessyou617/WorldCompiler 建造「[世界名稱]」。
優先使用電腦上已有的副本，沒有再下載。依 AGENTS.md 啟動工作台，
核對並接手現有專案，沒有相符的專案才建立。請把專案連結傳給我。
直接開始考證，先查已有的地圖、資料與工具，沿用合適的成果，只補缺口。
用繁體中文呈現進度與來源。遇到非得由我決定的問題，
請把選項和依據並列給我看。私人檔案只留在這台電腦上。
```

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

[工作台指南](workbench.md) · [製圖方法](mapping-guide.md) · [AI 介面](agent-api.md) · [底圖約定](base-map.md)

[嵐灣交接演練](../examples/lanwan/README.md) 示範如何還原舊版地圖並獨立提出修訂。嵐灣和霧潮群島均為虛構範例。

[創始決定](constitution.md) · [產品方向](product.md) · [發展路線](roadmap.md) · [驗證紀錄](status.md) · [參與開發](../AGENTS.md)

</details>

*《寶可夢》和《刀劍神域》圖片用來呈現創作靈感。[圖片說明與署名](artwork.md)*
