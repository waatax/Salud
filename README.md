# Salud｜給每個人的健康學習平台 (Health Learning for Everyone)

> **Salud 是公開的繁體中文健康學習網站，透過白話小課、生理機轉圖解、互動試算工具與可追溯的研究來源，陪你從日常問題讀懂飲食、運動、睡眠、健檢與疾病照護。**

[![Deploy to GitHub Pages](https://github.com/waatax/Salud/actions/workflows/deploy.yml/badge.svg)](https://github.com/waatax/Salud/actions/workflows/deploy.yml)
[![Live Site](https://img.shields.io/badge/Live_Site-waatax.github.io%2FSalud-1F6B50?style=flat&logo=github)](https://waatax.github.io/Salud/)
[![Version](https://img.shields.io/badge/Version-v11.0.0-1F6B50)](https://github.com/waatax/Salud)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

---

## ✨ v11.0 更新重點（2026-12）

- **知識架構四層收斂**：全站 24 個主題與全 11 篇營養專章收斂為清楚平衡的四層導覽結構——「開始學習 → 生活四大基礎 → 身體與健康目標 → 症狀就醫與照護」，消除單項孤立分組與重複入口。
- **全面移除對外介面中的內部開發機制**：清除了面向讀者的 AI 提示詞卡片、虛擬角色簽核標記、內部迭代會議紀錄與檢核儀表板；內容品質驗證留於專案內部自動化測試與 CI 檢核。
- **「靜葉 Seiyō」編輯風格視覺升級**：全面重新校準色彩、對比與中文字體排印（溫潤紙白 `#F7F6F1` 配深翡翠綠 `#1F6B50`、深松墨暗色模式 `#0B120F`），修正淺色模式下的深色背景跑版，提升知識頁、實證索引與作息藍圖的長文閱讀體驗。

---

## 🧭 四層知識架構 (Knowledge Architecture)

全站所有導覽介面（頂欄、側邊欄、行動底欄、麵包屑與全站搜尋）皆由單一設定檔 `src/config/navigation.ts` 驅動：

1. **開始學習 (`#home`, `#learn`, `#start`, `#checkup`, `#updates`, `#glossary`)**
   - **學習首頁**：從生活問題直接搜尋，或依 6 大真實目標沿三步路徑閱讀。
   - **8 條學習路徑・65 堂白話小課**：涵蓋健康素養、認識身體、飲食、運動、睡眠與壓力、健檢解讀、慢性病預防與健康老化；支援互動工作坊（`#learn/mastery`）、情境閃卡（`#learn/practice`）與間隔複習。
   - **看懂健檢報告 (`#checkup`)**：23 項常見檢驗白話解讀、本機數值快查與台灣公費篩檢時程。
   - **最新實證 (`#updates`)** 與 **健康小辭典 (`#glossary`)**。

2. **生活四大基礎 (`#diet`, `#supplements`, `#exercise`, `#strength`, `#sleep`, `#mental`, `#mindbody`)**
   - **健康飲食與營養**：主流飲食法比較，以及完整 **11 篇營養專章**（`W` 水、`O` 油、`A` 酒、`E` 能量、`P` 蛋白質、`C` 碳水與纖維、`S` 游離糖、`N` 鈉鉀血壓、`M` 微量營養素、`D` 飲食模式、`F` 食安與標示），採按需逐章載入。
   - **營養與保健 Wiki (`#supplements`)**：40 項常見成分實證分析與藥物交互作用提醒。
   - **運動與肌力訓練 (`#exercise`, `#strength`)**：基礎運動生理學、8 項運動專項指南，以及 **TSCA 丙級肌力及體能教練備考專區**（五大模組考綱對照、NSCA 變數表、4 週轉換期課表、傳統硬舉教學講義、錯誤修正對照表與 15 題模擬考卷）。
   - **睡眠、壓力與身心練習 (`#sleep`, `#mental`, `#mindbody`)**：睡眠分期、膠淋巴系統、CBT-I 試算、咖啡因清除模擬、STOP-BANG 篩檢、呼吸放鬆與 10 章身心課程。

3. **身體與健康目標 (`#systems`, `#cardiometabolic`, `#obesity`, `#longevity`, `#ultrahealth`)**
   - **人體系統 (`#systems`)**：8 大人體系統（消化、呼吸、神經、心血管、內分泌、免疫、骨骼肌肉、泌尿腎臟），包含 48 種常見疾病、40 項預防方案與互動式 SVG 機轉圖解。
   - **三高與心血管 (`#cardiometabolic`)**：居家 722 血壓、ApoB／Lp(a)／殘餘膽固醇、CAC 與 CKM 症候群。
   - **體重管理・增肌減脂 (`#obesity`)**：熱力學與去脂體重保護、台灣外食紅黃綠燈指南、抗肥胖處方隨機對照試驗（STEP / SURMOUNT / SELECT）與猛健樂完整指南。
   - **健康老化 (`#longevity`)** 與 **習慣養成 (`#ultrahealth`)**：24 小時晝夜作息協議、14 天微習慣養成與居家動力鏈動作庫。

4. **症狀就醫與照護 (`#clinic`, `#gastro`, `#oncology`, `#spine`, `#hepb`, `#ltc`)**
   - **看哪一科・疾病照護 (`#clinic`)**：10 部・50 科・157 條照護路徑・26 個症狀入口，對照台灣醫學中心實際科別並提供看診提問清單。
   - **專科主題課程**：腸胃與肝膽、癌症篩檢與治療、脊椎關節與神經、B 型肝炎追蹤治療、長照與失能照護（巴氏量表、1966 申請與四包錢試算）。

5. **參考與來源頁面（頁尾入口）**
   - **實證來源庫 (`#evidence`)**：收錄全站引用的國際指引與原始研究，支援年份排序與搜尋。
   - **實證知識點索引 (`#explore`)**：可依主題、安全重要性、知識型態與證據強度檢索結構化條目，提供 DOI／PubMed／Google Scholar 連結與 JSON 匯出。
   - **關於 Salud 與實證原則 (`#about`)**：說明編寫原則、A–E 簡化閱讀標籤定義、隱私說明（所有學習進度僅存於使用者瀏覽器）與醫療免責聲明。

---

## 🎨 設計與無障礙原則

- **五色主題切換**：預設「靜葉綠（溫潤紙白配深翡翠綠）」，另支援「森夜暗色」、「藍青」、「大地棕」、「櫻花粉」與「跟隨系統」，全站以 CSS 變數即時換色。
- **閱讀友善**：支援 5 段字級縮放、完整鍵盤操作、跳到主要內容捷徑、高對比配色（WCAG 2.2 AA 基準）、圖解等價文字資料表與友善列印樣式。
- **誠實克制的衛教邊界**：本站內容與試算工具僅供健康教育與就醫前準備，不取代個人診斷或處方；所有模擬器輸出均標示不確定區間與不適用族群。

---

## 🚀 本地開發與品質驗證

```bash
# 安裝相依套件
npm install

# 啟動本地開發伺服器
npm run dev

# 執行單元測試（路由解析、無死連結、無障礙鍵盤檢核、課程與計算器測試）
npm run test

# 執行資料與文獻一致性驗證（內部 CI 規則）
npm run validate

# 匯出結構化資料、TypeScript 型別檢查與正式建置
npm run build
```

---

## 📄 授權與免責聲明

- 程式碼採用 [MIT License](LICENSE) 授權。
- 本網站為公開健康教育資源，並非醫療診斷、處方或個別治療建議。若有急症警訊或個人用藥調整需求，請尋求合格醫療人員協助。
