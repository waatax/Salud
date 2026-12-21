import { wikiEntryLink, type NutritionWikiEntry } from './nutritionWikiTypes';

/**
 * 傳言查核 — evidence checks of health claims forwarded in a 2025–2026 group chat.
 * Each entry states the claim, what is true in it, what primary evidence shows,
 * and what a reader can do. Sources are trials, systematic reviews, official
 * pages, court records or established fact-checks, never the forwarded video itself.
 * Checked 2026-12.
 */

const pubmed = (label: string, id: string) => ({ label, href: 'https://pubmed.ncbi.nlm.nih.gov/' + id + '/' });
const doi = (label: string, id: string) => ({ label, href: 'https://doi.org/' + id });
const hub = wikiEntryLink('claim-check-guide', '傳言查核總表');

export const HEALTH_CLAIM_CHECKS: NutritionWikiEntry[] = [
  {
    id: 'claim-check-guide', title: '群組健康訊息查核總表', term: 'Health claim check · Group chat review', category: 'claims',
    summary: '逐條查核一份 2025–2026 年健康群組轉傳內容的 20 項說法。多數訊息把真實片段接上過度推論，下表列出每項結論與對應條目。',
    status: '查核方法與總表', keywords: '謠言 假訊息 事實查核 轉傳 LINE WhatsApp 群組 長輩圖 陰謀論 AI 查證 Brighteon Telegram 大藥廠',
    sections: [
      { heading: '先問三個問題', items: [
        '原始出處是什麼：論文、判決書、官方公告，還是截圖與影片？研究對象是人、動物還是試管？比較組是誰，差距有多大？三題都答得出來，才值得進一步判斷。',
        '影片標題、全大寫語氣、「他們要封殺」「速傳」等字眼，以及文末導向 Telegram 頻道的邀請，與內容真假無直接關係，卻常見於無法回溯出處的訊息。這份轉傳中的假判決文章，就以冒用知名人士名號的頻道收尾。',
      ] },
      { heading: '用 AI 查證時', items: [
        '提問方式會左右答案。「請說明草甘膦如何造成缺鎂」會引導模型補出一套機轉；改問「草甘膦與人體鎂狀態有哪些人體研究，有沒有相反結果」，並逐一打開引用連結核對。AI 產生的 PDF 本身不是文獻。',
      ] },
      { heading: '批評醫療體系的真實部分', items: [
        '低價值醫療確實存在。JAMA 2019 年的估計顯示，美國醫療支出約四分之一屬於浪費；Ioannidis 也指出許多臨床研究對病人用處有限。這些批評的出路是更嚴謹的研究與更透明的利益揭露，和跳過證據、改信未經檢驗的影片是相反方向。',
      ] },
    ],
    table: {
      caption: '20 項說法的查核結論', columns: ['轉傳說法', '查核結論', '證據重點'], textCells: true,
      rows: [
        ['伊維菌素是被打壓的 COVID-19 解藥', '與證據不符', '馬來西亞 I-TECH 等大型隨機試驗未減少重症；法院判的是醫師配藥權'],
        ['尼古丁活化 T、B 細胞，可解刺突蛋白', '與證據不符', '免疫學研究多顯示抑制作用；加護病房貼片試驗死亡率相同'],
        ['年年春（Roundup）含蛇毒', '錯誤', '草甘膦是含磷的小分子合成物，不含蛋白質'],
        ['草甘膦造成缺鎂、四代肥胖', '證據不足', '依據為假說文章與大鼠腹腔注射研究'],
        ['非有機燕麥常有草甘膦殘留', '屬實，需脈絡', '多在容許量內；改吃有機可降低尿中濃度'],
        ['有機燕麥讓傷口無疤癒合', '查無人體證據', '膠體燕麥是外用的皮膚保護劑'],
        ['全穀除非有機否則別吃', '與證據不符', '全穀攝取與較低心血管病、糖尿病風險相關'],
        ['敵草快在歐盟、英國、中國禁用', '部分正確', '歐盟、英國屬實；中國禁的是巴拉刈水劑'],
        ['美國已禁巴拉刈', '錯誤', '仍登記為限制使用農藥，EPA 重新評估中'],
        ['最高法院判 mRNA 疫苗造成不可逆傷害', '假訊息', '查無此案；甘迺迪團隊亦否認'],
        ['Henry Ford 疫苗研究因結果驚人被隱匿', '誤導', '兩組追蹤時間與就醫次數差距大，未通過內部審查'],
        ['Midazolam 造成英國超額死亡', '證據不支持', '同期 COVID-19 流行，相關性無法證明因果'],
        ['刺突蛋白排毒保健品', '查無證據', '沒有人體試驗'],
        ['丟掉種子油與橄欖油，只吃紅棕櫚油', '與證據不符', '不飽和油降低心血管事件；棕櫚油提高 LDL'],
        ['天然維生素 E 優於合成', '部分正確', '天然型生物活性約為合成型兩倍，可用毫克當量換算'],
        ['酪梨油常有品質問題', '屬實', '美國檢測至少 82% 已氧化或摻混他油'],
        ['精瘦生酮者 LDL 很高也沒風險', '證據不足', '單組一年觀察研究，無法推翻 LDL 致病證據'],
        ['洛克菲勒用弗萊克斯納報告消滅營養學', '誤導', '報告由卡內基基金會出版；營養教育不足屬實'],
        ['吃雞腳、魚皮能對抗肌少症', '誤導', '膠原蛋白缺色胺酸；第一線是阻力訓練加完整蛋白'],
        ['14 天斷食補纖維就不會餓；泡菜菌能排塑膠', '證據不足', '分別為 8 人研究與無菌小鼠研究'],
      ],
    },
    sources: [
      doi('Shrank 等人｜美國醫療支出浪費估計（JAMA 2019）', '10.1001/jama.2019.13978'),
      doi('Ioannidis｜多數臨床研究為何對病人無用（PLoS Med 2016）', '10.1371/journal.pmed.1002049'),
      { label: '世界衛生組織｜資訊疫情管理', href: 'https://www.who.int/health-topics/infodemic' },
    ],
    related: [
      wikiEntryLink('ivermectin-covid', '伊維菌素與 COVID-19'), wikiEntryLink('glyphosate', '草甘膦'),
      wikiEntryLink('vaccine-claims', '疫苗傳言'), wikiEntryLink('cooking-oils', '食用油'),
      wikiEntryLink('supplement-safety', '選補充品前怎麼讀標籤'),
    ],
  },
  {
    id: 'ivermectin-covid', title: '伊維菌素與 COVID-19', term: 'Ivermectin', category: 'claims',
    summary: '伊維菌素是重要的抗寄生蟲藥。包括馬來西亞 I-TECH 在內的大型隨機試驗，都未顯示它能減少 COVID-19 重症或住院。馬來西亞的訴訟處理醫師配藥權，未評斷療效。',
    status: '查核：與證據不符', keywords: 'ivermectin IVM 依維菌素 伊維菌素 新冠 肺炎 COVID 生物武器 馬來西亞 Amir Farid 毒藥法 蝦皮 印度',
    sections: [
      { heading: '轉傳說法', items: ['把馬來西亞醫師的伊維菌素官司解讀為「生物武器的解藥遭打壓」，並分享網購印度伊維菌素的連結，以售價說明大藥廠貪婪。'] },
      { heading: '法院判了什麼', items: [
        'Che Amir Farid 醫師的診所 2021 年遭衛生部搜查。2025 年 3 月馬來西亞聯邦法院駁回政府上訴，認定醫師依《1952 年毒藥法》處方、配發伊維菌素不構成違法；同年 7 月衛生部撤回刑事案件。判決處理的是藥事法規解釋，未審查藥物對 COVID-19 的療效。',
      ] },
      { heading: '試驗怎麼說', items: [
        'I-TECH 在馬來西亞 20 家公立醫院收治 490 位 50 歲以上、有共病的輕中症患者：伊維菌素組 21.6% 進展為重症，對照組 17.3%，差異未達統計顯著，伊維菌素組腹瀉較多。巴西 TOGETHER 試驗（1,358 人）、美國 ACTIV-6 試驗與 Cochrane 系統性回顧的結論一致：未改善住院、康復時間或死亡。',
        '早期支持療效的資料中，有研究因數據問題撤下，讓統合分析的結果在剔除後明顯改變。這是證據評讀時要看研究品質，而非研究數量的典型例子。',
      ] },
      { heading: '「生物武器」與網購藥品', items: [
        'SARS-CoV-2 的起源（自然溢出或實驗室事故）仍有爭論，但美國情報體系 2021 年的評估一致認為病毒並非作為生物武器開發。',
        '伊維菌素價格低，是因為專利已過、屬學名藥；默克藥廠長年捐贈此藥給河盲症防治計畫。跨境電商販售的進口藥未必完成當地藥品註冊，劑量依體重計算，高劑量可能出現神經毒性，也可能與 warfarin 等藥物交互作用。疑似寄生蟲感染宜經醫師診斷處方。',
      ] },
    ],
    sources: [
      pubmed('Lim 等人｜馬來西亞 I-TECH 隨機試驗（JAMA Intern Med 2022）', '35179551'),
      doi('Reis 等人｜TOGETHER 試驗（NEJM 2022）', '10.1056/NEJMoa2115869'),
      doi('Naggie 等人｜ACTIV-6 試驗（JAMA 2022）', '10.1001/jama.2022.18590'),
      doi('Cochrane｜伊維菌素預防與治療 COVID-19', '10.1002/14651858.CD015017.pub3'),
      { label: 'CodeBlue｜馬來西亞聯邦法院伊維菌素判決（2025）', href: 'https://codeblue.galencentre.org/2025/03/in-landmark-ruling-federal-court-upholds-doctors-right-to-dispense-ivermectin/' },
      { label: 'Free Malaysia Today｜衛生部撤回刑事案件（2025）', href: 'https://www.freemalaysiatoday.com/category/nation/2025/07/31/health-ministry-drops-case-against-doctor-for-dispensing-ivermectin' },
      { label: '美國國家情報總監辦公室｜COVID-19 起源評估摘要', href: 'https://www.dni.gov/files/ODNI/documents/assessments/Unclassified-Summary-of-Assessment-on-COVID-19-Origins.pdf' },
    ],
    related: [hub, wikiEntryLink('nicotine-claims', '尼古丁與免疫'), wikiEntryLink('supplement-safety', '用藥安全')],
  },
  {
    id: 'nicotine-claims', title: '尼古丁能「活化免疫」或解毒嗎', term: 'Nicotine & immunity', category: 'claims',
    summary: '免疫學研究多發現尼古丁經 α7 菸鹼受體抑制發炎與 T、B 細胞反應。法國加護病房的尼古丁貼片隨機試驗未降低 COVID-19 死亡率，吸菸則與較重病程相關。',
    status: '查核：與證據不符', keywords: '尼古丁 香菸 吸菸 電子菸 尼古丁貼片 T細胞 B細胞 免疫 刺突蛋白 棘蛋白 蛇毒 Ardis 解毒 抗蛇毒血清 戒菸',
    sections: [
      { heading: '轉傳說法', items: ['「尼古丁活化 T 細胞與 B 細胞」，並稱尼古丁是刺突蛋白與「年年春所含蛇毒」的最佳解藥。蛇毒說法源自 Bryan Ardis。'] },
      { heading: '尼古丁對免疫的作用', items: [
        '經典回顧指出，尼古丁會抑制免疫：長期暴露使大鼠 T 細胞失去反應（anergy）、抗體反應下降，作用多經由 α7 菸鹼受體，也就是「膽鹼性抗發炎路徑」。部分研究看到方向不一的結果，但整體與「活化」相反。',
        '2020 年曾有假說認為刺突蛋白可能與菸鹼受體作用，因此研究者實際做了試驗：法國 18 間加護病房、220 位插管患者隨機使用每日 14 mg 尼古丁或安慰劑貼片，第 28 天死亡率同為 28%，其他指標也無改善，作者結論是沒有使用理由。',
      ] },
      { heading: '蛇毒說法', items: [
        'COVID-19 由 SARS-CoV-2 病毒引起，病毒已被分離、定序。「COVID-19 是蛇毒」的說法已被 FactCheck.org、PolitiFact 等查核為錯誤。草甘膦是 N-(膦醯甲基)甘胺酸，一個含 3 個碳原子的合成小分子，不含任何蛋白質或胜肽，也就不可能含蛇毒。',
        '真正遭毒蛇咬傷時，有效治療是抗蛇毒血清，應立即就醫。',
      ] },
      { heading: '尼古丁本身的風險', items: ['尼古丁高度成癮，兒童誤食電子菸液可能中毒。尼古丁替代療法的用途是協助戒菸。想戒菸可撥國民健康署戒菸專線 0800-636-363。'] },
    ],
    sources: [
      pubmed('Sopori｜香菸煙霧對免疫系統的影響（Nat Rev Immunol 2002）', '12033743'),
      pubmed('Labro 等人｜NICOVID-REA 尼古丁貼片隨機試驗（2022）', '35676335'),
      { label: 'FactCheck.org｜COVID-19 由病毒引起，並非蛇毒', href: 'https://www.factcheck.org/2022/04/scicheck-covid-19-is-caused-by-a-virus-not-snake-venom/' },
      { label: 'PubChem｜草甘膦化學結構', href: 'https://pubchem.ncbi.nlm.nih.gov/compound/Glyphosate' },
      { label: '世界衛生組織｜毒蛇咬傷與抗蛇毒血清', href: 'https://www.who.int/news-room/fact-sheets/detail/snakebite-envenoming' },
    ],
    related: [hub, wikiEntryLink('glyphosate', '草甘膦'), wikiEntryLink('ivermectin-covid', '伊維菌素與 COVID-19')],
  },
  {
    id: 'glyphosate', title: '草甘膦（年年春）：殘留、缺鎂與肥胖說法', term: 'Glyphosate · Roundup', category: 'claims',
    summary: '多數人尿液可測得草甘膦，改吃有機食物數天可明顯下降。國際癌症研究署與歐美監管機關對致癌性結論不同；「最毒化學物」「造成缺鎂」「四代肥胖」則超出現有人體證據。',
    status: '查核：部分屬實，多項推論證據不足', keywords: '草甘膦 嘉磷塞 年年春 Roundup glyphosate 孟山都 拜耳 除草劑 農藥殘留 燕麥 有機 鎂 缺鎂 螯合 肥胖 隔代 Seneff 收割前 乾燥劑 全穀 傷口 疤痕',
    sections: [
      { heading: '屬實的部分', items: [
        '部分國家在燕麥、小麥收割前噴灑草甘膦作為乾燥劑。美國的尿液研究在約八到九成受測者測得草甘膦。一項 16 人的介入研究中，改吃有機飲食 6 天後尿中草甘膦平均下降約 70%。',
        '2025 年 11 月，《Regulatory Toxicology and Pharmacology》撤回 2000 年一篇常被引用的草甘膦安全性回顧，理由包含孟山都員工參與撰寫卻未列名與未揭露利益衝突。監管機關表示其近年評估未倚賴該文。',
      ] },
      { heading: '監管與法院的分歧', items: [
        '國際癌症研究署 2015 年將草甘膦列為 2A 級「很可能致癌」，主要依據職業暴露與非何杰金氏淋巴瘤的關聯；美國環保署 2020 年認為「不太可能致癌」，後經聯邦法院要求重審；歐洲食品安全局 2023 年未發現關鍵疑慮，歐盟續准至 2033 年。兩者評估的是不同問題：危害潛力與一般暴露下的風險。',
        '2026 年 6 月，美國最高法院在 Monsanto v. Durnell 以 7 比 2 判決，州法要求的致癌警語被聯邦農藥標示規範優先排除。這是法律管轄問題，判決本身未認定草甘膦安全或有害。',
      ] },
      { heading: '缺鎂與肥胖說法', items: [
        '草甘膦能和金屬離子結合，這會影響土壤與植物的養分；但人體膳食暴露以微克計，目前沒有人體研究顯示它造成鎂缺乏。鎂攝取不足更常見的原因是少吃全穀、豆類、堅果與深綠色蔬菜，或腹瀉、利尿劑與長期使用制酸劑（PPI）。Seneff 的論述多為假說型回顧，缺乏實驗數據。',
        '「四代肥胖」出自 2019 年大鼠研究：懷孕母鼠在第 8–14 天每日腹腔注射 25 mg/kg，第二、三代的肥胖與多種病變較多。注射途徑與劑量和人類從食物攝取差異很大，結果尚待其他實驗室重複。',
      ] },
      { heading: '燕麥與全穀', items: [
        '非有機燕麥的殘留多在法定容許量內（美國燕麥容許量為 30 ppm），倡議團體則以更嚴格的自訂標準評估。想降低暴露，可選有機產品或輪替不同穀物來源。因此放棄全穀反而失去保護：統合分析顯示全穀攝取與較低冠心病、第二型糖尿病與總死亡風險相關。',
        '「有機燕麥讓傷口無疤癒合」查無人體研究。膠體燕麥是美國 FDA 認可的外用皮膚保護成分，用於濕疹與乾癢。',
      ] },
    ],
    sources: [
      { label: '美國環保署｜草甘膦評估現況', href: 'https://www.epa.gov/ingredients-used-pesticide-products/glyphosate' },
      { label: '歐洲食品安全局｜草甘膦同儕審查結論（2023）', href: 'https://www.efsa.europa.eu/en/news/glyphosate-no-critical-areas-concern-data-gaps-identified' },
      { label: '美國最高法院｜Monsanto Co. v. Durnell 判決（2026）', href: 'https://www.supremecourt.gov/opinions/25pdf/24-1068_n7ip.pdf' },
      { label: 'Retraction Watch｜2000 年草甘膦安全性回顧遭撤稿', href: 'https://retractionwatch.com/2025/12/04/glyphosate-safety-article-retracted-elsevier-monsanto-ghostwriting' },
      pubmed('Fagan 等人｜有機飲食介入與尿中農藥（2020）', '32797996'),
      pubmed('Kubsad 等人｜草甘膦大鼠隔代研究（Sci Rep 2019）', '31011160'),
      doi('Aune 等人｜全穀攝取與慢性病統合分析（BMJ 2016）', '10.1136/bmj.i2716'),
    ],
    related: [hub, wikiEntryLink('diquat', '敵草快與巴拉刈'), wikiEntryLink('magnesium', '鎂'), wikiEntryLink('whole-grains', '全穀、豆類與堅果')],
  },
  {
    id: 'diquat', title: '敵草快與巴拉刈：哪些國家禁用', term: 'Diquat · Paraquat', category: 'claims',
    summary: '敵草快與巴拉刈同屬聯吡啶類除草劑，誤食或大量接觸的急性中毒風險高。歐盟 2018 年未續准敵草快；中國禁的是巴拉刈水劑，敵草快登記反而增加。轉傳清單有多處錯誤。',
    status: '查核：部分正確', keywords: '敵草快 diquat 巴拉刈 百草枯 paraquat 除草劑 禁用 歐盟 中國 美國 農藥 帕金森 中毒',
    sections: [
      { heading: '逐項核對', items: [
        '歐盟：執行規則 (EU) 2018/1532 未續准敵草快，評估疑慮包含施用者、旁人與鳥類的暴露風險。英國當時仍屬歐盟，同步適用。說法屬實。',
        '中國：2014 年起停止巴拉刈水劑國內生產，2016 年起禁止國內銷售使用。敵草快未被禁用，2018 年登記數明顯增加，被視為巴拉刈替代品。轉傳把兩者弄混了。',
        '美國：巴拉刈並未全國禁用，仍是只限認證人員使用的限制使用農藥，環保署正在重新評估。因此「美國禁巴拉刈後改用敵草快」不正確；環保團體對「以另一種毒性藥劑替代」的擔憂則確實存在。',
        '「全球市場 53–87 億美元」與文末詢問句的寫法，像聊天機器人生成的內容，查無可靠出處。',
      ] },
      { heading: '台灣與日常防護', items: [
        '台灣已自 2020 年 2 月起全面禁用巴拉刈。食品中的農藥殘留由主管機關訂定容許量並抽驗；清洗、去皮與飲食多樣化可進一步降低單一來源暴露。',
        '誤食或皮膚大量接觸農藥時，立即撥 119 就醫，並攜帶容器或標籤。',
      ] },
    ],
    sources: [
      { label: '歐盟｜執行規則 (EU) 2018/1532 敵草快未續准', href: 'https://eur-lex.europa.eu/eli/reg_impl/2018/1532/oj' },
      { label: '美國環保署｜巴拉刈管理現況', href: 'https://www.epa.gov/pesticides/paraquat-dichloride' },
      { label: 'AgroPages｜中國敵草快登記數增加（2018）', href: 'https://news.agropages.com/News/print-27029.htm' },
    ],
    related: [hub, wikiEntryLink('glyphosate', '草甘膦')],
  },
  {
    id: 'vaccine-claims', title: '疫苗傳言：假判決、未發表研究與排毒產品', term: 'Vaccine misinformation', category: 'claims',
    summary: '「美國最高法院判 mRNA 疫苗造成不可逆傷害、恢復紐倫堡守則」是查無此案的假訊息。Henry Ford 未發表的研究因兩組追蹤時間與就醫次數差距過大，未通過內部審查。',
    status: '查核：假訊息與誤導', keywords: '疫苗 mRNA 輝瑞 莫德納 最高法院 RFK 甘迺迪 紐倫堡守則 Henry Ford An Inconvenient Study 未接種 慢性病 自閉症 鋁佐劑 刺突蛋白 排毒 心肌炎 Global Healing',
    sections: [
      { heading: '假判決', items: [
        '這篇文章自 2022 年起反覆流傳。事實查核機構檢索最高法院案件紀錄未找到相關判決，甘迺迪的團隊也稱之為網路謠言。紐倫堡守則規範的是人體實驗；疫苗經核准後的接種不屬於人體試驗。文章結尾導流到冒用知名人士名號的 Telegram 頻道。',
      ] },
      { heading: '《An Inconvenient Study》', items: [
        'Henry Ford Health 表示，2020 年的草稿在第一次內部審查就因資料與方法問題擱置。接種組平均追蹤時間約為未接種組的兩倍；接種組每年約就診 7 次，未接種組約 2 次。看醫生越多，慢性病越容易被診斷記錄，這種偵測偏誤足以製造出「接種組病比較多」的結果。',
        '設計較嚴謹的大型資料顯示：65 萬名丹麥兒童中，MMR 疫苗與自閉症無關聯；120 萬名丹麥兒童中，兩歲前含鋁疫苗的累積劑量與 50 種慢性病都無相關，也沒有劑量反應。',
      ] },
      { heading: '已知風險與排毒產品', items: [
        'mRNA 疫苗與心肌炎、心包膜炎有關，年輕男性在第二劑後較常見，多數病程輕微可恢復。各國設有預防接種受害救濟制度，顯示真實的風險會被正式承認與補償。',
        '宣稱清除刺突蛋白或「外來蛋白」的保健品沒有人體試驗支持。接種或感染後持續不適，可就醫評估，例如長新冠門診，並保留症狀與時間紀錄。',
      ] },
    ],
    sources: [
      { label: 'Full Fact｜最高法院未作出相關裁決', href: 'https://fullfact.org/health/rfk-jr-covid-gene-therapy-us-supreme-court/' },
      { label: 'Lead Stories｜甘迺迪未贏得此最高法院案件', href: 'https://leadstories.com/hoax-alert/2022/09/fact-check-robert-f-kennedy-jr-did-not-win-supreme-court-case-that-ruled-covid-vaccine-causes-irreparable-damage.html' },
      { label: 'Henry Ford Health｜疫苗研究說明（2025）', href: 'https://www.henryford.com/news/2025/09/henry-ford-health-vaccine-study-fact-check' },
      { label: 'Science Feedback｜Henry Ford 研究的方法問題', href: 'https://science.feedback.org/review/significant-flaws-henry-ford-study-childhood-vaccines-harm/' },
      doi('Hviid 等人｜MMR 疫苗與自閉症世代研究（Ann Intern Med 2019）', '10.7326/M18-2101'),
      doi('Andersson 等人｜含鋁疫苗與 50 種兒童慢性病（Ann Intern Med 2025）', '10.7326/ANNALS-25-00997'),
    ],
    related: [hub, wikiEntryLink('midazolam', 'Midazolam 與英國死亡數'), wikiEntryLink('supplement-safety', '選補充品前怎麼讀標籤')],
  },
  {
    id: 'midazolam', title: 'Midazolam 與英國疫情死亡人數', term: 'Midazolam · End-of-life care', category: 'claims',
    summary: '2020 年 4 月英國 midazolam 處方與死亡數同時上升。同期正值 COVID-19 大流行，而這個藥是安寧照護緩解呼吸困難與躁動的標準用藥；現有證據不支持「藉此致死」的說法。',
    status: '查核：證據不支持', keywords: 'midazolam 咪達唑侖 鎮靜劑 安寧 英國 照護之家 超額死亡 COVID',
    sections: [
      { heading: '為何同時上升', items: [
        '英國照護品質委員會的資料顯示 2020 年 midazolam 處方比 2019 年增加 23%。英國國家健康與照顧卓越研究院的 COVID-19 指引建議，用它緩解臨終患者的焦躁與呼吸困難；同一時期死亡數上升，最直接的解釋是 COVID-19 本身。',
        '2025 年有論文以出貨量與一個月後死亡數的時間關聯主張因果。這類總量資料只能顯示相關，需有個別病人的病歷層級資料，才能判斷用藥是否改變存活。',
      ] },
      { heading: '對家屬的意義', items: ['對臨終用藥有疑問時，可請照護團隊說明藥物目的、劑量與替代方案。台灣可透過預立醫療照護諮商，事先表達臨終照護的意願。'] },
    ],
    sources: [
      { label: 'Full Fact｜無證據顯示 midazolam 被用來致死', href: 'https://fullfact.org/health/midazolam-video-matt-hancock/' },
      { label: 'Full Fact｜COVID-19 真實存在，並非安樂死政策', href: 'https://fullfact.org/online/david-icke-midazolam/' },
      { label: 'NICE NG163｜COVID-19 社區症狀處理指引', href: 'https://www.nice.org.uk/guidance/ng163' },
    ],
    related: [hub, wikiEntryLink('vaccine-claims', '疫苗傳言')],
  },
  {
    id: 'cooking-oils', title: '種子油、橄欖油、酪梨油與紅棕櫚油', term: 'Cooking oils · Linoleic acid · Red palm oil', category: 'claims',
    summary: '以不飽和油取代飽和脂肪可降低心血管事件。紅棕櫚油含類胡蘿蔔素與生育三烯酚，但約一半是飽和脂肪，比起低飽和脂肪植物油會提高 LDL。酪梨油的品質問題屬實，可靠挑選改善。',
    status: '查核：與證據不符', keywords: '種子油 植物油 大豆油 芥花油 葵花油 亞麻油酸 Omega-6 橄欖油 初榨 酪梨油 紅棕櫚油 棕櫚油 椰子油 飽和脂肪 LDL 維生素E 生育醇 生育三烯酚 天然 合成',
    sections: [
      { heading: '轉傳說法', items: ['「丟掉種子油，也丟掉不可靠的橄欖油與酪梨油」，改用有機冷壓紅棕櫚油並生食淋在菜上；另稱天然維生素 E 優於合成。'] },
      { heading: '種子油與橄欖油', items: [
        'Cochrane 系統性回顧顯示，減少飽和脂肪攝取使心血管事件約減少 17%，以多元不飽和脂肪取代時效果較明確。匯整 30 個世代研究的分析發現，血中亞麻油酸（主要的 Omega-6）較高者，心血管疾病與死亡風險較低。美國心臟學會據此建議以不飽和油取代飽和脂肪。',
        '西班牙 PREDIMED 隨機試驗中，地中海飲食加特級初榨橄欖油組的主要心血管事件，比低脂飲食對照組約少 30%。高溫反覆油炸產生的氧化物是另一個問題，和用法、油溫與油品都有關。',
      ] },
      { heading: '酪梨油的品質問題', items: ['加州大學戴維斯分校檢測美國市售酪梨油，至少 82% 在效期前已氧化，或摻有其他較便宜的油。問題出在品質管理與標示。可選深色瓶、標示產地與壓榨日期的產品，開封後儘早用完。'] },
      { heading: '紅棕櫚油與維生素 E', items: [
        '紅棕櫚油的 β-胡蘿蔔素可作為維生素 A 來源，也含生育三烯酚。它約一半是飽和脂肪（棕櫚酸），隨機試驗的統合分析顯示，和低飽和脂肪植物油相比，LDL 平均高約 0.24 mmol/L（約 9 mg/dL）。作為多種油品之一輪替使用可以，取代橄欖油與其他不飽和油則缺乏證據。',
        '天然維生素 E（RRR-α-生育酚）的生物活性約為合成型（all-rac）的兩倍，比較產品時換算成毫克 α-生育酚即可。高劑量補充品另有出血風險，使用抗凝血劑者要先問醫師。',
      ] },
    ],
    sources: [
      doi('Hooper 等人｜減少飽和脂肪與心血管疾病（Cochrane 2020）', '10.1002/14651858.CD011737.pub3'),
      doi('Marklund 等人｜亞麻油酸生物標記與心血管風險（Circulation 2019）', '10.1161/CIRCULATIONAHA.118.038908'),
      doi('Estruch 等人｜PREDIMED 地中海飲食試驗（NEJM 2018）', '10.1056/NEJMoa1800389'),
      doi('美國心臟學會｜膳食脂肪與心血管疾病建議（2017）', '10.1161/CIR.0000000000000510'),
      pubmed('Sun 等人｜棕櫚油與血脂統合分析（J Nutr 2015）', '25995283'),
      { label: 'UC Davis｜82% 酪梨油氧化或摻混', href: 'https://www.ucdavis.edu/food/news/study-finds-82-percent-avocado-oil-rancid-or-mixed-other-oils' },
      { label: 'NIH ODS｜維生素 E', href: 'https://ods.od.nih.gov/factsheets/VitaminE-HealthProfessional/' },
    ],
    related: [hub, wikiEntryLink('food-omega3', '富脂魚與 Omega-3'), wikiEntryLink('fat-soluble-vitamins', '脂溶性維生素')],
  },
  {
    id: 'keto-ldl', title: '生酮讓 LDL 很高也沒關係嗎', term: 'Lean mass hyper-responders · KETO-CTA', category: 'claims',
    summary: 'KETO-CTA 追蹤 100 位低碳飲食後 LDL 極高的精瘦者一年，發現既有斑塊量比 ApoB 更能預測斑塊增加。研究沒有對照組、追蹤短、受試者 LDL 都很高，無法推翻 LDL 致病的大量證據。',
    status: '查核：證據不足', keywords: '生酮 低碳 LDL 壞膽固醇 ApoB 載脂蛋白 LMHR 瘦體質高反應者 斑塊 冠狀動脈 CT 鈣化分數 Norwitz Feldman Lp(a)',
    sections: [
      { heading: '研究內容', items: [
        '受試者基線 ApoB 中位數 178 mg/dL、LDL-C 237 mg/dL，以冠狀動脈電腦斷層追蹤一年。ApoB 的高低或變化，都和非鈣化斑塊的增加無關；基線斑塊（包括鈣化分數）則強烈預測進展。研究由公民科學基金會群眾募資。',
      ] },
      { heading: '解讀界線', items: [
        '所有受試者的 LDL 都很高，範圍受限時很難看出劑量關係；一年對動脈硬化過短；沒有對照組。作者也表示「ApoB 無法預測一年內斑塊變化」與「ApoB 致病」並不衝突。基因研究、孟德爾隨機化與降脂隨機試驗一致顯示，LDL 累積暴露會導致動脈硬化。',
      ] },
      { heading: '可以怎麼做', items: ['生酮後 LDL 大幅上升者，可與醫師討論 ApoB、Lp(a)、冠狀動脈鈣化分數與家族史。研究中已有斑塊的人進展較快，這點支持及早評估。'] },
    ],
    sources: [
      { label: 'Soto-Mota 等人｜KETO-CTA 一年追蹤（JACC Adv 2025）', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12418260/' },
      doi('歐洲動脈硬化學會｜LDL 導致動脈硬化共識（Eur Heart J 2017）', '10.1093/eurheartj/ehx144'),
    ],
    related: [hub, wikiEntryLink('fasting', '168、間歇性斷食與生酮')],
  },
  {
    id: 'flexner-nutrition', title: '弗萊克斯納報告與「醫生不懂營養」', term: 'Flexner Report · Nutrition education', category: 'claims',
    summary: '1910 年的報告由卡內基教學促進基金會出版，洛克菲勒體系的基金其後大量資助醫學院改革。醫學院營養教育不足屬實，但「醫療只賣藥、不談生活型態」與糖尿病預防研究等事實不符。',
    status: '查核：誤導，含真實片段', keywords: 'Flexner 弗萊克斯納 洛克菲勒 卡內基 醫學教育 營養教育 Kashif Khan 菸草公司 食品 Kraft Nabisco 慢性病 metformin 二甲雙胍 生活型態 Malhotra',
    sections: [
      { heading: '逐項核對', items: [
        '出資：報告由卡內基基金會出版，美國醫學會參與推動。洛克菲勒的普通教育委員會之後捐助大筆資金給符合標準的醫學院，這部分屬實。',
        '改革後近半醫學院合併或關閉，當時的黑人醫學院只剩兩所，造成黑人醫師長期短缺，是常被忽略的真實傷害。',
        '「4 年只有 7 小時營養課」：2010 年全美調查平均為 19.6 小時，只有 27% 的學校達到建議的 25 小時。不足屬實，數字誇大。「美國每 10 位成人有 6 位有慢性病」符合美國疾管署資料。',
        '「藥物來自石油副產品」：早期合成藥多源自德國煤焦油化學工業，例如拜耳的阿斯匹靈。',
      ] },
      { heading: '主流醫學實際怎麼做', items: [
        '美國糖尿病預防計畫的隨機試驗中，生活型態介入使糖尿病發生率降低 58%，metformin 降低 31%。糖尿病與高血壓指引都把飲食、運動與減重列為第一線；β 阻斷劑也並非一般高血壓的首選藥物。',
        '菸草公司曾擁有 Kraft、Nabisco 等食品公司，研究發現其旗下產品較常屬於高適口性食品，這點有文獻支持。',
      ] },
    ],
    sources: [
      pubmed('Adams 等人｜美國醫學院營養教育調查（Acad Med 2010）', '20736683'),
      doi('糖尿病預防計畫研究小組｜生活型態與 metformin（NEJM 2002）', '10.1056/NEJMoa012512'),
      { label: 'JSTOR Daily｜弗萊克斯納報告與少數族裔醫師', href: 'https://daily.jstor.org/the-1910-report-that-unintentionally-disadvantaged-minority-doctors/' },
      { label: '美國疾管署｜慢性病概況', href: 'https://www.cdc.gov/chronic-disease/about/index.html' },
      { label: 'PubMed｜Fazzino 等人：菸草公司與高適口性食品', href: 'https://pubmed.ncbi.nlm.nih.gov/?term=Fazzino+tobacco+hyper-palatable+foods' },
    ],
    related: [hub, wikiEntryLink('fat-loss', '減脂如何看體組成趨勢')],
  },
  {
    id: 'collagen-sarcopenia', title: '雞腳、魚皮與肌少症', term: 'Sarcopenia · Collagen vs complete protein', category: 'claims',
    summary: '雞腳、魚皮富含膠原蛋白。膠原蛋白缺少色胺酸、白胺酸含量低；老年女性試驗中，乳清蛋白刺激肌肉合成的效果優於膠原蛋白。肌少症的第一線是阻力訓練加足量完整蛋白質。',
    status: '查核：誤導', keywords: '肌少症 肌肉流失 雞腳 魚皮 膠原蛋白 膠質 豬腳 乳清 白胺酸 必需胺基酸 長者 阻力訓練 增肌',
    sections: [
      { heading: '研究結果', items: [
        '22 位平均 69 歲的女性隨機每天兩次補充 30 g 乳清或膠原蛋白，乳清組的肌肉蛋白質合成在休息與運動腿都較高。另一項試驗中，肌少症男性做阻力訓練並補充膠原蛋白，除脂體重增加多於無蛋白的安慰劑組，顯示「訓練加蛋白質」有幫助，但無法說明膠原蛋白優於其他蛋白質。',
      ] },
      { heading: '可以怎麼做', items: [
        '亞洲肌少症工作小組建議以握力、步速與肌肉量篩檢。長者每日蛋白質可抓每公斤體重 1.0–1.2 g，分散在三餐，每餐包含豆魚蛋肉或乳品；有急慢性疾病者可能需要更多，慢性腎臟病則須依分期調整。雞腳、魚皮可作為飲食的一部分，留意鈉與脂肪。',
        '每週 2–3 次阻力訓練是最有證據的介入。',
      ] },
    ],
    sources: [
      pubmed('Oikawa 等人｜乳清與膠原蛋白對老年女性肌肉合成（AJCN 2020）', '31919527'),
      doi('Zdzieblik 等人｜膠原胜肽加阻力訓練（Br J Nutr 2015）', '10.1017/S0007114515002810'),
      doi('PROT-AGE｜長者蛋白質建議（JAMDA 2013）', '10.1016/j.jamda.2013.05.021'),
      doi('亞洲肌少症工作小組 2019 共識（JAMDA 2020）', '10.1016/j.jamda.2019.12.012'),
    ],
    related: [hub, wikiEntryLink('protein-foods', '從豆魚蛋肉與乳品吃蛋白質'), wikiEntryLink('whey', '乳清蛋白'), { label: 'Salud 肌力訓練', href: '#exercise/strength' }],
  },
  {
    id: 'fiber-fasting', title: '14 天斷食補纖維就不會餓嗎', term: 'Prolonged fasting with fiber', category: 'claims',
    summary: '中國研究讓 8 人斷食 14 天、每天只補 100 大卡無法吸收的纖維，論文重點是蛋白質保存。「完全不餓」主要來自 Gundry 醫師的二手轉述，論文未報告此結果。長時間斷食需要醫療監督。',
    status: '查核：證據不足', keywords: '斷食 禁食 水斷食 14天 長時間斷食 纖維 益生元 飢餓 腸道菌 Gundry 再餵食症候群',
    sections: [
      { heading: '研究實際內容', items: [
        '受試者為 5 位女性、3 位男性，主要觀察蛋白質與肌肉保存、補體等血液指標。沒有對照組，樣本很小，也無法回答「飢餓從何而來」。「飢餓來自腸道菌」目前是假說。',
        '纖維可經腸道菌發酵產生短鏈脂肪酸，促進 GLP-1、PYY 等飽足荷爾蒙分泌。人體試驗中，丙酸酯菊糖讓過重成人的體重增加較少，這是在正常進食下觀察到的。',
      ] },
      { heading: '長時間斷食的風險', items: [
        '可能出現電解質失衡、低血壓、痛風發作，恢復進食時有再餵食症候群風險。使用降血糖藥或利尿劑、懷孕哺乳、體重過輕、有飲食疾患或腎臟病者尤其不宜自行嘗試。',
        '日常想提高飽足感，可逐步增加蔬菜、豆類、燕麥或洋車前子，或與醫療人員討論合適的進食時間安排。',
      ] },
    ],
    sources: [
      { label: '14 天斷食與 100 大卡纖維研究（PMC）', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC10359884/' },
      doi('Chambers 等人｜丙酸酯菊糖與食慾、體重（Gut 2015）', '10.1136/gutjnl-2014-307913'),
      { label: 'NICE CG32｜營養支持與再餵食風險', href: 'https://www.nice.org.uk/guidance/cg32' },
    ],
    related: [hub, wikiEntryLink('fasting', '168、間歇性斷食與生酮'), wikiEntryLink('psyllium', '洋車前子')],
  },
  {
    id: 'kimchi-nanoplastics', title: '泡菜菌能幫身體排出塑膠微粒嗎', term: 'Kimchi bacteria · Nanoplastics', category: 'claims',
    summary: '韓國世界泡菜研究所的菌株 Leuconostoc mesenteroides CBA3656 在模擬腸液中吸附 57% 奈米塑膠，無菌小鼠糞便排出量增加一倍以上。目前沒有人體資料，也未證實能減少器官中的塑膠。',
    status: '查核：早期動物研究', keywords: '泡菜 韓式泡菜 kimchi 益生菌 塑膠微粒 微塑膠 奈米塑膠 排毒 乳酸菌 瓶裝水',
    sections: [
      { heading: '研究界線', items: [
        '研究使用聚苯乙烯奈米塑膠與無正常腸道菌的小鼠，未測量器官內的塑膠量。結果屬於特定菌株，無法推論到一般泡菜，也還不知道人體能否得到相同效果。泡菜可作為發酵蔬菜享用，同時留意鈉含量。',
      ] },
      { heading: '比較有把握的做法', items: ['減少暴露比事後排出更直接：避免用塑膠容器微波或盛裝熱食。美國研究以新技術測得瓶裝水每公升平均約 24 萬個塑膠顆粒，其中多數是奈米塑膠，健康意義仍在研究中。'] },
    ],
    sources: [
      { label: 'ScienceAlert｜泡菜細菌與塑膠微粒研究報導（2026）', href: 'https://sciencealert.com/a-bacterium-in-kimchi-could-help-flush-microplastics-from-the-gut' },
      { label: 'NutraIngredients｜泡菜益生菌與奈米塑膠（2026）', href: 'https://www.nutraingredients.com/Article/2026/04/13/kimchi-derived-probiotic-shows-promise-for-nanoplastic-elimination' },
      doi('Qian 等人｜瓶裝水奈米塑膠（PNAS 2024）', '10.1073/pnas.2300582121'),
    ],
    related: [hub, wikiEntryLink('fermented-dairy', '優格與發酵食品'), wikiEntryLink('probiotics', '益生菌')],
  },
];
