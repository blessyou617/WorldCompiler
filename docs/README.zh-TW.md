# [WorldCompiler](https://github.com/blessyou617/WorldCompiler#user-content-wc-zh-tw) · 繁體中文

<p align="center">
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="images/worlds.zh-TW.jpg">
    <source type="image/webp" srcset="images/worlds.zh-TW.webp">
    <img src="images/worlds.zh-TW.gif" width="100%" alt="依序走訪八個世界，艾恩葛朗特、奧斯、王都外的石橋、水之七島、希干希納區、豐緣地區、夏爾與霍格華茲。">
  </picture>
</p>

**如果能走進最喜歡的世界，你會從哪裡出發？**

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

[工作台指南](workbench.md) · [製圖方法](mapping-guide.md) · [AI 介面](agent-api.md) · [底圖約定](base-map.md)

[嵐灣交接演練](../examples/lanwan/README.md) 示範如何還原舊版地圖並獨立提出修訂。嵐灣和霧潮群島均為虛構範例。

[創始決定](constitution.md) · [產品方向](product.md) · [發展路線](roadmap.md) · [驗證紀錄](status.md) · [貢獻指南](../CONTRIBUTING.md) · [AI 工作指南](../AGENTS.md)

</details>

*[八個世界的風景圖片來源與署名](artwork.md)*
