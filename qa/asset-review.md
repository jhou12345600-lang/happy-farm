# 3D 資產驗收報表（自動產生）

產生時間：2026-12-25T13:06:11.095Z　實測時間：2026-12-25T13:05:53.513Z　Three.js r160

量測環境：ANGLE (Mesa, Vulkan 1.4.335 (llvmpipe (LLVM 20.1.2 256 bits) (0x00000000)), llvmpipe)（雲端容器、沒有 GPU）。三角形、材質、尺寸、draw calls 跟裝置無關，可以直接比預算；**FPS、手機表現一律「未驗證」**，要真機量測。

## 總結

| 項目 | 數量 |
|---|---|
| 總資產數 | 677 |
| 通過自動檢查 | 0 |
| 通過人工畫風檢查 | 0 |
| 通過實機效能驗收 | 0 |
| **APPROVED** | **0** |

| 狀態 | 數量 |
|---|---|
| TODO | 0 |
| IN_PROGRESS | 0 |
| AUTO_FAILED | 677 |
| VISUAL_REJECTED | 0 |
| PERFORMANCE_FAILED | 0 |
| PENDING_REVIEW | 0 |
| APPROVED | 0 |

## 自動檢查沒過的原因（資產數）

| 原因 | 資產數 |
|---|---|
| 材質不是 PBR | 677 |
| 沒有任何貼圖或法線貼圖 | 665 |
| 第 N 階段所有作物共用同一個模型 | 172 |
| 模型底部在 y=-N | 126 |
| 沒有 LOD | 81 |
| 沒有骨架與蒙皮 | 66 |
| 單株三角形 N 超過手機預算 N | 49 |
| 三角形 N 超過手機預算 N | 30 |
| 高度 N 公尺，不在 N～N 公尺 | 15 |
| 模型底部在 y=N | 11 |
| 單株三角形 N 超過高畫質預算 N | 7 |
| 三角形 N 超過高畫質預算 N | 3 |

## 各類別

| 類別 | 數量 | 三角形（最大／中位數） | 單獨 draw calls 最大 | 材質種類 | 有貼圖 | 有骨架 | APPROVED |
|---|---|---|---|---|---|---|---|
| 主角（CHR） | 2 | 7708／7708 | 67 | MeshLambertMaterial | 0 | 0 | 0 |
| 村民／神像（NPC） | 13 | 3724／2984 | 50 | MeshLambertMaterial | 0 | 0 | 0 |
| 寵物（PET） | 35 | 3264／2120 | 28 | MeshLambertMaterial | 0 | 0 | 0 |
| 牧場與風景動物（ANI） | 16 | 2728／1472 | 24 | MeshLambertMaterial | 0 | 0 | 0 |
| 農作物（含生長階段、巨大蔬果）（CRP） | 348 | 7440／1680 | 76 | MeshLambertMaterial | 0 | 0 | 0 |
| 樹木（TRE） | 7 | 1620／740 | 18 | MeshLambertMaterial | 0 | 0 | 0 |
| 建築（BLD） | 13 | 3280／564 | 56 | MeshLambertMaterial、MeshBasicMaterial | 1 | 0 | 0 |
| 工廠機器（FAC） | 8 | 2384／772 | 27 | MeshLambertMaterial、MeshPhongMaterial | 0 | 0 | 0 |
| 車輛與漁船（VEH） | 30 | 2364／912 | 117 | MeshLambertMaterial、MeshBasicMaterial | 3 | 0 | 0 |
| 魚蝦貝類（SEA） | 91 | 5180／984 | 37 | MeshLambertMaterial | 0 | 0 | 0 |
| 產品與加工品（PRD） | 39 | 1404／160 | 12 | MeshLambertMaterial | 0 | 0 | 0 |
| 裝飾與家具（DEC） | 75 | 3020／244 | 29 | MeshLambertMaterial、MeshBasicMaterial | 8 | 0 | 0 |

## 場景級效能（7.15、8.4；每個場景 3 次量測取最大 draw calls）

| 場景 | 量測 | Draw Calls | 三角形 | 預算 | FPS（軟體繪圖，只能前後比較） |
|---|---|---|---|---|---|
| SCN-FARM-DAY | after/desktop-high | 754 | 206787 | calls FAIL、tris PASS | 2.1（P95 563.4 ms） |
| SCN-FARM-DAY | after/mobile-save | 521 | 173333 | calls FAIL、tris PASS | 21.4（P95 57.3 ms） |
| SCN-FARM-DAY | after/mobile-std | 489 | 170765 | calls FAIL、tris PASS | 7.2（P95 183.4 ms） |
| SCN-FARM-DAY | before/desktop-high | 763 | 207839 | calls FAIL、tris PASS | 2.3（P95 516.1 ms） |
| SCN-FARM-DAY | before/mobile-save | 460 | 168037 | calls FAIL、tris PASS | 20.6（P95 59.4 ms） |
| SCN-FARM-DAY | before/mobile-std | 516 | 172529 | calls FAIL、tris PASS | 7.4（P95 177.1 ms） |
| SCN-FARM-DAY | stage2/desktop-high | 802 | 209853 | calls FAIL、tris PASS | 3.1（P95 339.5 ms） |
| SCN-FARM-DAY | stage2/mobile-std | 526 | 174351 | calls FAIL、tris PASS | 11.1（P95 96.2 ms） |
| SCN-FARM-NIGHT | after/desktop-high | 755 | 207055 | calls FAIL、tris PASS | 1.8（P95 642.9 ms） |
| SCN-FARM-NIGHT | after/mobile-save | 521 | 173497 | calls FAIL、tris PASS | 20（P95 60.2 ms） |
| SCN-FARM-NIGHT | after/mobile-std | 457 | 167685 | calls FAIL、tris PASS | 7.6（P95 157.7 ms） |
| SCN-FARM-NIGHT | before/desktop-high | 755 | 206979 | calls FAIL、tris PASS | 2.4（P95 513.3 ms） |
| SCN-FARM-NIGHT | before/mobile-save | 521 | 173797 | calls FAIL、tris PASS | 19.4（P95 63.5 ms） |
| SCN-FARM-NIGHT | before/mobile-std | 549 | 176709 | calls FAIL、tris PASS | 6.9（P95 187 ms） |
| SCN-FARM-NIGHT | stage2/desktop-high | 755 | 207161 | calls FAIL、tris PASS | 3.2（P95 338.2 ms） |
| SCN-FARM-NIGHT | stage2/mobile-std | 523 | 173979 | calls FAIL、tris PASS | 11.4（P95 95.4 ms） |
| SCN-FARM-RAIN | after/desktop-high | 748 | 205983 | calls FAIL、tris PASS | 1.9（P95 629.4 ms） |
| SCN-FARM-RAIN | after/mobile-save | 486 | 170181 | calls FAIL、tris PASS | 20.1（P95 60.7 ms） |
| SCN-FARM-RAIN | after/mobile-std | 545 | 174161 | calls FAIL、tris PASS | 7.7（P95 155.8 ms） |
| SCN-FARM-RAIN | before/desktop-high | 746 | 205799 | calls FAIL、tris PASS | 2.2（P95 553.7 ms） |
| SCN-FARM-RAIN | before/mobile-save | 514 | 172353 | calls FAIL、tris PASS | 20.2（P95 60.3 ms） |
| SCN-FARM-RAIN | before/mobile-std | 485 | 170305 | calls FAIL、tris PASS | 6.6（P95 187.4 ms） |
| SCN-RANCH | after/desktop-high | 367 | 174352 | calls PASS、tris PASS | 2.3（P95 476.2 ms） |
| SCN-RANCH | after/mobile-save | 312 | 149491 | calls FAIL、tris PASS | 23.4（P95 51.6 ms） |
| SCN-RANCH | after/mobile-std | 312 | 149491 | calls FAIL、tris PASS | 9（P95 140.2 ms） |
| SCN-RANCH | before/desktop-high | 367 | 174352 | calls PASS、tris PASS | 2.8（P95 440.8 ms） |
| SCN-RANCH | before/mobile-save | 312 | 149491 | calls FAIL、tris PASS | 25.2（P95 49.8 ms） |
| SCN-RANCH | before/mobile-std | 312 | 149491 | calls FAIL、tris PASS | 7.9（P95 156.4 ms） |
| SCN-STABLE | after/desktop-high | 228 | 63019 | calls PASS、tris PASS | 2.2（P95 474.1 ms） |
| SCN-STABLE | after/mobile-save | 211 | 48013 | calls FAIL、tris PASS | 31.9（P95 38.3 ms） |
| SCN-STABLE | after/mobile-std | 211 | 48013 | calls FAIL、tris PASS | 12.4（P95 102.6 ms） |
| SCN-STABLE | before/desktop-high | 274 | 73513 | calls PASS、tris PASS | 2.5（P95 475.5 ms） |
| SCN-STABLE | before/mobile-save | 251 | 56343 | calls FAIL、tris PASS | 27.2（P95 43.6 ms） |
| SCN-STABLE | before/mobile-std | 251 | 56343 | calls FAIL、tris PASS | 9.7（P95 120.5 ms） |
| SCN-FISHPOND | after/desktop-high | 456 | 154308 | calls FAIL、tris PASS | 1.8（P95 594.5 ms） |
| SCN-FISHPOND | after/mobile-save | 374 | 113940 | calls FAIL、tris PASS | 23.6（P95 52.5 ms） |
| SCN-FISHPOND | after/mobile-std | 374 | 113940 | calls FAIL、tris PASS | 8.7（P95 137.7 ms） |
| SCN-FISHPOND | before/desktop-high | 455 | 154168 | calls FAIL、tris PASS | 1.9（P95 541.6 ms） |
| SCN-FISHPOND | before/mobile-save | 372 | 113788 | calls FAIL、tris PASS | 25（P95 49.2 ms） |
| SCN-FISHPOND | before/mobile-std | 374 | 113940 | calls FAIL、tris PASS | 7.1（P95 167.2 ms） |
| SCN-FACTORY | after/desktop-high | 340 | 133836 | calls PASS、tris PASS | 2.1（P95 507.2 ms） |
| SCN-FACTORY | after/mobile-save | 269 | 92907 | calls FAIL、tris PASS | 27.4（P95 45.9 ms） |
| SCN-FACTORY | after/mobile-std | 269 | 92907 | calls FAIL、tris PASS | 9.5（P95 135.7 ms） |
| SCN-FACTORY | before/desktop-high | 340 | 133836 | calls PASS、tris PASS | 2.4（P95 506.1 ms） |
| SCN-FACTORY | before/mobile-save | 269 | 92907 | calls FAIL、tris PASS | 28.4（P95 42.4 ms） |
| SCN-FACTORY | before/mobile-std | 269 | 92907 | calls FAIL、tris PASS | 8.1（P95 146.5 ms） |
| SCN-FACTORY | stage2/desktop-high | 340 | 133836 | calls PASS、tris PASS | 3.8（P95 278.8 ms） |
| SCN-FACTORY | stage2/mobile-std | 269 | 92907 | calls FAIL、tris PASS | 14.8（P95 72.5 ms） |
| SCN-GREENHOUSE | after/desktop-high | 336 | 94531 | calls PASS、tris PASS | 2.2（P95 502.5 ms） |
| SCN-GREENHOUSE | after/mobile-save | 229 | 57918 | calls FAIL、tris PASS | 29.2（P95 41.4 ms） |
| SCN-GREENHOUSE | after/mobile-std | 229 | 57918 | calls FAIL、tris PASS | 10.7（P95 113.6 ms） |
| SCN-GREENHOUSE | before/desktop-high | 366 | 100287 | calls PASS、tris PASS | 2.3（P95 478.1 ms） |
| SCN-GREENHOUSE | before/mobile-save | 229 | 57918 | calls FAIL、tris PASS | 29.8（P95 40.8 ms） |
| SCN-GREENHOUSE | before/mobile-std | 245 | 59414 | calls FAIL、tris PASS | 9（P95 132.4 ms） |
| SCN-TOWN | after/desktop-high | 495 | 113365 | calls FAIL、tris PASS | 1.9（P95 563.4 ms） |
| SCN-TOWN | after/mobile-save | 396 | 74001 | calls FAIL、tris PASS | 27.7（P95 46.8 ms） |
| SCN-TOWN | after/mobile-std | 396 | 74001 | calls FAIL、tris PASS | 10.8（P95 116.5 ms） |
| SCN-TOWN | before/desktop-high | 495 | 113365 | calls FAIL、tris PASS | 2.4（P95 486.8 ms） |
| SCN-TOWN | before/mobile-save | 396 | 74001 | calls FAIL、tris PASS | 29.5（P95 43.1 ms） |
| SCN-TOWN | before/mobile-std | 396 | 74001 | calls FAIL、tris PASS | 9.1（P95 128.8 ms） |
| SCN-TEMPLE | after/desktop-high | 212 | 52796 | calls PASS、tris PASS | 2.5（P95 448.2 ms） |
| SCN-TEMPLE | after/mobile-save | 132 | 42271 | calls FAIL、tris PASS | 35.3（P95 34.3 ms） |
| SCN-TEMPLE | after/mobile-std | 132 | 42271 | calls PASS、tris PASS | 11.8（P95 104.2 ms） |
| SCN-TEMPLE | before/desktop-high | 212 | 52796 | calls PASS、tris PASS | 3（P95 435.8 ms） |
| SCN-TEMPLE | before/mobile-save | 132 | 42271 | calls FAIL、tris PASS | 37.1（P95 33.4 ms） |
| SCN-TEMPLE | before/mobile-std | 132 | 42271 | calls PASS、tris PASS | 9.5（P95 119.8 ms） |
| SCN-RESTAURANT | after/desktop-high | 36 | 10100 | calls PASS、tris PASS | 3（P95 392.2 ms） |
| SCN-RESTAURANT | after/mobile-save | 13 | 7850 | calls PASS、tris PASS | 52.3（P95 23.7 ms） |
| SCN-RESTAURANT | after/mobile-std | 13 | 7850 | calls PASS、tris PASS | 18.9（P95 68.3 ms） |
| SCN-RESTAURANT | before/desktop-high | 36 | 10100 | calls PASS、tris PASS | 3.6（P95 360.3 ms） |
| SCN-RESTAURANT | before/mobile-save | 13 | 7850 | calls PASS、tris PASS | 41.7（P95 30.2 ms） |
| SCN-RESTAURANT | before/mobile-std | 13 | 7850 | calls PASS、tris PASS | 15.9（P95 80 ms） |
| SCN-HARBOR | after/desktop-high | 113 | 41441 | calls PASS、tris PASS | 2.7（P95 464.9 ms） |
| SCN-HARBOR | after/mobile-save | 91 | 39064 | calls PASS、tris PASS | 36.1（P95 33.3 ms） |
| SCN-HARBOR | after/mobile-std | 91 | 39064 | calls PASS、tris PASS | 16.1（P95 77.9 ms） |
| SCN-HARBOR | before/desktop-high | 113 | 41441 | calls PASS、tris PASS | 3.5（P95 352.2 ms） |
| SCN-HARBOR | before/mobile-save | 91 | 39064 | calls PASS、tris PASS | 36（P95 34.5 ms） |
| SCN-HARBOR | before/mobile-std | 91 | 39064 | calls PASS、tris PASS | 15（P95 85.8 ms） |
| SCN-MARKET | after/desktop-high | 316 | 81052 | calls PASS、tris PASS | 2.6（P95 490.2 ms） |
| SCN-MARKET | after/mobile-save | 252 | 73614 | calls FAIL、tris PASS | 30.1（P95 40 ms） |
| SCN-MARKET | after/mobile-std | 252 | 73614 | calls FAIL、tris PASS | 11.9（P95 103.2 ms） |
| SCN-MARKET | before/desktop-high | 753 | 206755 | calls FAIL、tris PASS | 2.2（P95 575.6 ms） |
| SCN-MARKET | before-market/desktop-high | 316 | 81052 | calls PASS、tris PASS | 2.7（P95 478.6 ms） |
| SCN-MARKET | before-market/mobile-std | 252 | 73614 | calls FAIL、tris PASS | 11.3（P95 113.4 ms） |
| SCN-MARKET | before/mobile-save | 489 | 170505 | calls FAIL、tris PASS | 20.9（P95 56.2 ms） |
| SCN-MARKET | before/mobile-std | 550 | 176569 | calls FAIL、tris PASS | 6.7（P95 177.4 ms） |
| SCN-MUSEUM | after/desktop-high | 466 | 67668 | calls FAIL、tris PASS | 2.6（P95 466 ms） |
| SCN-MUSEUM | after/mobile-save | 446 | 64576 | calls FAIL、tris PASS | 28（P95 43.5 ms） |
| SCN-MUSEUM | after/mobile-std | 454 | 65568 | calls FAIL、tris PASS | 10.9（P95 115.1 ms） |
| SCN-MUSEUM | before/desktop-high | 466 | 67668 | calls FAIL、tris PASS | 2.5（P95 487.1 ms） |
| SCN-MUSEUM | before/mobile-save | 454 | 65568 | calls FAIL、tris PASS | 28.4（P95 41.4 ms） |
| SCN-MUSEUM | before/mobile-std | 454 | 65568 | calls FAIL、tris PASS | 8.6（P95 128.8 ms） |
| SCN-VILLAGE | after/desktop-high | 221 | 20266 | calls PASS、tris PASS | 4.3（P95 295.2 ms） |
| SCN-VILLAGE | after/mobile-save | 125 | 11500 | calls FAIL、tris PASS | 45.4（P95 27.3 ms） |
| SCN-VILLAGE | after/mobile-std | 160 | 13836 | calls PASS、tris PASS | 18.1（P95 76.5 ms） |
| SCN-VILLAGE | before/desktop-high | 221 | 20266 | calls PASS、tris PASS | 4.1（P95 283.8 ms） |
| SCN-VILLAGE | before/mobile-save | 185 | 18460 | calls FAIL、tris PASS | 45.2（P95 28 ms） |
| SCN-VILLAGE | before/mobile-std | 185 | 18460 | calls FAIL、tris PASS | 14.1（P95 85.3 ms） |
| SCN-GOLF | after/desktop-high | 137 | 21394 | calls PASS、tris PASS | 4.3（P95 287.7 ms） |
| SCN-GOLF | after/mobile-save | 97 | 10818 | calls PASS、tris PASS | 42.3（P95 28.9 ms） |
| SCN-GOLF | after/mobile-std | 97 | 10818 | calls PASS、tris PASS | 15.3（P95 87.5 ms） |
| SCN-GOLF | before/desktop-high | 137 | 21394 | calls PASS、tris PASS | 3.8（P95 293.6 ms） |
| SCN-GOLF | before/mobile-save | 97 | 10818 | calls PASS、tris PASS | 44.2（P95 27.4 ms） |
| SCN-GOLF | before/mobile-std | 97 | 10818 | calls PASS、tris PASS | 13.9（P95 92 ms） |
| SCN-DOCK | before/desktop-high | 125 | 54109 | calls PASS、tris PASS | 2.6（P95 454.2 ms） |
| SCN-DOCK | before/mobile-save | 139 | 47048 | calls FAIL、tris PASS | 32.6（P95 37.5 ms） |
| SCN-DOCK | before/mobile-std | 139 | 47048 | calls PASS、tris PASS | 9.3（P95 123.2 ms） |
| SCN-HILL | before/desktop-high | 113 | 32756 | calls PASS、tris PASS | 3.8（P95 355.2 ms） |
| SCN-HILL | before/mobile-save | 95 | 22744 | calls PASS、tris PASS | 41.8（P95 30 ms） |
| SCN-HILL | before/mobile-std | 95 | 22744 | calls PASS、tris PASS | 12.6（P95 99.4 ms） |
| SCN-PARK | before/desktop-high | 263 | 28024 | calls PASS、tris PASS | 3.1（P95 366.1 ms） |
| SCN-PARK | before/mobile-save | 245 | 24432 | calls FAIL、tris PASS | 39.5（P95 31.2 ms） |
| SCN-PARK | before/mobile-std | 245 | 24432 | calls FAIL、tris PASS | 14（P95 91.2 ms） |
| SCN-LOGISTICS | stage2/desktop-high | 53 | 4622 | calls PASS、tris PASS | 7.2（P95 152.3 ms） |
| SCN-LOGISTICS | stage2/mobile-std | 52 | 4620 | calls PASS、tris PASS | 31.2（P95 34.6 ms） |

## 逐項資產

狀態、自動檢查結果與原因。截圖在 `qa/screenshots/assets/<ID>.jpg`，完整欄位在 `asset-manifest.json`。

### 主角（CHR）

| Asset ID | 名稱 | 三角形 | 尺寸 寬×高×深（公尺） | 狀態 | 沒過的原因 |
|---|---|---|---|---|---|
| CHR_BOY_DEFAULT | 主角（男）預設造型 | 3644 | 1.543×2.13×1.624 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件）；沒有 LOD（遠近同一個模型）；高度 2.13 公尺，不在 1.55～1.85 公尺 |
| CHR_GIRL_DEFAULT | 主角（女）預設造型 | 7708 | 1.288×2.326×1.288 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件）；沒有 LOD（遠近同一個模型）；高度 2.326 公尺，不在 1.55～1.85 公尺 |

### 村民／神像（NPC）

| Asset ID | 名稱 | 三角形 | 尺寸 寬×高×深（公尺） | 狀態 | 沒過的原因 |
|---|---|---|---|---|---|
| NPC_TU | 村民 阿土伯 | 2800 | 1.432×1.978×1.505 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件）；沒有 LOD（遠近同一個模型）；高度 1.978 公尺，不在 1.5～1.95 公尺 |
| NPC_YU | 村民 美玉姨 | 2984 | 1.052×1.991×1.113 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件）；沒有 LOD（遠近同一個模型）；高度 1.991 公尺，不在 1.5～1.95 公尺 |
| NPC_DOU | 村民 小豆 | 2972 | 1.025×1.978×1.062 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件）；沒有 LOD（遠近同一個模型）；高度 1.978 公尺，不在 1.5～1.95 公尺 |
| NPC_DE | 村民 阿德師 | 3280 | 1.075×2.273×1.062 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件）；沒有 LOD（遠近同一個模型）；高度 2.273 公尺，不在 1.5～1.95 公尺 |
| NPC_HAI | 村民 阿海伯 | 3288 | 1.102×2.018×1.075 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件）；沒有 LOD（遠近同一個模型）；高度 2.018 公尺，不在 1.5～1.95 公尺 |
| NPC_LI | 村民 茉莉 | 3108 | 1.052×1.91×1.113 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件）；沒有 LOD（遠近同一個模型） |
| NPC_ZHANG | 村民 里長伯 | 3228 | 1.032×1.884×1.062 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件）；沒有 LOD（遠近同一個模型） |
| NPC_CHENG | 村民 廟公阿成 | 2728 | 1.075×1.884×1.062 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件）；沒有 LOD（遠近同一個模型） |
| NPC_POSTMAN | 郵差 | 3724 | 1.134×2.102×1.106 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件）；沒有 LOD（遠近同一個模型）；高度 2.102 公尺，不在 1.5～1.95 公尺 |
| NPC_SANTA | 聖誕老公公 | 3072 | 4.205×1.844×0.82 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件）；沒有 LOD（遠近同一個模型）；模型底部在 y=0.07（懸空或陷入地面） |
| GOD_TUDI | 土地公神像 | 1832 | 1.098×1.325×0.609 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件）；沒有 LOD（遠近同一個模型）；高度 1.325 公尺，不在 1.5～1.95 公尺 |
| GOD_CAISHEN | 財神爺神像 | 1604 | 1.098×1.135×0.698 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件）；沒有 LOD（遠近同一個模型）；高度 1.135 公尺，不在 1.5～1.95 公尺 |
| GOD_YUELAO | 月老神像 | 1820 | 1.098×1.22×0.614 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件）；沒有 LOD（遠近同一個模型）；高度 1.22 公尺，不在 1.5～1.95 公尺 |

### 寵物（PET）

| Asset ID | 名稱 | 三角形 | 尺寸 寬×高×深（公尺） | 狀態 | 沒過的原因 |
|---|---|---|---|---|---|
| PET_DOG | 寵物 小黃狗 | 1888 | 1.656×1.134×0.473 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件）；模型底部在 y=-0.065（懸空或陷入地面） |
| PET_CHIHUAHUA | 寵物 吉娃娃 | 1888 | 1.012×0.789×0.374 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件） |
| PET_FORMOSAN | 寵物 台灣犬 | 1888 | 1.748×1.197×0.499 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件）；模型底部在 y=-0.068（懸空或陷入地面） |
| PET_POM | 寵物 博美 | 2920 | 1.087×0.756×0.335 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件） |
| PET_SHIBA | 寵物 柴犬 | 1940 | 1.539×1.071×0.447 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件）；模型底部在 y=-0.061（懸空或陷入地面） |
| PET_CORGI | 寵物 柯基 | 1888 | 1.81×1.106×0.447 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件）；模型底部在 y=-0.061（懸空或陷入地面） |
| PET_DACHSHUND | 寵物 臘腸狗 | 2120 | 2.184×0.864×0.51 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件）；模型底部在 y=-0.058（懸空或陷入地面） |
| PET_POODLE | 寵物 貴賓狗 | 3140 | 1.352×0.87×0.478 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件）；模型底部在 y=-0.054（懸空或陷入地面） |
| PET_BICHON | 寵物 比熊 | 3152 | 1.177×0.754×0.414 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件） |
| PET_FRENCHIE | 寵物 法國鬥牛犬 | 2120 | 1.198×1.061×0.42 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件）；模型底部在 y=-0.058（懸空或陷入地面） |
| PET_SCHNAUZER | 寵物 雪納瑞 | 2260 | 1.365×0.977×0.42 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件）；模型底部在 y=-0.058（懸空或陷入地面） |
| PET_HUSKY | 寵物 哈士奇 | 2028 | 2.103×1.26×0.525 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件）；模型底部在 y=-0.072（懸空或陷入地面） |
| PET_SAMOYED | 寵物 薩摩耶 | 2920 | 1.811×1.26×0.559 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件）；模型底部在 y=-0.072（懸空或陷入地面） |
| PET_GOLDEN | 寵物 黃金獵犬 | 2120 | 2.208×1.218×0.669 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件）；模型底部在 y=-0.076（懸空或陷入地面） |
| PET_LABRADOR | 寵物 拉布拉多 | 1980 | 2.041×1.218×0.669 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件）；模型底部在 y=-0.076（懸空或陷入地面） |
| PET_BORDER | 寵物 邊境牧羊犬 | 2260 | 1.998×1.161×0.499 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件）；模型底部在 y=-0.068（懸空或陷入地面） |
| PET_DALMATIAN | 寵物 大麥町 | 2960 | 2.041×1.218×0.669 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件）；模型底部在 y=-0.076（懸空或陷入地面） |
| PET_AKITA | 寵物 秋田犬 | 1940 | 2.083×1.449×0.604 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件）；模型底部在 y=-0.083（懸空或陷入地面） |
| PET_GSD | 寵物 德國牧羊犬 | 1888 | 2.419×1.449×0.604 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件）；模型底部在 y=-0.083（懸空或陷入地面） |
| PET_CAT | 寵物 小橘貓 | 2376 | 1.278×1.083×0.411 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件） |
| PET_TABBY | 寵物 虎斑貓 | 2376 | 1.278×1.083×0.411 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件） |
| PET_BLACK | 寵物 黑貓 | 1608 | 1.278×1.083×0.411 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件） |
| PET_WHITE | 寵物 白貓 | 1608 | 1.278×1.083×0.411 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件） |
| PET_CALICO | 寵物 三花貓 | 2028 | 1.278×1.083×0.429 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件） |
| PET_TUX | 寵物 賓士貓 | 2448 | 1.278×1.133×0.411 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件） |
| PET_SIAMESE | 寵物 暹羅貓 | 1748 | 1.278×1.083×0.411 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件） |
| PET_BSH | 寵物 英國短毛貓 | 1608 | 1.278×1.083×0.472 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件） |
| PET_ASH | 寵物 美國短毛貓 | 2376 | 1.278×1.083×0.411 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件） |
| PET_RAGDOLL | 寵物 布偶貓 | 2588 | 1.316×1.1×0.419 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件） |
| PET_PERSIAN | 寵物 波斯貓 | 2448 | 1.279×1.1×0.419 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件） |
| PET_MAINE | 寵物 緬因貓 | 3264 | 1.711×1.43×0.545 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件） |
| PET_FOLD | 寵物 蘇格蘭摺耳 | 1840 | 1.278×1.083×0.411 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件） |
| PET_SPHYNX | 寵物 斯芬克斯無毛貓 | 1608 | 1.278×1.083×0.411 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件） |
| PET_RBLUE | 寵物 俄羅斯藍貓 | 1608 | 1.278×1.083×0.411 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件） |
| PET_BENGAL | 寵物 孟加拉豹貓 | 2728 | 1.278×1.083×0.411 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件） |

### 牧場與風景動物（ANI）

| Asset ID | 名稱 | 三角形 | 尺寸 寬×高×深（公尺） | 狀態 | 沒過的原因 |
|---|---|---|---|---|---|
| ANI_CHICKEN | 牧場動物 雞 | 1120 | 0.679×0.594×0.371 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件）；沒有 LOD（遠近同一個模型） |
| ANI_DUCK | 牧場動物 鴨子 | 968 | 0.715×0.587×0.388 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件）；沒有 LOD（遠近同一個模型） |
| ANI_GOOSE | 牧場動物 鵝 | 1008 | 0.821×0.887×0.421 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件）；沒有 LOD（遠近同一個模型） |
| ANI_TURKEY | 牧場動物 火雞 | 2076 | 0.763×1.004×0.708 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件）；沒有 LOD（遠近同一個模型） |
| ANI_OSTRICH | 牧場動物 鴕鳥 | 1124 | 1.013×2.175×0.506 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件）；沒有 LOD（遠近同一個模型） |
| ANI_RABBIT | 牧場動物 兔子 | 1140 | 0.738×0.881×0.356 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件）；沒有 LOD（遠近同一個模型）；高度 0.881 公尺，不在 0.15～0.35 公尺 |
| ANI_PIG | 牧場動物 小豬 | 1100 | 1.106×0.69×0.514 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件）；沒有 LOD（遠近同一個模型）；高度 0.69 公尺，不在 0.7～1.1 公尺 |
| ANI_GOAT | 牧場動物 山羊 | 1212 | 1.036×0.839×0.433 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件）；沒有 LOD（遠近同一個模型） |
| ANI_SHEEP | 牧場動物 綿羊 | 1980 | 1.093×0.934×0.644 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件）；沒有 LOD（遠近同一個模型） |
| ANI_COW | 牧場動物 乳牛 | 2728 | 1.581×1.219×0.671 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件）；沒有 LOD（遠近同一個模型）；模型底部在 y=-0.06（懸空或陷入地面） |
| ANI_HORSE | 牧場動物 馬 | 1696 | 1.588×1.616×0.495 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件）；沒有 LOD（遠近同一個模型）；模型底部在 y=-0.055（懸空或陷入地面） |
| ANI_ALPACA | 牧場動物 羊駝 | 1788 | 1.153×1.448×0.63 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件）；沒有 LOD（遠近同一個模型） |
| ANI_BEE | 牧場動物 蜂箱 | 2068 | 0.62×1.04×0.62 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件）；沒有 LOD（遠近同一個模型） |
| ANI_BUFFALO | 水牛（風景） | 1472 | 3.877×2.355×1.837 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件）；沒有 LOD（遠近同一個模型）；高度 2.355 公尺，不在 1.2～1.6 公尺 |
| ANI_EGRET | 白鷺鷥（風景） | 424 | 0.62×0.915×0.228 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件）；沒有 LOD（遠近同一個模型） |
| ANI_RACEHORSE | 賽馬 | 1696 | 2.541×2.585×0.791 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有骨架與蒙皮（動作是程式直接轉動零件）；沒有 LOD（遠近同一個模型）；高度 2.585 公尺，不在 1.4～1.8 公尺；模型底部在 y=-0.088（懸空或陷入地面） |

### 農作物（含生長階段、巨大蔬果）（CRP）

| Asset ID | 名稱 | 三角形 | 尺寸 寬×高×深（公尺） | 狀態 | 沒過的原因 |
|---|---|---|---|---|---|
| CRP_GRASS_STAGE_01 | 牧草・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_GRASS_STAGE_02 | 牧草・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_GRASS_STAGE_03 | 牧草・成長中 | 360 | 1.132×0.332×0.913 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_GRASS_STAGE_04 | 牧草・成熟 | 2040 | 1.569×0.69×1.286 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_DAISY_STAGE_01 | 雛菊・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_DAISY_STAGE_02 | 雛菊・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_DAISY_STAGE_03 | 雛菊・成長中 | 1840 | 0.881×0.416×0.911 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_DAISY_STAGE_04 | 雛菊・成熟 | 7440 | 1.228×0.51×1.214 | AUTO_FAILED | 單株三角形 1860（一塊田 4 株共 7440） 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_RADISH_STAGE_01 | 白蘿蔔・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_RADISH_STAGE_02 | 白蘿蔔・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_RADISH_STAGE_03 | 白蘿蔔・成長中 | 2800 | 1.031×0.244×0.987 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_RADISH_STAGE_04 | 白蘿蔔・成熟 | 3920 | 1.374×0.433×1.316 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.06（懸空或陷入地面） |
| CRP_CARROT_STAGE_01 | 紅蘿蔔・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_CARROT_STAGE_02 | 紅蘿蔔・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_CARROT_STAGE_03 | 紅蘿蔔・成長中 | 3920 | 0.934×0.29×0.889 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=0.077（懸空或陷入地面） |
| CRP_CARROT_STAGE_04 | 紅蘿蔔・成熟 | 4576 | 1.246×0.619×1.186 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.13（懸空或陷入地面） |
| CRP_LETTUCE_STAGE_01 | 萵苣・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_LETTUCE_STAGE_02 | 萵苣・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_LETTUCE_STAGE_03 | 萵苣・成長中 | 4760 | 1.263×0.231×0.953 | AUTO_FAILED | 單株三角形 2380（一塊田 2 株共 4760） 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_LETTUCE_STAGE_04 | 萵苣・成熟 | 4760 | 1.684×0.309×1.27 | AUTO_FAILED | 單株三角形 2380（一塊田 2 株共 4760） 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_PAKCHOI_STAGE_01 | 小白菜・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_PAKCHOI_STAGE_02 | 小白菜・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_PAKCHOI_STAGE_03 | 小白菜・成長中 | 1960 | 0.956×0.286×0.661 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_PAKCHOI_STAGE_04 | 小白菜・成熟 | 1960 | 1.274×0.381×0.881 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_WHEAT_STAGE_01 | 小麥・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_WHEAT_STAGE_02 | 小麥・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_WHEAT_STAGE_03 | 小麥・成長中 | 7056 | 0.982×0.696×0.972 | AUTO_FAILED | 單株三角形 1764（一塊田 4 株共 7056） 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_WHEAT_STAGE_04 | 小麥・成熟 | 7056 | 1.309×0.929×1.296 | AUTO_FAILED | 單株三角形 1764（一塊田 4 株共 7056） 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_TULIP_STAGE_01 | 鬱金香・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_TULIP_STAGE_02 | 鬱金香・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_TULIP_STAGE_03 | 鬱金香・成長中 | 1840 | 0.881×0.416×0.911 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_TULIP_STAGE_04 | 鬱金香・成熟 | 3520 | 1.196×0.633×1.214 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_POTATO_STAGE_01 | 馬鈴薯・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_POTATO_STAGE_02 | 馬鈴薯・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_POTATO_STAGE_03 | 馬鈴薯・成長中 | 1960 | 1.196×0.329×0.895 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_POTATO_STAGE_04 | 馬鈴薯・成熟 | 2800 | 1.655×0.489×1.282 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_CABBAGE_STAGE_01 | 高麗菜・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_CABBAGE_STAGE_02 | 高麗菜・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_CABBAGE_STAGE_03 | 高麗菜・成長中 | 4760 | 1.263×0.231×0.953 | AUTO_FAILED | 單株三角形 2380（一塊田 2 株共 4760） 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_CABBAGE_STAGE_04 | 高麗菜・成熟 | 5040 | 1.684×0.411×1.27 | AUTO_FAILED | 單株三角形 2520（一塊田 2 株共 5040） 超過高畫質預算 2500；單株三角形 2520（一塊田 2 株共 5040） 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_CORN_STAGE_01 | 玉米・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_CORN_STAGE_02 | 玉米・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_CORN_STAGE_03 | 玉米・成長中 | 2220 | 1.417×0.99×1.256 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_CORN_STAGE_04 | 玉米・成熟 | 3060 | 1.889×1.82×1.675 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_SCALLION_STAGE_01 | 青蔥・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_SCALLION_STAGE_02 | 青蔥・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_SCALLION_STAGE_03 | 青蔥・成長中 | 1960 | 0.956×0.286×0.661 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_SCALLION_STAGE_04 | 青蔥・成熟 | 1960 | 1.274×0.381×0.881 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_COSMOS_STAGE_01 | 波斯菊・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_COSMOS_STAGE_02 | 波斯菊・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_COSMOS_STAGE_03 | 波斯菊・成長中 | 1840 | 0.881×0.416×0.911 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_COSMOS_STAGE_04 | 波斯菊・成熟 | 7440 | 1.228×0.51×1.214 | AUTO_FAILED | 單株三角形 1860（一塊田 4 株共 7440） 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_SUNFLOWER_STAGE_01 | 向日葵・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_SUNFLOWER_STAGE_02 | 向日葵・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_SUNFLOWER_STAGE_03 | 向日葵・成長中 | 1380 | 1.084×0.728×1.003 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_SUNFLOWER_STAGE_04 | 向日葵・成熟 | 6120 | 1.566×1.626×1.337 | AUTO_FAILED | 單株三角形 2040（一塊田 3 株共 6120） 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_TOMATO_STAGE_01 | 番茄・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_TOMATO_STAGE_02 | 番茄・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_TOMATO_STAGE_03 | 番茄・成長中 | 2520 | 1.248×0.502×0.994 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_TOMATO_STAGE_04 | 番茄・成熟 | 2520 | 1.709×0.705×1.408 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=0.06（懸空或陷入地面） |
| CRP_SPINACH_STAGE_01 | 菠菜・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_SPINACH_STAGE_02 | 菠菜・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_SPINACH_STAGE_03 | 菠菜・成長中 | 1960 | 0.956×0.286×0.661 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_SPINACH_STAGE_04 | 菠菜・成熟 | 1960 | 1.274×0.381×0.881 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_CUCUMBER_STAGE_01 | 小黃瓜・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_CUCUMBER_STAGE_02 | 小黃瓜・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_CUCUMBER_STAGE_03 | 小黃瓜・成長中 | 2520 | 1.229×0.465×0.976 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_CUCUMBER_STAGE_04 | 小黃瓜・成熟 | 2520 | 1.664×0.72×1.326 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_BEETROOT_STAGE_01 | 甜菜根・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_BEETROOT_STAGE_02 | 甜菜根・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_BEETROOT_STAGE_03 | 甜菜根・成長中 | 2800 | 1.031×0.244×0.987 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_BEETROOT_STAGE_04 | 甜菜根・成熟 | 3920 | 1.374×0.433×1.316 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.06（懸空或陷入地面） |
| CRP_MARIGOLD_STAGE_01 | 萬壽菊・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_MARIGOLD_STAGE_02 | 萬壽菊・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_MARIGOLD_STAGE_03 | 萬壽菊・成長中 | 1840 | 0.881×0.416×0.911 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_MARIGOLD_STAGE_04 | 萬壽菊・成熟 | 5200 | 1.186×0.545×1.214 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_GOLDRICE_STAGE_01 | 金黃稻穗・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_GOLDRICE_STAGE_02 | 金黃稻穗・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_GOLDRICE_STAGE_03 | 金黃稻穗・成長中 | 7056 | 0.982×0.696×0.972 | AUTO_FAILED | 單株三角形 1764（一塊田 4 株共 7056） 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_GOLDRICE_STAGE_04 | 金黃稻穗・成熟 | 7056 | 1.309×0.929×1.296 | AUTO_FAILED | 單株三角形 1764（一塊田 4 株共 7056） 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_PURPLECAB_STAGE_01 | 紫高麗菜・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_PURPLECAB_STAGE_02 | 紫高麗菜・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_PURPLECAB_STAGE_03 | 紫高麗菜・成長中 | 4760 | 1.263×0.231×0.953 | AUTO_FAILED | 單株三角形 2380（一塊田 2 株共 4760） 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_PURPLECAB_STAGE_04 | 紫高麗菜・成熟 | 5040 | 1.684×0.411×1.27 | AUTO_FAILED | 單株三角形 2520（一塊田 2 株共 5040） 超過高畫質預算 2500；單株三角形 2520（一塊田 2 株共 5040） 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_STRAWBERRY_STAGE_01 | 草莓・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_STRAWBERRY_STAGE_02 | 草莓・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_STRAWBERRY_STAGE_03 | 草莓・成長中 | 4200 | 1.206×0.113×1.012 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_STRAWBERRY_STAGE_04 | 草莓・成熟 | 4488 | 1.653×0.149×1.399 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_EGGPLANT_STAGE_01 | 茄子・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_EGGPLANT_STAGE_02 | 茄子・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_EGGPLANT_STAGE_03 | 茄子・成長中 | 2520 | 1.229×0.465×0.976 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_EGGPLANT_STAGE_04 | 茄子・成熟 | 2520 | 1.664×0.72×1.326 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_PEPPER_STAGE_01 | 青椒・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_PEPPER_STAGE_02 | 青椒・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_PEPPER_STAGE_03 | 青椒・成長中 | 2520 | 1.248×0.502×0.994 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_PEPPER_STAGE_04 | 青椒・成熟 | 2520 | 1.702×0.72×1.395 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=0.06（懸空或陷入地面） |
| CRP_OKRA_STAGE_01 | 秋葵・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_OKRA_STAGE_02 | 秋葵・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_OKRA_STAGE_03 | 秋葵・成長中 | 2520 | 1.229×0.465×0.976 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_OKRA_STAGE_04 | 秋葵・成熟 | 2520 | 1.664×0.72×1.326 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_PEANUT_STAGE_01 | 花生・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_PEANUT_STAGE_02 | 花生・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_PEANUT_STAGE_03 | 花生・成長中 | 1960 | 1.196×0.329×0.895 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_PEANUT_STAGE_04 | 花生・成熟 | 2800 | 1.655×0.489×1.282 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_VIOLET_STAGE_01 | 紫羅蘭・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_VIOLET_STAGE_02 | 紫羅蘭・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_VIOLET_STAGE_03 | 紫羅蘭・成長中 | 3600 | 0.927×0.469×0.889 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_VIOLET_STAGE_04 | 紫羅蘭・成熟 | 3600 | 1.236×0.625×1.185 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_RAINBOWCORN_STAGE_01 | 彩虹玉米・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_RAINBOWCORN_STAGE_02 | 彩虹玉米・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_RAINBOWCORN_STAGE_03 | 彩虹玉米・成長中 | 2220 | 1.417×0.99×1.256 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_RAINBOWCORN_STAGE_04 | 彩虹玉米・成熟 | 3060 | 1.889×1.82×1.675 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_RICE_STAGE_01 | 稻米・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_RICE_STAGE_02 | 稻米・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_RICE_STAGE_03 | 稻米・成長中 | 7056 | 0.982×0.696×0.972 | AUTO_FAILED | 單株三角形 1764（一塊田 4 株共 7056） 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_RICE_STAGE_04 | 稻米・成熟 | 7056 | 1.309×0.929×1.296 | AUTO_FAILED | 單株三角形 1764（一塊田 4 株共 7056） 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_ONION_STAGE_01 | 洋蔥・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_ONION_STAGE_02 | 洋蔥・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_ONION_STAGE_03 | 洋蔥・成長中 | 3360 | 0.87×0.458×0.826 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_ONION_STAGE_04 | 洋蔥・成熟 | 3360 | 1.308×0.66×1.242 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_CHILI_STAGE_01 | 辣椒・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_CHILI_STAGE_02 | 辣椒・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_CHILI_STAGE_03 | 辣椒・成長中 | 1128 | 1.22×0.465×0.968 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_CHILI_STAGE_04 | 辣椒・成熟 | 1128 | 1.64×0.65×1.303 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=0.06（懸空或陷入地面） |
| CRP_ROSE_STAGE_01 | 玫瑰・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_ROSE_STAGE_02 | 玫瑰・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_ROSE_STAGE_03 | 玫瑰・成長中 | 1840 | 0.881×0.416×0.911 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_ROSE_STAGE_04 | 玫瑰・成熟 | 2960 | 1.213×0.565×1.214 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_MORNING_STAGE_01 | 牽牛花・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_MORNING_STAGE_02 | 牽牛花・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_MORNING_STAGE_03 | 牽牛花・成長中 | 1840 | 0.881×0.416×0.911 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_MORNING_STAGE_04 | 牽牛花・成熟 | 3520 | 1.196×0.633×1.214 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_VANILLA_STAGE_01 | 香草・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_VANILLA_STAGE_02 | 香草・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_VANILLA_STAGE_03 | 香草・成長中 | 1840 | 0.881×0.416×0.911 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_VANILLA_STAGE_04 | 香草・成熟 | 2320 | 1.212×0.606×1.214 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_BLACKTOMATO_STAGE_01 | 黑番茄・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_BLACKTOMATO_STAGE_02 | 黑番茄・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_BLACKTOMATO_STAGE_03 | 黑番茄・成長中 | 2520 | 1.248×0.502×0.994 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_BLACKTOMATO_STAGE_04 | 黑番茄・成熟 | 2520 | 1.709×0.705×1.408 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=0.06（懸空或陷入地面） |
| CRP_GARLIC_STAGE_01 | 大蒜・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_GARLIC_STAGE_02 | 大蒜・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_GARLIC_STAGE_03 | 大蒜・成長中 | 3360 | 0.87×0.458×0.826 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_GARLIC_STAGE_04 | 大蒜・成熟 | 3360 | 1.308×0.66×1.242 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_SWEETPOTATO_STAGE_01 | 地瓜・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_SWEETPOTATO_STAGE_02 | 地瓜・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_SWEETPOTATO_STAGE_03 | 地瓜・成長中 | 1960 | 1.196×0.329×0.895 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_SWEETPOTATO_STAGE_04 | 地瓜・成熟 | 2800 | 1.655×0.489×1.282 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_LAVENDER_STAGE_01 | 薰衣草・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_LAVENDER_STAGE_02 | 薰衣草・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_LAVENDER_STAGE_03 | 薰衣草・成長中 | 3600 | 0.927×0.469×0.889 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_LAVENDER_STAGE_04 | 薰衣草・成熟 | 3600 | 1.236×0.625×1.185 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_GINGER_STAGE_01 | 老薑・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_GINGER_STAGE_02 | 老薑・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_GINGER_STAGE_03 | 老薑・成長中 | 1960 | 1.196×0.329×0.895 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_GINGER_STAGE_04 | 老薑・成熟 | 2800 | 1.655×0.489×1.282 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_JASMINE_STAGE_01 | 茉莉花・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_JASMINE_STAGE_02 | 茉莉花・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_JASMINE_STAGE_03 | 茉莉花・成長中 | 1840 | 0.881×0.416×0.911 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_JASMINE_STAGE_04 | 茉莉花・成熟 | 7440 | 1.228×0.51×1.214 | AUTO_FAILED | 單株三角形 1860（一塊田 4 株共 7440） 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_KUMQUAT_STAGE_01 | 金桔・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_KUMQUAT_STAGE_02 | 金桔・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_KUMQUAT_STAGE_03 | 金桔・成長中 | 460 | 1.278×1.403×1.12 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_KUMQUAT_STAGE_04 | 金桔・成熟 | 1720 | 1.704×1.87×1.493 | AUTO_FAILED | 單株三角形 1720（一塊田 1 株共 1720） 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_BLUEROSE_STAGE_01 | 藍玫瑰・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_BLUEROSE_STAGE_02 | 藍玫瑰・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_BLUEROSE_STAGE_03 | 藍玫瑰・成長中 | 1840 | 0.881×0.416×0.911 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_BLUEROSE_STAGE_04 | 藍玫瑰・成熟 | 2960 | 1.213×0.565×1.214 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_BROCCOLI_STAGE_01 | 花椰菜・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_BROCCOLI_STAGE_02 | 花椰菜・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_BROCCOLI_STAGE_03 | 花椰菜・成長中 | 1760 | 1.139×0.239×0.829 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_BROCCOLI_STAGE_04 | 花椰菜・成熟 | 3440 | 1.519×0.49×1.105 | AUTO_FAILED | 單株三角形 1720（一塊田 2 株共 3440） 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_CARNATION_STAGE_01 | 康乃馨・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_CARNATION_STAGE_02 | 康乃馨・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_CARNATION_STAGE_03 | 康乃馨・成長中 | 1840 | 0.881×0.416×0.911 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_CARNATION_STAGE_04 | 康乃馨・成熟 | 5200 | 1.186×0.545×1.214 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_TARO_STAGE_01 | 芋頭・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_TARO_STAGE_02 | 芋頭・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_TARO_STAGE_03 | 芋頭・成長中 | 1960 | 1.196×0.329×0.895 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_TARO_STAGE_04 | 芋頭・成熟 | 2800 | 1.655×0.489×1.282 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_SORGHUM_STAGE_01 | 高粱・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_SORGHUM_STAGE_02 | 高粱・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_SORGHUM_STAGE_03 | 高粱・成長中 | 7056 | 0.982×0.696×0.972 | AUTO_FAILED | 單株三角形 1764（一塊田 4 株共 7056） 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_SORGHUM_STAGE_04 | 高粱・成熟 | 7056 | 1.309×0.929×1.296 | AUTO_FAILED | 單株三角形 1764（一塊田 4 株共 7056） 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_RAINBOWTULIP_STAGE_01 | 七彩鬱金香・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_RAINBOWTULIP_STAGE_02 | 七彩鬱金香・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_RAINBOWTULIP_STAGE_03 | 七彩鬱金香・成長中 | 1840 | 0.881×0.416×0.911 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_RAINBOWTULIP_STAGE_04 | 七彩鬱金香・成熟 | 3520 | 1.196×0.633×1.214 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_PUMPKIN_STAGE_01 | 南瓜・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_PUMPKIN_STAGE_02 | 南瓜・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_PUMPKIN_STAGE_03 | 南瓜・成長中 | 1720 | 0.998×0.152×1.033 | AUTO_FAILED | 單株三角形 1720（一塊田 1 株共 1720） 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_PUMPKIN_STAGE_04 | 南瓜・成熟 | 1720 | 1.331×0.45×1.378 | AUTO_FAILED | 單株三角形 1720（一塊田 1 株共 1720） 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_APPLE_STAGE_01 | 蘋果・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_APPLE_STAGE_02 | 蘋果・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_APPLE_STAGE_03 | 蘋果・成長中 | 460 | 1.278×1.403×1.12 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_APPLE_STAGE_04 | 蘋果・成熟 | 1720 | 1.704×1.87×1.493 | AUTO_FAILED | 單株三角形 1720（一塊田 1 株共 1720） 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_LILY_STAGE_01 | 百合・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_LILY_STAGE_02 | 百合・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_LILY_STAGE_03 | 百合・成長中 | 1840 | 0.881×0.416×0.911 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_LILY_STAGE_04 | 百合・成熟 | 2320 | 1.212×0.606×1.214 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_BITTERMELON_STAGE_01 | 苦瓜・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_BITTERMELON_STAGE_02 | 苦瓜・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_BITTERMELON_STAGE_03 | 苦瓜・成長中 | 2520 | 1.229×0.465×0.976 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_BITTERMELON_STAGE_04 | 苦瓜・成熟 | 2520 | 1.664×0.72×1.326 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_WHITESTRAW_STAGE_01 | 白草莓・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_WHITESTRAW_STAGE_02 | 白草莓・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_WHITESTRAW_STAGE_03 | 白草莓・成長中 | 4200 | 1.206×0.113×1.012 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_WHITESTRAW_STAGE_04 | 白草莓・成熟 | 4488 | 1.653×0.149×1.399 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_MUSHROOM_STAGE_01 | 香菇・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_MUSHROOM_STAGE_02 | 香菇・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_MUSHROOM_STAGE_03 | 香菇・成長中 | 760 | 0.631×0.299×0.364 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_MUSHROOM_STAGE_04 | 香菇・成熟 | 760 | 0.841×0.474×0.485 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_BLUEBERRY_STAGE_01 | 藍莓・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_BLUEBERRY_STAGE_02 | 藍莓・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_BLUEBERRY_STAGE_03 | 藍莓・成長中 | 5880 | 1.238×0.518×1.026 | AUTO_FAILED | 單株三角形 2940（一塊田 2 株共 5880） 超過高畫質預算 2500；單株三角形 2940（一塊田 2 株共 5880） 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_BLUEBERRY_STAGE_04 | 藍莓・成熟 | 5880 | 1.651×0.69×1.368 | AUTO_FAILED | 單株三角形 2940（一塊田 2 株共 5880） 超過高畫質預算 2500；單株三角形 2940（一塊田 2 株共 5880） 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=0.06（懸空或陷入地面） |
| CRP_BAMBOO_STAGE_01 | 竹子・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_BAMBOO_STAGE_02 | 竹子・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_BAMBOO_STAGE_03 | 竹子・成長中 | 2040 | 0.655×1.652×0.564 | AUTO_FAILED | 單株三角形 2040（一塊田 1 株共 2040） 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_BAMBOO_STAGE_04 | 竹子・成熟 | 2040 | 0.874×2.203×0.752 | AUTO_FAILED | 單株三角形 2040（一塊田 1 株共 2040） 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_GUAVA_STAGE_01 | 芭樂・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_GUAVA_STAGE_02 | 芭樂・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_GUAVA_STAGE_03 | 芭樂・成長中 | 460 | 1.278×1.403×1.12 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_GUAVA_STAGE_04 | 芭樂・成熟 | 1720 | 1.704×1.87×1.493 | AUTO_FAILED | 單株三角形 1720（一塊田 1 株共 1720） 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_LOTUS_STAGE_01 | 荷花・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_LOTUS_STAGE_02 | 荷花・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_LOTUS_STAGE_03 | 荷花・成長中 | 1840 | 0.881×0.416×0.911 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_LOTUS_STAGE_04 | 荷花・成熟 | 2320 | 1.212×0.606×1.214 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_GLOWSHROOM_STAGE_01 | 夜光蘑菇・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_GLOWSHROOM_STAGE_02 | 夜光蘑菇・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_GLOWSHROOM_STAGE_03 | 夜光蘑菇・成長中 | 760 | 0.631×0.299×0.364 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_GLOWSHROOM_STAGE_04 | 夜光蘑菇・成熟 | 760 | 0.841×0.474×0.485 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_WATERMELON_STAGE_01 | 西瓜・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_WATERMELON_STAGE_02 | 西瓜・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_WATERMELON_STAGE_03 | 西瓜・成長中 | 1364 | 0.998×0.206×1.033 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_WATERMELON_STAGE_04 | 西瓜・成熟 | 1364 | 1.331×0.61×1.378 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.065（懸空或陷入地面） |
| CRP_ORANGE_STAGE_01 | 柳橙・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_ORANGE_STAGE_02 | 柳橙・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_ORANGE_STAGE_03 | 柳橙・成長中 | 460 | 1.278×1.403×1.12 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_ORANGE_STAGE_04 | 柳橙・成熟 | 1720 | 1.704×1.87×1.493 | AUTO_FAILED | 單株三角形 1720（一塊田 1 株共 1720） 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_HYDRANGEA_STAGE_01 | 繡球花・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_HYDRANGEA_STAGE_02 | 繡球花・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_HYDRANGEA_STAGE_03 | 繡球花・成長中 | 1840 | 0.881×0.416×0.911 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_HYDRANGEA_STAGE_04 | 繡球花・成熟 | 6320 | 1.271×0.645×1.214 | AUTO_FAILED | 單株三角形 1580（一塊田 4 株共 6320） 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_WINTERMELON_STAGE_01 | 冬瓜・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_WINTERMELON_STAGE_02 | 冬瓜・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_WINTERMELON_STAGE_03 | 冬瓜・成長中 | 1364 | 0.998×0.206×1.033 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_WINTERMELON_STAGE_04 | 冬瓜・成熟 | 1364 | 1.331×0.61×1.378 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.065（懸空或陷入地面） |
| CRP_TEA_STAGE_01 | 茶葉・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_TEA_STAGE_02 | 茶葉・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_TEA_STAGE_03 | 茶葉・成長中 | 1960 | 0.956×0.286×0.661 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_TEA_STAGE_04 | 茶葉・成熟 | 1960 | 1.274×0.381×0.881 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_GOLDMELON_STAGE_01 | 黃金哈密瓜・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_GOLDMELON_STAGE_02 | 黃金哈密瓜・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_GOLDMELON_STAGE_03 | 黃金哈密瓜・成長中 | 1364 | 0.998×0.222×1.033 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_GOLDMELON_STAGE_04 | 黃金哈密瓜・成熟 | 1364 | 1.331×0.659×1.378 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.069（懸空或陷入地面） |
| CRP_MELON_STAGE_01 | 哈密瓜・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_MELON_STAGE_02 | 哈密瓜・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_MELON_STAGE_03 | 哈密瓜・成長中 | 1364 | 0.998×0.222×1.033 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_MELON_STAGE_04 | 哈密瓜・成熟 | 1364 | 1.331×0.659×1.378 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.069（懸空或陷入地面） |
| CRP_LEMON_STAGE_01 | 檸檬・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_LEMON_STAGE_02 | 檸檬・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_LEMON_STAGE_03 | 檸檬・成長中 | 460 | 1.278×1.403×1.12 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_LEMON_STAGE_04 | 檸檬・成熟 | 1720 | 1.704×1.87×1.493 | AUTO_FAILED | 單株三角形 1720（一塊田 1 株共 1720） 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_CAMELLIA_STAGE_01 | 山茶花・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_CAMELLIA_STAGE_02 | 山茶花・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_CAMELLIA_STAGE_03 | 山茶花・成長中 | 1840 | 0.881×0.416×0.911 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_CAMELLIA_STAGE_04 | 山茶花・成熟 | 2960 | 1.213×0.565×1.214 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_PLUM_STAGE_01 | 梅子・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_PLUM_STAGE_02 | 梅子・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_PLUM_STAGE_03 | 梅子・成長中 | 1580 | 1.278×1.403×1.12 | AUTO_FAILED | 單株三角形 1580（一塊田 1 株共 1580） 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_PLUM_STAGE_04 | 梅子・成熟 | 1720 | 1.704×1.87×1.493 | AUTO_FAILED | 單株三角形 1720（一塊田 1 株共 1720） 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_KIWI_STAGE_01 | 奇異果・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_KIWI_STAGE_02 | 奇異果・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_KIWI_STAGE_03 | 奇異果・成長中 | 792 | 0.947×1.08×0.474 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_KIWI_STAGE_04 | 奇異果・成熟 | 3732 | 1.263×1.44×0.632 | AUTO_FAILED | 單株三角形 3732（一塊田 1 株共 3732） 超過高畫質預算 2500；單株三角形 3732（一塊田 1 株共 3732） 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_PINEAPPLE_STAGE_01 | 鳳梨・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_PINEAPPLE_STAGE_02 | 鳳梨・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_PINEAPPLE_STAGE_03 | 鳳梨・成長中 | 2800 | 1.068×0.27×0.767 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_PINEAPPLE_STAGE_04 | 鳳梨・成熟 | 4480 | 1.424×0.645×1.022 | AUTO_FAILED | 單株三角形 2240（一塊田 2 株共 4480） 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_PEACH_STAGE_01 | 水蜜桃・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_PEACH_STAGE_02 | 水蜜桃・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_PEACH_STAGE_03 | 水蜜桃・成長中 | 460 | 1.278×1.403×1.12 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_PEACH_STAGE_04 | 水蜜桃・成熟 | 1720 | 1.704×1.87×1.493 | AUTO_FAILED | 單株三角形 1720（一塊田 1 株共 1720） 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_PEAR_STAGE_01 | 水梨・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_PEAR_STAGE_02 | 水梨・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_PEAR_STAGE_03 | 水梨・成長中 | 460 | 1.278×1.403×1.12 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_PEAR_STAGE_04 | 水梨・成熟 | 1720 | 1.704×1.87×1.493 | AUTO_FAILED | 單株三角形 1720（一塊田 1 株共 1720） 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_PASSION_STAGE_01 | 百香果・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_PASSION_STAGE_02 | 百香果・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_PASSION_STAGE_03 | 百香果・成長中 | 792 | 0.947×1.08×0.474 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_PASSION_STAGE_04 | 百香果・成熟 | 3732 | 1.263×1.44×0.632 | AUTO_FAILED | 單株三角形 3732（一塊田 1 株共 3732） 超過高畫質預算 2500；單株三角形 3732（一塊田 1 株共 3732） 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_ORCHID_STAGE_01 | 蝴蝶蘭・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_ORCHID_STAGE_02 | 蝴蝶蘭・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_ORCHID_STAGE_03 | 蝴蝶蘭・成長中 | 1840 | 0.881×0.416×0.911 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_ORCHID_STAGE_04 | 蝴蝶蘭・成熟 | 2320 | 1.212×0.606×1.214 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_GRAPE_STAGE_01 | 葡萄・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_GRAPE_STAGE_02 | 葡萄・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_GRAPE_STAGE_03 | 葡萄・成長中 | 792 | 0.947×1.08×0.474 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_GRAPE_STAGE_04 | 葡萄・成熟 | 3732 | 1.263×1.44×0.632 | AUTO_FAILED | 單株三角形 3732（一塊田 1 株共 3732） 超過高畫質預算 2500；單株三角形 3732（一塊田 1 株共 3732） 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_BANANA_STAGE_01 | 香蕉・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_BANANA_STAGE_02 | 香蕉・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_BANANA_STAGE_03 | 香蕉・成長中 | 1220 | 1.141×1.349×1.15 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_BANANA_STAGE_04 | 香蕉・成熟 | 2060 | 1.522×1.799×1.533 | AUTO_FAILED | 單株三角形 2060（一塊田 1 株共 2060） 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_WAX_STAGE_01 | 蓮霧・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_WAX_STAGE_02 | 蓮霧・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_WAX_STAGE_03 | 蓮霧・成長中 | 460 | 1.278×1.403×1.12 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_WAX_STAGE_04 | 蓮霧・成熟 | 1720 | 1.704×1.87×1.493 | AUTO_FAILED | 單株三角形 1720（一塊田 1 株共 1720） 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_PERSIMMON_STAGE_01 | 柿子・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_PERSIMMON_STAGE_02 | 柿子・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_PERSIMMON_STAGE_03 | 柿子・成長中 | 460 | 1.278×1.403×1.12 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_PERSIMMON_STAGE_04 | 柿子・成熟 | 1720 | 1.704×1.87×1.493 | AUTO_FAILED | 單株三角形 1720（一塊田 1 株共 1720） 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_PEONY_STAGE_01 | 牡丹・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_PEONY_STAGE_02 | 牡丹・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_PEONY_STAGE_03 | 牡丹・成長中 | 1840 | 0.881×0.416×0.911 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_PEONY_STAGE_04 | 牡丹・成熟 | 2960 | 1.213×0.565×1.214 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_MANGO_STAGE_01 | 芒果・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_MANGO_STAGE_02 | 芒果・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_MANGO_STAGE_03 | 芒果・成長中 | 460 | 1.278×1.403×1.12 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_MANGO_STAGE_04 | 芒果・成熟 | 1720 | 1.704×1.87×1.493 | AUTO_FAILED | 單株三角形 1720（一塊田 1 株共 1720） 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_DRAGONFRUIT_STAGE_01 | 火龍果・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_DRAGONFRUIT_STAGE_02 | 火龍果・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_DRAGONFRUIT_STAGE_03 | 火龍果・成長中 | 2520 | 1.248×0.502×0.994 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_DRAGONFRUIT_STAGE_04 | 火龍果・成熟 | 2520 | 1.709×0.705×1.408 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=0.06（懸空或陷入地面） |
| CRP_LYCHEE_STAGE_01 | 荔枝・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_LYCHEE_STAGE_02 | 荔枝・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_LYCHEE_STAGE_03 | 荔枝・成長中 | 460 | 1.278×1.403×1.12 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_LYCHEE_STAGE_04 | 荔枝・成熟 | 1720 | 1.704×1.87×1.493 | AUTO_FAILED | 單株三角形 1720（一塊田 1 株共 1720） 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_CHERRY_STAGE_01 | 櫻桃・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_CHERRY_STAGE_02 | 櫻桃・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_CHERRY_STAGE_03 | 櫻桃・成長中 | 1580 | 1.278×1.403×1.12 | AUTO_FAILED | 單株三角形 1580（一塊田 1 株共 1580） 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_CHERRY_STAGE_04 | 櫻桃・成熟 | 1720 | 1.704×1.87×1.493 | AUTO_FAILED | 單株三角形 1720（一塊田 1 株共 1720） 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_LONGAN_STAGE_01 | 龍眼・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_LONGAN_STAGE_02 | 龍眼・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_LONGAN_STAGE_03 | 龍眼・成長中 | 460 | 1.278×1.403×1.12 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_LONGAN_STAGE_04 | 龍眼・成熟 | 1720 | 1.704×1.87×1.493 | AUTO_FAILED | 單株三角形 1720（一塊田 1 株共 1720） 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_COCONUT_STAGE_01 | 椰子・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_COCONUT_STAGE_02 | 椰子・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_COCONUT_STAGE_03 | 椰子・成長中 | 1220 | 1.141×1.349×1.15 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_COCONUT_STAGE_04 | 椰子・成熟 | 1780 | 1.522×1.799×1.533 | AUTO_FAILED | 單株三角形 1780（一塊田 1 株共 1780） 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_COFFEE_STAGE_01 | 咖啡豆・發芽 | 1680 | 1.22×0.135×1.144 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；第 1 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_COFFEE_STAGE_02 | 咖啡豆・幼苗 | 1280 | 1.02×0.416×1.041 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.051（懸空或陷入地面）；第 2 階段所有作物共用同一個模型（看不出是哪種作物） |
| CRP_COFFEE_STAGE_03 | 咖啡豆・成長中 | 460 | 1.278×1.403×1.12 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| CRP_COFFEE_STAGE_04 | 咖啡豆・成熟 | 1720 | 1.704×1.87×1.493 | AUTO_FAILED | 單株三角形 1720（一塊田 1 株共 1720） 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| GNT_PUMPKIN | 巨大南瓜 | 1440 | 3.234×2.524×3.148 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| GNT_WATERMELON | 巨大西瓜 | 1020 | 3.549×2.646×2.646 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.081（懸空或陷入地面） |
| GNT_WINTERMELON | 巨大冬瓜 | 2140 | 3.685×1.645×1.564 | AUTO_FAILED | 三角形 2140 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| GNT_LUFFA | 巨大絲瓜 | 1260 | 5.704×0.515×0.469 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |

### 樹木（TRE）

| Asset ID | 名稱 | 三角形 | 尺寸 寬×高×深（公尺） | 狀態 | 沒過的原因 |
|---|---|---|---|---|---|
| TRE_GENERIC_0 | 果樹 | 740 | 2.8×3.5×2.473 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有 LOD（遠近同一個模型） |
| TRE_GENERIC_1 | 杉樹 | 112 | 3.316×3.95×3.316 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有 LOD（遠近同一個模型） |
| TRE_GENERIC_2 | 闊葉樹 | 320 | 2.818×3.3×2.871 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有 LOD（遠近同一個模型） |
| TRE_BANANA | 香蕉樹 | 1020 | 3.068×2.001×3.058 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有 LOD（遠近同一個模型） |
| TRE_BAMBOO | 竹林 | 1620 | 3.868×7.245×3.666 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有 LOD（遠近同一個模型） |
| TRE_BANYAN | 榕樹 | 940 | 7.5×5.1×6.467 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有 LOD（遠近同一個模型） |
| TRE_PALM | 椰子樹 | 424 | 3.703×4.276×3.798 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有 LOD（遠近同一個模型） |

### 建築（BLD）

| Asset ID | 名稱 | 三角形 | 尺寸 寬×高×深（公尺） | 狀態 | 沒過的原因 |
|---|---|---|---|---|---|
| BLD_FARMHOUSE_LV0 | 農舍 第 1 級 | 310 | 6.6×5.8×7.111 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有 LOD（遠近同一個模型） |
| BLD_FARMHOUSE_LV1 | 農舍 第 2 級 | 358 | 6.6×8.2×7.009 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有 LOD（遠近同一個模型） |
| BLD_FARMHOUSE_LV2 | 農舍 第 3 級 | 958 | 9.6×7.264×8.553 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有 LOD（遠近同一個模型） |
| BLD_FARMHOUSE_LV3 | 農舍 第 4 級 | 964 | 11.2×14.3×10.2 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有 LOD（遠近同一個模型） |
| BLD_SANHEYUAN | 三合院 | 3030 | 16.549×3.344×10.774 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有 LOD（遠近同一個模型） |
| BLD_FARMHOUSE_FAR | 遠景農舍 | 50 | 4.5×4×3.791 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有 LOD（遠近同一個模型） |
| BLD_SHOPHOUSE | 小鎮店鋪 | 110 | 4.8×3.799×4.664 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有 LOD（遠近同一個模型） |
| BLD_TEMPLE | 廟宇 | 564 | 3.329×3.275×3.12 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有 LOD（遠近同一個模型） |
| BLD_STALL | 市集攤位 | 268 | 3.36×2.648×1.678 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有 LOD（遠近同一個模型） |
| BLD_HALL_TUDI | 土地公廟 | 3280 | 5.104×3.762×5.121 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有 LOD（遠近同一個模型） |
| BLD_HALL_CAISHEN | 財神殿 | 3052 | 6.504×4.262×5.921 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有 LOD（遠近同一個模型） |
| BLD_HALL_YUELAO | 月老殿 | 3268 | 5.104×3.762×5.121 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有 LOD（遠近同一個模型） |
| BLD_MC_SHED | 農機棚 | 234 | 10.6×3.173×4.491 | AUTO_FAILED | 材質不是 PBR（MeshBasicMaterial、MeshLambertMaterial）；沒有 LOD（遠近同一個模型） |

### 工廠機器（FAC）

| Asset ID | 名稱 | 三角形 | 尺寸 寬×高×深（公尺） | 狀態 | 沒過的原因 |
|---|---|---|---|---|---|
| FAC_MILL | 工廠機器 磨坊 | 196 | 2.405×3.405×1.9 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| FAC_POPCORN | 工廠機器 爆米花機 | 2228 | 1.633×2.05×1.14 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| FAC_JUICER | 工廠機器 果汁機 | 208 | 1.1×2.06×1.14 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial、MeshPhongMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| FAC_JAM | 工廠機器 果醬坊 | 2384 | 2.27×2.161×1.806 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.06（懸空或陷入地面） |
| FAC_BAKERY | 工廠機器 烘焙坊 | 672 | 1.9×2.47×1.515 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| FAC_DAIRY | 工廠機器 乳品坊 | 772 | 2.009×1.9×1.428 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| FAC_CANNERY | 工廠機器 罐頭工廠 | 852 | 2.15×2.2×1.45 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| FAC_LOOM | 工廠機器 紡織機 | 724 | 2.175×1.5×1.043 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |

### 車輛與漁船（VEH）

| Asset ID | 名稱 | 三角形 | 尺寸 寬×高×深（公尺） | 狀態 | 沒過的原因 |
|---|---|---|---|---|---|
| MC_TRACTOR | 農機 拖拉機 | 712 | 1.82×2.034×3.257 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有 LOD（遠近同一個模型） |
| MC_SEEDER | 農機 播種機 | 860 | 1.82×2.034×3.38 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有 LOD（遠近同一個模型） |
| MC_HARVESTER | 農機 收割機 | 740 | 2.807×2.632×3.53 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有 LOD（遠近同一個模型） |
| MC_IRRIGATION | 農機 灌溉系統 | 132 | 2.05×1.1×0.92 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有 LOD（遠近同一個模型） |
| MC_FERTILIZER | 農機 自動施肥機 | 792 | 1.82×2.034×3.31 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有 LOD（遠近同一個模型） |
| MC_TRUCK | 農機 農業運輸車 | 428 | 1.52×1.909×3.4 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有 LOD（遠近同一個模型） |
| VEH_TRACTOR_SCENERY | 拖拉機（風景） | 432 | 2.9×2.22×1.64 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有 LOD（遠近同一個模型） |
| VEH_SCOOTER | 交通工具 🛵 橘色速克達 | 1232 | 1.615×1.43×0.44 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有 LOD（遠近同一個模型） |
| VEH_VESPA | 交通工具 🛵 黃色偉士牌 | 1312 | 1.7×1.52×0.555 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有 LOD（遠近同一個模型） |
| VEH_VESPA2 | 交通工具 🛵 銀灰紅座偉士牌 | 1312 | 1.7×1.52×0.555 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有 LOD（遠近同一個模型） |
| VEH_SPORT | 交通工具 🏍️ 紫白重機跑車 | 736 | 1.895×1.007×0.58 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有 LOD（遠近同一個模型） |
| VEH_CRUISER | 交通工具 🏍️ 黑色美式重機 | 1644 | 2.083×1.198×0.56 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有 LOD（遠近同一個模型） |
| VEH_CONVERT | 交通工具 🚗 酒紅敞篷車 | 1424 | 2.825×0.933×1.01 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有 LOD（遠近同一個模型） |
| VEH_ROADSTER | 交通工具 🏎️ 紅色經典跑車 | 1736 | 3.04×0.923×1.01 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有 LOD（遠近同一個模型） |
| VEH_VINTAGE | 交通工具 🚙 復古老爺車 | 2364 | 2.696×1.275×1.14 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有 LOD（遠近同一個模型） |
| VEH_BIKE | 交通工具 🚲 小綠腳踏車 | 1036 | 1.595×0.845×0.42 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有 LOD（遠近同一個模型） |
| VEH_KICK | 交通工具 🛴 電動滑板車 | 496 | 1.055×1.11×0.42 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有 LOD（遠近同一個模型） |
| VEH_TRACTOR | 交通工具 🚜 鐵牛拖拉機 | 1396 | 1.759×1.265×0.99 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有 LOD（遠近同一個模型） |
| VEH_TRUCK | 交通工具 🛻 農用發財車 | 1724 | 2.315×1.59×1.01 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有 LOD（遠近同一個模型） |
| VEH_ATV | 交通工具 🏁 沙灘越野車 | 912 | 1.707×0.98×1.04 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有 LOD（遠近同一個模型） |
| VEH_TAXI | 交通工具 🚕 黃色計程車 | 1212 | 2.55×1.745×1.01 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有 LOD（遠近同一個模型） |
| VEH_JEEP | 交通工具 🚙 叢林吉普車 | 1068 | 2.475×1.61×1.12 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有 LOD（遠近同一個模型） |
| VEH_ICECREAM | 交通工具 🍦 冰淇淋車 | 2296 | 2.315×2.38×1.105 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有 LOD（遠近同一個模型） |
| VEH_F1 | 交通工具 🏎️ 方程式賽車 | 664 | 3.25×0.87×1.28 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有 LOD（遠近同一個模型） |
| VEH_BOAT_HULL0 | 深海漁船 小漁船 | 480 | 1.9×4.3×5.58 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有 LOD（遠近同一個模型） |
| VEH_BOAT_HULL1 | 深海漁船 中型漁船 | 608 | 2.35×4.88×7.791 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有 LOD（遠近同一個模型） |
| VEH_BOAT_HULL2 | 深海漁船 大型遠洋漁船 | 864 | 2.8×5.2×10.012 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；沒有 LOD（遠近同一個模型） |
| VEH_WBOAT_HULL0 | 國際漁船 小型國際漁船 | 674 | 1.9×4.8×5.59 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial、MeshBasicMaterial）；沒有 LOD（遠近同一個模型） |
| VEH_WBOAT_HULL1 | 國際漁船 中型國際漁船 | 802 | 2.35×6.05×7.801 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial、MeshBasicMaterial）；沒有 LOD（遠近同一個模型） |
| VEH_WBOAT_HULL2 | 國際漁船 大型國際遠洋船 | 1058 | 2.8×7.3×10.012 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial、MeshBasicMaterial）；沒有 LOD（遠近同一個模型） |

### 魚蝦貝類（SEA）

| Asset ID | 名稱 | 三角形 | 尺寸 寬×高×深（公尺） | 狀態 | 沒過的原因 |
|---|---|---|---|---|---|
| SEA_TILAPIA | 海鮮 吳郭魚 | 936 | 0.625×0.256×0.179 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_MILKFISH | 海鮮 虱目魚 | 936 | 0.78×0.208×0.179 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_CLAM | 海鮮 蛤蜊 | 664 | 0.315×0.186×0.228 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_WHITESHRIMP | 海鮮 白蝦 | 1964 | 0.841×0.283×0.166 | AUTO_FAILED | 三角形 1964 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_CARP | 海鮮 鯉魚 | 936 | 0.728×0.276×0.179 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_OYSTER | 海鮮 牡蠣 | 560 | 0.352×0.159×0.281 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_HARDCLAM | 海鮮 文蛤 | 664 | 0.315×0.186×0.228 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_BASS | 海鮮 鱸魚 | 936 | 0.78×0.237×0.179 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_MUSSEL | 海鮮 淡菜 | 420 | 0.309×0.181×0.124 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_TIGERSHRIMP | 海鮮 草蝦 | 1964 | 0.841×0.283×0.166 | AUTO_FAILED | 三角形 1964 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_MACKEREL | 海鮮 鯖魚 | 984 | 0.69×0.208×0.179 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_SQUID | 海鮮 魷魚 | 1044 | 0.72×0.2×0.187 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_SAURY | 海鮮 秋刀魚 | 960 | 0.983×0.161×0.179 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_CRAYFISH | 海鮮 小龍蝦 | 2324 | 0.957×0.283×0.355 | AUTO_FAILED | 三角形 2324 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_SEABREAM | 海鮮 鯛魚 | 936 | 0.651×0.345×0.179 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_SCALLOP | 海鮮 扇貝 | 400 | 0.336×0.208×0.285 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_TROUT | 海鮮 鱒魚 | 2104 | 0.728×0.227×0.179 | AUTO_FAILED | 三角形 2104 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_POMFRET | 海鮮 鯧魚 | 936 | 0.522×0.414×0.179 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_CRAB | 海鮮 螃蟹 | 1288 | 0.608×0.257×0.725 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_OCTOPUS | 海鮮 章魚 | 5180 | 0.564×0.392×0.562 | AUTO_FAILED | 三角形 5180 超過高畫質預算 3000；三角形 5180 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_COD | 海鮮 鱈魚 | 2056 | 0.831×0.256×0.179 | AUTO_FAILED | 三角形 2056 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_SALMON | 海鮮 鮭魚 | 936 | 0.883×0.256×0.179 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_ABALONE | 海鮮 鮑魚 | 1224 | 0.32×0.167×0.228 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_EEL | 海鮮 鰻魚 | 1820 | 1.01×0.13×0.157 | AUTO_FAILED | 三角形 1820 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_GROUPER | 海鮮 石斑魚 | 2056 | 0.857×0.345×0.179 | AUTO_FAILED | 三角形 2056 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_URCHIN | 海鮮 海膽 | 524 | 0.461×0.324×0.466 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_LOBSTER | 海鮮 龍蝦 | 2324 | 1.317×0.366×0.497 | AUTO_FAILED | 三角形 2324 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_TUNA | 海鮮 鮪魚 | 936 | 1.077×0.345×0.179 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_KINGCRAB | 海鮮 帝王蟹 | 1528 | 0.753×0.289×0.95 | AUTO_FAILED | 三角形 1528 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_W_SANMA | 海鮮 秋刀魚 | 936 | 0.948×0.18×0.179 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_W_BURI | 海鮮 鰤魚 | 984 | 1.012×0.299×0.179 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_W_HAIRY | 海鮮 北海道毛蟹 | 1288 | 0.608×0.257×0.725 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_W_BLUEFIN | 海鮮 黑鮪魚（本鮪） | 936 | 1.27×0.437×0.179 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_W_CROAKER | 海鮮 黃魚 | 936 | 0.625×0.276×0.179 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_W_KRCRAB | 海鮮 韓國紅蟹 | 1288 | 0.608×0.257×0.725 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_W_SQUIRT | 海鮮 海鞘 | 524 | 0.461×0.324×0.466 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_W_JJABALONE | 海鮮 濟州鮑魚 | 1224 | 0.32×0.167×0.228 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_W_HERRING | 海鮮 鯡魚 | 936 | 0.56×0.218×0.179 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_W_COD | 海鮮 大西洋鱈魚 | 936 | 0.948×0.322×0.179 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_W_SALMON | 海鮮 挪威鮭魚 | 936 | 1.012×0.322×0.179 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_W_LANGOU | 海鮮 挪威海螯蝦 | 2324 | 0.957×0.283×0.355 | AUTO_FAILED | 三角形 2324 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_W_NOKCRAB | 海鮮 挪威帝王蟹 | 1528 | 0.753×0.289×0.95 | AUTO_FAILED | 三角形 1528 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_W_ANCHOVY | 海鮮 鯷魚 | 936 | 0.431×0.161×0.179 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_W_MUSSEL | 海鮮 西班牙淡菜 | 420 | 0.309×0.181×0.124 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_W_ESOCTO | 海鮮 地中海章魚 | 5180 | 0.564×0.392×0.562 | AUTO_FAILED | 三角形 5180 超過高畫質預算 3000；三角形 5180 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_W_REDPRAWN | 海鮮 西班牙紅蝦 | 1964 | 0.841×0.283×0.166 | AUTO_FAILED | 三角形 1964 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_W_PERCEBES | 海鮮 鵝頸藤壺 | 420 | 0.309×0.181×0.124 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_W_BARRA | 海鮮 尖吻鱸 | 936 | 0.948×0.345×0.179 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_W_BUG | 海鮮 澳洲扇蝦 | 1964 | 0.841×0.283×0.166 | AUTO_FAILED | 三角形 1964 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_W_AUABALONE | 海鮮 澳洲青邊鮑 | 1224 | 0.32×0.167×0.228 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_W_ROCKLOB | 海鮮 澳洲岩龍蝦 | 2324 | 0.957×0.283×0.355 | AUTO_FAILED | 三角形 2324 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_W_HALIBUT | 海鮮 大比目魚 | 936 | 1.012×0.483×0.179 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_W_SOCKEYE | 海鮮 阿拉斯加紅鮭 | 936 | 0.948×0.322×0.179 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_W_DUNGENESS | 海鮮 珍寶蟹 | 1288 | 0.608×0.257×0.725 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_W_AKKING | 海鮮 阿拉斯加帝王蟹 | 1528 | 0.753×0.289×0.95 | AUTO_FAILED | 三角形 1528 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_W_SURFCLAM | 海鮮 北極貝 | 664 | 0.315×0.186×0.228 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_W_SNOWCRAB | 海鮮 加拿大雪蟹 | 1288 | 0.608×0.257×0.725 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_W_ATLOB | 海鮮 加拿大龍蝦 | 2324 | 0.957×0.283×0.355 | AUTO_FAILED | 三角形 2324 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_W_GEODUCK | 海鮮 象拔蚌 | 664 | 0.315×0.186×0.228 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_W_LOCO | 海鮮 智利鮑螺 | 1224 | 0.32×0.167×0.228 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_W_CENTOLLA | 海鮮 智利帝王蟹 | 1528 | 0.753×0.289×0.95 | AUTO_FAILED | 三角形 1528 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_W_TOOTHFISH | 海鮮 智利海鱸 | 936 | 1.205×0.414×0.179 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_DS_FILEFISH | 海鮮 剝皮魚 | 936 | 0.625×0.345×0.179 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_DS_REDBREAM | 海鮮 赤鯮 | 936 | 0.599×0.322×0.179 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_DS_TSQUID | 海鮮 透抽 | 1044 | 0.72×0.2×0.187 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_DS_BONITO | 海鮮 正鰹 | 984 | 0.883×0.299×0.179 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_DS_ALFONSINO | 海鮮 金目鯛 | 936 | 0.625×0.345×0.179 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_DS_ALBACORE | 海鮮 長鰭鮪 | 936 | 0.986×0.322×0.179 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_DS_ANGLER | 海鮮 鮟鱇魚 | 936 | 0.69×0.483×0.179 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_DS_ROSY | 海鮮 黑喉 | 936 | 0.69×0.276×0.179 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_DS_ISOPOD | 海鮮 大王具足蟲 | 1964 | 0.841×0.283×0.166 | AUTO_FAILED | 三角形 1964 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_DS_SWORD | 海鮮 劍旗魚 | 960 | 1.305×0.299×0.179 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_DS_GSQUID | 海鮮 大王烏賊 | 1044 | 0.72×0.2×0.187 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_DS_FRILLED | 海鮮 皺鰓鯊 | 1820 | 1.01×0.13×0.157 | AUTO_FAILED | 三角形 1820 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_DS_SAKURA | 海鮮 櫻花蝦 | 1964 | 0.841×0.283×0.166 | AUTO_FAILED | 三角形 1964 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_DS_MANTIS | 海鮮 蝦蛄 | 1964 | 0.841×0.283×0.166 | AUTO_FAILED | 三角形 1964 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_DS_FLOWER | 海鮮 花蟹 | 1288 | 0.608×0.257×0.725 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_DS_HAIRTAIL | 海鮮 白帶魚 | 936 | 1.141×0.161×0.179 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_DS_LOBSTER | 海鮮 龍蝦 | 2324 | 0.957×0.283×0.355 | AUTO_FAILED | 三角形 2324 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_DS_REDCRAB | 海鮮 紅蟳 | 1288 | 0.608×0.257×0.725 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_DS_SCALLOP | 海鮮 北海道干貝 | 400 | 0.336×0.208×0.285 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_DS_OCTO | 海鮮 大章魚 | 5180 | 0.564×0.392×0.562 | AUTO_FAILED | 三角形 5180 超過高畫質預算 3000；三角形 5180 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_DS_MAHI | 海鮮 鬼頭刀 | 936 | 1.012×0.345×0.179 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_DS_ABALONE | 海鮮 九孔鮑 | 1224 | 0.32×0.167×0.228 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_DS_URCHIN | 海鮮 馬糞海膽 | 524 | 0.461×0.324×0.466 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_DS_SNOWCRAB | 海鮮 松葉蟹 | 1288 | 0.608×0.257×0.725 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_DS_BIGEYE | 海鮮 大目鮪 | 936 | 1.205×0.391×0.179 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_DS_KINGCRAB | 海鮮 鱈場帝王蟹 | 1288 | 0.608×0.257×0.725 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_DS_BLUELOB | 海鮮 藍龍蝦 | 2324 | 0.957×0.283×0.355 | AUTO_FAILED | 三角形 2324 超過手機預算 1500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_DS_OYSTER | 海鮮 巨型生蠔 | 560 | 0.352×0.159×0.281 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| SEA_DS_PEARL | 海鮮 黑珍珠 | 664 | 0.315×0.186×0.228 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |

### 產品與加工品（PRD）

| Asset ID | 名稱 | 三角形 | 尺寸 寬×高×深（公尺） | 狀態 | 沒過的原因 |
|---|---|---|---|---|---|
| PRD_EGG | 動物產品 雞蛋 | 140 | 0.2×0.26×0.19 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| PRD_DUCKEGG | 動物產品 鴨蛋 | 140 | 0.2×0.26×0.19 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| PRD_FUR | 動物產品 兔毛 | 420 | 0.35×0.29×0.209 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| PRD_GOOSEEGG | 動物產品 鵝蛋 | 140 | 0.24×0.32×0.228 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| PRD_TRUFFLE | 動物產品 松露 | 420 | 0.27×0.22×0.228 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| PRD_HONEY | 動物產品 蜂蜜 | 120 | 0.228×0.24×0.24 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| PRD_GOATMILK | 動物產品 羊奶 | 160 | 0.194×0.33×0.204 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| PRD_WOOL | 動物產品 羊毛 | 524 | 0.448×0.342×0.448 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| PRD_FEATHER | 動物產品 火雞羽毛 | 320 | 0.195×0.446×0.03 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| PRD_MILK | 動物產品 牛奶 | 160 | 0.194×0.33×0.204 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| PRD_ALPACAWOOL | 動物產品 羊駝毛 | 524 | 0.448×0.342×0.448 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| PRD_OSTRICHEGG | 動物產品 鴕鳥蛋 | 420 | 0.34×0.42×0.323 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| PRC_FLOUR | 加工品 麵粉 | 360 | 0.34×0.48×0.304 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| PRC_RICEPOWDER | 加工品 米穀粉 | 360 | 0.34×0.48×0.304 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| PRC_CORNMEAL | 加工品 玉米粉 | 360 | 0.34×0.48×0.304 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| PRC_POPCORN | 加工品 爆米花 | 1404 | 0.326×0.405×0.326 | AUTO_FAILED | 三角形 1404 超過手機預算 1000（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| PRC_CARAMELPOP | 加工品 焦糖爆米花 | 1404 | 0.326×0.405×0.326 | AUTO_FAILED | 三角形 1404 超過手機預算 1000（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| PRC_VEGJUICE | 加工品 綜合蔬果汁 | 160 | 0.238×0.469×0.25 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| PRC_TOMATOJUICE | 加工品 番茄汁 | 160 | 0.238×0.469×0.25 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| PRC_ORANGEJUICE | 加工品 柳橙汁 | 160 | 0.238×0.469×0.25 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| PRC_MANGOJUICE | 加工品 芒果汁 | 160 | 0.238×0.469×0.25 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| PRC_STRAWJAM | 加工品 草莓果醬 | 160 | 0.285×0.285×0.3 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| PRC_BLUEJAM | 加工品 藍莓果醬 | 160 | 0.285×0.285×0.3 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| PRC_APPLEJAM | 加工品 蘋果醬 | 160 | 0.285×0.285×0.3 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| PRC_GRAPEJAM | 加工品 葡萄果醬 | 160 | 0.285×0.285×0.3 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| PRC_TOAST | 加工品 吐司 | 432 | 0.36×0.27×0.2 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| PRC_COOKIE | 加工品 餅乾 | 540 | 0.347×0.162×0.3 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| PRC_CORNBREAD | 加工品 玉米麵包 | 432 | 0.36×0.27×0.2 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| PRC_PIZZA | 加工品 披薩 | 780 | 0.495×0.075×0.52 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| PRC_PLAINYOGURT | 加工品 原味優格 | 160 | 0.238×0.469×0.25 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| PRC_BUTTER | 加工品 奶油 | 52 | 0.457×0.168×0.48 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| PRC_CHEESEWHEEL | 加工品 起司輪 | 460 | 0.38×0.185×0.4 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| PRC_PICKLES | 加工品 醃黃瓜 | 160 | 0.285×0.285×0.3 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| PRC_KIMCHI | 加工品 台式泡菜 | 160 | 0.285×0.285×0.3 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| PRC_FISHCAN | 加工品 鯖魚罐頭 | 120 | 0.232×0.233×0.244 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| PRC_TUNACAN | 加工品 鮪魚罐頭 | 120 | 0.232×0.233×0.244 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| PRC_YARN | 加工品 毛線球 | 564 | 0.48×0.366×0.48 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| PRC_ALPYARN | 加工品 羊駝毛線 | 564 | 0.48×0.366×0.48 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| PRC_SWEATER | 加工品 毛衣 | 88 | 0.583×0.344×0.12 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |

### 裝飾與家具（DEC）

| Asset ID | 名稱 | 三角形 | 尺寸 寬×高×深（公尺） | 狀態 | 沒過的原因 |
|---|---|---|---|---|---|
| DEC_POT | 裝飾 小盆栽 | 328 | 0.6×0.75×0.571 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| DEC_HAY | 裝飾 稻草捆 | 80 | 0.5×0.78×0.82 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.14（懸空或陷入地面） |
| DEC_SIGN | 裝飾 木頭路標 | 64 | 1.21×1.3×0.12 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| DEC_MAILBOX | 裝飾 紅色郵筒 | 104 | 0.395×1.28×0.5 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| DEC_BENCH | 裝飾 木頭長椅 | 48 | 1.5×0.925×0.455 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| DEC_SCARE | 裝飾 稻草人 | 256 | 0.76×2.125×1.4 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| DEC_FLOWERBED | 裝飾 花圃 | 1680 | 1.2×0.55×1.2 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| DEC_BIRDHOUSE | 裝飾 小鳥屋 | 216 | 0.46×1.921×0.598 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| DEC_LAMP | 裝飾 古早路燈 | 112 | 0.44×2.29×0.44 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| DEC_UMBRELLA | 裝飾 遮陽傘 | 140 | 2×2.075×2 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| DEC_PICNIC | 裝飾 野餐桌 | 352 | 1.4×0.82×1.48 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| DEC_SWING | 裝飾 鞦韆 | 292 | 1.8×2.022×1.354 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| DEC_WELL | 裝飾 古井 | 232 | 1.3×1.871×1.181 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| DEC_STONELAMP | 裝飾 石燈籠 | 240 | 0.8×1.3×0.8 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| DEC_WINDMILL | 裝飾 小風車 | 96 | 0.9×2.225×1.55 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| DEC_ARCH | 裝飾 花拱門 | 3020 | 1.664×2.65×0.279 | AUTO_FAILED | 三角形 3020 超過手機預算 2500（沒有手機 LOD）；材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| DEC_MINIPOND | 裝飾 小水池 | 1480 | 1.72×0.25×1.706 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| DEC_CHICKSTATUE | 裝飾 雞雕像 | 456 | 0.75×1.24×0.6 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| DEC_BUNNYSTATUE | 裝飾 兔子雕像 | 712 | 0.6×1.64×0.6 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| DEC_FOUNTAIN | 裝飾 噴水池 | 340 | 1.902×1.65×2 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| DEC_GOLDSCARE | 裝飾 黃金稻草人 | 396 | 0.76×2.32×1.4 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| DEC_CANDYCART | 裝飾 柑仔店推車 | 1584 | 1.6×1.958×1.045 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| DEC_SLIDE | 裝飾 溜滑梯 | 232 | 2.003×1.54×0.72 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| DEC_OVEN | 裝飾 麵包窯 | 384 | 2.15×1.8×1.4 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| DEC_BOAT | 裝飾 好運號漁船 | 113 | 2.6×2.35×1 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| DEC_FLOWERCART | 裝飾 花車 | 1836 | 1.972×1.34×1.031 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.07（懸空或陷入地面） |
| DEC_PAVILION | 裝飾 涼亭 | 272 | 4.4×3.3×4.4 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| DEC_LION | 裝飾 石獅子 | 992 | 0.72×1.3×0.6 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| HOM_BED1 | 家具 木頭床 | 60 | 2.3×1.3×3.275 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| HOM_BED2 | 家具 公主床 | 372 | 2.3×3.01×3.352 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| HOM_BED3 | 家具 和室床墊 | 36 | 2.2×0.39×3.2 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| HOM_TB1 | 家具 木頭餐桌 | 616 | 2.4×1.355×2.68 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| HOM_TB2 | 家具 白色圓桌 | 308 | 3.043×1.36×3.2 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| HOM_TB3 | 家具 和室矮桌 | 244 | 2×0.59×2.8 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| HOM_TV1 | 家具 復古電視 | 116 | 1.8×2.138×1.035 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| HOM_TV2 | 家具 液晶大電視 | 48 | 2.6×2.145×0.7 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| HOM_SF1 | 家具 布沙發 | 72 | 2.9×1.1×1.15 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=0.1（懸空或陷入地面） |
| HOM_SF2 | 家具 皮沙發 | 48 | 3.15×1.195×1.225 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=0.105（懸空或陷入地面） |
| HOM_PT1 | 家具 向日葵 | 14 | 1.9×1.45×0.09 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；模型底部在 y=-0.725（懸空或陷入地面） |
| HOM_PT2 | 家具 山水畫 | 14 | 1.9×1.45×0.09 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；模型底部在 y=-0.725（懸空或陷入地面） |
| HOM_PT3 | 家具 貓咪 | 14 | 1.9×1.45×0.09 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；模型底部在 y=-0.725（懸空或陷入地面） |
| HOM_PT4 | 家具 農場風景 | 14 | 1.9×1.45×0.09 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；模型底部在 y=-0.725（懸空或陷入地面） |
| HOM_PT5 | 家具 夜市燈籠 | 14 | 1.9×1.45×0.09 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；模型底部在 y=-0.725（懸空或陷入地面） |
| HOM_RG1 | 家具 圓地毯 | 120 | 4.565×0.04×4.8 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| HOM_RG2 | 家具 長地毯 | 36 | 3.4×0.04×2.2 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| HOM_PL1 | 家具 小盆栽 | 328 | 0.9×1.255×0.856 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| HOM_PL2 | 家具 大葉植物 | 120 | 0.92×1.691×1.251 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| HOM_LP1 | 家具 立燈 | 244 | 0.9×2.35×0.9 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| HOM_BK1 | 家具 書櫃 | 348 | 1.8×2.62×0.5 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| HOM_BED4 | 家具 雙層床 | 192 | 2.265×2.6×3.25 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| HOM_BED5 | 家具 吊床 | 200 | 1.6×1.8×3.752 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| HOM_TB4 | 家具 吧台 | 384 | 3×1.5×1.58 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| HOM_TB5 | 家具 書桌椅 | 192 | 2×1.4×1.8 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| HOM_CH1 | 家具 搖椅 | 176 | 0.914×1.5×1.544 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| HOM_CH2 | 家具 懶骨頭 | 280 | 1.5×1.13×1.427 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| HOM_CH3 | 家具 國王寶座 | 424 | 1.44×2.63×1.25 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=0.195（懸空或陷入地面） |
| HOM_PT6 | 家具 星空 | 14 | 1.9×1.45×0.09 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；模型底部在 y=-0.725（懸空或陷入地面） |
| HOM_PT7 | 家具 全家福 | 14 | 1.9×1.45×0.09 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；模型底部在 y=-0.725（懸空或陷入地面） |
| HOM_PT8 | 家具 海邊日落 | 14 | 1.9×1.45×0.09 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；模型底部在 y=-0.725（懸空或陷入地面） |
| HOM_RG3 | 家具 彩虹地毯 | 240 | 4.945×0.045×5.2 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| HOM_PL3 | 家具 仙人掌 | 308 | 0.775×1.345×0.6 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| HOM_PL4 | 家具 盆景松 | 332 | 1.2×1.23×0.666 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| HOM_LP2 | 家具 熔岩燈 | 540 | 0.342×1.1×0.36 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial、MeshBasicMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| HOM_FP1 | 家具 壁爐 | 112 | 2.7×4.826×1.15 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial、MeshBasicMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.276（懸空或陷入地面） |
| HOM_CL1 | 家具 落地鐘 | 116 | 0.8×2.6×0.575 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| HOM_GL1 | 家具 地球儀 | 692 | 1.375×1.687×0.838 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| HOM_XT1 | 家具 聖誕樹 | 1264 | 2×2.72×2 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| HOM_AQ1 | 家具 小魚缸 | 492 | 1.8×1.88×0.8 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| HOM_PI1 | 家具 鋼琴 | 316 | 2.2×2.245×1.95 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| HOM_AR1 | 家具 街機 | 320 | 1×2.2×1.3 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial、MeshBasicMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| HOM_TD1 | 家具 大熊娃娃 | 1820 | 1×1.73×1.185 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| HOM_DR1 | 家具 爵士鼓 | 440 | 2.761×1.66×1.75 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質）；模型底部在 y=-0.25（懸空或陷入地面） |
| HOM_FR1 | 家具 冰箱 | 384 | 1×2.2×0.977 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| HOM_KT1 | 家具 流理台 | 240 | 2.7×1.4×1 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
| HOM_BT1 | 家具 浴缸 | 1744 | 2.4×1.28×1.2 | AUTO_FAILED | 材質不是 PBR（MeshLambertMaterial）；沒有任何貼圖或法線貼圖（純色材質） |
