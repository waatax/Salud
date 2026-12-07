type Copy = readonly [zh: string, en: string];

interface GuideImage {
  file: string;
  width: number;
  height: number;
  alt: Copy;
  source: 'calf' | 'mobility' | 'strength';
}

interface Movement {
  title: Copy;
  description: Copy;
  image: GuideImage;
}

export const runningGuideSources = {
  cadence: { title: ['步頻調整的系統性回顧', 'Systematic review of step-rate changes'], url: 'https://pubmed.ncbi.nlm.nih.gov/36057913/' },
  footStrike: { title: ['落地方式的系統性回顧', 'Systematic review of foot-strike patterns'], url: 'https://pubmed.ncbi.nlm.nih.gov/31823338/' },
  trainingLoad: { title: ['初跑者跑量增幅隨機試驗', 'Randomized trial on progression for new runners'], url: 'https://pubmed.ncbi.nlm.nih.gov/17940147/' },
  achilles: { title: ['JOSPT 跟腱病變臨床指引（2024）', 'JOSPT Achilles tendinopathy guideline (2024)'], url: 'https://doi.org/10.2519/jospt.2024.0302' },
  rupture: { title: ['AAOS 跟腱撕裂就醫資訊', 'AAOS guidance on Achilles tendon tears'], url: 'https://www.orthoinfo.org/bodypart/foot-ankle/achilles-tendon-rupture-tear/' },
  knee: { title: ['NHS 膝痛與就醫警訊', 'NHS guidance on knee pain and urgent symptoms'], url: 'https://www.nhs.uk/symptoms/knee-pain/' },
  shin: { title: ['NHS 跑步常見傷害', 'NHS guide to common running injuries'], url: 'https://www.nhs.uk/live-well/exercise/knee-pain-and-other-running-injuries/' },
  cadenceDeck: { title: ['早安健康 · 超慢跑原文', 'Early Health · Slow jogging'], url: 'https://www.edh.tw/article/31364' },
  anatomyDeck: { title: ['Heho 健康 · 跟腱與名稱由來', 'Heho · The Achilles tendon and its name'], url: 'https://heho.com.tw/archives/23424' },
  kneeDeck: { title: ['Women’s Health · 膝痛與選鞋', 'Women’s Health · Knee pain and shoe fit'], url: 'https://www.womenshealthmag.com/tw/fitness/work-outs/g41600130/knee-pain-running/' },
  calf: { title: ['康健雜誌', 'CommonHealth'], url: 'https://www.commonhealth.com.tw/article/71308' },
  mobility: { title: ['運動筆記', 'Running Biji'], url: 'https://running.biji.co/index.php?act=info&id=101635&q=news' },
  strength: { title: ['照護線上', 'Care Online'], url: 'https://www.careonline.com.tw/2019/04/muscle.html' },
} as const satisfies Record<string, { title: Copy; url: string }>;

export const runningGuideAnatomy: GuideImage = {
  file: 'calf-anatomy',
  width: 805,
  height: 567,
  alt: ['小腿後側解剖圖，顯示腓腸肌覆蓋在比目魚肌外側，兩者向下連接跟腱。',
    'Back of the lower leg showing the gastrocnemius over the soleus and both connecting to the Achilles tendon.'],
  source: 'mobility',
};

export const calfMovements: Movement[] = [
  {
    title: ['扶穩單腳站', 'Supported single-leg balance'],
    description: ['靠近牆面或穩固的扶手，單腳站立，膝蓋微彎，從能穩定控制的時間開始。把練習時間當成自己的進度紀錄。',
      'Stand near a wall or rail with one knee soft. Start with a hold you can control and use the time to track your own progress.'],
    image: { file: 'single-leg-balance', width: 610, height: 350, alt: ['示範者單腳站立，另一腿屈膝抬高。', 'Demonstrator balancing on one leg with the other knee lifted.'], source: 'calf' },
  },
  {
    title: ['平地雙腳提踵', 'Floor-level double-leg heel raise'],
    description: ['扶穩後緩慢抬高腳跟，再慢慢降回地面。能穩定控制且隔天沒有不適加重，再逐步調整負重或改成單腳。',
      'Hold a support, lift both heels slowly and lower to the floor. Progress the load or try one leg when you can control the movement and symptoms do not worsen the next day.'],
    image: { file: 'heel-raise', width: 610, height: 350, alt: ['並排示範雙腳腳跟踩地及腳跟抬高的站姿。', 'Side-by-side standing positions with heels on the floor and heels raised.'], source: 'calf' },
  },
  {
    title: ['弓箭步小腿伸展', 'Split-stance calf stretch'],
    description: ['後腳朝前、腳跟貼地。後膝伸直時偏向腓腸肌，微彎時偏向比目魚肌。停在輕柔緊繃的位置，避免腳掌外轉、重量全壓前腳掌、硬壓膝蓋或拉到疼痛。',
      'Point the back foot forward and keep its heel down. A straight rear knee emphasizes the gastrocnemius. A slight bend shifts emphasis toward the soleus. Keep the stretch gentle and avoid turning the foot out, putting all your weight on the ball of the foot or pressing the knee down.'],
    image: { file: 'calf-stretch', width: 610, height: 350, alt: ['並排對照弓箭步伸展時，後膝伸直與微彎的姿勢。', 'Side-by-side calf stretches with the back knee straight and slightly bent.'], source: 'calf' },
  },
];

export const legMovements: Movement[] = [
  {
    title: ['躺姿 · 大腿後側與膝伸直', 'Floor work · Hamstrings and knee extension'],
    description: ['仰躺、膝蓋微彎，腳跟留在地面並輕輕向後用力，感覺大腿後側收縮。練膝伸直時，在膝下墊毛巾，收緊大腿前側，把膝蓋輕壓向毛巾。',
      'Lie with knees slightly bent. Keep your heel in place and gently pull it back against the floor to engage the hamstrings. For knee extension, place a towel under the knee and lightly press into it by tightening the front of the thigh.'],
    image: { file: 'floor-knee-exercises', width: 720, height: 375, alt: ['插畫示範仰躺收縮大腿後側，以及用膝下毛巾練習膝伸直。', 'Illustrations of a lying hamstring contraction and knee extension over a rolled towel.'], source: 'strength' },
  },
  {
    title: ['躺姿 · 臀肌與股四頭肌', 'Floor work · Glutes and quadriceps'],
    description: ['仰躺收緊臀部，短暫維持後放鬆。俯臥時可在腳踝下墊毛巾，輕輕向下壓，使膝蓋伸直並感受大腿前側出力。',
      'Lie on your back, briefly squeeze the glutes and relax. For the quadriceps variation, lie face down with a towel under the ankle and gently press down to straighten the knee.'],
    image: { file: 'floor-hip-exercises', width: 720, height: 375, alt: ['插畫顯示仰躺臀部收縮、直腿抬腳和俯臥股四頭肌收縮。', 'Illustrations showing a lying glute squeeze, straight-leg raise and prone quadriceps contraction.'], source: 'strength' },
  },
  {
    title: ['站姿 · 直腿抬腳與半蹲', 'Standing · Straight-leg raise and partial squat'],
    description: ['靠牆或扶住穩固扶手。先練單腳向前抬起及雙腳半蹲。動作穩定後，後腳可用腳尖輕點地面，讓前腳承受更多重量，再視能力練單腳半蹲。',
      'Use a wall or steady rail for support. Start with a forward leg raise and a two-leg partial squat. When steady, leave the back toes lightly on the floor to load the front leg before trying a one-leg squat.'],
    image: { file: 'standing-exercises', width: 720, height: 375, alt: ['三張插畫依序示範站姿直腿抬腳、雙腳半蹲和前腳承重的半蹲。', 'Three illustrations show a standing straight-leg raise, partial squat and front-leg-biased partial squat.'], source: 'strength' },
  },
  {
    title: ['登階 · 向前與側向', 'Step-ups · Forward and lateral'],
    description: ['用低而穩固的階梯，附近最好有扶手。面向或側向階梯踏上，再慢慢踩回原位。左右都練，從能控制下踩的高度開始。',
      'Choose a low, stable step with a rail nearby. Step up facing forward or sideways, then return slowly. Practice on both sides at a height you can step down from under control.'],
    image: { file: 'step-ups', width: 720, height: 375, alt: ['插畫示範面向階梯與側身面向階梯的兩種登階起始位置。', 'Illustrations show the starting positions for forward and lateral step-ups.'], source: 'strength' },
  },
];

export const kneePatterns: { title: Copy; clue: Copy }[] = [
  { title: ['髕股疼痛（跑者膝）', 'Patellofemoral pain (runner’s knee)'], clue: ['髕骨周圍或後方痛，上下樓、深蹲或久坐起身時可能較明顯。', 'Pain around or behind the kneecap, often more noticeable on stairs, during squats or after prolonged sitting.'] },
  { title: ['髕骨肌腱病變（跳躍膝）', 'Patellar tendinopathy (jumper’s knee)'], clue: ['髕骨下方較集中的痛，跑跳、加速或用力伸膝時可能誘發。', 'More localized pain below the kneecap, sometimes brought on by jumping, accelerating or straightening the knee against resistance.'] },
  { title: ['半月板相關症狀', 'Meniscus-related symptoms'], clue: ['扭轉後的關節線疼痛，可能伴隨腫脹或卡住。', 'Pain along the joint line after twisting, sometimes with swelling or locking.'] },
  { title: ['髂脛束相關疼痛', 'Iliotibial band-related pain'], clue: ['膝外側在反覆跑動後疼痛，有些人在下坡時更明顯。', 'Pain on the outside of the knee during repeated running, sometimes worse downhill.'] },
  { title: ['膝骨關節炎', 'Knee osteoarthritis'], clue: ['活動後可能出現疼痛或僵硬，有時合併腫脹。', 'Pain or stiffness may follow activity, sometimes accompanied by swelling.'] },
];

export const shoeChecks: { title: Copy; description: Copy }[] = [
  { title: ['尺寸與前掌', 'Size and forefoot'], description: ['每次試穿兩腳，腳趾能自然張開和活動，腳掌最寬處不受擠壓。穿平常跑步用的襪子，走動或試跑幾步。', 'Try both shoes with your running socks. The toes should spread and move freely, with room at the widest point. Walk or jog a few steps.'] },
  { title: ['鞋跟與鞋領', 'Heel and collar'], description: ['鞋跟貼合，走動時不明顯滑動。鞋口和鞋領別磨到跟腱，活動腳踝時也應保持舒服。', 'The heel should fit securely during movement. Check that the collar does not rub the Achilles and the ankle can move comfortably.'] },
  { title: ['接觸、抓地與緩衝', 'Contact, grip and cushioning'], description: ['確認鞋內沒有局部壓迫或摩擦，前掌能自然彎曲。依常跑路面挑抓地，選踩下去同時舒適又穩定的緩衝。', 'Check for local pressure or rubbing and room for the forefoot to bend. Match the grip to your usual terrain and aim for cushioning that feels both comfortable and stable.'] },
];
