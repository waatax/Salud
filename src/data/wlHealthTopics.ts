import { wikiEntryLink, type NutritionWikiEntry } from './nutritionWikiTypes';

const alcoholCancer = { label: '美國國家癌症研究所｜酒精、乙醛與癌症', href: 'https://www.cancer.gov/about-cancer/causes-prevention/risk/alcohol/alcohol-fact-sheet' };
const hangovers = { label: 'NIAAA｜宿醉與常見迷思', href: 'https://www.niaaa.nih.gov/publications/brochures-and-fact-sheets/hangovers' };
const alcoholCare = { label: 'NIAAA｜如何尋求飲酒問題的治療', href: 'https://www.niaaa.nih.gov/publications/brochures-and-fact-sheets/treatment-alcohol-problems-finding-and-getting-help' };
const foodDri = { label: '國民健康署｜國人膳食營養素參考攝取量', href: 'https://www.hpa.gov.tw/Pages/Detail.aspx?kv=tva02&nodeid=4248&pid=12285' };

export const WL_HEALTH_TOPICS: NutritionWikiEntry[] = [
  {
    id: 'coffee', title: '咖啡、咖啡因與睡眠', term: 'Coffee & caffeine', category: 'foods',
    summary: '咖啡因能短暫提高警覺，也可能影響睡眠。判斷時把咖啡、茶、能量飲與補充品的咖啡因一起算。',
    status: '人體試驗與官方資料', keywords: '防彈咖啡 B群 維生素B 腎上腺疲勞 心悸 半衰期 REM',
    slides: [12, 13, 14, 15, 16, 17],
    sections: [
      { heading: '提神與睡眠', items: [
        '咖啡因阻斷腺苷受體，能暫時降低睡意。規律攝取後可能出現耐受性，突然停用有時出現短暫頭痛、疲倦或注意力下降。持續疲勞值得先檢視睡眠與作息，必要時就醫。',
        '咖啡因半衰期因人而異。人體試驗發現，較高劑量即使在睡前六小時攝取，也可能縮短睡眠。快速動眼期（REM）與深層非快速動眼期（N3）是不同睡眠階段。',
      ] },
      { heading: '原稿說法核對', items: [
        '原稿把疲倦歸因於咖啡消耗大量 B 群、缺氧或「腎上腺疲勞」，也討論內啡肽、荷爾蒙與自律神經。這些推論不足以支持加倍補充 B 群。「腎上腺疲勞」缺乏醫學驗證。',
        '原稿提及攝取時的心跳、血壓、鈣鈉、水分平衡、Omega-6 與植酸。攝取過量可引發心悸或睡眠問題。若在意鐵吸收，餐同飲用咖啡的相關證據主要涉及多酚對非血基質鐵的影響。防彈咖啡、酮式點心與莓果也各有營養組成，不能用咖啡因的作用一概推論。',
      ] },
    ],
    sources: [
      { label: 'FDA｜咖啡因攝取與副作用', href: 'https://www.fda.gov/consumers/consumer-updates/spilling-beans-how-much-caffeine-too-much' },
      { label: 'Drake 等人｜睡前攝取咖啡因試驗', href: 'https://pubmed.ncbi.nlm.nih.gov/24235903/' },
      { label: 'Endocrine Society｜腎上腺疲勞', href: 'https://www.endocrine.org/patient-engagement/endocrine-library/adrenal-fatigue' },
      { label: 'Morck 等人｜咖啡與鐵吸收', href: 'https://pubmed.ncbi.nlm.nih.gov/6402915/' },
    ],
    related: [{ label: 'Salud 睡眠與咖啡因模擬器', href: '#sleep/CAFFEINE_SIM' }, wikiEntryLink('caffeine', '運動補給用咖啡因'), wikiEntryLink('b-vitamins', '維生素 B 群')],
  },
  {
    id: 'phytate', title: '植酸與礦物質吸收', term: 'Phytic acid · IP6', category: 'foods',
    summary: '植酸是種子儲存磷的方式，也會降低同餐部分礦物質的吸收。實際影響取決於食物、處理方式與整體飲食。',
    status: '人體吸收試驗', keywords: '肌醇六磷酸 米糠 種子 豆類 鐵 鋅 鈣 銅 錳 螯合 抗營養素',
    slides: [11, 14],
    sections: [
      { heading: '植酸在哪裡', items: ['植酸（肌醇六磷酸）常以鹽的形式存在於穀物麩皮、豆類和種子。植酸可能與礦物質、蛋白質結合，人體對其磷的利用受消化與食物加工影響。'] },
      { heading: '怎麼搭配', items: ['人體餐食試驗顯示，植酸可降低同餐非血基質鐵吸收，維生素 C 可改善該餐的吸收。鐵與鋅攝取偏少時，更值得注意配餐與食品處理。豆類與全穀同時提供蛋白質、纖維及多種營養素。'] },
    ],
    sources: [{ label: 'Hallberg 等人｜植酸、維生素 C 與鐵吸收試驗', href: 'https://pubmed.ncbi.nlm.nih.gov/2911999/' }, { label: 'NIH ODS｜鋅與植酸', href: 'https://ods.od.nih.gov/factsheets/Zinc-HealthProfessional/' }],
    related: [wikiEntryLink('iron', '鐵'), wikiEntryLink('zinc', '鋅'), wikiEntryLink('whole-grains', '全穀、豆類與堅果')],
  },
  {
    id: 'kudzu', title: '葛根與葛根萃取', term: 'Kudzu · Pueraria', category: 'wellness',
    summary: '食用葛根以澱粉為主。標準化葛根萃取在部分飲酒研究有訊號，醇癮治療仍需專業評估。',
    status: '特定萃取的人體試驗', keywords: '野葛 粉葛 干葛 葛藤 葛麻藤 甘葛 甘葛根 葛麻茹 葛於根 黃葛根 葛條根 葛葛根 葛子根 雞齊根 葛根素 大豆苷 大豆苷元 puerarin 解酒',
    slides: [19, 33],
    sections: [
      { heading: '食材與傳統記載', items: [
        '葛根可煲湯或製粉，含有葛根素、大豆苷、大豆苷元等異黃酮。水分、物種、部位、製程與萃取標準都會影響成分比例，因此原稿的 12% 無法套用到所有鮮根或產品。',
        '原稿引述《神農本草經》與傳統本草，收錄辛甘、性平、脾胃經，以及解肌、透疹、止瀉等用途。原稿另列高血壓、心絞痛、耳聾等項目，現代療效及安全性須依實際臨床證據判斷。',
      ] },
      { heading: '飲酒研究與使用界線', items: [
        '早期小型試驗中，特定標準化萃取使部分受試者的實際飲酒量下降，未觀察到酒精渴望下降。2026 年第二期人體試驗中，特定萃取組的暴飲天數較安慰劑組少，但酒精渴望未見明顯改善。結果無法直接外推到葛根湯、葛粉或所有市售產品。',
        '飲酒量難以控制，或減量時出現手抖、冒汗等症狀，宜尋求酒精使用與戒斷評估。',
      ] },
    ],
    sources: [
      { label: 'Lukas 等人｜標準化葛根萃取隨機試驗', href: 'https://pubmed.ncbi.nlm.nih.gov/23070022/' },
      { label: 'American Journal of Psychiatry｜葛根萃取第二期隨機試驗', href: 'https://pubmed.ncbi.nlm.nih.gov/42978081/' },
      alcoholCare,
    ],
    related: [wikiEntryLink('alcohol', '酒精代謝與風險'), wikiEntryLink('milk-thistle', '奶薊')],
  },
  {
    id: 'milk-thistle', title: '奶薊（水飛薊）與水飛薊素', term: 'Milk thistle · Silybum marianum', category: 'wellness',
    summary: '奶薊常用於護肝產品。現有肝病試驗結果分歧，無法據此確認能預防飲酒傷害或治療肝病。',
    status: '臨床證據有限', keywords: '奶藓 乳薊 菊科 silymarin silybin 護肝 黄疸 酒精 肝炎',
    slides: [21, 22, 33],
    sections: [
      { heading: '植物、製劑與傳統用途', items: [
        '水飛薊是菊科植物，常見白色葉脈、紫紅花頭和帶冠毛瘦果。傳統本草使用果實，原稿記載性涼、味苦及清熱利濕、疏肝利膽等用法。水飛薊素是從果實取得的一組化合物，製劑與吸收率會影響研究結果。',
      ] },
      { heading: '人體證據與安全', items: [
        '原稿引述 Cochrane 對酒精性及病毒性肝病的回顧，納入 18 項試驗、1,088 人，受限於試驗品質。美國 NCCIH 也指出目前對酒精相關肝病、B／C 肝、脂肪肝等疾病的試驗結果不足或互相矛盾。抗癌、抗感染及飲酒前護肝的說法同樣缺乏足以支持實際使用的臨床證據。',
        '可能出現腸胃不適。菊科植物過敏、懷孕、哺乳或正在用藥時，先向醫療團隊確認。',
      ] },
    ],
    sources: [{ label: 'Cochrane｜奶薊與酒精性或病毒性肝病', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC8724782/' }, { label: 'NIH NCCIH｜奶薊的證據與安全性', href: 'https://www.nccih.nih.gov/health/milk-thistle/' }, { label: 'Fried 等人｜水飛薊素用於慢性 C 肝的隨機試驗', href: 'https://pubmed.ncbi.nlm.nih.gov/22797645/' }],
    related: [wikiEntryLink('alcohol', '酒精代謝與風險'), { label: 'Salud 肝膽腸胃科', href: '#gastro' }],
  },
  {
    id: 'kombucha', title: '康普茶與其他發酵飲品', term: 'Kombucha', category: 'foods',
    summary: '康普茶是發酵茶，可能含糖、咖啡因與殘留酒精。選購時先看成分和每份標示。',
    status: '小型人體研究', keywords: '紅茶菌 茶菌 發酵茶 無酒精 替代酒精 益生菌',
    slides: [33],
    sections: [
      { heading: '發酵與產品差異', items: ['茶、糖及酵母與細菌共同發酵，產品的糖、咖啡因、活菌和酒精含量會隨製程及保存條件改變。發酵飲品的菌種和劑量，和指定菌株益生菌產品的研究條件可能不同。'] },
      { heading: '想換掉含酒精飲料時', items: ['先查產品酒精與糖分標示。有完全避酒需求時，可選擇無糖氣泡水等無發酵酒精來源的飲品。糖尿病的小型試驗屬探索性研究，目前證據不足以支持以康普茶控制血糖或替代治療。'] },
    ],
    sources: [{ label: 'Mendelson 等人｜康普茶小型交叉試驗', href: 'https://pubmed.ncbi.nlm.nih.gov/37588049/' }, { label: '美國 TTB｜康普茶可因持續發酵提高酒精含量', href: 'https://www.ttb.gov/kombucha' }],
    related: [wikiEntryLink('probiotics', '菌株特異性益生菌'), wikiEntryLink('alcohol', '酒精代謝與風險')],
  },
  {
    id: 'fat-loss', title: '減脂如何看體組成趨勢', term: 'Body composition & fat loss', category: 'habits',
    summary: '一起觀察數週的體重、腰圍、活動與體力，再用一致條件的體脂或照片補充線索。',
    status: '量測與行動指南', keywords: '減重 BIA 體脂肪 體脂計 體態 減脂 1-2% 能量赤字',
    slides: [3, 4],
    sections: [
      { heading: '怎麼量', items: ['體重會隨水分、食物和活動波動。家用生物電阻法（BIA）也會受水分與測量條件影響，固定時段與條件可提高可比性。腰圍或同光線、同姿勢的照片能輔助觀察，但照片無法量出脂肪或肌肉的變化。'] },
      { heading: '進度停住時', items: ['檢查飲食品質、蛋白質、總能量、可持續的有氧與阻力訓練，以及睡眠與水分。原稿的每月 1–2% 未定義是相對比例還是百分點，每天至少 2 公升、6–8 小時睡眠與每週 2–3 次運動也有個人差異。選擇適合自己的量測指標與行為目標。'] },
    ],
    sources: [
      foodDri,
      { label: 'NIH NIDDK｜體重管理與活動習慣', href: 'https://www.niddk.nih.gov/health-information/weight-management' },
      { label: 'Kyle 等人｜生物電阻法與量測條件', href: 'https://pubmed.ncbi.nlm.nih.gov/15380917/' },
    ],
    related: [{ label: 'Salud 體重管理與減脂', href: '#obesity/FAT_LOSS' }, { label: 'Salud 肌力訓練', href: '#strength' }, wikiEntryLink('fasting', '限時進食與生酮')],
  },
  {
    id: 'slow-jogging', title: '節拍超慢跑與步頻', term: 'Slow jogging & cadence', category: 'habits',
    summary: '小步、輕落地、維持能交談的強度。先找自然步頻，節拍器可用來協助感覺節奏。',
    status: '步態研究與實作', keywords: '180 步 前腳掌 落地 膝蓋 原地跑 新手 早安健康',
    slides: [5],
    sections: [
      { heading: '原稿的四個跑姿提示', items: ['原稿用手機節拍器設定 180 步／分鐘，提示前腳掌到腳跟、膝蓋有彈性、輕落地及小步快頻。這些是練習提示，步頻與落地方式應配合速度、舒適度及目前的訓練量。', '跑步研究以跑者原本的步頻增加或減少 5–10% 比較短期關節力學。原稿插圖以減重 24 公斤及三高改善為例，並提醒留意痠、痛、僵硬與喘，身體不適時停止。體力較差者可由平坦地面與短時間開始，個人結果會隨原先狀況和其他飲食、訓練而改變。'] },
    ],
    sources: [{ label: 'Heiderscheit 等人｜改變步頻對跑步關節力學的影響', href: 'https://pubmed.ncbi.nlm.nih.gov/20581720/' }, { label: 'CDC｜以談話測試辨識活動強度', href: 'https://www.cdc.gov/physical-activity-basics/measuring/index.html' }],
    related: [{ label: 'Salud 跑步專項與 WL Run 實作手冊', href: '#exercise/running' }],
  },
  {
    id: 'fasting', title: '168、間歇性斷食與生酮', term: 'Time-restricted eating & ketogenic diets', category: 'habits',
    summary: '168 指一天約 16 小時空腹、8 小時進食。長期效果取決於整體飲食、能量攝取與能否持續。',
    status: '隨機試驗與安全界線', keywords: '限時進食 16:8 TRE 腹部脂肪 低碳 荷爾蒙 胰島素 瘦素 飢餓素 HGH 生長激素 作弊餐 進食窗口',
    slides: [6, 7, 8, 9, 10, 18],
    sections: [
      { heading: '原稿的五個理由', items: [
        '原稿從胰島素、瘦素、飢餓素和生長激素解釋斷食，也提出滿足感、較簡單的餐次、彈性安排餐食以及搭配生酮。食慾與滿足感因人而異，荷爾蒙短期變動不能用來保證 48–72 小時肌肉維持或更快減少腹部脂肪。',
        '原稿提到 6–24 週減少 4–7% 腹部脂肪，無法用此範圍預測個別成效。12 個月隨機試驗中，在熱量限制上加限時進食，體重和體脂改善沒有顯著優於單做熱量限制。研究條件各異，搭配生酮也沒有固定加成可保證。',
      ] },
      { heading: '安排進食窗口', items: [
        '原稿用進食窗口上限及飢餓感安排餐數。實務上要同時顧及蛋白質、纖維與整體營養，避免因縮短窗口而長時間完全不吃，或用暴食補回。可維持亂中有序的用餐規律，無須追求固定餐數。',
        '懷孕、哺乳、有飲食疾患病史，或使用胰島素與可能造成低血糖的藥物時，請先和醫療團隊討論。使用 SGLT2 抑制劑者，極低碳飲食與長時間空腹可能增加酮酸中毒風險。',
      ] },
    ],
    sources: [
      { label: 'Liu 等人｜一年限時進食隨機試驗', href: 'https://www.nejm.org/doi/full/10.1056/NEJMoa2114833' },
      { label: 'Jamshed 等人｜早期限時進食隨機試驗', href: 'https://pubmed.ncbi.nlm.nih.gov/35939311/' },
      { label: 'ADA 等學會｜糖尿病高血糖危象共識', href: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11272983/' },
    ],
    related: [{ label: 'Salud 各式飲食法比較', href: '#diet/patterns' }, { label: 'Salud 體重管理飲食策略', href: '#obesity/DIETARY_REGIMENS' }],
  },
  {
    id: 'alcohol', title: '酒精代謝、臉紅與宿醉', term: 'Alcohol · ADH · ALDH2', category: 'habits',
    summary: '乙醇經 ADH 轉成乙醛，再由 ALDH 轉成乙酸。喝水可補充液體，酒精的清除仍需要時間。',
    status: '官方風險資料與人體研究', keywords: '啤酒 日本酒 豬口杯 chaser 酒溫 生酮 減脂 增肌 空腹 乙醛 臉紅 胃黏膜 抗氧化 酒駕 葛根 酒癮',
    slides: [23, 24, 25, 28, 29, 30, 31, 32, 33],
    sections: [
      { heading: '吸收、臉紅與風險', items: [
        '酒精可由胃和小腸吸收，空腹通常吸收較快。肝臟負責大部分代謝，少量乙醇原形從呼氣、汗及尿排出。ALDH2 活性偏低的人喝酒容易臉紅與心悸，持續飲酒會增加乙醛暴露與食道癌等風險。',
        '原稿提到紅酒抗氧化、心臟、大腦與社交放鬆。酒精會提高多種癌症的風險，研究觀察到的飲用模式與健康關聯需看研究設計。紅酒中的多酚不足以抵銷乙醇風險，沒有為了保健而開始飲酒的需要。',
      ] },
      { heading: '生酮、體組成與恢復', items: [
        '酒精本身提供能量，可能影響睡眠、運動恢復、血糖調節並刺激胃黏膜。空腹或營養不足時飲酒可能增加低血糖風險。原稿把減脂中斷、荷爾蒙變化、鋅排空、脫水和生酮初期三個月連成固定規則，實際反應取決於量、飲食、用藥和健康狀況。',
        '小杯、小口慢喝或交替喝水可幫助記住喝了多少，原稿的飲水比例與酒溫推論無法用來加快清除酒精、推算血液濃度或判斷能否駕車。表中最後一欄¹是原稿引述的數字，沒有可用於解酒或安全駕車的醫學標準。',
      ] },
      { heading: '解酒產品與求助', items: [
        '原稿提及康普茶替代、葛根與麩醯胺酸減少渴望、奶薊護肝及斷食。各成分的證據和界線見下方條目。減量困難或有戒斷症狀時，可尋求醫療評估。喝酒後安排代駕或搭乘大眾運輸。',
      ] },
    ],
    table: {
      caption: '第 29 頁圖表數字（原稿引述，僅供查對）',
      columns: ['酒類', '每單位體積', '乙醇體積', '原資料所列水量¹'],
      rows: [
        ['日本酒', '180 mL', '27 mL', '447 mL'],
        ['啤酒', '500 mL', '25 mL', '125 mL'],
        ['燒酎', '110 mL', '27.5 mL', '517.5 mL'],
        ['威士忌', '60 mL', '25.8 mL', '565.8 mL'],
        ['葡萄酒', '180 mL', '25.2 mL', '445.2 mL'],
        ['罐裝低酒精氣泡酒', '520 mL', '26 mL', '106 mL'],
      ],
    },
    sources: [
      alcoholCancer, hangovers, alcoholCare,
      { label: 'Topiwala 等人｜25,378 人飲酒與腦部影像的觀察研究', href: 'https://pubmed.ncbi.nlm.nih.gov/35653911/' },
      { label: 'Parr 等人｜高量酒精與運動後肌蛋白合成', href: 'https://pubmed.ncbi.nlm.nih.gov/24533082/' },
    ],
    related: [wikiEntryLink('cooking-alcohol', '料理中的酒精殘留'), wikiEntryLink('kombucha', '康普茶'), wikiEntryLink('kudzu', '葛根'), wikiEntryLink('glutamine', '麩醯胺酸'), wikiEntryLink('milk-thistle', '奶薊')],
  },
  {
    id: 'cooking-alcohol', title: '料理時酒精會剩多少', term: 'Alcohol retention in cooking', category: 'foods',
    summary: '加熱可降低酒精含量。殘留量受酒的用量、鍋具、火候、攪拌、食材與時間影響。',
    status: 'USDA 食物成分資料', keywords: '米酒 料理酒 火鍋 羊肉爐 薑母鴨 酒駕 酒精揮發',
    slides: [26, 27],
    sections: [
      { heading: '如何讀這張表', items: [
        '表中百分比是特定做法下，原先加入的乙醇還留在料理中的比例。它不是成品的酒精濃度，也不適合推算食用後的血液酒精濃度。',
        '原稿將 75% 稱為燒烤，USDA 原表的 flamed 指點火炙燒。需要避酒時選擇沒有加酒的料理，尤其別以湯品加熱過作為能否駕車的判斷。',
      ] },
    ],
    table: {
      caption: 'USDA 第六版的乙醇保留率',
      columns: ['特定處理方式', '原加入乙醇的保留率'],
      rows: [['加酒攪入熱液', '85%'], ['點火炙燒', '75%'], ['不加熱、放置隔夜', '70%'], ['加酒未拌入，烘烤 25 分鐘', '45%'], ['攪拌後烘烤或煨煮 15 分鐘', '40%'], ['30 分鐘', '35%'], ['1 小時', '25%'], ['1.5 小時', '20%'], ['2 小時', '10%'], ['2.5 小時', '5%']],
    },
    sources: [{ label: 'USDA｜營養素保留率表，第六版（5001–5010）', href: 'https://www.ars.usda.gov/ARSUserFiles/80400535/Data/retn/retn06.pdf' }],
    related: [wikiEntryLink('alcohol', '酒精代謝與風險')],
  },
  {
    id: 'wl-habits', title: 'WL 生活筆記與開心 12 條', term: 'WL Health · Personal reflections', category: 'habits',
    summary: '原稿以「健壯」起題，把誠信、自我覺察、活動、睡眠與目標設定放在生活實踐的脈絡。',
    status: '原稿生活筆記', keywords: '孟子 中庸 詩篇 42:5 誠 支點 蹺蹺板 開心十二條 感恩 2020 WL',
    slides: [1, 2, 34, 35, 36],
    sections: [
      { heading: '原稿的起點與收束', items: [
        '封面題名為「健壯－變瘦好不好」，標記 WL 2022-11 V1.1。原稿引《孟子・離婁上》與《中庸》當作「誠」的開場，原稿將《中庸》標為第 23 章，後半段為常見章次的第 22 章。',
        '第 34 頁用蹺蹺板比喻個人與目標間的支點，提到飲食節制、多動、多睡、清楚描繪目標、察覺當下選擇與願意付出的代價。第 36 頁為多語致謝。',
      ] },
      { heading: '開心 12 條（第 35 頁圖片摘要）', items: [
        '1. 以愛、和諧與真誠做當下的選擇。2. 放下自以為是的成見。3. 以精進的想法、熱情與能力開創成果。',
        '4. 順境保持謙遜與感恩。5. 逆境少受情緒牽制，仍保有感謝。6. 付出至少與上一刻一樣認真。',
        '7. 珍惜共同學習、切磋和成長。8. 享受經營、解決問題與工作的成就。9. 每天維持認真投入。',
        '10. 對理解保持謙虛，以敬天、愛人、利他的方式思考。11. 以身作則，用信念與價值反省決定。12. 追求長期成長，回饋企業與社會。圖中另引《詩篇》42:5。',
      ] },
    ],
    sources: [],
    related: [{ label: 'Salud 正念與身心練習', href: '#mindbody' }, { label: 'Salud 四週健康啟動計畫', href: '#start' }],
  },
];

export const WL_HEALTH_SLIDE_INDEX = [
  { pages: '1–2', topic: '封面與誠', id: 'wl-habits', credit: 'WL 筆記、《孟子》、《中庸》' },
  { pages: '3–4', topic: '減脂量測與停滯', id: 'fat-loss', credit: 'Nüli Blog' },
  { pages: '5', topic: '節拍超慢跑', id: 'slow-jogging', credit: '早安健康，含跑姿圖' },
  { pages: '6–10', topic: '斷食的五項說法', id: 'fasting', credit: 'Martyn 教練 Facebook' },
  { pages: '11', topic: '植酸', id: 'phytate', credit: '維基百科、農業知識入口網' },
  { pages: '12–17', topic: '咖啡、消耗 B 群與睡眠疑問', id: 'coffee', credit: 'Martyn 教練 Facebook，第 16–17 頁重複' },
  { pages: '18', topic: '168 進食窗口', id: 'fasting', credit: 'Martyn 教練 Facebook' },
  { pages: '19', topic: '葛根與本草記載', id: 'kudzu', credit: 'A+ 醫學百科與本草資料' },
  { pages: '20', topic: '左旋麩醯胺酸', id: 'glutamine', credit: '維基百科，含分子圖' },
  { pages: '21–22', topic: '奶薊、水飛薊素與肝病', id: 'milk-thistle', credit: '原稿引述 Cochrane、Cancer Research UK，含植物圖' },
  { pages: '23–25', topic: '酒精、體組成與生酮', id: 'alcohol', credit: 'Martyn 教練 Facebook、TVBS' },
  { pages: '26–27', topic: '烹煮與剩餘酒精', id: 'cooking-alcohol', credit: 'Martyn 教練 Facebook、USDA 保留率表' },
  { pages: '28–32', topic: '代謝、補水、酒杯與酒溫、健康風險', id: 'alcohol', credit: '風傳媒（含補水表與酒杯圖）、Martyn 教練 Facebook' },
  { pages: '33', topic: '康普茶、葛根、麩醯胺酸及奶薊', id: 'kombucha', credit: 'Martyn 教練 Facebook' },
  { pages: '34–36', topic: '生活支點、開心 12 條與致謝', id: 'wl-habits', credit: 'WL 筆記，第 35 頁為含文字的圖片' },
] as const;
