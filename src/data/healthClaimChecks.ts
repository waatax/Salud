import { wikiEntryLink, type NutritionWikiEntry } from './nutritionWikiTypes';

/**
 * 傳言查核 — evidence checks of health claims forwarded in a 2025–2026 group chat.
 *
 * Every claim entry uses the same four headings (CLAIM_SECTIONS): the claim as
 * forwarded, what the evidence shows, the part that holds up, and what a reader
 * can do. Every number in the text was checked against the cited abstract,
 * ruling or official page in 2026-12; statements that could not be traced to a
 * source were removed rather than softened.
 */

export const CLAIM_SECTIONS = ['轉傳說法', '證據怎麼說', '屬實的部分', '可以怎麼做'] as const;

const pubmed = (label: string, id: string) => ({ label, href: 'https://pubmed.ncbi.nlm.nih.gov/' + id + '/' });
const doi = (label: string, id: string) => ({ label, href: 'https://doi.org/' + id });
const hub = wikiEntryLink('claim-check-guide', '傳言查核總表');

export const HEALTH_CLAIM_CHECKS: NutritionWikiEntry[] = [
  {
    id: 'claim-check-guide', title: '群組健康訊息查核總表', term: 'Health claim check · Group chat review', category: 'claims',
    summary: '逐條查核一份 2025–2026 年健康群組轉傳內容中的 20 項說法。多數訊息把真實片段接上過度推論；下表列出每項結論，另整理出值得保留的健康重點。',
    status: '查核方法與總表', keywords: '謠言 假訊息 事實查核 轉傳 LINE WhatsApp 群組 長輩圖 陰謀論 AI 查證 Brighteon Telegram 大藥廠',
    sections: [
      { heading: '先問三個問題', items: [
        '原始出處是什麼：論文、判決書、官方公告，還是截圖與影片？研究對象是人、動物還是試管？比較組是誰，差距有多大？三題都答得出來，才值得進一步判斷。',
        '全大寫標題、「他們要封殺」「速傳」等語氣，以及文末的 Telegram 頻道邀請，本身不決定內容真假，但常見於無法回溯出處的訊息。',
      ] },
      { heading: '用 AI 查證時', items: [
        '提問方式會左右答案。「請說明草甘膦如何造成缺鎂」會引導模型補出一套機轉；改問「草甘膦與人體鎂狀態有哪些人體研究，有沒有相反結果」，再逐一打開引用連結核對。AI 產生的文件本身不是文獻。',
      ] },
      { heading: '值得保留的健康重點', items: [
        '這份訊息裡也有可以直接採用的觀念：長者及早篩檢肌少症並做阻力訓練；減少不必要的塑膠微粒暴露；以不飽和油取代部分飽和脂肪並留意油品品質；看診時主動詢問檢查與治療的必要性。各自的整理見下方延伸條目。',
        '對醫療體系的批評也有真實基礎：JAMA 2019 年的估計顯示，美國醫療支出約四分之一屬於浪費；Ioannidis 指出許多臨床研究對病人用處有限。這些問題的解方是更嚴謹的研究與利益揭露。',
      ] },
    ],
    table: {
      caption: '20 項說法的查核結論', columns: ['轉傳說法', '查核結論', '證據重點'], textCells: true,
      rows: [
        ['伊維菌素是被打壓的 COVID-19 解藥', '與證據不符', '馬來西亞 I-TECH 等隨機試驗未減少重症；法院判的是醫師配藥權'],
        ['尼古丁活化 T、B 細胞，可解刺突蛋白', '與證據不符', '免疫學回顧指出尼古丁抑制免疫；加護病房貼片試驗死亡率相同'],
        ['年年春（Roundup）含蛇毒', '錯誤', '草甘膦是含磷的合成小分子，不含蛋白質'],
        ['草甘膦造成缺鎂、四代肥胖', '證據不足', '依據為假說性回顧與大鼠腹腔注射研究'],
        ['吃有機食物可降低草甘膦暴露', '屬實', '16 人介入研究中，尿中濃度 6 天內下降約 71%'],
        ['有機燕麥讓傷口無疤癒合', '查無人體研究', '找不到相關臨床資料'],
        ['全穀除非有機否則別吃', '與證據不符', '全穀攝取與較低心血管病、癌症與總死亡風險相關'],
        ['敵草快在歐盟、英國、中國禁用', '部分正確', '歐盟、英國屬實；中國禁的是巴拉刈水劑'],
        ['美國已禁巴拉刈', '錯誤', '仍登記為限制使用農藥'],
        ['最高法院判 mRNA 疫苗造成不可逆傷害', '假訊息', '多個查核機構檢索判決紀錄，查無此案'],
        ['Henry Ford 疫苗研究因結果驚人被隱匿', '誤導', '兩組追蹤時間與就醫次數差距大，未通過內部審查'],
        ['Midazolam 造成英國超額死亡', '證據不支持', '同期 COVID-19 流行；總量相關無法證明因果'],
        ['刺突蛋白排毒保健品', '查無人體試驗', '未找到已發表的臨床試驗'],
        ['丟掉種子油與橄欖油，只吃紅棕櫚油', '與證據不符', '不飽和油降低心血管事件；棕櫚油提高 LDL'],
        ['天然維生素 E 優於合成', '部分正確', '天然型生物活性約為合成型兩倍，換算劑量即可比較'],
        ['酪梨油常有品質問題', '屬實', '美國檢測至少 82% 已氧化或摻混其他油'],
        ['精瘦生酮者 LDL 很高也沒風險', '證據不足', '單組一年觀察研究，無法推翻 LDL 致病證據'],
        ['洛克菲勒用弗萊克斯納報告消滅營養學', '誤導', '報告由卡內基基金會出版；營養教育不足屬實'],
        ['吃雞腳、魚皮能對抗肌少症', '誤導', '乳清刺激肌肉合成優於膠原蛋白；第一線是運動與營養'],
        ['14 天斷食補纖維就不會餓', '誇大', '8 人研究中飢餓感仍存在，只是可忍受'],
      ],
    },
    sources: [
      doi('Shrank 等人｜美國醫療支出浪費估計（JAMA 2019）', '10.1001/jama.2019.13978'),
      doi('Ioannidis｜多數臨床研究為何對病人無用（PLoS Med 2016）', '10.1371/journal.pmed.1002049'),
      { label: '世界衛生組織｜資訊疫情管理', href: 'https://www.who.int/health-topics/infodemic' },
    ],
    related: [
      wikiEntryLink('sarcopenia-screen', '肌少症自我篩檢'), wikiEntryLink('microplastics', '塑膠微粒'),
      wikiEntryLink('ask-your-doctor', '看診前的五個問題'), wikiEntryLink('cooking-oils', '食用油怎麼選'),
      wikiEntryLink('ivermectin-covid', '伊維菌素與 COVID-19'), wikiEntryLink('vaccine-claims', '疫苗傳言'),
    ],
  },
  {
    id: 'ivermectin-covid', title: '伊維菌素與 COVID-19', term: 'Ivermectin', category: 'claims',
    summary: '伊維菌素是重要的抗寄生蟲藥。包括馬來西亞 I-TECH 在內的隨機試驗，都未顯示它能減少 COVID-19 重症或住院。馬來西亞的訴訟處理醫師配藥權，未評斷療效。',
    status: '查核：與證據不符', keywords: 'ivermectin IVM 依維菌素 伊維菌素 新冠 肺炎 COVID 生物武器 馬來西亞 Amir Farid 毒藥法 蝦皮 印度',
    sections: [
      { heading: '轉傳說法', items: ['把馬來西亞醫師的伊維菌素官司解讀為「生物武器的解藥遭打壓」，並分享網購印度伊維菌素的連結，以售價說明大藥廠貪婪。'] },
      { heading: '證據怎麼說', items: [
        'I-TECH 在馬來西亞 20 家公立醫院與一處檢疫中心收治 490 位 50 歲以上、有共病的輕中症患者：伊維菌素組 21.6% 進展為重症，對照組 17.3%，差異未達統計顯著。巴西 TOGETHER 試驗未降低住院；美國 ACTIV-6 試驗未縮短康復時間；Cochrane 系統性回顧的結論相同。',
        '2022 年的再分析依研究品質分層：早期統合分析的存活益處主要來自低品質研究，其中一篇疑似造假；只看低偏誤風險的研究，相對風險為 0.96，接近無效果。',
        '病毒起源（自然溢出或實驗室事故）仍有爭論，但美國情報體系 2021 年的評估認為，病毒並非作為生物武器開發。',
      ] },
      { heading: '屬實的部分', items: [
        'Che Amir Farid 醫師的診所 2021 年遭衛生部搜查。2025 年 3 月馬來西亞聯邦法院駁回政府上訴，維持醫師可依《1952 年毒藥法》配發伊維菌素的見解；同年 7 月衛生部撤回刑事案件。這是藥事法規的解釋，未審查療效。',
        '伊維菌素專利已過，屬於便宜的學名藥；默克藥廠經由 Mectizan 捐贈計畫，免費提供此藥防治河盲症與淋巴絲蟲病。',
      ] },
      { heading: '可以怎麼做', items: ['跨境電商販售的進口藥未必完成當地藥品註冊。疑似寄生蟲感染時，經醫師診斷後依體重處方較安全。'] },
    ],
    sources: [
      pubmed('Lim 等人｜馬來西亞 I-TECH 隨機試驗（JAMA Intern Med 2022）', '35179551'),
      doi('Reis 等人｜TOGETHER 試驗（NEJM 2022）', '10.1056/NEJMoa2115869'),
      doi('Naggie 等人｜ACTIV-6 試驗（JAMA 2022）', '10.1001/jama.2022.18590'),
      doi('Cochrane｜伊維菌素預防與治療 COVID-19（2022）', '10.1002/14651858.CD015017.pub3'),
      pubmed('Hill 等人｜依研究品質與造假疑慮重新分析（OFID 2022）', '35071686'),
      { label: 'CodeBlue｜馬來西亞聯邦法院伊維菌素判決（2025）', href: 'https://codeblue.galencentre.org/2025/03/in-landmark-ruling-federal-court-upholds-doctors-right-to-dispense-ivermectin/' },
      { label: 'Free Malaysia Today｜衛生部撤回刑事案件（2025）', href: 'https://www.freemalaysiatoday.com/category/nation/2025/07/31/health-ministry-drops-case-against-doctor-for-dispensing-ivermectin' },
      { label: '美國國家情報總監辦公室｜COVID-19 起源評估摘要（2021）', href: 'https://www.dni.gov/files/ODNI/documents/assessments/Unclassified-Summary-of-Assessment-on-COVID-19-Origins.pdf' },
      { label: 'Mectizan 捐贈計畫', href: 'https://mectizan.org/' },
    ],
    related: [hub, wikiEntryLink('nicotine-claims', '尼古丁與免疫'), wikiEntryLink('ask-your-doctor', '看診前的五個問題')],
  },
  {
    id: 'nicotine-claims', title: '尼古丁能「活化免疫」或解毒嗎', term: 'Nicotine & immunity', category: 'claims',
    summary: '免疫學回顧指出尼古丁會抑制免疫系統。法國加護病房的尼古丁貼片隨機試驗中，兩組 COVID-19 死亡率同為 28%。「年年春含蛇毒」在化學上不可能成立。',
    status: '查核：與證據不符', keywords: '尼古丁 香菸 吸菸 電子菸 尼古丁貼片 T細胞 B細胞 免疫 刺突蛋白 棘蛋白 蛇毒 Ardis 解毒 抗蛇毒血清 戒菸 戒菸專線',
    sections: [
      { heading: '轉傳說法', items: ['「尼古丁活化 T 細胞與 B 細胞」，並稱尼古丁是刺突蛋白與「年年春所含蛇毒」的最佳解藥。蛇毒說法源自 Bryan Ardis。'] },
      { heading: '證據怎麼說', items: [
        '《Nature Reviews Immunology》的回顧指出，尼古丁會抑制免疫系統，同時可能具抗發炎作用。方向與「活化免疫」相反。',
        '研究者曾直接以隨機試驗驗證：法國 18 間加護病房、220 位插管的 COVID-19 患者，隨機使用每日 14 mg 尼古丁或安慰劑貼片，第 28 天死亡率同為 28%，其他指標也無差異，作者結論是沒有使用理由。',
        'COVID-19 由 SARS-CoV-2 病毒引起，「COVID-19 是蛇毒」已被 FactCheck.org 等查核為錯誤。草甘膦的分子式為 C3H8NO5P，是不含蛋白質或胜肽的合成小分子，不可能含蛇毒。',
      ] },
      { heading: '屬實的部分', items: ['尼古丁替代療法是有效的戒菸輔助工具，用途在戒菸。'] },
      { heading: '可以怎麼做', items: ['遭毒蛇咬傷時，有效治療是抗蛇毒血清，應立即就醫。想戒菸可撥國民健康署免費戒菸專線 0800-636-363。'] },
    ],
    sources: [
      pubmed('Sopori｜香菸煙霧對免疫系統的影響（Nat Rev Immunol 2002）', '12033743'),
      pubmed('Labro 等人｜NICOVID-REA 尼古丁貼片隨機試驗（Intensive Care Med 2022）', '35676335'),
      { label: 'FactCheck.org｜COVID-19 由病毒引起，並非蛇毒', href: 'https://www.factcheck.org/2022/04/scicheck-covid-19-is-caused-by-a-virus-not-snake-venom/' },
      { label: 'PubChem｜草甘膦化學結構', href: 'https://pubchem.ncbi.nlm.nih.gov/compound/Glyphosate' },
      { label: '世界衛生組織｜毒蛇咬傷與抗蛇毒血清', href: 'https://www.who.int/news-room/fact-sheets/detail/snakebite-envenoming' },
      { label: '衛生福利部｜免費戒菸專線', href: 'https://www.mohw.gov.tw/cp-16-76938-1.html' },
    ],
    related: [hub, wikiEntryLink('glyphosate', '草甘膦'), wikiEntryLink('ivermectin-covid', '伊維菌素與 COVID-19')],
  },
  {
    id: 'glyphosate', title: '草甘膦（年年春）：殘留、缺鎂與肥胖說法', term: 'Glyphosate · Roundup', category: 'claims',
    summary: '改吃有機食物數天，尿中草甘膦即明顯下降。國際癌症研究署與歐美監管機關對致癌性結論不同；「造成缺鎂」「四代肥胖」則超出現有人體證據。',
    status: '查核：部分屬實，多項推論證據不足', keywords: '草甘膦 嘉磷塞 年年春 Roundup glyphosate 孟山都 拜耳 除草劑 農藥殘留 燕麥 有機 鎂 缺鎂 螯合 肥胖 隔代 Seneff 全穀 傷口 疤痕',
    sections: [
      { heading: '轉傳說法', items: ['草甘膦是「地球上最糟的化學物」，會螯合礦物質造成缺鎂、使肥胖延續四代；收割前噴灑使非有機全穀與燕麥不宜食用；有機燕麥可讓傷口無疤癒合。'] },
      { heading: '證據怎麼說', items: [
        '致癌性：國際癌症研究署 2015 年將草甘膦列為 2A 級「很可能致癌」，人類證據屬「有限」；美國環保署認為「不太可能致癌」，但其人體健康評估在 2022 年被第九巡迴上訴法院撤銷，環保署已撤回暫行決定並重新評估；歐盟 2023 年續准至 2033 年。兩方評估的分別是危害潛力與實際暴露下的風險。',
        '2026 年 6 月，美國最高法院在 Monsanto v. Durnell 判決，州法要求的致癌警語被聯邦農藥標示規範優先排除。這是法律管轄問題，未認定草甘膦安全或有害。',
        '缺鎂：目前沒有人體研究顯示膳食中的草甘膦造成鎂缺乏；Seneff 等人的相關論文屬假說性回顧。鎂攝取不足的常見原因是少吃全穀、豆類、堅果與深綠色蔬菜，或腹瀉、利尿劑與長期使用制酸劑。',
        '肥胖：2019 年大鼠研究讓懷孕母鼠在第 8–14 天每日接受 25 mg/kg 腹腔注射，第二、三代的肥胖與多種病變較多。注射途徑和劑量與人類從食物攝取差異很大，結果尚待重複。',
        '「有機燕麥讓傷口無疤癒合」查無人體研究。',
      ] },
      { heading: '屬實的部分', items: [
        '飲食是主要暴露來源：4 個美國家庭共 16 人改吃有機飲食後，尿中草甘膦在 6 天內平均下降約 71%，3 天內即降到基準水準。',
        '2025 年 11 月，期刊撤回 2000 年一篇常被引用的草甘膦安全性回顧，理由包含孟山都員工參與撰寫卻未列名、未揭露利益衝突；歐盟表示近年的核准評估未使用該文。',
      ] },
      { heading: '可以怎麼做', items: ['想降低暴露，可選有機產品或輪替不同穀物來源。全穀本身值得保留：統合分析顯示，全穀攝取與較低心血管病、癌症與總死亡風險相關。'] },
    ],
    sources: [
      { label: '國際癌症研究署｜草甘膦分類說明', href: 'https://www.iarc.who.int/featured-news/media-centre-iarc-news-glyphosate/' },
      { label: '美國環保署｜草甘膦評估現況', href: 'https://www.epa.gov/ingredients-used-pesticide-products/glyphosate' },
      { label: '歐盟執委會｜草甘膦續准至 2033 年', href: 'https://food.ec.europa.eu/plants/pesticides/approval-active-substances-safeners-and-synergists/renewal-approval/glyphosate_en' },
      { label: '美國最高法院｜Monsanto Co. v. Durnell 判決（2026）', href: 'https://www.supremecourt.gov/opinions/25pdf/24-1068_n7ip.pdf' },
      { label: 'Retraction Watch｜2000 年草甘膦安全性回顧遭撤稿', href: 'https://retractionwatch.com/2025/12/04/glyphosate-safety-article-retracted-elsevier-monsanto-ghostwriting' },
      pubmed('Fagan 等人｜有機飲食介入與尿中草甘膦（Environ Res 2020）', '32797996'),
      pubmed('Kubsad 等人｜草甘膦大鼠隔代研究（Sci Rep 2019）', '31011160'),
      doi('Aune 等人｜全穀攝取與慢性病統合分析（BMJ 2016）', '10.1136/bmj.i2716'),
      { label: 'NIH ODS｜鎂', href: 'https://ods.od.nih.gov/factsheets/Magnesium-HealthProfessional/' },
    ],
    related: [hub, wikiEntryLink('diquat', '敵草快與巴拉刈'), wikiEntryLink('magnesium', '鎂'), wikiEntryLink('whole-grains', '全穀、豆類與堅果')],
  },
  {
    id: 'diquat', title: '敵草快與巴拉刈：哪些國家禁用', term: 'Diquat · Paraquat', category: 'claims',
    summary: '敵草快與巴拉刈同屬聯吡啶類除草劑。歐盟 2018 年未續准敵草快；中國 2016 年禁的是巴拉刈水劑；美國仍允許巴拉刈由認證人員使用。轉傳的國家清單有多處錯誤。',
    status: '查核：部分正確', keywords: '敵草快 diquat 巴拉刈 百草枯 paraquat 除草劑 禁用 歐盟 中國 美國 台灣 農藥 中毒',
    sections: [
      { heading: '轉傳說法', items: ['敵草快在歐盟、英國與中國禁用；美國因禁用巴拉刈、草甘膦官司而改用敵草快，屬「遺憾的替代」；全球市場 53–87 億美元。'] },
      { heading: '證據怎麼說', items: [
        '歐盟：執行規則 (EU) 2018/1532 未續准敵草快，理由是歐洲食品安全局評估發現對施用者、旁人、居民與鳥類的高風險。英國當時仍屬歐盟，同步適用。',
        '中國：2016 年起禁止國內銷售、使用的是巴拉刈水劑。截至 2018 年的資料，敵草快登記仍持續增加；目前查無中國禁用敵草快的公告。',
        '美國：巴拉刈未被全國禁用。環保署網頁說明，所有巴拉刈產品都屬限制使用農藥，只限受訓的認證人員使用。',
        '市場規模數字查無可靠出處；整段文字以詢問句收尾，近似聊天機器人生成的內容。',
      ] },
      { heading: '屬實的部分', items: ['兩者急性毒性高。台灣自 2020 年 2 月 1 日起禁止販售、使用 24% 巴拉刈溶液，衛福部指出巴拉刈是致死率最高的農藥。'] },
      { heading: '可以怎麼做', items: ['誤食或皮膚大量接觸農藥時，立即撥 119 就醫，並攜帶容器或標籤。'] },
    ],
    sources: [
      { label: '歐盟｜執行規則 (EU) 2018/1532 敵草快未續准', href: 'https://eur-lex.europa.eu/eli/reg_impl/2018/1532/oj' },
      { label: '美國環保署｜巴拉刈', href: 'https://www.epa.gov/ingredients-used-pesticide-products/paraquat-dichloride' },
      { label: 'AgroPages｜中國敵草快登記數增加（2018）', href: 'https://news.agropages.com/News/print-27029.htm' },
      { label: '衛生福利部｜支持禁用劇毒農藥巴拉刈', href: 'https://www.mohw.gov.tw/cp-4256-48039-1.html' },
    ],
    related: [hub, wikiEntryLink('glyphosate', '草甘膦')],
  },
  {
    id: 'vaccine-claims', title: '疫苗傳言：假判決、未發表研究與排毒產品', term: 'Vaccine misinformation', category: 'claims',
    summary: '「美國最高法院判 mRNA 疫苗造成不可逆傷害、恢復紐倫堡守則」查無此案。Henry Ford 未發表的研究因兩組追蹤時間與就醫次數差距過大，未通過內部審查。mRNA 疫苗的心肌炎風險則有正式資料可查。',
    status: '查核：假訊息與誤導', keywords: '疫苗 mRNA 輝瑞 莫德納 最高法院 RFK 甘迺迪 紐倫堡守則 Henry Ford An Inconvenient Study 未接種 慢性病 自閉症 鋁佐劑 刺突蛋白 排毒 心肌炎 Global Healing',
    sections: [
      { heading: '轉傳說法', items: ['最高法院因甘迺迪的訴訟判定 mRNA 疫苗造成不可逆傷害並恢復紐倫堡守則；Henry Ford 研究顯示接種兒童慢性病多很多，結果被隱匿；另推薦清除刺突蛋白的保健品。'] },
      { heading: '證據怎麼說', items: [
        '假判決：Lead Stories 在 2022 年、Full Fact 在 2025 年檢索最高法院紀錄，都找不到相關判決。紐倫堡守則規範的是人體實驗。原文結尾附多個 Telegram 頻道邀請。',
        'Henry Ford 研究：院方表示 2020 年的草稿在第一次內部審查就因資料與方法問題擱置。接種組平均追蹤時間約為未接種組兩倍；接種組每年約就診 7 次，未接種組約 2 次。看醫生越多，慢性病越容易被記錄下來，這種偵測偏誤足以製造出「接種組病比較多」的結果。',
        '設計較嚴謹的大型資料：65 萬名丹麥兒童中，MMR 疫苗與自閉症無關聯；120 萬名丹麥兒童中，兩歲前含鋁疫苗的累積劑量與 50 種慢性病都無相關。',
        '排毒產品：查無清除刺突蛋白或「外來蛋白」保健品的已發表臨床試驗。',
      ] },
      { heading: '屬實的部分', items: ['mRNA 疫苗確實與心肌炎有關。美國被動通報資料中，風險以青少年與年輕男性第二劑後最高；個案年齡中位數 21 歲，症狀多在 2 天內出現，詳細追蹤的住院個案中 87% 於出院時症狀已緩解。研究作者建議將此風險與接種效益一併考量。'] },
      { heading: '可以怎麼做', items: ['接種後出現胸痛、心悸或喘，應盡快就醫。接種或感染後持續不適，可就醫評估並保留症狀與時間紀錄，以此代替購買無試驗支持的排毒產品。'] },
    ],
    sources: [
      { label: 'Full Fact｜最高法院未作出相關裁決（2025）', href: 'https://fullfact.org/health/rfk-jr-covid-gene-therapy-us-supreme-court/' },
      { label: 'Lead Stories｜甘迺迪未贏得此最高法院案件（2022）', href: 'https://leadstories.com/hoax-alert/2022/09/fact-check-robert-f-kennedy-jr-did-not-win-supreme-court-case-that-ruled-covid-vaccine-causes-irreparable-damage.html' },
      { label: 'Henry Ford Health｜疫苗研究說明（2025）', href: 'https://www.henryford.com/news/2025/09/henry-ford-health-vaccine-study-fact-check' },
      { label: 'Science Feedback｜Henry Ford 研究的方法問題', href: 'https://science.feedback.org/review/significant-flaws-henry-ford-study-childhood-vaccines-harm/' },
      doi('Hviid 等人｜MMR 疫苗與自閉症世代研究（Ann Intern Med 2019）', '10.7326/M18-2101'),
      doi('Andersson 等人｜含鋁疫苗與 50 種兒童慢性病（Ann Intern Med 2025）', '10.7326/ANNALS-25-00997'),
      pubmed('Oster 等人｜mRNA 疫苗後心肌炎通報（JAMA 2022）', '35076665'),
    ],
    related: [hub, wikiEntryLink('midazolam', 'Midazolam 與英國死亡數'), wikiEntryLink('ask-your-doctor', '看診前的五個問題')],
  },
  {
    id: 'midazolam', title: 'Midazolam 與英國疫情死亡人數', term: 'Midazolam · End-of-life care', category: 'claims',
    summary: '2020 年 4 月英國 midazolam 處方與死亡數同時上升。同期正值 COVID-19 大流行，而這個藥是英國指引建議用於緩解臨終症狀的藥物；總量資料的同步上升無法證明藥物致死。',
    status: '查核：證據不支持', keywords: 'midazolam 咪達唑侖 鎮靜劑 安寧 英國 照護之家 超額死亡 COVID',
    sections: [
      { heading: '轉傳說法', items: ['英國醫院與照護之家以 midazolam 造成大量超額死亡。'] },
      { heading: '證據怎麼說', items: [
        'Full Fact 引述英國照護品質委員會資料，2020 年 midazolam 處方比 2019 年增加 23%。英國國家健康與照顧卓越研究院的 COVID-19 社區症狀處理指引，涵蓋臨終時的症狀緩解；同期死亡數上升，最直接的解釋是 COVID-19 本身。',
        '以出貨量與後續死亡數的時間關聯主張因果，只能顯示相關；需要個別病人的病歷資料，才能判斷用藥是否改變存活。',
      ] },
      { heading: '可以怎麼做', items: ['對臨終用藥有疑問時，可請照護團隊說明藥物目的、劑量與替代方案。台灣可透過預立醫療照護諮商，事先表達臨終照護的意願。'] },
    ],
    sources: [
      { label: 'Full Fact｜無證據顯示 midazolam 被用來致死', href: 'https://fullfact.org/health/midazolam-video-matt-hancock/' },
      { label: 'Full Fact｜COVID-19 真實存在，並非安樂死政策', href: 'https://fullfact.org/online/david-icke-midazolam/' },
      { label: 'NICE NG163｜COVID-19 社區症狀處理（含臨終）', href: 'https://www.nice.org.uk/guidance/ng163' },
    ],
    related: [hub, wikiEntryLink('vaccine-claims', '疫苗傳言')],
  },
  {
    id: 'cooking-oils', title: '種子油、橄欖油、酪梨油與紅棕櫚油', term: 'Cooking oils · Linoleic acid · Red palm oil', category: 'claims',
    summary: '以不飽和油取代飽和脂肪可降低心血管事件。紅棕櫚油含 β-胡蘿蔔素與維生素 E，但約一半是飽和脂肪，比起低飽和脂肪植物油會提高 LDL。酪梨油的品質問題屬實。',
    status: '查核：與證據不符', keywords: '種子油 植物油 大豆油 芥花油 葵花油 亞麻油酸 Omega-6 橄欖油 初榨 酪梨油 紅棕櫚油 棕櫚油 飽和脂肪 LDL 維生素E 生育醇 生育三烯酚 天然 合成',
    sections: [
      { heading: '轉傳說法', items: ['「丟掉種子油，也丟掉不可靠的橄欖油與酪梨油」，改用有機冷壓紅棕櫚油並生食淋在菜上；天然維生素 E 優於合成。'] },
      { heading: '證據怎麼說', items: [
        'Cochrane 系統性回顧顯示，減少飽和脂肪攝取使心血管事件約減少 17%。匯整 30 個世代研究的分析發現，血中亞麻油酸（主要的 Omega-6）較高者，心血管疾病與死亡風險較低。美國心臟學會據此建議以不飽和油取代飽和脂肪。',
        '西班牙 PREDIMED 隨機試驗中，地中海飲食加特級初榨橄欖油組的主要心血管事件，比對照組約少 30%。',
        '棕櫚油約一半是飽和脂肪。隨機試驗統合分析顯示，和低飽和脂肪植物油相比，LDL 平均高約 0.24 mmol/L（約 9 mg/dL）。',
      ] },
      { heading: '屬實的部分', items: [
        '加州大學戴維斯分校檢測美國市售酪梨油，至少 82% 在效期前已氧化，或摻有其他較便宜的油。問題在品質管理與標示，與酪梨油本身的營養無關。',
        '紅棕櫚油的 β-胡蘿蔔素可作為維生素 A 來源。天然維生素 E（RRR-α-生育酚）的生物活性約為合成型的兩倍，比較產品時換算成毫克 α-生育酚即可；高劑量補充品可能增加出血風險。',
      ] },
      { heading: '可以怎麼做', items: ['日常以橄欖油、芥花油等不飽和油為主，紅棕櫚油可作為多種油品之一。購買時留意效期與保存條件，開封後儘早用完。'] },
    ],
    sources: [
      doi('Hooper 等人｜減少飽和脂肪與心血管疾病（Cochrane 2020）', '10.1002/14651858.CD011737.pub3'),
      doi('Marklund 等人｜亞麻油酸生物標記與心血管風險（Circulation 2019）', '10.1161/CIRCULATIONAHA.118.038908'),
      doi('Estruch 等人｜PREDIMED 地中海飲食試驗（NEJM 2018）', '10.1056/NEJMoa1800389'),
      doi('美國心臟學會｜膳食脂肪與心血管疾病建議（Circulation 2017）', '10.1161/CIR.0000000000000510'),
      pubmed('Sun 等人｜棕櫚油與血脂統合分析（J Nutr 2015）', '25995283'),
      { label: 'UC Davis｜82% 酪梨油氧化或摻混', href: 'https://www.ucdavis.edu/food/news/study-finds-82-percent-avocado-oil-rancid-or-mixed-other-oils' },
      { label: 'NIH ODS｜維生素 E', href: 'https://ods.od.nih.gov/factsheets/VitaminE-HealthProfessional/' },
    ],
    related: [hub, wikiEntryLink('food-omega3', '富脂魚與 Omega-3'), wikiEntryLink('fat-soluble-vitamins', '脂溶性維生素')],
  },
  {
    id: 'keto-ldl', title: '生酮讓 LDL 很高也沒關係嗎', term: 'Lean mass hyper-responders · KETO-CTA', category: 'claims',
    summary: 'KETO-CTA 追蹤 100 位低碳飲食後 LDL 極高的精瘦者一年，發現既有斑塊量比 ApoB 更能預測斑塊增加。研究沒有對照組、追蹤短、受試者 LDL 都很高，無法推翻 LDL 致病的大量證據。',
    status: '查核：證據不足', keywords: '生酮 低碳 LDL 壞膽固醇 ApoB 載脂蛋白 LMHR 瘦體質高反應者 斑塊 冠狀動脈 CT 鈣化分數 Norwitz Feldman',
    sections: [
      { heading: '轉傳說法', items: ['新研究顯示，代謝健康的精瘦生酮者即使 LDL 與 ApoB 很高，也不必擔心心臟病。'] },
      { heading: '證據怎麼說', items: [
        '受試者基線 ApoB 中位數 178 mg/dL、LDL-C 237 mg/dL，以冠狀動脈電腦斷層追蹤一年。ApoB 的高低或變化都和非鈣化斑塊的增加無關；基線斑塊則強烈預測進展。',
        '所有受試者的 LDL 都很高，範圍受限時很難看出劑量關係；一年對動脈硬化過短；沒有對照組。「ApoB 無法預測一年內斑塊變化」和「ApoB 致病」是兩個不同問題。歐洲動脈硬化學會整合基因、流行病學與隨機試驗，確認 LDL 會導致動脈硬化。',
      ] },
      { heading: '可以怎麼做', items: ['生酮後 LDL 大幅上升者，可與醫師討論 ApoB、冠狀動脈鈣化分數與家族史。研究中已有斑塊的人進展較快，這點支持及早評估。'] },
    ],
    sources: [
      { label: 'Soto-Mota 等人｜KETO-CTA 一年追蹤（JACC Adv 2025）', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12418260/' },
      doi('歐洲動脈硬化學會｜LDL 導致動脈硬化共識（Eur Heart J 2017）', '10.1093/eurheartj/ehx144'),
    ],
    related: [hub, wikiEntryLink('fasting', '168、間歇性斷食與生酮')],
  },
  {
    id: 'flexner-nutrition', title: '弗萊克斯納報告與「醫生不懂營養」', term: 'Flexner Report · Nutrition education', category: 'claims',
    summary: '1910 年的報告由卡內基基金會出版；洛克菲勒設立的普通教育委員會之後資助多所醫學院改革。醫學院營養教育不足屬實，但「醫療只開藥、不談生活型態」與糖尿病預防研究等事實不符。',
    status: '查核：誤導，含真實片段', keywords: 'Flexner 弗萊克斯納 洛克菲勒 卡內基 醫學教育 營養教育 Kashif Khan 菸草公司 食品 Kraft Nabisco 慢性病 metformin 二甲雙胍 生活型態',
    sections: [
      { heading: '轉傳說法', items: ['石油大亨洛克菲勒出資弗萊克斯納報告，為了賣藥而把營養學、草藥等逐出醫學院；醫學生 4 年只上 7 小時營養課，所以醫生只會開藥。'] },
      { heading: '證據怎麼說', items: [
        '報告在卡內基基金會名下出版，美國醫學會參與推動。2010 年全美調查顯示，醫學生 4 年平均修習 19.6 小時營養課，只有 27% 的學校達到建議的 25 小時。',
        '美國糖尿病預防計畫的隨機試驗中，生活型態介入使糖尿病發生率降低 58%，metformin 降低 31%。這項證據由主流醫學研究產生，也讓生活型態成為第一線建議。',
      ] },
      { heading: '屬實的部分', items: [
        '洛克菲勒設立的普通教育委員會資助多所醫學院改革。報告發表後，近半醫學院合併或關閉；當時的黑人醫學院只剩兩所，長期造成黑人醫師短缺。',
        '醫學院營養教育確實不足。菸草公司也確實曾擁有食品公司，研究發現其旗下產品較常屬於高適口性食品。',
      ] },
      { heading: '可以怎麼做', items: ['需要飲食建議時，可請醫師轉介營養師；就醫時也可主動詢問生活型態調整的選項。'] },
    ],
    sources: [
      { label: 'JSTOR Daily｜弗萊克斯納報告與少數族裔醫師', href: 'https://daily.jstor.org/the-1910-report-that-unintentionally-disadvantaged-minority-doctors/' },
      { label: '華盛頓大學醫學院｜普通教育委員會資助與改革（1909–1929）', href: 'https://beckerexhibits.wustl.edu/wusm-hist/growth/index.htm' },
      pubmed('Adams 等人｜美國醫學院營養教育調查（Acad Med 2010）', '20736683'),
      doi('糖尿病預防計畫研究小組｜生活型態與 metformin（NEJM 2002）', '10.1056/NEJMoa012512'),
      pubmed('Fazzino 等人｜菸草公司與高適口性食品（Addiction 2024）', '37682074'),
    ],
    related: [hub, wikiEntryLink('ask-your-doctor', '看診前的五個問題')],
  },
  {
    id: 'collagen-sarcopenia', title: '雞腳、魚皮與肌少症', term: 'Sarcopenia · Collagen vs whey', category: 'claims',
    summary: '雞腳、魚皮富含膠原蛋白。老年女性的隨機試驗中，乳清蛋白刺激肌肉合成的效果優於膠原蛋白。亞洲肌少症共識以運動與營養補充為治療主軸。',
    status: '查核：誤導', keywords: '肌少症 肌肉流失 雞腳 魚皮 膠原蛋白 膠質 豬腳 乳清 白胺酸 長者 阻力訓練 增肌',
    sections: [
      { heading: '轉傳說法', items: ['想對抗肌少症、增加肌肉，可多吃雞腳與魚皮。'] },
      { heading: '證據怎麼說', items: [
        '22 位健康老年女性隨機每天兩次補充 30 g 乳清或膠原蛋白，持續 6 天：乳清組的肌肉蛋白質合成在休息與運動時都較高。',
        '另一項試驗中，肌少症男性做阻力訓練並補充膠原胜肽，除脂體重增加多於安慰劑組。這顯示「訓練加蛋白質」有幫助，但無法說明膠原蛋白優於其他蛋白質。',
      ] },
      { heading: '屬實的部分', items: ['蛋白質攝取確實重要。PROT-AGE 建議健康長者每日至少攝取每公斤體重 1.0–1.2 g 蛋白質。'] },
      { heading: '可以怎麼做', items: ['以運動，特別是阻力訓練，搭配豆魚蛋肉、乳品等完整蛋白質。雞腳、魚皮可作為飲食的一部分，但宜留意鈉與脂肪；慢性腎臟病者的蛋白質量要依分期調整。'] },
    ],
    sources: [
      pubmed('Oikawa 等人｜乳清與膠原蛋白對老年女性肌肉合成（AJCN 2020）', '31919527'),
      doi('Zdzieblik 等人｜膠原胜肽加阻力訓練（Br J Nutr 2015）', '10.1017/S0007114515002810'),
      doi('PROT-AGE｜長者蛋白質建議（JAMDA 2013）', '10.1016/j.jamda.2013.05.021'),
      pubmed('亞洲肌少症工作小組 2019 共識（JAMDA 2020）', '32033882'),
    ],
    related: [hub, wikiEntryLink('sarcopenia-screen', '肌少症自我篩檢'), wikiEntryLink('protein-foods', '從豆魚蛋肉與乳品吃蛋白質'), wikiEntryLink('whey', '乳清蛋白')],
  },
  {
    id: 'fiber-fasting', title: '14 天斷食補纖維就不會餓嗎', term: 'Prolonged fasting with prebiotics', category: 'claims',
    summary: '中國 8 人研究在 14 天斷食期間，每天三次補充益生元與多醣配方及鉀、鎂。論文記錄到可忍受的飢餓感，後期減輕；並非「完全不餓」，前幾天也允許少量進食。',
    status: '查核：誇大', keywords: '斷食 禁食 水斷食 14天 長時間斷食 纖維 益生元 飢餓 腸道菌 Gundry 再餵食症候群',
    sections: [
      { heading: '轉傳說法', items: ['中國的 14 天水斷食研究中，每天只吃 100 大卡益生元纖維，完全不會餓。'] },
      { heading: '證據怎麼說', items: [
        '受試者為 8 位健康成人，每天三餐時間各服用 10 g 益生元配方（含膳食纖維與蟲草、靈芝、猴頭菇多醣），並補充鉀、鎂。前 3–5 天可吃少量黃瓜、番茄、花生或牛肉乾緩解不適。',
        '論文指出飢餓感「可忍受」，只有 4 人完成 1–10 分的飢餓自評，且飢餓在斷食後期減輕。14 天體重約減 10%，第 7 天肌肉與脂肪量都下降；肌肉生長抑制素與補體 C3 在恢復進食 3 個月後仍未回到基準。研究沒有對照組。',
      ] },
      { heading: '屬實的部分', items: ['纖維可經腸道菌發酵產生短鏈脂肪酸。人體試驗中，把丙酸送到結腸的菊糖酯讓過重成人在 24 週內體重增加較少，這是在正常進食下觀察到的。'] },
      { heading: '可以怎麼做', items: [
        '長時間斷食可能出現電解質失衡，恢復進食時有再餵食症候群風險，需要醫療監督。使用降血糖藥或利尿劑、懷孕哺乳、體重過輕、有飲食疾患或腎臟病者不宜自行嘗試。',
        '日常想提高飽足感，可逐步增加蔬菜、豆類、燕麥或洋車前子。',
      ] },
    ],
    sources: [
      { label: '14 天斷食與益生元配方研究（PMC 全文）', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10359884/' },
      doi('Chambers 等人｜丙酸送達結腸與食慾、體重（Gut 2014）', '10.1136/gutjnl-2014-307913'),
      { label: 'NICE CG32｜營養支持與再餵食風險', href: 'https://www.nice.org.uk/guidance/cg32' },
    ],
    related: [hub, wikiEntryLink('fasting', '168、間歇性斷食與生酮'), wikiEntryLink('psyllium', '洋車前子')],
  },
  {
    id: 'kimchi-nanoplastics', title: '泡菜菌能幫身體排出塑膠微粒嗎', term: 'Kimchi bacteria · Nanoplastics', category: 'claims',
    summary: '韓國研究發現，泡菜菌株 Leuconostoc mesenteroides CBA3656 在模擬腸液中吸附 57% 奈米塑膠，無菌小鼠糞便排出量增加一倍以上。目前沒有人體資料。',
    status: '查核：早期動物研究', keywords: '泡菜 韓式泡菜 kimchi 益生菌 塑膠微粒 微塑膠 奈米塑膠 排毒 乳酸菌',
    sections: [
      { heading: '轉傳說法', items: ['泡菜裡的細菌能幫身體排出奈米與微塑膠。'] },
      { heading: '證據怎麼說', items: ['研究使用聚苯乙烯奈米塑膠與沒有正常腸道菌的小鼠，未測量器官內的塑膠量。結果屬於特定菌株，無法推論到一般泡菜，也不知道人體能否得到相同效果。'] },
      { heading: '屬實的部分', items: ['這株菌在實驗條件下確實能吸附奈米塑膠，並增加小鼠糞便排出量。'] },
      { heading: '可以怎麼做', items: ['泡菜可作為發酵蔬菜享用，同時留意鈉含量。降低塑膠微粒暴露的做法見「塑膠微粒」條目。'] },
    ],
    sources: [
      { label: 'ScienceAlert｜泡菜細菌與塑膠微粒研究報導（2026）', href: 'https://sciencealert.com/a-bacterium-in-kimchi-could-help-flush-microplastics-from-the-gut' },
      { label: 'NutraIngredients｜泡菜益生菌與奈米塑膠（2026）', href: 'https://www.nutraingredients.com/Article/2026/04/13/kimchi-derived-probiotic-shows-promise-for-nanoplastic-elimination' },
    ],
    related: [hub, wikiEntryLink('microplastics', '塑膠微粒'), wikiEntryLink('fermented-dairy', '優格與發酵食品')],
  },
];
