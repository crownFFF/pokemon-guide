# Pokemon Guide

以 `React + Vite + Zustand + Sass` 製作的寶可夢圖鑑介面。畫面分為左側卡片清單與右側詳細資訊面板，資料來源預設為 `PokeAPI`，著重在圖鑑瀏覽、屬性視覺化與互動式卡片展示。

## 專案特色

- 左側以卡片網格呈現寶可夢列表，支援分頁切換。
- 右側固定顯示當前選取寶可夢的詳細資料。
- 依寶可夢屬性動態切換卡片與詳情區塊的配色。
- 顯示官方插圖、屬性、體重、身高、特性與六維能力值。
- 首次載入時提供卡片與詳情的 skeleton loading 畫面。
- 卡片加入滑鼠移動光澤效果與 3D 傾斜互動。
- 內建 RWD 版面，桌機為左右分欄，平板與手機會改為上下堆疊。
- 使用本地字體與屬性圖示資產，整體視覺風格明確。

## 技術棧

- `React 19`
- `Vite 7`
- `Zustand`
- `Sass`
- `ESLint`

## 資料來源

- 預設 API：`https://pokeapi.co/api/v2/pokemon`
- 可透過環境變數 `VITE_POKEAPI_BASE_URL` 覆寫 API 入口

範例 `.env`：

```env
VITE_POKEAPI_BASE_URL=https://pokeapi.co/api/v2/pokemon
```

## 安裝與啟動

```bash
npm install
npm run dev
```

其他指令：

```bash
npm run build
npm run preview
npm run lint
```

## 使用方式

1. 進入頁面後會先載入第一頁寶可夢資料。
2. 點擊任一卡片，右側會切換為該寶可夢的詳細資訊。
3. 使用下方 `first / prev / 頁碼 / next / last` 控制分頁。

## 畫面與資料內容

- 列表卡片：名稱、編號、縮圖、屬性、體重、身高
- 詳細面板：官方插圖、屬性、特性、體型資訊、能力值長條圖
- 視覺資產：背景圖、Pokemon 主題底圖、18 種屬性 icon、自訂字體

## 專案結構

```text
src/
  component/
    PokemonCard.jsx
    PokemonDetail.jsx
    Pagination.jsx
    Skeleton.jsx
  stores/
    pokemonStore.jsx
  scss/
    base/
    component/
    style.scss
  App.jsx
  main.jsx
public/
  fonts/
  images/
```

## 實作重點

- `Zustand store` 集中管理清單資料、頁碼、總頁數、載入狀態與選取中的寶可夢。
- 分頁請求會先抓取列表，再批次請求各寶可夢詳細資料。
- 詳情面板以目前列表索引值切換內容，避免額外重抓資料。
- 樣式以 Sass 模組拆分，區分 `layout`、`base` 與 `component`。

## 備註

- 專案內已包含 `Loadmore.jsx` 與對應 store 邏輯，但目前主畫面實際使用的是分頁模式。
- 若 API 無法連線，畫面會顯示錯誤訊息。
