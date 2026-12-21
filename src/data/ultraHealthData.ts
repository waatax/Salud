import {
  DailyProtocolSlot,
  UltraHealthAtomicHabit,
  PhysioExercise,
  MasterySkillTreeNode,
} from '../types';

/**
 * ── 個人健康生活與習慣養成核心資料庫 ──
 * 整合 24 小時晝夜節律作息、原子微習慣、物理治療與肌力基礎動作與精熟技能樹。
 */

export const DAILY_PROTOCOL_SLOTS: DailyProtocolSlot[] = [
  {
    id: 'SLOT-01',
    time_range: '06:30 - 08:00',
    period_label: 'MORNING',
    title_zh: '晨曦甦醒：水合啟動與晝夜光照錨定',
    title_en: 'Awakening: Hydration Ignition & Circadian Light Anchor',
    target_systems: ['腎臟泌尿系統', '神經系統', '消化道'],
    physiological_mechanism_zh: '經過 7-8 小時睡眠不感蒸發失水約 300-500ml，血液黏稠度高；清晨接觸 10,000 Lux 自然光刺激視網膜 ipRGC 細胞，抑制褪黑激素，對齊皮質醇晨峰 (CAR)，啟動生物時鐘。',
    action_checklist_zh: [
      '起床後 10 分鐘內，慢飲 300–450ml 溫水或常溫水，喚醒胃結腸反射與腎小球濾過。',
      '走到戶外或陽台沐浴晨光 10–15 分鐘（陰天 20 分鐘），重設下視丘 SCN 生物時鐘。',
      '若有高血壓或心血管疾病，避免清晨立刻洗冷水澡或劇烈衝刺運動。'
    ],
    expert_advice_zh: '晨起的第一杯水不只是解渴，而是稀釋夜間濃縮的血漿滲透壓；清晨的自然光也不是照明，而是給大腦發送開機訊號。',
    contraindication_warning_zh: '若為洗腎透析或心臟衰竭嚴重限水患者，晨間飲水量需納入全天限額計算，不得暴飲。',
    icon_name: 'Sun'
  },
  {
    id: 'SLOT-02',
    time_range: '08:00 - 09:30',
    period_label: 'MORNING',
    title_zh: '晨間啟能：平穩血糖早餐與深層專注起手',
    title_en: 'Morning Fuel: Low-Glycemic Breakfast & Deep Focus',
    target_systems: ['內分泌系統', '心血管系統'],
    physiological_mechanism_zh: '早晨皮質醇高，若攝取精緻糖（鐵板麵、含糖奶茶）會導致血糖巨幅飆升後暴跌（Reactive Hypoglycemia），引起 10:30 的昏睡與認知霧化。優質蛋白質與不飽和脂肪能刺激 GLP-1 與 PYY 產生穩定飽足感。',
    action_checklist_zh: [
      '外食早餐黃金組合：無糖豆漿/黑咖啡 + 2顆茶葉蛋 + 蒸地瓜/全麥麵包/生菜沙拉。',
      '拒絕含糖大冰奶、奶酥厚片、油條炸物等高飽和脂肪兼精緻糖地雷。',
      '咖啡因攝取延遲至起床後 60–90 分鐘，待體內累積的腺苷自然清除，避免午後斷崖式崩潰。'
    ],
    expert_advice_zh: '把高精緻糖甜食當早餐，容易讓胰島在清晨就大幅拉升胰島素，帶來 10 點後的反應性疲倦。',
    icon_name: 'Coffee'
  },
  {
    id: 'SLOT-03',
    time_range: '10:00 - 12:00',
    period_label: 'NOON',
    title_zh: '辦公攻堅：微動態抗久坐與視神經減壓',
    title_en: 'Desk Defense: Micro-Movements & Optic Decompression',
    target_systems: ['骨骼肌肉系統', '循環系統'],
    physiological_mechanism_zh: '連續久坐超過 45 分鐘，下肢靜脈血液滯留，大肌群脂蛋白脂酶 (LPL) 活性下降 90%，脊椎間盤持續受壓，髂腰肌緊縮引發骨盆前傾與下背痛。',
    action_checklist_zh: [
      '番茄鐘每 45 分鐘站立 2 分鐘，喝 50ml 水，完成 10 次提踵（小腿幫浦回流）或站立後踢腿。',
      '執行「辦公室胸椎旋轉伸展」，解鎖鍵盤手與駝背造成的胸椎卡死。',
      '20-20-20 法則：每 20 分鐘遠眺 20 英尺（6公尺）外 20 秒，放鬆睫狀肌。'
    ],
    expert_advice_zh: '久坐並不是真正的放鬆，而是讓髖關節與腰椎長時間承受靜態負荷；每 45 分鐘起身兩分鐘就能顯著中斷久坐傷害。',
    icon_name: 'Activity'
  },
  {
    id: 'SLOT-04',
    time_range: '12:00 - 13:30',
    period_label: 'NOON',
    title_zh: '正午代謝：彩虹原型午餐與餐後消糖散步',
    title_en: 'Midday Metabolism: Rainbow Plate & Post-Meal Stroll',
    target_systems: ['消化系統', '代謝循環'],
    physiological_mechanism_zh: '進食順序「水 → 肉（蛋白）→ 菜（纖維）→ 飯（碳水）」能顯著延緩胃排空速度，平抑餐後血糖峰值 30% 以上。餐後輕度活動可直接利用 GLUT4 非胰島素依賴性通道消耗葡萄糖。',
    action_checklist_zh: [
      '便當自助餐點餐守則：半碗原型米飯、一掌心優質肉魚豆類、兩拳頭深綠/彩虹蔬菜。',
      '避開勾芡羹湯、炸排骨外裹厚粉、過油炒青菜（可用熱清湯稍過油）。',
      '吃飽後切忌立刻趴睡！起立輕鬆散步 10–15 分鐘，抹平餐後血糖尖峰。'
    ],
    expert_advice_zh: '餐後輕鬆散步 10 分鐘，下肢大肌群就能透過非胰島素依賴通道吸收血糖，是成本最低、副作用為零的穩糖習慣。',
    icon_name: 'Utensils'
  },
  {
    id: 'SLOT-05',
    time_range: '14:00 - 17:00',
    period_label: 'AFTERNOON',
    title_zh: '午後專注：水分勻速補充與咖啡因截止線',
    title_en: 'Afternoon Flow: Steady Hydration & Caffeine Curfew',
    target_systems: ['腎臟泌尿系統', '神經系統'],
    physiological_mechanism_zh: '下午是腎臟最高效排泄期，水分應均勻分次補充，避免膀胱過度膨脹；咖啡因在人體內平均半衰期為 5–7 小時，14:00 後攝入會直接阻斷夜間深度睡眠 SWS。',
    action_checklist_zh: [
      '保持桌上有水瓶，每小時慢啜 100–150ml，觀察排尿顏色維持在 1–3 級淡檸檬黃。',
      '下午 14:00 起實施「咖啡因門禁」，停止飲用咖啡、濃茶與能量飲料，改喝麥茶、洋甘菊或白開水。',
      '若感睏倦，進行 15–20 分鐘閉目養神（Power Nap），勿超過 30 分鐘以免進入深睡出現睡眠慣性。'
    ],
    expert_advice_zh: '下午兩點後的那杯冰美式，常在數小時後悄悄壓縮今晚的深層睡眠比例。',
    icon_name: 'Clock'
  },
  {
    id: 'SLOT-06',
    time_range: '17:30 - 19:00',
    period_label: 'EVENING',
    title_zh: '傍晚巔峰：黃金體溫期阻力與動力鏈鍛鍊',
    title_en: 'Evening Peak: Peak Body Temperature Strength & Mobility',
    target_systems: ['運動骨骼系統', '心血管系統'],
    physiological_mechanism_zh: '下午 17:00–19:00 人體核心體溫與肌肉彈性處於一天最高點，關節滑液充沛，神經肌肉傳導速度最快，是進行肌力訓練與高強度活動、受傷風險最低的黃金視窗。',
    action_checklist_zh: [
      '進行 30–45 分鐘肌力訓練：深蹲、硬舉/橋式、伏地挺身、引體/划船、棒式抗旋轉。',
      '運動前後補足水分，高出汗量環境下每公斤體重流失補水 1.25–1.5L，並適度補充鈉電解質。',
      '運動後 45 分鐘內補充優質蛋白質（20–30g）與適量碳水，促進肌蛋白合成 (MPS)。'
    ],
    expert_advice_zh: '骨骼肌是人體最大的葡萄糖緩衝池與防跌支架，每週兩次全身阻力訓練是長期健康的基石。',
    icon_name: 'Dumbbell'
  },
  {
    id: 'SLOT-07',
    time_range: '19:00 - 20:30',
    period_label: 'EVENING',
    title_zh: '晚間輕食：低負擔抗發炎晚餐與消化留白',
    title_en: 'Evening Nourishment: Light Anti-inflammatory Dinner & Digestion Buffer',
    target_systems: ['消化系統', '內分泌系統'],
    physiological_mechanism_zh: '入睡時胃內若有大量未消化高脂高蛋白食物，會迫使內臟副交感神經高負荷運作，抬高核心體溫，顯著減少夜間生長激素釋放與自噬作用 (Autophagy)。',
    action_checklist_zh: [
      '晚餐份量維持在 7 分飽，以清蒸/水炒低脂白肉、豆腐、足量纖維蔬菜與少量複合碳水為主。',
      '距預計入睡時間至少預留 3 小時消化空窗，嚴禁睡前重口味宵夜或高鈉泡麵。',
      '徹底貫徹「零酒精政策」：酒精雖具鎮靜催眠假象，但會摧毀後半夜 REM 快速動眼期並加劇打鼾與睡眠呼吸中止。'
    ],
    expert_advice_zh: '睡前大份量宵夜與酒精，會讓消化道與肝臟在夜間持續高負荷運作，直接干擾深睡與荷爾蒙修復。',
    icon_name: 'Moon'
  },
  {
    id: 'SLOT-08',
    time_range: '21:00 - 23:00',
    period_label: 'BEDTIME',
    title_zh: '夜間降溫：神經減速、光線調暗與體溫墜落入眠',
    title_en: 'Night Cooldown: Neural Deceleration, Dimming & Thermal Sleep Onset',
    target_systems: ['神經內分泌', '膠淋巴系統 (Glymphatic)'],
    physiological_mechanism_zh: '大腦核心體溫必須下降約 1°C 才能觸發自然入睡開關；夜間膠淋巴系統在深層睡眠中會擴大 60%，高效沖刷洗滌阿茲海默相關的類澱粉蛋白 (Aβ) 與 Tau 蛋白。',
    action_checklist_zh: [
      '睡前 90 分鐘溫水淋浴或泡腳（40°C 10分鐘），利用末梢血管擴張加速散熱，協助核心體溫快速下降。',
      '臥室全面調暗燈光，關閉頂燈改開低照度暖黃地燈；睡前 60 分鐘戒斷手機與藍光螢幕。',
      '睡前 1 小時停止大量灌水，僅在口乾時小口潤喉，防止夜間膀胱膨脹頻尿中斷睡眠週期。',
      '臥室室溫調至 19–22°C 涼爽舒適環境，全黑遮光簾營造絕對安靜修復空間。'
    ],
    expert_advice_zh: '規律且充足的深層睡眠，是最自然且高效率的神經與代謝修復節律。',
    icon_name: 'Bed'
  }
];

export const ATOMIC_HABITS: UltraHealthAtomicHabit[] = [
  {
    id: 'HABIT-01',
    title_zh: '晨起常溫水啟航',
    title_en: 'Morning Water Ignition',
    pillar: 'hydration',
    anchor_moment_zh: '每天早晨「雙腳踏下床踩到地板」的瞬間',
    micro_action_zh: '走向廚房倒出預先準備的 300ml 常溫水，一口氣緩慢喝完',
    dopamine_reward_zh: '感受清涼水流穿過食道進入胃部的甦醒感，在心中默念「今日能量已激活」',
    duration_minutes: 1,
    difficulty: 'EASY',
    evidence_grade: 'A',
    why_it_works_zh: '消除整夜 300ml 不感蒸發失水，稀釋高濃度血液滲透壓，啟動胃結腸反射。'
  },
  {
    id: 'HABIT-02',
    title_zh: '晨光十秒深呼吸',
    title_en: '10-Second Morning Light Exposure',
    pillar: 'sleep',
    anchor_moment_zh: '早上「拉開窗簾」或「走出家門口」的一剎那',
    micro_action_zh: '抬頭望向明亮天空（勿直視太陽），進行 3 次深慢呼吸',
    dopamine_reward_zh: '感受微風與自然光照在臉龐的明亮感，向大腦宣告「生物時鐘重設完成」',
    duration_minutes: 1,
    difficulty: 'EASY',
    evidence_grade: 'A',
    why_it_works_zh: '自然光直擊視網膜 ipRGC 細胞，壓制褪黑激素，校準當天 14 小時後的入睡節律。'
  },
  {
    id: 'HABIT-03',
    title_zh: '外食第一口吃菜肉',
    title_en: 'Fiber-First Dining Rule',
    pillar: 'diet',
    anchor_moment_zh: '午餐打開便當或拿起筷子的那一刻',
    micro_action_zh: '第一口夾青菜，第二口夾肉蛋，先吃完菜和蛋白質再碰白飯',
    dopamine_reward_zh: '看著平穩的飽足感，享受下午不昏睡的清爽精力',
    duration_minutes: 1,
    difficulty: 'EASY',
    evidence_grade: 'A',
    why_it_works_zh: '纖維與蛋白質延緩胃排空，形成小腸黏膜物理阻隔，抹平餐後血糖尖峰。'
  },
  {
    id: 'HABIT-04',
    title_zh: '倒水時的 10 次提踵',
    title_en: 'Water-Cooler Calf Raises',
    pillar: 'exercise',
    anchor_moment_zh: '在辦公室飲水機前「等待水壺裝滿水」的空檔',
    micro_action_zh: '雙腳與肩同寬，緩慢踮起腳尖到頂點停留 1 秒再放下，連續 10 下',
    dopamine_reward_zh: '小腿肚微酸發熱，感覺下肢積聚的血液重新被泵回心臟',
    duration_minutes: 1,
    difficulty: 'EASY',
    evidence_grade: 'B',
    why_it_works_zh: '比目魚肌與腓腸肌是人體的「第二心臟」，提踵有效促進靜脈回流預防血栓。'
  },
  {
    id: 'HABIT-05',
    title_zh: '辦公椅胸椎開闔',
    title_en: 'Seated Thoracic Extension',
    pillar: 'exercise',
    anchor_moment_zh: '每完成一封長信件或視訊會議「關閉通話」時',
    micro_action_zh: '雙手抱後腦勺，背靠椅背上緣，深吸氣向上仰頭伸展胸椎 5 秒',
    dopamine_reward_zh: '胸口豁然開朗，頸椎與肩胛的沉重壓力瞬間釋放',
    duration_minutes: 1,
    difficulty: 'EASY',
    evidence_grade: 'B',
    why_it_works_zh: '打破打字導致的圓肩駝背姿勢，活化上背菱形肌與胸椎伸展活動度。'
  },
  {
    id: 'HABIT-06',
    title_zh: '兩點後的咖啡休止符',
    title_en: '2PM Caffeine Curfew',
    pillar: 'sleep',
    anchor_moment_zh: '時鐘走到下午 14:00 或午後手想伸向咖啡杯時',
    micro_action_zh: '換拿大水杯，沖泡一杯無咖啡因的麥茶、薄荷茶或檸檬溫水',
    dopamine_reward_zh: '聞著麥香，對自己說「今晚的深層睡眠已被我守護住了」',
    duration_minutes: 1,
    difficulty: 'MEDIUM',
    evidence_grade: 'A',
    why_it_works_zh: '避免咖啡因 6 小時半衰期阻斷夜間腺苷受體，保護 SWS 深睡與大腦排毒。'
  },
  {
    id: 'HABIT-07',
    title_zh: '餐後洗碗散步 10 分鐘',
    title_en: 'Post-Dinner 10-Min Pacing',
    pillar: 'diet',
    anchor_moment_zh: '晚餐吃完「放下碗筷、推開椅子」的瞬間',
    micro_action_zh: '不坐沙發，立刻站起來洗碗擦桌，或下樓走去便利商店買水散步 10 分鐘',
    dopamine_reward_zh: '胃部飽脹感快速消退，大腦格外清醒，避免腹部內臟脂肪囤積',
    duration_minutes: 10,
    difficulty: 'EASY',
    evidence_grade: 'A',
    why_it_works_zh: '下肢大肌群收縮直接透過非胰島素通道攝取血液葡萄糖，控糖效率極高。'
  },
  {
    id: 'HABIT-08',
    title_zh: '睡前手機充電隔壁桌',
    title_en: 'Phone Out-of-Reach Night Habit',
    pillar: 'sleep',
    anchor_moment_zh: '晚上準備洗澡刷牙「走進浴室前」',
    micro_action_zh: '將手機插上充電線，放在離床至少 2 公尺遠的書桌或客廳，調至勿擾模式',
    dopamine_reward_zh: '躺上床時沒有藍光誘惑與資訊焦慮，享受完全屬於自己的寧靜深邃之夜',
    duration_minutes: 1,
    difficulty: 'MEDIUM',
    evidence_grade: 'A',
    why_it_works_zh: '切斷睡前無意識短影音多巴胺劫持，杜絕藍光抑制松果體褪黑激素釋放。'
  },
  {
    id: 'HABIT-09',
    title_zh: '會議開口前的 3 次生理嘆氣',
    title_en: 'Pre-Meeting 3x Physiological Sigh',
    pillar: 'mind',
    anchor_moment_zh: '輪到自己發言、推開會議室大門或按下視訊「開麥克風」的前 15 秒',
    micro_action_zh: '連續做 3 次生理嘆氣（鼻長吸一口氣，到頂再快速微補吸一口，緩慢悠長吐氣）',
    dopamine_reward_zh: '感覺喉嚨與胸口的緊縮感瞬間鬆開，心跳立刻平穩下來，說話聲音沉穩有力',
    duration_minutes: 1,
    difficulty: 'EASY',
    evidence_grade: 'A',
    why_it_works_zh: '史丹佛大學證實：雙吸單呼能重整萎縮肺泡並激發感壓反射，秒級抑制交感神經狂飆。'
  },
  {
    id: 'HABIT-10',
    title_zh: '急躁心悸時的 4-4-4-4 箱式戰術呼吸',
    title_en: 'Emergency 4-4-4-4 Box Breathing',
    pillar: 'mind',
    anchor_moment_zh: '發現自己打字手抖、心跳飆快或被突發突發工作訊息觸發焦慮時',
    micro_action_zh: '雙手離開鍵盤平放桌面，執行 4 次箱式呼吸（吸 4 秒、停 4 秒、呼 4 秒、停 4 秒）',
    dopamine_reward_zh: '原本雜亂的思緒瞬間安靜下來，前額葉大腦重新接管情緒，奪回掌控權',
    duration_minutes: 1.5,
    difficulty: 'EASY',
    evidence_grade: 'A',
    why_it_works_zh: '海豹特種部隊戰術抗壓標準，溫和累積 CO2 解鎖腦微血管，抑制杏仁核劫持。'
  },
  {
    id: 'HABIT-11',
    title_zh: '熄燈後的 4-7-8 助眠呼吸 4 循環',
    title_en: 'Bedtime 4-7-8 Sleep Induction 4 Cycles',
    pillar: 'sleep',
    anchor_moment_zh: '房間電燈關閉、整個人躺平在枕頭上的那一刻',
    micro_action_zh: '舌尖輕抵上顎門牙後方，鼻吸 4 秒、閉氣 7 秒、唇縫長吐 8 秒，連續 4 個循環',
    dopamine_reward_zh: '每吐一口氣就感覺身體陷入床墊更深一層，溫暖睏意像潮水般自然湧上',
    duration_minutes: 2,
    difficulty: 'EASY',
    evidence_grade: 'A',
    why_it_works_zh: '超長 8 秒呼氣強制啟動迷走神經煞車，誘導大腦分泌 GABA 並降低核心體溫。'
  },
  // ── v4.0 (2026) additions ──
  {
    id: 'HABIT-12',
    title_zh: '飯後散步 10 分鐘',
    title_en: '10-Minute Post-Meal Walk',
    pillar: 'exercise',
    anchor_moment_zh: '吃完午餐或晚餐、放下筷子的那一刻',
    micro_action_zh: '起身走路 10 分鐘（在辦公室走樓梯、在家附近繞一圈都可以）',
    dopamine_reward_zh: '在手機步數 App 上看到當天步數往 7,000 步推進',
    duration_minutes: 10,
    difficulty: 'EASY',
    evidence_grade: 'B',
    why_it_works_zh: '飯後肌肉收縮能直接把血糖送進肌肉細胞，研究顯示即使是輕鬆散步也能降低餐後血糖高峰；同時累積每日步數。',
  },
  {
    id: 'HABIT-13',
    title_zh: '固定起床時間 + 晨光 10 分鐘',
    title_en: 'Fixed Wake Time + 10 Minutes of Morning Light',
    pillar: 'sleep',
    anchor_moment_zh: '鬧鐘響起、每天同一時間（週末誤差 1 小時內）',
    micro_action_zh: '拉開窗簾或走到陽台、門口，接觸自然光 10 分鐘',
    dopamine_reward_zh: '在月曆上打勾，連續 7 天就獎勵自己一杯喜歡的無糖飲品',
    duration_minutes: 10,
    difficulty: 'EASY',
    evidence_grade: 'B',
    why_it_works_zh: '早晨光線是校正生理時鐘最強的訊號，固定起床時間能提升睡眠規律度——研究顯示規律度比睡眠時數更能預測健康。',
  },
];

export const PHYSIO_EXERCISES: PhysioExercise[] = [
  {
    id: 'EX-01',
    title_zh: '辦公久坐救星：半跪姿髂腰肌動態延展',
    title_en: 'Half-Kneeling Hip Flexor Reset',
    category: 'DESK_RESCUE',
    target_area_zh: '骨盆前側、髂腰肌、股直肌',
    why_physio_recommends_zh: '久坐讓髖屈肌長期處於縮短痙攣狀態，站起來時會把骨盆往前拉造成前傾與腰椎過度前凸，是現代人不明下背酸痛的頭號元兇！',
    step_by_step_zh: [
      '採單膝跪地姿勢（前後腳皆呈 90 度，後膝可墊毛巾）。',
      '核心收緊，骨盆稍微做後傾（想像皮帶扣往肚臍方向捲）。',
      '收緊後腳臀大肌，重心緩慢往前推進 3-5 公分，感受後腳大腿前側與該邊深層牽拉。',
      '維持正常呼吸，單側停留 20 秒，換邊重複 3 回合。'
    ],
    common_compensations_zh: [
      '❌ 骨盆前傾折腰：肚子往前凸、用腰椎下陷代償髖伸展，反而會痛。',
      '❌ 身體前傾聳肩：上半身未保持直立中立位。'
    ],
    reps_and_sets_zh: '每側 20 秒，早晚各做 3 組',
    difficulty: 'BEGINNER'
  },
  {
    id: 'EX-02',
    title_zh: '胸椎靈活度：四足跪姿胸椎旋轉開展',
    title_en: 'Quadruped Thoracic Rotation',
    category: 'MOBILITY_RESTORE',
    target_area_zh: '胸椎活動度、菱形肌、胸小肌放鬆',
    why_physio_recommends_zh: '胸椎原本負責人體 70% 的旋轉角度，久坐打字導致胸椎鎖死，人體就會被迫用「腰椎」或「頸椎」去代償旋轉，引發椎間盤突出！',
    step_by_step_zh: [
      '採四足跪姿，雙手在肩膀正下方，雙膝在髖部正下方。',
      '右手輕放在後腦勺或頸後，核心微收保持骨盆骨架水平不歪斜。',
      '吸氣準備，吐氣時以胸椎為軸心，將右側手肘向天花板打開旋轉，眼神跟隨手肘。',
      '吸氣緩慢還原手肘碰觸左側手腕，重複 8-10 次後換邊。'
    ],
    common_compensations_zh: [
      '❌ 骨盆跟著左右大幅晃動：應保持骨盆水平，僅讓胸椎段旋轉。',
      '❌ 用手臂硬扯頸椎：雙手僅是輕扶，動作發力源在於胸背旋轉。'
    ],
    reps_and_sets_zh: '每側 8–10 次，做 2–3 組',
    difficulty: 'INTERMEDIATE'
  },
  {
    id: 'EX-03',
    title_zh: '死臀症候群救星：蚌殼式臀中肌點火',
    title_en: 'Side-Lying Clamshell Glute Medius Activation',
    category: 'POSTURE_RESET',
    target_area_zh: '臀中肌、髖外旋肌群、膝關節軌道穩定',
    why_physio_recommends_zh: '臀中肌無力會導致走路或跑步時骨盆左右搖擺（Trendelenburg 步態），並造成膝蓋內扣（Valgus）增加髕骨軟化與前十字韌帶壓力。',
    step_by_step_zh: [
      '側躺在地墊上，頭枕在手臂上，雙膝彎曲約 90 度，雙腳腳跟併攏。',
      '手放在骨盆上方，確保骨盆垂直於地面，絕不向後傾倒翻滾。',
      '腳跟緊貼，吸氣準備，吐氣時利用臀部外側發力將上方膝蓋像貝殼般打開。',
      '在頂端停留 1 秒，感受臀部外上方酸脹感，再緩慢下放。'
    ],
    common_compensations_zh: [
      '❌ 骨盆向後翻轉：為了把膝蓋開得更高而轉動身體，完全失去鍛鍊效果。',
      '❌ 大腿前側代償：應專注感知臀部側後方肌肉出力。'
    ],
    reps_and_sets_zh: '每側 15 次，做 3 組',
    difficulty: 'BEGINNER'
  },
  {
    id: 'EX-04',
    title_zh: '人體五大核心模式：高腳杯深蹲 (Goblet Squat)',
    title_en: 'Goblet Squat Fundamental Pattern',
    category: 'RESISTANCE_CORE',
    target_area_zh: '股四頭肌、臀大肌、腹橫肌核心抗屈曲',
    why_physio_recommends_zh: '深蹲是人體最自然的起立坐下動作。雙手胸前抱水壺或啞鈴的高腳杯深蹲，能自然誘導軀幹維持直立，修正背部圓弧，是最安全的下肢力量基石。',
    step_by_step_zh: [
      '雙腳比肩略寬，腳尖微朝外約 15–30 度，雙手捧住重量於胸前。',
      '吸氣入腹腔建立腹壓，髖部與膝蓋同時啟動，像坐一張矮凳般下蹲。',
      '膝蓋方向順著腳尖，下蹲至大腿與地面平行或略低，保持胸腔挺拔。',
      '吐氣時雙腳全腳掌踩實地面，臀大肌收縮站起，頂點骨盆回正不過度超伸。'
    ],
    common_compensations_zh: [
      '❌ 膝蓋內扣（X型腿）：下蹲或起立時膝蓋往內塌，極度傷害半月板。',
      '❌ 屁股眨眼（Butt Wink）：蹲太深時骨盆嚴重後傾圓下背，應在骨盆眨眼前停止下蹲。'
    ],
    reps_and_sets_zh: '每組 10–12 次，做 3–4 組',
    difficulty: 'INTERMEDIATE'
  }
];

export const SKILL_TREE_NODES: MasterySkillTreeNode[] = [
  {
    id: 'TREE-W-01',
    code: 'SKILL-W1',
    title_zh: '水合動態平衡與體液房間',
    title_en: 'Fluid Homeostasis & Internal Compartments',
    branch: 'WATER',
    level: 'L1',
    prerequisites: [],
    summary_zh: '掌握人體 60% 水分的 3 個分布空間（細胞內液 67%、組織間液 25%、血漿 8%）與滲透壓平衡法則。',
    plain_english_analogy_zh: '水分子在身體裡就像房客，大部分住在細胞家裡，少部分在血管高速公路流動。鈉離子和鉀離子就像門衛，決定水分往哪間房間跑。',
    quiz: {
      question_zh: '當人體感到「口渴」時，在生理學代表什麼狀態？',
      options_zh: [
        '此時身體完全未失水，口渴只是大腦隨機的神經雜訊',
        '大腦滲透受器需濃度上升 1–2% 才敲警鐘，此時身體早已實質失水，腎臟 ADH 已把水閘鎖緊',
        '體內水分過多，即將造成急性水中毒的求救訊號'
      ],
      correct_index: 1,
      explanation_zh: '血漿滲透壓上升 1% 下視丘便釋放抗利尿激素 (ADH) 減少尿液，口渴中樞則需要 2–3% 變化才被觸發，感到口渴代表身體早已進入保護性代償！'
    }
  },
  {
    id: 'TREE-W-02',
    code: 'SKILL-W2',
    title_zh: '運動型低血鈉 (EAH) 與安全補液',
    title_en: 'Exercise-Associated Hyponatremia Prevention',
    branch: 'WATER',
    level: 'SAFETY',
    prerequisites: ['TREE-W-01'],
    summary_zh: '辨識長跑與高溫運動中狂灌純水的致命風險，掌握鈉平衡與運動補水邊界。',
    plain_english_analogy_zh: '把一碗很鹹的湯一直加熱水，湯會變淡；把人體血管一直灌純水不給鹽巴，血鈉會被稀釋到底，水往腦袋衝就會腦水腫昏迷！',
    quiz: {
      question_zh: '耐力運動者在中途感到頭暈噁心，如果盲目在 1 小時內狂灌 2 公升純水，最可能的致命急症是什麼？',
      options_zh: [
        '急性痛風發作',
        '運動型低血鈉 (EAH) 引發急性腦水腫',
        '急性胃穿孔'
      ],
      correct_index: 1,
      explanation_zh: '運動中排汗流失鈉，若只補充大量純水會急遽稀釋血鈉（<135 mmol/L），水因滲透壓差湧向腦細胞導致致命腦水腫，切忌強迫過量飲用純水！'
    }
  },
  {
    id: 'TREE-O-01',
    code: 'SKILL-O1',
    title_zh: '脂肪酸碳鏈雙鍵與食用油光譜',
    title_en: 'Fatty Acid Saturation & Edible Oil Spectrum',
    branch: 'OIL_METABOLISM',
    level: 'L1',
    prerequisites: [],
    summary_zh: '認識飽和 (SFA)、單元不飽和 (MUFA)、多元不飽和 (PUFA) 的分子穩定性與心血管效應。',
    plain_english_analogy_zh: '飽和脂肪是排得整整齊齊的鐵釘（穩定但吃多血管塞車）；單元不飽和脂肪是帶一個柔性關節（護心神隊友）；多元不飽和脂肪關節很多很靈活但容易被高溫火烤生鏽氧化！',
    quiz: {
      question_zh: '在家進行高溫大火爆炒或煎炸時，為何不適合使用富含 Omega-3 的冷壓亞麻仁油？',
      options_zh: [
        '因為亞麻仁油熱量是零，無法導熱',
        '多元不飽和脂肪雙鍵多，在高溫下極易氧化裂解產生自由基與致癌醛類毒素',
        '因為亞麻仁油會讓鐵鍋永久生鏽'
      ],
      correct_index: 1,
      explanation_zh: '冷壓亞麻仁油富含多元不飽和脂肪酸（ALA），分子結構活潑且發煙點極低（約 107°C），劇烈高溫會迅速氧化生成有毒過氧化物與反式脂肪，只適合涼拌。'
    }
  },
  {
    id: 'TREE-M-01',
    code: 'SKILL-M1',
    title_zh: '動力鏈久坐代償與骨盆中立',
    title_en: 'Kinetic Chain Compensation & Pelvic Neutrality',
    branch: 'EXERCISE_PHYSIO',
    level: 'L2',
    prerequisites: [],
    summary_zh: '拆解長時間久坐導致的交叉綜合症、死臀症候群與下背痛自我修復法。',
    plain_english_analogy_zh: '你的身體是一串精密骨牌，骨盆是中間樞紐。前面的腰大肌太緊、後面的屁股太懶，骨牌一倒，倒楣的往往是上面的腰椎和下面的膝蓋！',
    quiz: {
      question_zh: '上班族常常站久或走路走一下子就腰酸背痛，物理治療師評估通常會先檢查哪個部位？',
      options_zh: [
        '單純腰椎骨刺，只能開刀別無他法',
        '久坐緊繃的「髂腰肌」拉扯骨盆前傾，以及長期休眠無力的「臀大肌與臀中肌」',
        '純粹因為沒穿氣墊鞋'
      ],
      correct_index: 1,
      explanation_zh: '「下交叉綜合症」的核心就是緊縮的髂腰肌配合無力的臀肌與核心，導致腰椎被動承受巨大剪切力，透過拉伸髖屈肌與喚醒臀肌能大幅解除疼痛。'
    }
  },
  {
    id: 'TREE-S-01',
    code: 'SKILL-S1',
    title_zh: '晝夜時鐘同步與膠淋巴洗腦機制',
    title_en: 'Circadian Entrainment & Glymphatic Clearance',
    branch: 'SLEEP_CIRCADIAN',
    level: 'L2',
    prerequisites: [],
    summary_zh: '理解大腦松果體褪黑激素分泌視窗，以及深層睡眠中腦脊髓液對阿茲海默毒蛋白的沖刷排毒。',
    plain_english_analogy_zh: '白天大腦在狂敲鍵盤辦公堆滿垃圾；晚上深層睡眠時，腦細胞會縮小 60%，膠淋巴系統就像清潔阿姨拿強力水柱把類澱粉蛋白垃圾全部沖走！',
    quiz: {
      question_zh: '大腦中負責沖刷清潔代謝廢物（如 β-類澱粉蛋白）的「膠淋巴系統 (Glymphatic System)」主要在何時高效運轉？',
      options_zh: [
        '在白天劇烈運動喝咖啡時',
        '在夜間非快速動眼期 (NREM) 的深層慢波睡眠期間',
        '在飲用大量烈酒昏睡時'
      ],
      correct_index: 1,
      explanation_zh: '研究證實，深層睡眠期大腦細胞間隙擴大 60%，腦脊髓液得以高速流通沖刷掉一整天累積的神經毒性廢物；熬夜或飲酒會嚴重瓦解此修復機制。'
    }
  },
  {
    id: 'TREE-MB-01',
    code: 'SKILL-MB1',
    title_zh: '生理嘆氣雙吸單呼與肺泡復張機轉',
    title_en: 'Physiological Sigh Alveolar Recruitment',
    branch: 'MENTAL_BREATHWORK',
    level: 'L1',
    prerequisites: [],
    summary_zh: '掌握史丹佛大學 2023 年頂級實證：雙吸單呼如何重整肺泡表面活性劑並秒級啟動迷走神經煞車。',
    plain_english_analogy_zh: '長時間打字淺呼吸，肺裡成千上萬顆小氣球就像黏住的氣球皮扁掉；深吸一大口後再「快速吸第二小口」，就是用氣壓把黏住的氣球硬生生彈開，接著慢慢吐氣讓心跳瞬間慢下來！',
    quiz: {
      question_zh: '史丹佛大學醫學院證實的「生理嘆氣 (Physiological Sigh)」之所以能在 3 次之內迅速減慢心跳，核心動作關鍵為何？',
      options_zh: [
        '張大嘴巴用最快速度連續喘氣 10 次',
        '鼻孔深吸一口氣到頂後，立即「微補吸第二口氣」，接著緩慢極長地吐氣',
        '吸飽氣後全力用力憋氣 1 分鐘以上'
      ],
      correct_index: 1,
      explanation_zh: '第二段短促補吸能產生高跨肺壓使微小塌縮肺泡重新張開，隨後的長呼氣能刺激感壓受器，透過迷走神經釋放乙醯膽鹼減慢心率。'
    }
  },
  {
    id: 'TREE-MB-02',
    code: 'SKILL-MB2',
    title_zh: '0.1 Hz 共振呼吸與自律神經 HRV 極大化',
    title_en: '0.1 Hz Resonance Respiration & HRV Biofeedback',
    branch: 'MENTAL_BREATHWORK',
    level: 'L2',
    prerequisites: ['TREE-MB-01'],
    summary_zh: '理解每分鐘 5.5 次（0.1 Hz）呼吸如何與血管邁爾波及心率變異度形成物理同頻共振。',
    plain_english_analogy_zh: '就像盪鞦韆一樣，你在鞦韆盪到最高點的瞬間順勢推一把，幅度就會越來越大！以 5.5 秒吸、5.5 秒呼的節奏呼吸，你的心跳起伏正好跟血管放鬆節奏完全對齊，自律神經彈性直接拉滿！',
    quiz: {
      question_zh: '自律神經生理回饋醫學中，被證實能引發呼吸竇性心律不整 (RSA) 與血壓邁爾波「物理同頻共振」的黃金呼吸頻率約為多少？',
      options_zh: [
        '每分鐘 18-20 次（一般急促呼吸）',
        '每分鐘約 5.5-6 次（約 0.1 Hz，5.5秒吸、5.5秒呼）',
        '每分鐘 1-2 次（極限潛水閉氣）'
      ],
      correct_index: 1,
      explanation_zh: '在 0.1 Hz 節奏下，感壓反射敏感度 (BRS) 與心率變異度 (HRV RMSSD) 的振幅將達到人體最高生理極限，顯著提升心理抗壓韌性。'
    }
  },
  {
    id: 'TREE-MB-03',
    code: 'SKILL-MB3',
    title_zh: '波耳效應：打破深呼吸大口喘氣越缺氧的悖論',
    title_en: 'The Bohr Effect & True Respiration Depth',
    branch: 'MENTAL_BREATHWORK',
    level: 'L3',
    prerequisites: ['TREE-MB-02'],
    summary_zh: '理解動脈二氧化碳分壓 (PaCO2) 作為大腦釋氧關鍵的生化機轉，戒除過度換氣。',
    plain_english_analogy_zh: '你的紅血球就像裝滿氧氣的貨車，而二氧化碳是打開車門的「鑰匙」！當你慌張大口狂喘把二氧化碳全部吹光時，鑰匙弄丟了，氧氣貨車只能在腦袋血管裡乾瞪眼，大腦反而嚴重缺氧暈眩！',
    quiz: {
      question_zh: '根據波耳效應 (Bohr Effect)，當人在焦慮時「急促大口過度換氣」把體內二氧化碳大量排出後，大腦微血管與組織氧合會發生何種變化？',
      options_zh: [
        '血氧大幅增加，大腦血管擴張，精神變得無比清醒',
        '血液鹼化導致腦動脈痙攣收縮、血紅素牢咬氧氣不放，大腦血流反暴跌 40% 引發暈眩窒息感',
        '沒有任何影響，呼吸量越大氧氣一定越多'
      ],
      correct_index: 1,
      explanation_zh: '過度換氣造成低碳酸血症與呼吸性鹼中毒，使腦小動脈收縮，且血紅素解離曲線左移無法釋放氧氣，加劇恐慌感。'
    }
  },
  {
    id: 'TREE-MB-04',
    code: 'SKILL-MB-SAFETY',
    title_zh: '【絕對安全防護閘】驚恐發作鑑別與急診全面禁用紙袋',
    title_en: 'Panic Attack Triage: Outlawing the Paper Bag Hazard',
    branch: 'MENTAL_BREATHWORK',
    level: 'SAFETY',
    prerequisites: ['TREE-MB-01'],
    summary_zh: '臨床鑑別心肌梗塞與肺栓塞一級紅旗，掌握現代醫學廢除紙袋套口鼻之致命安全風險。',
    plain_english_analogy_zh: '看電影以為過度換氣拿紙袋套嘴巴很帥？那是會死人的古老錯誤！萬一胸口悶痛其實是「心肌梗塞」或「肺栓塞」，你拿紙袋套住讓他吸不到氧氣，會直接引發心臟停止！',
    quiz: {
      question_zh: '為何現代急救醫學臨床指引【全面嚴格禁止】使用牛皮紙袋或塑膠袋套住口鼻來處理換氣過度？',
      options_zh: [
        '因為紙袋成本太高，醫院買不起',
        '若患者並非單純心因性換氣過度，而是潛在的急性心肌梗塞、肺栓塞或氣胸，紙袋重呼吸會迅速引發致命性極端低血氧，誘發心室顫動猝死',
        '因為塑膠袋會產生靜電干擾心電圖'
      ],
      correct_index: 1,
      explanation_zh: '院前環境無法立即排除致死性心肺急症。若患者實為心肌缺血或氣胸，用紙袋反覆重吸缺氧氣體會奪走最後的氧氣儲備導致猝死。正確作法是語言安撫、閉口鼻呼吸，有胸痛冷汗立即撥打 119。'
    }
  },
  {
    id: 'TREE-CM-01',
    code: 'SKILL-CM1',
    title_zh: 'ApoB 載脂蛋白顆粒數與血脂不一致性',
    title_en: 'Apolipoprotein B Particle Count & Lipid Discordance',
    branch: 'OIL_METABOLISM',
    level: 'L2',
    prerequisites: ['TREE-O-01'],
    summary_zh: '理解為何 LDL-C 膽固醇重量正常，血管卻仍可能因小而密 LDL 顆粒過多（高 ApoB）而發生斑塊沉積。',
    plain_english_analogy_zh: '把血管想像成高速公路，膽固醇（LDL-C）是車上的貨物總重量，而 ApoB 是「貨車總台數」。決定塞車與擦撞血管壁機率的，不是車上載多重，而是路上到底有幾台車！',
    quiz: {
      question_zh: '當健檢報告顯示甘油三酯偏高、HDL 偏低，但 LDL-C 數值看起來「尚可」時，哪一項指標更能直接反映致動脈粥樣硬化顆粒的總數量？',
      options_zh: [
        '總膽固醇（Total Cholesterol）除以體重',
        'ApoB（載脂蛋白 B）或 non-HDL-C（非高密度脂蛋白膽固醇）',
        '單純看空腹血糖即可'
      ],
      correct_index: 1,
      explanation_zh: '每個致粥狀硬化脂蛋白顆粒（LDL、VLDL、IDL、Lp(a)）表面都恰好帶有一分子的 ApoB-100，因此測量 ApoB 等於直接清點會鑽進血管內皮的顆粒總數。'
    }
  },
  {
    id: 'TREE-BP-01',
    code: 'SKILL-BP1',
    title_zh: '居家 722 血壓法則與白袍高血壓鑑別',
    title_en: 'Home Blood Pressure 722 Protocol & White-Coat Triage',
    branch: 'SLEEP_CIRCADIAN',
    level: 'L1',
    prerequisites: [],
    summary_zh: '掌握台灣高血壓學會與國際指引推薦的「連續 7 天、早晚 2 時段、每次 2 遍取平均」黃金標準。',
    plain_english_analogy_zh: '在醫院量血壓就像老闆站在背後看你打字，緊張心跳快是正常的（白袍效應）；在家早晚安靜坐好量 7 天取平均，才是你血管真正的日常血壓！',
    quiz: {
      question_zh: '根據台灣與國際最新高血壓指引，居家血壓（HBPM）7 天平均值的診斷切點與標準量測時機為何？',
      options_zh: [
        '只要在診間量一次低於 140/90 mmHg 就代表完全沒問題',
        '居家血壓平均值應 < 130/80 mmHg；每日起床後（排尿後、吃藥早餐前）與睡前各量 2 次取平均，連量 7 天',
        '剛跑完步或喝完熱咖啡後立刻站著量最準'
      ],
      correct_index: 1,
      explanation_zh: '居家 722 血壓比單次診間血壓更能預測中風與心肌梗塞風險，診斷與控制目標皆訂為 < 130/80 mmHg。'
    }
  },
  {
    id: 'TREE-STR-01',
    code: 'SKILL-STR1',
    title_zh: '最大肌力儲備與日常相對強度天花板效應',
    title_en: 'Maximal Strength Reserve & Relative Intensity Ceiling',
    branch: 'EXERCISE_PHYSIO',
    level: 'L2',
    prerequisites: ['TREE-M-01'],
    summary_zh: '理解提升最大肌力（1RM）如何直接降低抱小孩、搬重物、爬樓梯的相對費力程度（%1RM），保護關節並延長獨立生活壽命。',
    plain_english_analogy_zh: '如果小貨車極限只能載 20 公斤，搬 15 公斤的米就是 75% 負荷，引擎快燒壞；如果你把自己練成能載 60 公斤的大卡車，同樣 15 公斤只佔 25% 負荷，搬十趟也不喘不傷腰！',
    quiz: {
      question_zh: '為什麼中老年人與久坐族進行漸進式阻力訓練提升「最大肌力」後，連日常爬樓梯與買菜提物的耐力也會大幅進步？',
      options_zh: [
        '因為重訓會讓地心引力變小',
        '當最大肌力分母變大，日常固定重量的「相對強度（%1RM）」大幅下降，減少高閾值快縮肌群過早疲勞與關節代償',
        '因為重訓後完全不需要有氧心肺功能'
      ],
      correct_index: 1,
      explanation_zh: '提升最大肌力能拉高力量天花板，使原本需要動用 80% 力氣的日常動作降為 40% 輕鬆負荷，這正是預防肌少症與失能的核心生理機制。'
    }
  },
  {
    id: 'TREE-EBM-01',
    code: 'SKILL-EBM1',
    title_zh: '實證醫學防身術：相對風險 (RR) vs 絕對風險差 (ARD)',
    title_en: 'Evidence Literacy: Relative vs Absolute Risk Reduction',
    branch: 'WATER',
    level: 'L3',
    prerequisites: [],
    summary_zh: '識破健康新聞與推銷話術常隱藏的「分母魔術」，學會用絕對風險差與需治療人數 (NNT) 做出理性醫療決策。',
    plain_english_analogy_zh: '新聞標題寫「風險暴增 100%」聽起來超恐怖？如果原本 10,000 人裡只有 1 人會生病，暴增 100% 也只是變成 10,000 人裡有 2 人（絕對風險只差 0.01%）。看懂分母，才不會被標題黨嚇到失眠！',
    quiz: {
      question_zh: '某昂貴保健品廣告宣稱「臨床實驗證實能降低 50% 某疾病風險！」，身為具備實證醫學素養的知識者，你第一件該追問的數據是什麼？',
      options_zh: [
        '代言人是哪一位明星',
        '未服用的基準發生率與「絕對風險降低率 (ARR)」是多少（例如是從 20% 降到 10%，還是從 0.02% 降到 0.01%）',
        '包裝盒是不是金色防偽印刷'
      ],
      correct_index: 1,
      explanation_zh: '相對風險（RR）常放大微小差異；唯有同時檢視基準發生率、絕對風險差（ARD）與需治療人數（NNT），才能評估真實臨床效益是否值得投入金錢與承擔副作用。'
    }
  }
];

export const STREET_MYTH_BUSTERS = [
  {
    id: 'MYTH-01',
    myth_zh: '迷思：每天一定要狂灌 3000cc 甚至 4000cc 水才算排毒健康？',
    fact_zh: '真相：人體水合遵循「金髮女孩原則」（剛剛好最好）。強迫灌水會增加腎臟負擔，更可能引起血鈉過低的低血鈉急症！以體重 × 30-35ml 為基準，觀察尿液呈淡檸檬黃即可。',
    influencer_quote_zh: '「把腎臟當濾水器死命操，只會把血裡的鹽分沖光光，腦袋水腫進急診！」',
    verdict: 'BUSTED'
  },
  {
    id: 'MYTH-02',
    myth_zh: '迷思：為了心血管健康，吃水煮餐「滴油不沾」最健康？',
    fact_zh: '真相：長期極端無油會導致膽汁淤積誘發膽結石、荷爾蒙失調、皮膚乾裂，且脂溶性維生素 (A, D, E, K) 無法被吸收。關鍵是用好油（特級初榨橄欖油、芥花油）取代劣質回鍋油！',
    influencer_quote_zh: '「不吃好油，你的細胞膜跟荷爾蒙根本蓋不起來，最後皮膚像乾枯壁紙！」',
    verdict: 'BUSTED'
  },
  {
    id: 'MYTH-03',
    myth_zh: '迷思：睡前喝一杯紅酒可以幫助入眠又抗氧化？',
    fact_zh: '真相：酒精是神經抑制劑，讓你快速「昏迷」而不是「自然生理睡眠」。酒精在體內代謝會瓦解後半夜快速動眼期 (REM)，讓你半夜頻尿、心跳加速、隔天腦袋昏沉！',
    influencer_quote_zh: '「紅酒裡的白藜蘆醇少得可憐，你還沒抗到氧化，肝臟已經被一級致癌物乙醛醃入味了！」',
    verdict: 'BUSTED'
  },
  {
    id: 'MYTH-04',
    myth_zh: '迷思：腰酸背痛只要去給人按一按、推拿一下就會根治？',
    fact_zh: '真相：被動按摩只能暫時放鬆緊繃筋膜 24-48 小時。如果沒有透過主動拉伸緊繃的髖屈肌、鍛鍊沉睡的臀肌與核心，錯誤的受力代償會讓酸痛無止盡復發！',
    influencer_quote_zh: '「被動放鬆治標，主動鍛鍊治本！你不動手叫醒死掉的屁股，神仙按摩也救不了你的腰！」',
    verdict: 'BUSTED'
  },
  {
    id: 'MYTH-05',
    myth_zh: '迷思：焦慮胸悶喘不過氣時，照電影演的拿牛皮紙袋套住口鼻呼吸準沒錯？',
    fact_zh: '真相：這是可能奪命的危險偏方！急診指引已全面禁用。若患者實為心肌梗塞、肺栓塞或氣胸，紙袋重呼吸會迅速引發致命性低氧血症導致心跳停止！正確作法是閉嘴純鼻慢呼吸，劇烈胸痛冒冷汗請立即撥打 119。',
    influencer_quote_zh: '「紙袋呼吸是老電影的致命誤導！萬一是心肌梗塞，拿紙袋套頭等於直接掐斷心臟最後一口氧氣！」',
    verdict: 'BUSTED'
  },
  {
    id: 'MYTH-06',
    myth_zh: '迷思：一天沒走到一萬步，運動就沒效果？',
    fact_zh: '真相：2025 年 Lancet Public Health 整合 16 萬人資料，每天約 7,000 步就與全因死亡降低 47%、失智降低 38% 相關；從 2,000 步走到 4,000 步已有明顯差別。一萬步很好，但不是門檻。',
    influencer_quote_zh: '「一萬步是 1960 年代日本計步器的廣告數字，你的身體從第一千步就開始感謝你！」',
    verdict: 'BUSTED'
  },
  {
    id: 'MYTH-07',
    myth_zh: '迷思：重訓一定要練到力竭、隔天鐵腿才算有練到？',
    fact_zh: '真相：ACSM 2026 年立場聲明指出，每組保留 2–3 下餘力就能得到與力竭相近的增肌效果；肌肉痠痛程度不等於訓練效果。每週 2 次、長期持續才是關鍵。',
    influencer_quote_zh: '「鐵腿不是勳章，是恢復帳單！留兩三下的餘力，你才練得了下一次。」',
    verdict: 'BUSTED'
  },
];
