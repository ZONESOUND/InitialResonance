# Initial Resonance — Performative Aramono

互動聲音裝置演出作品。觀眾透過手機網頁介面即時操控現場聲音。

**Live site**: [zonesound.github.io/InitialResonance/](https://zonesound.github.io/InitialResonance/)

## 展覽版本 (branches)

| Branch | 展覽 | 日期 | 說明 |
|--------|------|------|------|
| `master` | — | — | 網頁控制介面（持續開發） |
| `exhibit/2025-ntu-art` | 台大藝文中心 | 2025 | Ableton + M4L 完整演出版本 |

## 系統架構

```
觀眾手機 (網頁介面)
    │  點擊 / 搖晃手機
    ▼
Socket.IO → Zeabur 伺服器 (initialresonance.zeabur.app)
    │  轉發 OSC 訊息
    ▼
max_sockets.js (Node for Max)
    │  outlet 數值
    ▼
beatbybit.amxd (Max for Live)
    │  控制參數
    ▼
Ableton Live (2025_Aramono.als)
    → 觸發打擊與聲響素材
```

## 專案結構

```
InitialResonance/
├── index.html          # 網頁控制介面 (Vue.js)
├── script.js           # Socket.IO 連線 + 互動邏輯
├── style.css           # 介面樣式
├── workshop.html       # 工作坊版介面
├── img/                # 介面圖示
│
└── ableton/            # ← exhibit/2025-ntu-art branch 才有
    ├── 2025_Aramono.als      # Ableton Live session
    ├── beatbybit.amxd        # Max for Live device (此版本專用)
    ├── max_sockets.js        # Node for Max — 接收 Socket.IO → outlet
    ├── package.json          # Node 依賴 (socket.io-client, ws)
    ├── 聲響/                  # 演出音檔素材
    │   ├── Footsteps.aif
    │   ├── rainoncar.wav
    │   ├── traffic1~3.wav
    │   ├── 打字機.wav
    │   ├── 撕布1~2.wav
    │   ├── 篩米1.wav
    │   ├── 裁縫機.wav
    │   └── ...
    └── Samples/              # Ableton 匯入/錄製的素材
        ├── Imported/
        └── Recorded/
```

## 網頁介面

### 操作模式
1. **Object Mode** — 12 個圖示按鈕，發送 `/object` OSC
2. **Keyboard Mode** — 10 個音階鍵 (Do-Si)，發送 `/note` OSC
3. **陀螺儀** — 搖晃手機觸發 `/hit` 打擊事件

### 如何換介面 icon
1. 在 `img/` 底下新增一個資料夾
2. 換檔案路徑：`index.html` 的 Line 36
3. `img :src="'./img/資料夾名稱/icon-'+i+'.svg'"`

## 如何重新演出

### 1. 網頁端
GitHub Pages 已部署，觀眾掃 QR code 即可連線。

### 2. Ableton 端
```bash
# 切到展覽版本
git checkout exhibit/2025-ntu-art

# 安裝 Node 依賴
cd ableton
npm install

# 打開 Ableton Live session
open 2025_Aramono.als
# → session 裡的 beatbybit.amxd 會透過 max_sockets.js 連線
```

### 3. 伺服器端
Socket.IO 中繼伺服器跑在 Zeabur：`initialresonance.zeabur.app`
如需重新部署，確認 Zeabur 上的服務仍在運行。

## 關鍵差異備註（台大藝文中心版本）

- `beatbybit.amxd` 此版本與其他展覽不同，包含針對台大藝文中心空間的設定
- 聲響素材以**日常器物聲響**為主題（荒物 Aramono 概念）：裁縫機、篩米、撕布等
- `max_sockets.js` 連線目標為 Zeabur 部署的中繼伺服器

## 技術備註

- `.als` 和 `.amxd` 為二進位檔，git 無法 diff 但可追蹤版本
- `*.asd` 為 Ableton waveform cache，已在 `.gitignore` 排除
- `node_modules/` 可由 `npm install` 重建，不追蹤
