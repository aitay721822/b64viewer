# Base64 Image Viewer

一個簡單的 Base64 圖片檢視器，支援即時預覽和複製功能。

## ✨ 主要功能

### 🚀 基本功能
- **即時預覽**：輸入 Base64 字串後立即顯示圖片
- **支援多種格式**：接受純 Base64 字串或完整的 Data URI
- **從剪貼簿貼上**：一鍵從剪貼簿貼上 Base64 字串

### ⚡ 進階功能
- **右鍵選單**：在圖片上右鍵可開啟選單
  - 複製圖片（作為圖片到剪貼簿）
  - 複製 Base64 值（純 Base64 字串）
  - 複製 Data URI（完整的 data:image/...;base64,...）
- **圖片資訊顯示**：顯示圖片格式和檔案大小
- **智慧驗證**：即時驗證 Base64 字串的有效性

### 🌍 國際化支援
- **繁體中文** (zh-Hant)
- **英文** (en)

### 🎨 使用者體驗
- **深色/淺色主題**：支援系統主題自動切換
- **響應式設計**：完美適配桌面和行動裝置
- **離線支援**：支援 PWA，可離線使用

## 🛠️ 技術規格

- **Framework**: Next.js 16.1.4
- **Runtime**: React 19.2.3
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4.1.18
- **UI Components**: HeroUI

**主要依賴**：
- `i18next` - 國際化框架
- `next-themes` - 主題管理

## 🚀 快速開始

### 環境需求
- Node.js 18+
- npm/yarn/pnpm/bun

### 安裝與執行

```bash
# 安裝依賴
npm install

# 啟動開發服務器
npm run dev

# 開啟瀏覽器訪問
# http://localhost:3000
```

### 其他指令

```bash
# 建置生產版本 (會自動生成 sitemap)
npm run build

# 啟動生產服務器
npm run start

# 程式碼檢查
npm run lint

# 自動修復程式碼問題
npm run lint:fix

# 格式化程式碼
npm run format
```

### SEO 與 Sitemap

專案已整合 `next-sitemap` 自動生成 sitemap 和 robots.txt：

- **自動生成**: 建置時自動產生 `/sitemap.xml` 和 `/robots.txt`
- **多語言支援**: 包含所有語言版本的 URL
- **自訂設定**: 可透過環境變數 `SITE_URL` 設定網站 URL

```bash
# 設定生產環境 URL (可選)
export SITE_URL=https://your-domain.com
npm run build
```

## 📖 使用指南

### 基本使用
1. 在輸入框中貼上或輸入 Base64 圖片字串
2. 支援兩種格式：
   - 純 Base64 字串：`iVBORw0KGgoAAAANS...`
   - 完整 Data URI：`data:image/png;base64,iVBORw0KGgoAAAANS...`
3. 圖片會自動顯示在下方
4. 在圖片上右鍵可開啟選單進行複製操作

### 複製選項
- **複製圖片**：將圖片作為圖片複製到剪貼簿，可直接貼上到其他應用程式
- **複製 Base64 值**：複製純 Base64 字串，不包含 data URI 前綴
- **複製 Data URI**：複製完整的 data:image/...;base64,... 格式

## 📱 PWA 支援

這個應用程式支援漸進式網頁應用程式 (PWA) 功能：
- 可安裝到桌面/行動裝置
- 離線使用能力
- 背景同步支援

## 📄 授權條款

本專案採用 MIT 授權條款 - 詳見 [LICENSE](LICENSE) 文件
