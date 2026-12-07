import { RunningTopic, MountaineeringTopic, AltitudeProfile, SportInfographicMeta } from '../types';

// ── 1. Running Science Topics (跑步運動科學) ──
export const RUNNING_TOPICS: RunningTopic[] = [
  {
    id: 'RUN-01',
    title_zh: '步頻、步長與落地方式',
    title_en: 'Cadence, step length and foot strike',
    category: 'BIOMECHANICS_CADENCE',
    one_liner_zh: '配速相同時，步頻稍高會縮短單步步長。選擇步頻時，先看自己的配速、舒適度與跑後反應。',
    one_liner_en: 'At the same speed, higher cadence shortens each step. Use your pace, comfort and post-run response to guide any change.',
    evidence_grade: 'B',
    key_principles_zh: [
      '步頻是左右腳合計每分鐘落地的步數，會隨個人、速度、坡度及疲勞變化。',
      '改成前腳掌先落地通常會把部分負荷從膝部轉移到踝部與小腿。習慣且舒服的落地方式可以先維持。',
    ],
    key_principles_en: [
      'Cadence counts all steps taken in one minute. It varies by runner, speed, slope and fatigue.',
      'Switching to a forefoot strike can shift some load from the knee to the ankle and calf. A familiar, comfortable strike is a reasonable starting point.',
    ],
    biomechanical_data_zh: [
      '固定速度的研究中，提高步頻常伴隨步長縮短、膝屈曲峰值與膝伸肌力矩降低。',
      '研究量得的關節負荷與長期受傷風險是兩種不同的結果。',
    ],
    biomechanical_data_en: [
      'At fixed speeds, studies often find shorter steps, lower peak knee flexion and a lower knee extensor moment at higher step rates.',
      'Measured changes in joint loading and long-term injury risk are separate outcomes.',
    ],
    action_protocols_zh: [
      '先在熟悉的輕鬆配速量自然步頻。若想縮短跨步，可在同樣配速試原本步頻加約 5%，短時間交替體驗即可。',
      '保持呼吸和落地放鬆。若新節奏讓小腿繃緊、腳踝痛或跑姿難以維持，回到熟悉的節奏。',
    ],
    action_protocols_en: [
      'Measure your usual step rate at an easy pace. To explore shorter steps, briefly alternate that rate with roughly 5% more steps per minute at the same pace.',
      'Keep your breathing and steps relaxed. Return to your familiar rhythm if the change causes calf tightness, ankle pain or awkward movement.',
    ],
  },
  {
    id: 'RUN-02',
    title_zh: '配速分層與乳酸閾值 (Lactate Thresholds)：LT1、LT2 與馬拉松配速',
    title_en: 'Pacing Spectrum & Lactate Thresholds: Demystifying LT1, LT2 and Marathon Pace',
    category: 'PACING_LACTATE',
    one_liner_zh: '真正的耐力不是忍受痛苦，而是精準將配速錨定在乳酸生成與清除的平衡邊界。',
    one_liner_en: 'Endurance mastery is not suffering tolerance, but precise pacing along the clearance equilibrium curve.',
    evidence_grade: 'A',
    key_principles_zh: [
      '第一乳酸轉折點 (LT1 / Aerobic Threshold, ~2.0 mmol/L)：Zone 2 上緣，脂肪酸氧化速率最高點 (FatMax)，全馬完賽之配速生理天花板。',
      '第二乳酸轉折點 (LT2 / Anaerobic Threshold / OBLA, ~4.0 mmol/L)：無氧酵解急速上升、氫離子 (H+) 累積速度超越骨骼肌清除速度的臨界點，大約為半馬至 1 萬公尺配速。',
      '最大攝氧量配速 (vVO2 max)：心輸出量與肺換氣達極限之 3–5 公里配速，專門用於 400m–1000m 間歇訓練擴大有氧天花板。',
    ],
    key_principles_en: [
      'Lactate Threshold 1 (LT1 / ~2.0 mmol/L): Top of Zone 2; FatMax oxidation peak; the physiological ceiling for sub-3:30 marathon pacing.',
      'Lactate Threshold 2 (LT2 / OBLA / ~4.0 mmol/L): Inflection point where H+ buffering is overwhelmed; corresponds to 10K/half-marathon threshold velocity.',
      'Velocity at VO2 max (vVO2 max): Maximal aerobic velocity sustained for 6-8 minutes; targeted in 400m-1000m track intervals.',
    ],
    biomechanical_data_zh: [
      '全馬配速 (Marathon Pace)：約為 LT1 附近心率 (約 75–82% HRmax)。',
      '乳酸門檻跑 (Tempo Run)：精確維持在 LT2 邊緣 (約 85–88% HRmax)，單次持續 20–30 分鐘，能大幅增生單羧酸轉運蛋白 (MCT1/4)。',
      '肌醣原消耗速率：超過 LT2 後，醣原消耗速度呈指數型上升 300–400%，引發提早 30 公里「撞牆 (Hitting the Wall)」。',
    ],
    biomechanical_data_en: [
      'Marathon Pace (MP): Anchored tightly near LT1 inflection (~75-82% HRmax).',
      'Tempo / Threshold Runs: Sustained for 20-30 min right at LT2 (~85-88% HRmax) to upregulate MCT1/4 lactate shuttles.',
      'Glycogen depletion kinetics: Crossing LT2 accelerates glycogen burnout by 300-400%, precipitating the dreaded 30km wall.',
    ],
    action_protocols_zh: [
      '80/20 極化訓練法則 (Polarized Training)：每週跑量 80% 嚴格壓在 LT1 以下（輕鬆 Zone 2 對話跑），僅 20% 分配於 LT2 節奏跑或 Zone 5 間歇。',
      '談話測試配速校準：長距離慢跑 (LSD) 必須能邊跑邊說完整長句；若只能說單字即代表已超速越界進入 Zone 3。',
      '心率飄移檢測 (Cardiac Drift)：在恆定配速下持續跑 60 分鐘，後半段心率上升若超過 5%，反映有氧底子不足或脫水。',
    ],
    action_protocols_en: [
      '80/20 Polarized distribution: 80% of weekly mileage strictly below LT1 (Zone 2 easy conversational), 20% high intensity.',
      'Talk-test calibration: LSD runs must allow complete multi-sentence conversations; gaspiness means unintentional Zone 3 leakage.',
      'Cardiac drift test: If heart rate rises >5% during a constant-pace 60-min flat run, it indicates insufficient aerobic base or dehydration.',
    ],
  },
  {
    id: 'RUN-03',
    title_zh: '跑步經濟性 (Running Economy, RE)：決定長跑勝負的真正關鍵',
    title_en: 'Running Economy: The Decisive Metric of Distance Performance',
    category: 'RUNNING_ECONOMY',
    one_liner_zh: '同樣的 VO2 max 引擎，跑步經濟性高者就像超低風阻賽車，每公里消耗的氧氣與能量少 15%。',
    one_liner_en: 'With equal VO2 max, superior running economy burns 15% less oxygen and glycogen per kilometer.',
    evidence_grade: 'A',
    key_principles_zh: [
      '跑步經濟性 (RE) 定義為在特定次極限配速下，每公斤體重每公里所消耗的攝氧量 (mL/kg/km)。',
      '東非肯亞跑者相較於歐美跑者，其 VO2 max 往往相仿，但憑藉極細的小腿遠端質量（減少擺動慣性力矩 8%）與極強的跟腱剛性，RE 顯著領先 10–15%。',
      '大重量下肢阻力訓練（大於 80% 1RM 深蹲、六角槓硬舉）不會使跑者肌肉笨重，反而大幅提升肌腱剛性 (Tendon Stiffness) 與神經徵召效率。',
    ],
    key_principles_en: [
      'Running economy is quantified as the steady-state oxygen uptake per kilogram body mass per kilometer (mL/kg/km).',
      'Kenyan distance runners often match elite Caucasians in VO2 max, but achieve superior RE due to slim distal limb mass and exceptional Achilles stiffness.',
      'Heavy resistance training (>80% 1RM squats, trap-bar deadlifts) builds tendon stiffness and neuromuscular rate of force development (RFD) without hypertrophy penalty.',
    ],
    biomechanical_data_zh: [
      '擺動肢體慣性：小腿與跑鞋每增加 100g 質量，跑步有氧耗能增加約 1.0%。',
      '垂直振幅 (VO)：頂尖馬拉松選手通常控制在 5.5–7.5 cm，過高（>9 cm）代表過多能量浪費在向上跳躍。',
      '碳板跑鞋機制：剛性弧形碳纖維板配合超臨界發泡中底 (PEBA)，藉由減少第一蹠趾關節彎曲能量損耗，提升 RE 約 2.5–4.0%。',
    ],
    biomechanical_data_en: [
      'Distal mass penalty: Adding 100g to footwear increases aerobic metabolic cost by ~1.0%.',
      'Vertical oscillation: Elite marathoners maintain 5.5-7.5 cm; >9 cm indicates wasteful vertical kinetic leakage.',
      'Super shoes physics: Curved carbon-fiber plates paired with resilient PEBA foams reduce metatarsophalangeal joint work, boosting RE by 2.5-4.0%.',
    ],
    action_protocols_zh: [
      '每週 1–2 次肌力強化：進行 3–5 組 4–6 下之大重量深蹲或單腳羅馬尼亞硬舉 (Single-leg RDL)。',
      '增強式跳躍 (Plyometrics)：每週加入雙腳/單腳箱上跳下落地回彈 (Drop Jumps)、跳繩 500 下，活化跟腱彈性儲能。',
      '斜坡衝刺跑 (Hill Sprints)：每週進行 4–6 組 10 秒全速上坡衝刺（坡度 8–10%），能在極低關節衝擊下強化臀肌後蹬推進力。',
    ],
    action_protocols_en: [
      'Heavy resistance: 1-2 sessions weekly of 3-5 sets x 4-6 reps heavy squats or single-leg Romanian deadlifts.',
      'Plyometric drills: Drop jumps, bounding, and 500 reps jump rope to condition the fascial spring apparatus.',
      'Short hill sprints: 4-6 bouts of 10-second maximal sprints up an 8-10% gradient to recruit high-threshold motor units with minimal joint shock.',
    ],
  },
  {
    id: 'RUN-04',
    title_zh: '馬拉松雙通道碳水與電解質補給：SGLT1 與 GLUT5 腸道吸收生理學',
    title_en: 'Marathon Fueling & Hydration: SGLT1 and GLUT5 Dual-Transporter Gut Science',
    category: 'NUTRITION_HYDRATION',
    one_liner_zh: '單純補充葡萄糖每小時吸收上限僅 60g；混入果糖可將腸道吸收極限推升至 90g/hr 且不抽筋。',
    one_liner_en: 'Glucose saturation caps at 60g/hr; adding fructose via GLUT5 pushes fueling capacity to 90g/hr without GI distress.',
    evidence_grade: 'A',
    key_principles_zh: [
      '人體小腸上皮細胞對葡萄糖依賴鈉-葡萄糖協同轉運蛋白 1 (SGLT1)，在 60g/小時處達到飽和。若過量攝取單一葡萄糖，滯留腸道易引發高滲透壓腹瀉。',
      '果糖使用獨立的促進性轉運蛋白 GLUT5 吸收。採用「葡萄糖 : 果糖 = 2:1」或新一代「1:0.8」比例，雙通道同步運轉，每小時可吸收 90–100g 碳水化合物！',
      '運動相關低血鈉症 (EAH)：過量飲用純水而無補鈉，導致血鈉稀釋降至 <135 mmol/L，易引發腦水腫昏迷猝死！馬拉松不可盲目狂灌純水。',
    ],
    key_principles_en: [
      'Intestinal SGLT1 glucose transporters saturate at ~60g/hr. Excess unabsorbed single-source glucose draws luminal water, triggering osmotic distress.',
      'Fructose utilizes the independent GLUT5 transporter. A 2:1 or 1:0.8 glucose-to-fructose ratio unleashes dual-pathway absorption up to 90-100g/hr.',
      'Exercise-Associated Hyponatremia (EAH): Over-ingesting plain water without sodium dilutes serum Na+ (<135 mmol/L), risking cerebral edema and death.',
    ],
    biomechanical_data_zh: [
      '全馬能量赤字：全馬消耗約 2,500–3,200 kcal；人體肝醣+肌醣原儲量僅約 1,800–2,000 kcal，賽中必須主動補給 600–1,000 kcal 碳水。',
      '出汗率 (Sweat Rate)：跑步每小時出汗約 600–1,200 mL；每公升汗液流失鈉離子 500–1,200 mg。',
      '水合率目標：每小時補水 400–800 mL，體重流失控制在賽前體重的 1.5–2.0% 最佳區間。',
    ],
    biomechanical_data_en: [
      'Marathon caloric deficit: Expenditure is 2,500-3,200 kcal vs endogenous glycogen stores of 1,800-2,000 kcal, requiring in-race fueling.',
      'Sweat electrolyte losses: Average sweating rates span 600-1,200 mL/hr, shedding 500-1,200 mg sodium per liter.',
      'Hydration volume target: 400-800 mL/hr fluid intake, maintaining net body weight loss strictly within 1.5-2.0%.',
    ],
    action_protocols_zh: [
      '能量膠定時補給課表：起跑前 15 分鐘 1 包（約 25g 碳水）；起跑後每 30–40 分鐘固定吞服 1 包，搭配 100–150 mL 白開水沖散滲透壓。',
      '腸胃適應訓練 (Gut Training)：比賽前 6–8 週之長距離練習 (LSD)，就必須模擬賽事劑量（每小時 60g+ 能量膠），誘導腸道上調 SGLT1 表現量。',
      '高溫鹽錠防護：氣溫超過 22°C 或重度鹽霜出汗者，每小時補充 300–500 mg 鈉離子鹽錠。',
    ],
    action_protocols_en: [
      'Gel intake protocol: 1 gel (25g carbs) 15 min pre-start; then 1 gel every 30-40 min during the race with 100-150 mL plain water.',
      'Gut training: Practice race-day carb loads (60-90g/hr) during long training runs 6-8 weeks out to induce SGLT1 upregulation.',
      'Sodium electrolyte capsules: In ambient temps >22°C, consume 300-500 mg supplemental sodium per hour.',
    ],
  },
  {
    id: 'RUN-05',
    title_zh: '跑者膝、膝外側痛與跟腱病變',
    title_en: 'Runner’s knee, lateral knee pain and Achilles tendinopathy',
    category: 'INJURY_PREVENTION',
    one_liner_zh: '先了解痛點的位置、近期負荷變化和隔天反應，再決定如何調整訓練。',
    one_liner_en: 'Use the pain location, recent changes in load and next-day response to guide training adjustments.',
    evidence_grade: 'B',
    key_principles_zh: [
      '髕股疼痛常在髕骨周圍或後方出現。膝外側則可能與髂脛束等多種結構有關，需綜合症狀與動作評估。',
      '跟腱病變可出現在中段或靠近腳跟骨的附著點，適合的提踵幅度和負荷可能不同。',
    ],
    key_principles_en: [
      'Patellofemoral pain commonly occurs around or behind the kneecap. Pain at the outer knee has several possible causes, including the iliotibial band.',
      'Achilles symptoms can occur in the middle of the tendon or at its heel insertion. The appropriate range and load can differ.',
    ],
    biomechanical_data_zh: [
      '平地跑、坡跑、速度課表與跳躍的負荷不同，可以分開記錄、分開調整。',
      '臨床指引建議以可耐受的肌腱負荷訓練作為中段跟腱病變的一線處理，並依症狀與功能調整。',
    ],
    biomechanical_data_en: [
      'Flat running, hills, speed work and jumping place different demands on the legs. Track and adjust them separately.',
      'Clinical guidelines recommend tolerated tendon-loading exercise as first-line treatment for midportion Achilles tendinopathy, adjusted to symptoms and function.',
    ],
    action_protocols_zh: [
      '無明顯症狀時，可從扶穩半蹲、低階登階和平地提踵開始，依控制能力逐步增加負荷。',
      '疼痛反覆、影響走路或伴隨晨間僵硬時，先降低誘發症狀的負荷，並請專業人員評估。',
    ],
    action_protocols_en: [
      'When symptom-free, start with supported partial squats, low step-ups and floor-level heel raises. Progress as control improves.',
      'Reduce the triggering load and seek assessment for recurrent pain, pain that affects walking or pain accompanied by morning stiffness.',
    ],
  },

  // ── v4.0 (2026) additions ──
  {
    id: 'RUN-06',
    title_zh: '跑步會傷膝蓋嗎？休閒跑者的關節真相',
    title_en: 'Does Running Wreck Your Knees? What the Data Say for Recreational Runners',
    category: 'INJURY_PREVENTION',
    one_liner_zh: '休閒跑者的膝關節炎比例反而低於久坐者；每天跑 5–10 分鐘就與較低死亡風險相關。',
    one_liner_en: 'Recreational runners have lower knee osteoarthritis rates than sedentary people; even 5–10 min/day is linked to lower mortality.',
    evidence_grade: 'B',
    key_principles_zh: [
      '統合分析顯示：休閒跑者髖膝關節炎盛行率約 3.5%，久坐者約 10.2%，高強度職業或競技跑者約 13.3%——適量跑步並不傷膝。',
      '軟骨沒有血管，依靠規律的擠壓與放鬆從滑液獲得養分；適度負重反而有助軟骨健康。',
      '大型世代研究發現，跑步者全因死亡風險約低 30%、心血管死亡約低 45%，每天 5–10 分鐘慢跑就已看得到好處。',
    ],
    key_principles_en: [
      'Meta-analysis: hip/knee OA prevalence ~3.5% in recreational runners vs ~10.2% in sedentary controls and ~13.3% in elite runners.',
      'Avascular cartilage is nourished by cyclic loading that pumps synovial fluid; moderate loading supports cartilage health.',
      'Large cohorts show ~30% lower all-cause and ~45% lower cardiovascular mortality in runners, even at 5–10 min/day.',
    ],
    biomechanical_data_zh: [
      '同一速度下調整步頻可能改變部分膝部負荷指標，實際感受和組織反應仍須個別觀察。',
      '影像研究顯示長跑後膝蓋軟骨會暫時變薄，數小時內恢復，屬於正常的適應性負荷。',
    ],
    biomechanical_data_en: [
      'Cadence changes at a fixed pace can alter some measures of knee loading. Individual comfort and tissue response still matter.',
      'Imaging shows knee cartilage thins temporarily after a run and recovers within hours — a normal adaptive load.',
    ],
    action_protocols_zh: [
      '從走跑交替開始，待當天與隔天恢復穩定，再逐項增加時間、速度或坡度。',
      '每週 2 次下肢與臀部肌力訓練，是降低跑者膝與髂脛束症候群最有效的方法之一。',
      '已有膝關節炎者可在疼痛可接受（0–10 分中 ≤3–4 分、隔天不加劇）的範圍內活動，並與物理治療師討論。',
    ],
    action_protocols_en: [
      'Start with run–walk intervals. Once recovery is consistent that day and the next, adjust duration, speed or hills one at a time.',
      'Two weekly sessions of hip and leg strength work are among the best defences against runner’s knee and ITB syndrome.',
      'With existing knee OA, stay within acceptable pain (≤3–4/10, not worse next day) and consult a physiotherapist.',
    ],
  },
];

// ── 2. Altitude Environmental Profiles (高海拔環境數據庫) ──
export const ALTITUDE_PROFILES: AltitudeProfile[] = [
  {
    altitude_m: 0,
    landmark_zh: '海平面 (基線基準)',
    landmark_en: 'Sea Level (Baseline)',
    barometric_pressure_kpa: 101.3,
    effective_oxygen_pct: 100,
    ams_risk_level: 'MINIMAL',
    physiological_response_zh: '動脈血氧飽和度 (SpO2) 98–99%，生理無缺氧壓力。',
    physiological_response_en: 'Arterial SpO2 98-99%; zero hypoxic stress.',
  },
  {
    altitude_m: 2000,
    landmark_zh: '阿里山 / 太平山 (~2,200m)',
    landmark_en: 'Alishan / Mid-Altitude Foothills (~2,200m)',
    barometric_pressure_kpa: 79.5,
    effective_oxygen_pct: 78,
    ams_risk_level: 'MINIMAL',
    physiological_response_zh: '心跳與通氣量輕微代償性上升，極少數敏感族群可能出現輕微頭痛。',
    physiological_response_en: 'Subtle compensatory rise in resting heart rate; minimal AMS incidence.',
  },
  {
    altitude_m: 3000,
    landmark_zh: '合歡山武嶺 / 排雲山莊 (~3,275m–3,402m)',
    landmark_en: 'Hehuanshan Wuling / Paiyun Lodge (~3,402m)',
    barometric_pressure_kpa: 70.1,
    effective_oxygen_pct: 69,
    ams_risk_level: 'MODERATE',
    physiological_response_zh: '【高山症警戒線】：大氣壓僅剩海平面 70%！過度通氣引發呼吸性鹼中毒；AMS 發生率約 25–35%；需高度警惕高山反應。',
    physiological_response_en: '【AMS Threshold】: Atmospheric pressure at 70% of sea level. Hyperventilation-induced respiratory alkalosis; 25-35% AMS risk.',
  },
  {
    altitude_m: 3952,
    landmark_zh: '玉山主峰 / 富士山頂 (~3,776m–3,952m)',
    landmark_en: 'Yushan Main Peak / Mt. Fuji Summit (~3,952m)',
    barometric_pressure_kpa: 62.4,
    effective_oxygen_pct: 61,
    ams_risk_level: 'HIGH',
    physiological_response_zh: '有效氧分壓僅剩 61%，夜間睡眠常見「陳-施氏呼吸 (Cheyne-Stokes)」反覆窒息驚醒；SpO2 跌至 80–85%。',
    physiological_response_en: 'Effective oxygen at 61%. Cheyne-Stokes periodic breathing disrupts nocturnal sleep; SpO2 drops to 80-85%.',
  },
  {
    altitude_m: 5364,
    landmark_zh: '喜馬拉雅聖母峰大本營 (EBC, ~5,364m)',
    landmark_en: 'Everest Base Camp (EBC, ~5,364m)',
    barometric_pressure_kpa: 52.6,
    effective_oxygen_pct: 52,
    ams_risk_level: 'EXTREME',
    physiological_response_zh: '氣壓僅海平面一半！重度低氧血症，若無完整高度適應 (Acclimatization) 易誘發致死性肺水腫 (HAPE) 或腦水腫 (HACE)。',
    physiological_response_en: 'Barometric pressure halved. Extreme hypoxemia; failure to acclimatize triggers lethal HAPE or HACE.',
  },
];

// ── 3. Mountaineering & High-Altitude Science Topics (登山運動科學) ──
export const MOUNTAINEERING_TOPICS: MountaineeringTopic[] = [
  {
    id: 'MNT-01',
    title_zh: '高海拔低氧生理學：大氣壓指數暴跌與呼吸性鹼中毒代償',
    title_en: 'High-Altitude Hypoxia: Barometric Exponential Drop & Alkalosis Compensation',
    category: 'HYPOXIA_PHYSIOLOGY',
    one_liner_zh: '高山上的空氣中氧氣比例依然是 20.9%，缺氧不是氧氣變少，而是大氣壓力把氧氣推進肺泡的力道腰斬！',
    one_liner_en: 'Atmospheric oxygen stays at 20.9% at altitude; hypoxia is caused by slashed atmospheric pushing pressure.',
    evidence_grade: 'A',
    pathophysiology_zh: [
      '海平面大氣壓約 101.3 kPa (760 mmHg)，在海拔 3,000m 降至約 70 kPa，在 5,500m 僅剩約 50 kPa（腰斬）。吸入氧分壓 (PiO2) 依比例驟減。',
      '頸動脈體 (Carotid Body) 化學受器感知血液氧分壓下降，立即激發「低氧換氣反應 (HVR)」，強迫肺部過度通氣 (Hyperventilation)。',
      '過度呼吸排出大量二氧化碳 (CO2)，使動脈血二氧化碳分壓 (PaCO2) 驟降，血液 pH 值上升（>7.45）形成「急性呼吸性鹼中毒」。',
      '血液鹼化會回饋抑制腦幹呼吸中樞，造成夜間睡眠中反覆出現呼吸暫停又喘氣驚醒的「陳-施氏呼吸 (Periodic Breathing)」。',
    ],
    pathophysiology_en: [
      'Sea-level atmospheric pressure is 101.3 kPa (760 mmHg), dropping to ~70 kPa at 3,000m and ~50 kPa at 5,500m; inspired oxygen (PiO2) collapses proportionally.',
      'Peripheral carotid chemoreceptors detect low PaO2, initiating the Hypoxic Ventilatory Response (HVR) and driving systemic hyperventilation.',
      'Rapid hyperventilation blows off large volumes of CO2, driving PaCO2 down and elevating arterial pH (>7.45), creating acute respiratory alkalosis.',
      'Blood alkalosis exerts negative feedback on the medullary respiratory center, provoking Cheyne-Stokes periodic breathing and frequent sleep arousals.',
    ],
    clinical_criteria_zh: [
      '腎臟生理代償機制：腎臟需歷時 48–72 小時主動由尿液排出重碳酸鹽離子 (HCO3-)，透過「微利尿」降低鹼度，使血液 pH 恢復正常。',
      '紅血球生成素 (EPO) 激增：抵達高海拔數小時內腎臟即釋放大量 EPO，但紅血球新生需 2–3 週方能顯著增加血液攜氧量。',
    ],
    clinical_criteria_en: [
      'Renal compensation timeline: The kidneys require 48-72 hours to excrete bicarbonate (HCO3-) via altitude diuresis, normalizing blood pH.',
      'Erythropoietin (EPO) surge: Renal cells secrete EPO within hours, but reticulocyte maturation requires 2-3 weeks to expand red cell mass.',
    ],
    survival_protocols_zh: [
      '階梯式高度適應鐵律 (Climb High, Sleep Low)：超過 3,000m 後，每日上升就寢高度不宜超過 300–500m，且每上升 1,000m 需安排休息日停頓適應。',
      '刻意深沉腹式呼吸：登山行進間維持「深吸深吐」節奏，避免淺快呼吸造成的無效死腔通氣。',
      '入睡前 SpO2 監測：便攜指夾式血氧計隨行，3,000m 以上安靜血氧若低於 70% 伴隨氣喘，需警惕嚴重缺氧。',
    ],
    survival_protocols_en: [
      'Climb High, Sleep Low rule: Above 3,000m, limit sleeping altitude gains to 300-500m per day, scheduling a rest day every 1,000m gain.',
      'Pursed-lip diaphragmatic breathing: Focus on deliberate, deep tidal volumes to minimize dead space ventilation.',
      'Nocturnal SpO2 surveillance: Monitor pulse oximetry; resting SpO2 <70% at 3,000m with dyspnea is an alert for severe hypoxemia.',
    ],
  },
  {
    id: 'MNT-02',
    title_zh: '急性高山病 (AMS)、高海拔肺水腫 (HAPE) 與腦水腫 (HACE)：辨識生死界線',
    title_en: 'AMS, HAPE, and HACE: Distinguishing the Life-or-Death Altitude Emergencies',
    category: 'AMS_HAPE_HACE',
    one_liner_zh: '頭痛嘔吐是警告 (AMS)；若出現走路不穩 (HACE) 或靜止粉紅痰喘息 (HAPE)，唯一解藥就是立刻下撤！',
    one_liner_en: 'Headache is a warning (AMS); ataxia (HACE) or resting pink frothy dyspnea (HAPE) mandates immediate descent.',
    evidence_grade: 'A',
    pathophysiology_zh: [
      '急性高山病 (AMS)：毛細血管低氧性微血管擴張與微水腫，表現為前額雙側跳動性頭痛，常伴隨食慾不振、噁心、疲倦失眠。',
      '高海拔肺水腫 (HAPE - 登山頭號致命殺手)：缺氧引發肺血管強烈且不均勻的痙攣性收縮 (HPV)，肺動脈壓飆升 (>35-40 mmHg)，破壞肺毛細血管屏障，高壓漏出液淹沒肺泡！',
      '高海拔腦水腫 (HACE - 最凶險急症)：嚴重低氧破壞血腦屏障 (BBB) 緊密連接，血管源性腦水腫壓迫中樞，引發顱內高壓與腦幹疝脫！',
    ],
    pathophysiology_en: [
      'Acute Mountain Sickness (AMS): Hypoxia-induced cerebral vasodilation causing throbbing frontal headaches, nausea, fatigue, and insomnia.',
      'High-Altitude Pulmonary Edema (HAPE - #1 Altitude Killer): Hypoxic pulmonary vasoconstriction (HPV) spikes pulmonary artery pressures (>35 mmHg), causing stress failure of alveolar capillaries and flooding lungs.',
      'High-Altitude Cerebral Edema (HACE): Blood-brain barrier breakdown causes vasogenic cerebral edema, leading to intracranial hypertension and fatal brain herniation.',
    ],
    clinical_criteria_zh: [
      '國際路易斯湖評分 (Lake Louise Score, LLS)：頭痛（必備）＋ 腸胃症狀、疲勞虛弱、頭暈目眩、失眠四項，總分 ≥3 分即可確診 AMS。',
      'HAPE 早期紅旗：非運動狀態下（坐著休息）依然呼吸急促困難、劇烈乾咳轉為咳出粉紅色泡沫痰、雙肺聽診濕囉音 (Crackles)。',
      'HACE 標誌性神經徵象：共濟失調 (Ataxia，閉眼走直線無法走成一線橫倒傾斜)、嗜睡、個性改變、譫妄、昏迷。',
    ],
    clinical_criteria_en: [
      'Lake Louise Score (LLS): Headache (mandatory) + GI upset, fatigue, dizziness, insomnia; score >=3 confirms AMS.',
      'HAPE early red flags: Dyspnea at rest, progressive persistent dry cough advancing to pink frothy sputum, bilateral basilar crackles.',
      'HACE pathognomonic sign: Truncal ataxia (inability to tandem gait walk a straight line), somnolence, confusion, coma.',
    ],
    survival_protocols_zh: [
      '【高山三大黃金安全鐵律】：',
      '1. 任何在高海拔出現的身體不適，在未證實其他原因前，一律視為高山症！',
      '2. 出現高山症症狀者，絕對不可再往上攀登！',
      '3. 症狀惡化或出現 HAPE/HACE 徵兆（如步態不穩、休息時呼吸困難），絕對不可等待，必須「立刻下撤 (Descent)」至少 500–1,000 公尺！下撤是唯一能逆轉病情的終極神藥。',
    ],
    survival_protocols_en: [
      '【Three Golden Mountain Rules】:',
      '1. Any illness at high altitude is altitude illness until proven otherwise!',
      '2. Never ascend with active symptoms of altitude illness!',
      '3. If symptoms worsen or if ataxia/resting dyspnea appear, descend immediately (>500-1000m). Descent is the definitive life-saving cure.',
    ],
  },
  {
    id: 'MNT-03',
    title_zh: '高海拔醫學預防用藥機轉：丹木斯 (Diamox)、威而鋼與類固醇',
    title_en: 'High-Altitude Pharmacotherapy: Diamox, Sildenafil, and Dexamethasone Mechanisms',
    category: 'PREVENTIVE_MEDS',
    one_liner_zh: '丹木斯強制腎臟排鹼催促呼吸適應；威而鋼放鬆肺動脈防肺水腫；類固醇救命拆除腦水腫引信。',
    one_liner_en: 'Diamox forces renal bicarbonate loss to stimulate breathing; sildenafil lowers pulmonary pressure; dexamethasone rescues cerebral edema.',
    evidence_grade: 'A',
    pathophysiology_zh: [
      '乙醯偶氮胺 (Acetazolamide / 丹木斯 Diamox)：可逆性抑制腎近曲小管碳酸酐酶 (Carbonic Anhydrase)，阻斷 HCO3- 再吸收，使尿液排出碳酸氫鹽。製造溫和的「代謝性酸中毒」，強力刺激腦幹呼吸中樞，在夜間深睡中維持持續換氣，消除週期性缺氧暫停！',
      '威而鋼 (Sildenafil) / 犀利士 (Tadalafil)：第五型磷酸二酯酶 (PDE-5) 抑制劑。阻斷 cGMP 水解，促進一氧化氮 (NO) 媒介的血管舒張，高度特異性降低肺血管阻力與肺動脈收縮壓，阻斷 HAPE 發生。',
      '地塞米松 (Dexamethasone)：超強效糖皮質類固醇。抑制發炎細胞因子、下調血管內皮生長因子 (VEGF)、緊密修復血腦屏障內皮間隙，是治療 HACE 唯一口服救命特效藥。',
    ],
    pathophysiology_en: [
      'Acetazolamide (Diamox): Carbonic anhydrase inhibitor forcing renal HCO3- excretion, inducing mild metabolic acidosis that drives nocturnal central ventilation.',
      'Sildenafil / Tadalafil: Selective PDE-5 inhibitors preserving cGMP-mediated NO vasodilation, selectively decompressing pulmonary artery hypertension to prevent HAPE.',
      'Dexamethasone: Potent synthetic glucocorticoid that stabilizes the blood-brain barrier and downregulates VEGF, the first-line oral pharmaceutical rescue for HACE.',
    ],
    clinical_criteria_zh: [
      '丹木斯劑量處方：預防 AMS 建議劑量為每日兩次、每次 125 mg，於上升至 2,800m 前 24 小時開始服用，維持至抵達最高點後 48 小時。',
      '磺胺過敏禁忌：丹木斯為磺胺類衍生物，對磺胺抗生素 (Sulfonamides) 嚴重過敏者禁用！',
      '常見正常良性副作用：肢體末梢（手指尖、腳趾、嘴唇周圍）出現明顯麻刺感 (Paresthesia)；碳酸飲料口感變苦（碳酸水解受阻）。',
    ],
    clinical_criteria_en: [
      'Acetazolamide prophylactic dosing: 125 mg orally twice daily, initiated 24 hours prior to ascending past 2,800m and continuing 48 hrs post-peak.',
      'Sulfa allergy caution: Acetazolamide is a sulfonamide derivative; contraindicated in severe anaphylactic sulfa allergies.',
      'Benign expected side effects: Acroparesthesia (tingling in fingers/toes/perioral zone) and altered taste of carbonated beverages.',
    ],
    survival_protocols_zh: [
      '藥物不能取代高度適應：服用丹木斯絕非獲得「高山免疫無敵神功」，依然必須遵循高度上升速度限制。',
      '高山肺水腫 (HAPE) 現場處置：若無法立刻下撤，立即使用攜帶式高壓氧艙 (Gamow Bag) 並給予高流量氧氣 (4–6 L/min)，併服 Nifedipine 20mg 緩釋錠或 Sildenafil 50mg。',
      '高山腦水腫 (HACE) 緊急處置：立即給予 Dexamethasone 初劑量 8mg 口服或肌肉注射，隨後每 6 小時 4mg，同時不惜代價火速組織擔架負載下撤。',
    ],
    survival_protocols_en: [
      'Drugs do not substitute for acclimatization: Prophylactics are not armor against reckless rapid elevation gains.',
      'HAPE emergency protocol: Immediate Gamow bag portable hyperbaric chamber + high-flow oxygen (4-6 L/min) + Nifedipine SR 20mg or Sildenafil 50mg.',
      'HACE emergency protocol: Dexamethasone 8mg stat (oral/IM), followed by 4mg every 6 hours, while executing immediate emergency evacuation descent.',
    ],
  },
  {
    id: 'MNT-04',
    title_zh: '重裝負重與下坡生物力學：雙登山杖如何卸除膝關節 20% 衝擊',
    title_en: 'Load Carriage & Downhill Biomechanics: How Dual Trekking Poles Offload 20% Knee Strain',
    category: 'LOAD_BIOMECHANICS',
    one_liner_zh: '上山考驗心肺，下山毀損膝蓋。雙登山杖將下坡 15–20% 的離心衝擊轉移至上半身大肌群。',
    one_liner_en: 'Ascent tests cardiorespiratory capacity; descent destroys knees. Dual poles transfer 20% impact to the upper girdle.',
    evidence_grade: 'A',
    pathophysiology_zh: [
      '下坡每走一步，膝關節承受體重加背包總重量的 3–5 倍衝擊力，骨骼肌主要處於破壞性最強的「離心收縮 (Eccentric Contraction)」。',
      '股四頭肌離心收縮制動會造成肌纖維微創撕裂，是引發登山隔日遲發性肌肉痠痛 (DOMS) 與下坡膝蓋發軟顫抖的元兇。',
      '生物力學肌電圖 (EMG) 證實：正確使用雙登山杖（而非單杖），能將每步地面反作用力 (GRF) 轉移 15–20% 至背闊肌、胸大肌與三頭肌，大幅減輕半月板磨損。',
    ],
    pathophysiology_en: [
      'Every downhill step imposes a compressive load of 3-5x total body plus pack mass onto patellofemoral and tibiofemoral joints under eccentric strain.',
      'Eccentric quadriceps deceleration triggers microstructural z-disc disruption, the primary cause of downhill knee tremor and debilitating DOMS.',
      'Biomechanical electromyography proves dual trekking poles redistribute 15-20% of vertical ground impact into latissimus dorsi, pectorals, and triceps.',
    ],
    clinical_criteria_zh: [
      '背包負重安全上限：一般成人多日重裝負重嚴格不可超過體重的 25%–30%（例如 60kg 跑者負重極限約 15–18kg）。',
      '重心配置法則：重物（帳篷、水袋、爐具）應置於背包內部貼近脊椎上部（約肩胛骨高度），避免重心向後拉扯引發骨盆過度前傾與腰部勞損。',
      '單杖 vs 雙杖：單杖會造成身體重心單側不對稱傾斜，使對側髖關節承受異常剪切力；雙杖方能維持對稱步態。',
    ],
    clinical_criteria_en: [
      'Carrying threshold: Multi-day load carriage should strictly never exceed 25-30% of body mass (e.g. 15-18kg for a 60kg hiker).',
      'Center of mass packing: Heaviest dense gear (tent, water, cookware) must be packed close to the spine between shoulder blades.',
      'Single vs dual poles: A single pole forces asymmetrical trunk lateral flexion and uneven contralateral joint loading; dual poles maintain bilateral symmetry.',
    ],
    survival_protocols_zh: [
      '下坡雙杖長度微調：下坡時將登山杖長度延長 5–10 cm，確保杖尖先於腳掌著地支撐分擔煞車重量。',
      '腕帶正確穿法：手由腕帶下方穿入，手掌向下握住手柄連同腕帶，利用手腕下壓腕帶來承載體重，而非死命用手指捏握握把導致小臂抽筋。',
      '下坡步態技巧：微屈膝關節（保持彈性彈簧膝，嚴禁膝關節完全鎖死伸直打直踩地），步幅縮小、步頻加快。',
    ],
    survival_protocols_en: [
      'Downhill pole elongation: Extend pole shaft length by 5-10 cm downhill so pole tips strike prior to foot landing.',
      'Strap loading technique: Insert hand upward through the loop and grasp downward, allowing the wrist strap to bear body weight rather than gripping tightly.',
      'Soft-knee downhill gait: Maintain slight knee flexion (spring knees; avoid terminal knee extension lockouts), shortening stride length and increasing step frequency.',
    ],
  },
  {
    id: 'MNT-05',
    title_zh: '高山失溫症 (Hypothermia) 生理階梯與極端環境能量水合防線',
    title_en: 'Mountain Hypothermia Cascade & Extreme Alpine Energy-Hydration Defenses',
    category: 'HYPOTHERMIA_ENERGETICS',
    one_liner_zh: '風寒效應能讓 10°C 感覺像 -2°C；核心體溫跌破 32°C 時發抖會完全停止，並出現致命的「反常脫衣」。',
    one_liner_en: 'Windchill turns 10°C into -2°C; core temp <32°C halts shivering and triggers lethal paradoxical undressing.',
    evidence_grade: 'A',
    pathophysiology_zh: [
      '核心體溫下降生理階梯：',
      '• 輕度失溫 (35–32°C)：中樞激發最大戰慄發抖 (Violent Shivering) 產熱、四肢周邊血管劇烈收縮（引發冷利尿 Cold Diuresis）、說話含糊笨拙。',
      '• 中度失溫 (32–28°C)：肌肉戰慄發抖「完全停止」（體內肌醣原耗盡）、意識混亂、嗜睡、出現「反常脫衣 (Paradoxical Undressing)」（下視丘體溫調節崩解致周邊血管擴張產生假性燥熱錯覺）。',
      '• 重度失溫 (<28°C)：心跳極度遲緩、心室顫動 (V-Fib)、瞳孔放大、呈現「假死狀態」，搬動過於粗暴即可能直接誘發心臟驟停！',
      '風寒效應 (Wind Chill Factor)：風速每增加 5 m/s，人體散熱速率暴增數倍；潮濕衣物導熱速度是乾燥衣物的 25 倍！',
    ],
    pathophysiology_en: [
      'Hypothermia core temperature staging:',
      '• Mild (35-32°C): Violent shivering thermogenesis, peripheral vasoconstriction provoking cold diuresis, dysarthria and slurred speech.',
      '• Moderate (32-28°C): Shivering cessation due to glycogen exhaustion, apathy, confusion, and paradoxical undressing (hypothalamic failure causing false warmth).',
      '• Severe (<28°C): Profound bradycardia, ventricular fibrillation, non-reactive pupils; rough movement triggers cardiac arrest.',
      'Windchill & moisture dynamics: Moving wind multiplies convective heat dumping; wet clothing conducts heat 25x faster than dry clothing.',
    ],
    clinical_criteria_zh: [
      '高山呼吸蒸發失水：寒冷乾燥空氣迫使肺部加溫加濕吸入氣體，每日僅經由呼吸道不感蒸發即流失 1.0–1.5L 純水！',
      '高海拔能量代謝：寒冷戰慄加上低氧呼吸功耗，每日能量消耗高達 3,500–5,000 kcal，極易陷入嚴重能量負平衡加速失溫。',
    ],
    clinical_criteria_en: [
      'Insensible respiratory water loss: Conditioning sub-zero dry air robs 1.0-1.5 L/day purely via exhalation.',
      'Metabolic caloric expenditure: Shivering thermogenesis and increased work of breathing spike energy demand to 3,500-5,000 kcal/day.',
    ],
    survival_protocols_zh: [
      '戶外洋蔥式三層穿著鐵律：排汗底層（嚴禁純棉！純棉吸水吸汗變濕毛巾冷死人；必須使用美麗諾羊毛 Merino 或聚酯排汗纖維）＋ 保暖中層（抓絨、羽絨）＋ 防風雨外層（GORE-TEX 防水透氣風雨衣）。',
      '失溫現場「乾熱包覆」：立即脫去所有潮濕衣物，換上乾燥保暖衣，置入防潮地墊與睡袋中（形成蒸氣阻隔包裹 Vapor Barrier Bag）；給予溫熱高糖飲品（意識清醒者）。',
      '嚴禁粗暴搬運與搓揉四肢：重度失溫者四肢冰冷酸性血液若因搓揉或劇烈回流心臟，會引發致死性「回溫性休克 (Rewarming Shock)」與心臟驟停！',
    ],
    survival_protocols_en: [
      'Three-layer outdoor principle: Wicking base (Strictly zero cotton! Merino wool or synthetic polyester) + Insulating midlayer + Waterproof breathable hard shell.',
      'Vapor barrier rewarming: Strip wet apparel immediately; envelope the patient in dry sleeping bags on insulated pads; administer warm sweet fluids if alert.',
      'Avoid limb rubbing: Rubbing cold extremities dumps cold, acidotic blood back into the core, triggering fatal afterdrop cardiac arrest.',
    ],
  },

  // ── v4.0 (2026) additions ──
  {
    id: 'MNT-06',
    title_zh: '中高齡登山的兩大風險：心臟猝死與下山跌倒',
    title_en: 'Two Big Risks for Older Hikers: Sudden Cardiac Death and Downhill Falls',
    category: 'LOAD_BIOMECHANICS',
    one_liner_zh: '心臟猝死是中年男性登山者最常見的非外傷死因，多發生在缺乏規律運動與第一天上山時。',
    one_liner_en: 'Sudden cardiac death is the leading non-traumatic death in middle-aged male hikers, often on day one and in the untrained.',
    evidence_grade: 'B',
    pathophysiology_zh: [
      '研究指出曾有心肌梗塞、糖尿病、高膽固醇、冠心病，以及平時缺乏規律運動，是登山心臟猝死的主要危險因子。',
      '上坡時心臟負荷增加，高海拔與寒冷又讓血管收縮、血壓上升；第一天活動量最大、尚未適應時風險最高。',
      '下坡時膝關節承受的衝擊遠大於平地，加上疲勞與天候，跌倒與骨折常發生在下山途中。',
    ],
    pathophysiology_en: [
      'Prior myocardial infarction, diabetes, high cholesterol, coronary disease and lack of regular exercise are the main risk factors for SCD in hikers.',
      'Uphill effort, altitude and cold raise cardiac workload and blood pressure; risk peaks on the first, unacclimatised day.',
      'Descents impose far greater knee loads; with fatigue and weather, falls and fractures cluster on the way down.',
    ],
    clinical_criteria_zh: [
      '胸痛、胸悶或壓迫感，尤其延伸到手臂、下巴或背部。',
      '爬坡時異常喘到無法說話，或停下休息後心跳遲遲降不下來。',
      '頭暈、快昏倒、冒冷汗：任何一項都應立即停止，撥打 119（山區收訊不佳可試 112）。',
    ],
    clinical_criteria_en: [
      'Chest pain, tightness or pressure, especially radiating to the arm, jaw or back.',
      'Breathlessness too severe to talk on climbs, or a heart rate that will not settle at rest.',
      'Dizziness, near-fainting or cold sweat: stop immediately and call 119 (try 112 where coverage is poor).',
    ],
    survival_protocols_zh: [
      '出發前 6–8 週規律訓練：每週 150 分鐘有氧加上爬樓梯與下肢肌力，而不是只靠假日爬山。',
      '有心血管危險因子或胸悶病史者，高山行程前先諮詢醫師，必要時做運動心電圖評估。',
      '第一天放慢配速、吃早餐並補水；使用雙登山杖並放慢下坡，出現胸痛、異常喘或頭暈立即停止並求救。',
    ],
    survival_protocols_en: [
      'Train for 6–8 weeks beforehand: 150 min/week of aerobic work plus stair climbing and leg strength — not weekend hiking alone.',
      'Those with cardiovascular risk factors or chest symptoms should see a doctor before high-mountain trips.',
      'Go slow on day one, eat breakfast and hydrate; use two trekking poles on descents and stop at once for chest pain, unusual breathlessness or dizziness.',
    ],
  },
];

export const RUNNING_INFOGRAPHICS: SportInfographicMeta[] = [
  {
    id: 'INFO-RUN-01',
    discipline: 'RUNNING',
    title_zh: '同樣配速下，步頻如何改變步長？',
    title_en: 'How does cadence change step length at the same pace?',
    subtitle_zh: '固定配速 6 分／公里。比較範例步頻每分鐘 160 步，以及在此基準上增加 5%。',
    subtitle_en: 'At a fixed pace of 6 min/km, compare an example baseline of 160 steps per minute with a 5% increase.',
    core_takeaways_zh: [
      '單步步長等於每分鐘跑的距離除以每分鐘步數。',
      '圖中的步頻與步長用來說明換算關係。舒服的步頻會隨不同跑者和配速改變。',
    ],
    core_takeaways_en: [
      'Step length equals distance covered per minute divided by steps per minute.',
      'These example values illustrate the relationship. A comfortable cadence changes with the runner and pace.',
    ],
    metrics_badge: '6 min/km',
  },
  {
    id: 'INFO-RUN-02',
    discipline: 'RUNNING',
    title_zh: '80/20 極化訓練金字塔 vs 垃圾中度強度黑洞',
    title_en: 'Polarized 80/20 Training Paradigm vs The Zone 3 Black Hole',
    subtitle_zh: '世界頂尖耐力跑者的訓練分佈：80% 輕鬆 Zone 1–2 + 20% 高強度 Zone 4–5，避開不上不下的無效疲勞',
    subtitle_en: 'Elite endurance training distribution: 80% low intensity + 20% high intensity, avoiding the junk-fatigue middle',
    core_takeaways_zh: [
      '業餘跑者常犯錯誤：每次都跑「微喘」的 Zone 3（馬拉松配速），慢跑不夠慢、快跑快不了',
      '80% Zone 2 低心率能持續翻修慢肌纖維粒線體與微血管網，且自律神經恢復極快',
      '20% Zone 4–5 (LT2 / VO2 max) 提供高強度的神經肌肉刺激與最大心輸出量擴展',
    ],
    core_takeaways_en: [
      'Recreational runners chronically get sucked into Zone 3, building chronic autonomic fatigue without peak stimuli.',
      '80% low-intensity Zone 2 expands capillarization and mitochondrial density with zero recovery debt.',
      '20% high-intensity interval work triggers maximal stroke volume and neuromuscular velocity.',
    ],
    metrics_badge: 'Seiler 80/20 Polarized Model',
  },
  {
    id: 'INFO-RUN-03',
    discipline: 'RUNNING',
    title_zh: '跑步時的跟腱儲能與回彈',
    title_en: 'Achilles tendon energy storage and recoil',
    subtitle_zh: '跟腱在支撐期承受張力與伸長，並在蹬地時回彈。下方圖示呈現動作過程。',
    subtitle_en: 'The Achilles stretches under tension during stance and recoils during push-off. The diagram shows the movement sequence.',
    core_takeaways_zh: [
      '腓腸肌與比目魚肌透過跟腱把力量傳到腳跟。',
      '跑步速度、步態與坡度會改變肌肉和跟腱的工作方式。',
      '可從平地提踵練習負重，再依能力與症狀調整進度。',
    ],
    core_takeaways_en: [
      'The gastrocnemius and soleus transfer force to the heel through the Achilles tendon.',
      'Speed, gait and slope affect how the calf muscles and tendon work.',
      'Begin with floor-level heel raises and progress according to capacity and symptoms.',
    ],
    metrics_badge: 'Achilles recoil',
  },
  {
    id: 'INFO-RUN-04',
    discipline: 'RUNNING',
    title_zh: '長跑雙通道碳水化合物 (SGLT1+GLUT5) 吸收速率',
    title_en: 'Dual-Transport Carbohydrate Kinetics in Endurance Fueling',
    subtitle_zh: '腸道轉運蛋白飽和飽和限制：單一葡萄糖上限 60g/h，配合果糖雙管齊下可突破至 90–120g/h 杜絕撞牆',
    subtitle_en: 'Overcoming intestinal absorption bottlenecks: SGLT1 (glucose) + GLUT5 (fructose) elevates uptake to 90–120g/h',
    core_takeaways_zh: [
      '腸道 SGLT1 葡萄糖轉運蛋白在 60g/h 時達到飽和，超量攝取將在腸道積聚引發滲透性腹瀉與噁心',
      '果糖使用獨立的 GLUT5 轉運載體，採用 1:0.8 或 2:1 葡萄糖:果糖比例，可達到 90–100g/h 吸收率',
      '全馬 30 公里後「撞牆」的本質是肝醣原與肌醣原耗竭；雙通道補給可延緩外源性糖原赤字',
    ],
    core_takeaways_en: [
      'Intestinal SGLT1 glucose transporters saturate at ~60g/h; excess unabsorbed glucose triggers GI distress.',
      'Fructose utilizes independent GLUT5 transporters, unlocking a combined 90–120g/h fuel ceiling at a 1:0.8 ratio.',
      'Hitting the 30km wall is systemic glycogen depletion; dual-fueling preserves endogenous muscle glycogen stores.',
    ],
    metrics_badge: 'Dual SGLT1+GLUT5 · 90g/h Fueling',
  },
];

export const MOUNTAINEERING_INFOGRAPHICS: SportInfographicMeta[] = [
  {
    id: 'INFO-MNT-01',
    discipline: 'MOUNTAINEERING',
    title_zh: '海拔高度 vs 大氣壓與血氧 SpO2 下降階梯',
    title_en: 'Altitude Hypoxia & Atmospheric Pressure Fall Profile',
    subtitle_zh: '道爾頓分壓定律：空氣中氧氣比例恆定 20.9%，但氣壓隨高度指數下降，驅使動脈血氧分壓斷崖跌落',
    subtitle_en: 'Dalton’s Law in the mountains: Oxygen fraction stays 20.9%, but falling atmospheric pressure drops PO2 and SpO2',
    core_takeaways_zh: [
      '2,500 公尺為急性高山病 (AMS) 初發門檻，動脈血氧飽和度 SpO2 降至約 90–92%',
      '台灣百岳高山（玉山 3,952m / 雪山 3,886m）：氣壓僅剩海平面的 60%，正常未適應者 SpO2 約 80–85%',
      '8,000 公尺以上死亡地帶 (Death Zone)：氣壓僅剩 1/3，人體無法長期適應，生理衰竭進入倒數',
    ],
    core_takeaways_en: [
      '2,500m represents the AMS manifestation threshold; arterial SpO2 drops to ~90-92%.',
      'Taiwan 3,000m+ peaks: Barometric pressure drops to 60% of sea level; unacclimatized SpO2 hovers around 80-85%.',
      'Death Zone (>8,000m): Pressure collapses to one-third; supplemental oxygen is mandatory for survival.',
    ],
    metrics_badge: 'Dalton PO2 & SpO2 Cascade',
  },
  {
    id: 'INFO-MNT-02',
    discipline: 'MOUNTAINEERING',
    title_zh: '2018 Lake Louise 急性高山病 (AMS) 臨床症狀診斷熱區矩陣',
    title_en: '2018 Lake Louise Consensus AMS Diagnostic Matrix',
    subtitle_zh: '國際高海拔醫學會權威標準：上升海拔後「頭痛」為核心必備主徵，加計腸胃/疲憊/頭暈三大維度總分評定',
    subtitle_en: 'The definitive international consensus: Headache is mandatory, scored across GI, fatigue, and dizziness domains',
    core_takeaways_zh: [
      'AMS 核心診斷：近期上升高度＋頭痛（至少 1 分）＋ 其他三大症狀總分 ≥ 3 分即確立診斷',
      '3–5 分為輕中度 AMS：必須立刻停止上升原地休息，若症狀未緩解或加重絕不可盲目攻頂',
      '≥ 6 分或出現走路步態不穩（共濟失調 Ataxia）：高度警惕高海拔腦水腫 (HACE) 或肺水腫 (HAPE)，唯一解法是立即下撤！',
    ],
    core_takeaways_en: [
      'AMS definition: Recent altitude gain + Headache (>=1) + Score >=3 across 3 other domains.',
      'Score 3-5 (Mild-Moderate AMS): Halt ascent immediately; never climb higher with symptoms.',
      'Score >=6 or Ataxia: Red alert for impending HACE/HAPE; immediate descent saves lives.',
    ],
    metrics_badge: 'Lake Louise 2018 Consensus',
  },
  {
    id: 'INFO-MNT-03',
    discipline: 'MOUNTAINEERING',
    title_zh: '戶外三層洋蔥式穿搭水氣熱平衡模型',
    title_en: 'Three-Layer Moisture & Thermal Equilibrium System',
    subtitle_zh: '排汗底層、保暖中層、防風防雨外層三大防線，徹底隔絕風寒效應 (Windchill) 與濕冷導熱失溫危機',
    subtitle_en: 'Wicking base, insulating mid, and weatherproof shell: Halting deadly windchill and evaporative conductive heat dumps',
    core_takeaways_zh: [
      '排汗底層（嚴禁棉質）：聚酯纖維或美麗諾羊毛，在大量出汗時快速將汗水毛細導離皮膚表面',
      '保暖中層（空氣阻隔層）：抓絨 (Fleece) 或高蓬鬆羽絨 (Down)，鎖住不流動的空氣層阻止熱傳導',
      '外殼層（防風防水透氣）：GORE-TEX 等微孔薄膜阻絕外界強風與雨雪，同時容許水蒸氣向外排出',
    ],
    core_takeaways_en: [
      'Base layer (Zero cotton!): Merino or synthetic capillaries pull perspiration off skin instantaneously.',
      'Midlayer: High-loft fleece or down traps static air pockets to prevent conductive heat loss.',
      'Hard shell: Waterproof-breathable membrane blocks wind and rain while venting internal vapor.',
    ],
    metrics_badge: 'Thermal Layering Mechanics',
  },
];

