# 程序化 3D 資產的來源與授權

《歡樂偷菜農場 3D》目前所有 3D 物件（人物、村民、動物、寵物、作物、樹木、建築、機器、車輛、漁船、魚蝦貝類、產品、裝飾、家具）
都是 `index.html` 裡的 Three.js 程式即時產生的，**沒有使用任何外部模型檔、貼圖或素材包**。

- 作者：本專案（程式碼在 https://github.com/jhou12345600-lang/happy-farm ）
- 授權：專案自有
- 外部函式庫：Three.js r160（MIT License，從 jsDelivr CDN 載入），只用到引擎本身，不含任何模型資產
- 每個資產產生它的程式位置，記在 `asset-manifest.json` 的 `modelPath`（`index.html#L行號（函式名稱）`）

之後如果加入外部 GLB／glTF 模型或貼圖，每一個檔案都要在這個資料夾放一份來源與授權說明（作者、網址、授權條款、下載日期），
`tools/asset-audit.mjs` 會檢查。
