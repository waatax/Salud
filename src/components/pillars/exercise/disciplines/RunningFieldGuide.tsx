import { ArrowDown, Footprints, Mountain, ShieldAlert } from 'lucide-react';
import { useLanguage } from '../../../../i18n';
import {
  calfMovements,
  kneePatterns,
  legMovements,
  runningGuideAnatomy,
  runningGuideSources,
  shoeChecks,
} from '../../../../data/runningGuide';

const surface = 'rounded-2xl border border-slate-200 bg-salud-light-surface dark:border-slate-800 dark:bg-salud-dark-surface';
const heading = 'scroll-mt-28 font-display text-xl font-extrabold text-slate-900 dark:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-600 sm:text-2xl';
const body = 'text-sm leading-7 text-slate-700 dark:text-slate-300';
const sourceLink = 'font-semibold text-emerald-800 underline decoration-emerald-600/50 underline-offset-4 hover:decoration-current dark:text-emerald-300';

function jumpToHeading(id: string) {
  const target = document.getElementById(id);
  target?.focus({ preventScroll: true });
  target?.scrollIntoView({ block: 'start' });
}

type GuideSource = keyof typeof runningGuideSources;
type GuideImage = typeof runningGuideAnatomy;

export function RunningFieldGuide() {
  const { language } = useLanguage();
  const locale = language === 'zh-TW' ? 0 : 1;
  const copy = (zh: string, en: string) => locale === 0 ? zh : en;
  const sections = [
    { id: 'run-guide-start', label: copy('走跑與步頻', 'Run–walk and cadence') },
    { id: 'run-guide-calf', label: copy('跟腱與小腿', 'Achilles and calf') },
    { id: 'run-guide-strength', label: copy('跑者肌力', 'Strength for runners') },
    { id: 'run-guide-pain', label: copy('膝痛與選鞋', 'Knee pain and shoe fit') },
    { id: 'run-science-tools', label: copy('配速工具與科學圖解', 'Calculator and science') },
  ];

  function sources(ids: GuideSource[]) {
    return (
      <ul className="flex flex-wrap gap-x-4 gap-y-2 text-xs">
        {ids.map(id => (
          <li key={id}>
            <a className={sourceLink} href={runningGuideSources[id].url} target="_blank" rel="noreferrer">
              {runningGuideSources[id].title[locale]}
            </a>
          </li>
        ))}
      </ul>
    );
  }

  function figure(image: GuideImage, className = '') {
    const source = runningGuideSources[image.source];
    return (
      <figure className={className}>
        <img
          className="h-auto w-full rounded-xl bg-white"
          src={import.meta.env.BASE_URL + 'running/' + image.file + '.webp'}
          width={image.width}
          height={image.height}
          loading="lazy"
          decoding="async"
          alt={image.alt[locale]}
        />
        <figcaption className="mt-2 text-xs text-slate-600 dark:text-slate-400">
          {copy('原圖出處', 'Image source')} · <a className={sourceLink} href={source.url} target="_blank" rel="noreferrer">{source.title[locale]}</a>
        </figcaption>
      </figure>
    );
  }

  function movementCards(movements: typeof calfMovements, gridClass: string) {
    return (
      <div className={'grid gap-3 ' + gridClass}>
        {movements.map(({ title, description, image }) => (
          <article key={image.file} className={surface + ' p-4'}>
            {figure(image)}
            <h4 className="mt-3 font-bold text-slate-900 dark:text-white">{title[locale]}</h4>
            <p className={body + ' mt-1'}>{description[locale]}</p>
          </article>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <section aria-labelledby="run-guide-title" className="overflow-hidden rounded-3xl bg-emerald-950 text-white">
        <div className="grid md:grid-cols-2">
          <div className="self-center p-6 sm:p-8 lg:p-10">
            <Footprints className="mb-4 h-7 w-7 text-emerald-300" aria-hidden="true" />
            <h2 id="run-guide-title" className="font-display text-3xl font-extrabold leading-tight sm:text-4xl">
              {copy('跑步入門與訓練指南', 'Getting started with running')}
            </h2>
            <p className="mt-4 max-w-md text-base leading-7 text-emerald-50">
              {copy('用能聊天的速度找到自己的節奏，練習跑步需要的下肢肌力，也知道何時該減量或停跑。',
                'Find a pace you can talk through, build the leg strength you need for running, and recognize when to ease off or stop.')}
            </p>
          </div>
          <figure className="relative min-w-0">
            <img
              src={import.meta.env.BASE_URL + 'running/hill-running.webp'}
              width={805}
              height={526}
              loading="lazy"
              decoding="async"
              alt={copy('從背後看一位跑者踏上戶外階梯。', 'A runner climbs an outdoor staircase, seen from behind.')}
              className="aspect-[2/1] h-full w-full object-cover object-[center_60%] md:aspect-[3/2]"
            />
            <figcaption className="absolute bottom-3 right-3 rounded-full bg-slate-950/85 px-3 py-1 text-xs text-white">
              <a href={runningGuideSources.mobility.url} target="_blank" rel="noreferrer" className="underline underline-offset-4">
                {copy('圖片 123RF／運動筆記', 'Photo 123RF via Running Biji')}
              </a>
            </figcaption>
          </figure>
        </div>
        <div role="group" aria-label={copy('跑步指南章節', 'Running guide sections')} className="flex flex-wrap gap-2 border-t border-white/20 p-4 sm:px-8">
          {sections.map(({ id, label }) => (
            <button key={id} type="button" onClick={() => jumpToHeading(id)}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-white/30 px-3.5 text-sm font-semibold text-white hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              {label}<ArrowDown className="h-4 w-4" aria-hidden="true" />
            </button>
          ))}
        </div>
      </section>

      <section aria-labelledby="run-guide-start" className="space-y-4">
        <h3 id="run-guide-start" tabIndex={-1} className={heading}>{copy('第一次走跑與步頻練習', 'Your first run–walk and cadence practice')}</h3>
        <p className={body}>{copy('挑平坦、熟悉的路線。慢跑時若能說完整句子，多半是適合這次練習的速度。太喘就走一段。',
          'Choose a flat, familiar route. If you can speak in full sentences during the jog, the effort is likely right for this session. Walk when you get too breathless.')}</p>
        <ol className="grid gap-3 sm:grid-cols-[1fr_1.4fr_1fr]">
          {[
            { phase: copy('熱身', 'Warm up'), duration: copy('5 分鐘', '5 minutes'), detail: copy('從走路逐漸加速到快走。', 'Build from a walk to a brisk walk.') },
            { phase: copy('走跑交替', 'Run–walk'), duration: copy('20 分鐘', '20 minutes'), detail: copy('快走 3 分鐘、慢跑 1 分鐘，最多 5 輪。', 'Brisk walk 3 min, jog 1 min, up to 5 rounds.') },
            { phase: copy('收操', 'Cool down'), duration: copy('5 分鐘', '5 minutes'), detail: copy('放慢走路速度，讓呼吸回穩。', 'Walk more slowly until your breathing settles.') },
          ].map(({ phase, duration, detail }) => (
            <li key={phase} className={surface + ' flex flex-col gap-1 p-4'}>
              <span className="font-semibold text-emerald-800 dark:text-emerald-300">{phase}</span>
              <strong className="font-display text-xl text-slate-900 dark:text-white">{duration}</strong>
              <span className={body}>{detail}</span>
            </li>
          ))}
        </ol>
        <div className="grid gap-3 md:grid-cols-2">
          <article className={surface + ' p-4 sm:p-5'}>
            <h4 className="font-bold text-slate-900 dark:text-white">{copy('小步、輕落地，先找到自然步頻', 'Find your natural cadence with light, short steps')}</h4>
            <p className={body + ' mt-1'}>{copy('雙腳合計 30 秒的步數再乘二，就是每分鐘步頻。先保持自然腳掌落地與微彎、有彈性的膝蓋。想試著縮短跨步，可在原配速短暫試跑，把節拍器調到略快於平常的步頻。簡報中的每分鐘 180 步可當節拍練習範例，步頻會隨人和配速改變。',
              'Count both feet for 30 seconds and double the result for steps per minute. Let your feet land naturally with soft knees. To explore shorter steps, briefly try a metronome slightly above your usual cadence at the same speed. The deck’s 180 steps per minute is an example. Cadence varies by runner and pace.')}</p>
          </article>
          <article className={surface + ' p-4 sm:p-5'}>
            <h4 className="font-bold text-slate-900 dark:text-white">{copy('先建立規律，再加入坡度', 'Build consistency before adding hills')}</h4>
            <p className={body + ' mt-1'}>{copy('從每週 2–3 次開始，跑日之間休息一天。跑完和隔天都恢復良好時，每次只調整跑步時間、速度或坡度其中一項。想跑山路，先從短、緩的坡道開始，必要時上坡改快走，再慢慢適應下坡和不平地面。',
              'Start with two or three sessions a week and a rest day between runs. If you recover well that day and the next, change one variable at a time: duration, speed or hills. Start with short, gentle slopes, walk uphill as needed and ease into downhill and uneven terrain.')}</p>
          </article>
        </div>
        <p className={body}>{copy('想挑戰路跑、半馬或全馬時，先建立能持續的每週跑步習慣。用完成次數、輕鬆跑分鐘數與隔天恢復情況追蹤進度，再用下方配速工具估算完賽時間。', 'If you are aiming for a road race, half marathon or marathon, first build a sustainable weekly routine. Track completed sessions, easy minutes and next-day recovery. Use the pace calculator below to estimate race time.')}</p>
        <a className={sourceLink + ' inline-block text-sm'} href="#learn/move/L-MOVE-01">
          {copy('延伸閱讀：健走與說話測試', 'Learn more: walking and the talk test')}
        </a>
        {sources(['cadenceDeck', 'cadence', 'footStrike', 'trainingLoad'])}
      </section>

      <section aria-labelledby="run-guide-calf" className="space-y-4">
        <h3 id="run-guide-calf" tabIndex={-1} className={heading}>{copy('跟腱與小腿怎麼一起出力？', 'How do the calf and Achilles work together?')}</h3>
        <div className={surface + ' grid items-center gap-5 p-4 sm:p-6 md:grid-cols-[1fr_0.9fr]'}>
          <div className={body + ' space-y-3'}>
            <p>{copy('腓腸肌跨過膝與踝，比目魚肌只跨過踝。兩者在小腿下方匯入跟腱，連到腳跟骨，協助走路、提踵和跑步蹬地。',
              'The gastrocnemius crosses the knee and ankle. The soleus crosses only the ankle. Both join the Achilles tendon, which attaches to the heel bone for walking, heel raises and push-off.')}</p>
            <p>{copy('坡跑、速度或跑量變化後，如果腳跟後方出現反覆疼痛或晨間僵硬，先降低引發症狀的負荷。階梯下沉是較進階的負荷，尤其痛點在跟腱與腳跟交界時，先由專業人員評估適合的動作幅度。',
              'If repeated pain or morning stiffness behind the heel follows a change in volume, speed or hills, reduce the load that triggers symptoms. Heel drops below a step are a more demanding exercise. Seek assessment for a suitable range of motion, especially with pain where the tendon meets the heel.')}</p>
            <details>
              <summary className={sourceLink + ' min-h-8 cursor-pointer'}>{copy('為什麼又叫阿基里斯腱？', 'Why is it called the Achilles tendon?')}</summary>
              <p>{copy('希臘神話中，英雄阿基里斯全身幾乎刀槍不入，唯獨腳跟是弱點。跟腱的英文名稱源自這個典故。',
                'In Greek mythology, Achilles was nearly invulnerable except at his heel. The tendon takes its name from that story.')}</p>
            </details>
          </div>
          {figure(runningGuideAnatomy)}
        </div>
        {movementCards(calfMovements, 'md:grid-cols-3')}
        {sources(['anatomyDeck', 'achilles'])}
      </section>

      <section aria-labelledby="run-guide-strength" className="space-y-4">
        <h3 id="run-guide-strength" tabIndex={-1} className={heading}>{copy('從躺姿到登階的跑者肌力訓練', 'Strength for runners, from floor work to step-ups')}</h3>
        <p className={body}>{copy('股四頭肌位於大腿前側，包含股直肌、股外側肌、股內側肌和股中間肌，負責伸直膝蓋。練習時也照顧大腿後側與臀部，從容易控制的動作開始，熟悉後再增加難度。術後或傷後，請依復健團隊建議安排。',
          'The quadriceps straighten the knee and include the rectus femoris, vastus lateralis, vastus medialis and vastus intermedius. Train the hamstrings and glutes too. Begin with movements you can control and progress once they feel familiar. Follow your rehabilitation team’s plan after injury or surgery.')}</p>
        {movementCards(legMovements, 'sm:grid-cols-2')}
      </section>

      <section aria-labelledby="run-guide-pain" className="space-y-4">
        <h3 id="run-guide-pain" tabIndex={-1} className={heading}>{copy('膝痛的線索與跑鞋試穿', 'Knee pain clues and shoe fit')}</h3>
        <aside aria-labelledby="run-guide-red-flags" className="rounded-2xl border border-amber-300 bg-amber-50 p-4 dark:border-amber-800/70 dark:bg-amber-950/35 sm:p-5">
          <h4 id="run-guide-red-flags" className="flex items-center gap-2 font-bold text-amber-950 dark:text-amber-200">
            <ShieldAlert className="h-5 w-5 shrink-0" aria-hidden="true" />{copy('停跑並儘快就醫的情況', 'When to stop running and seek urgent care')}
          </h4>
          <p className={body + ' mt-1'}>{copy('膝蓋明顯腫脹、卡住、無法伸直或承重，或腳跟後方突然有啪聲、劇痛或明顯無法蹬地時，請立即停止活動並儘快就醫。疼痛反覆或影響日常走路，也適合安排評估。',
            'Stop and seek urgent care if the knee becomes very swollen, locks, will not straighten or cannot bear weight, or if you feel a sudden pop, severe pain or loss of push-off behind the heel. Arrange an assessment if pain recurs or affects everyday walking.')}</p>
          <div className="mt-2">{sources(['knee', 'rupture'])}</div>
        </aside>
        <p className={body}>{copy('記下痛的位置、何時出現、腫脹與隔天反應，回想近期是否加跑量、速度或改跑坡道。下表的線索有重疊，記錄可帶去和醫師或物理治療師討論。',
          'Note the location, onset, swelling and next-day response. Think about recent changes in volume, speed or hills. These patterns can overlap, so bring your notes to a clinician or physical therapist.')}</p>
        <dl className={surface + ' divide-y divide-slate-200 px-4 dark:divide-slate-800 sm:px-5'}>
          {kneePatterns.map(({ title, clue }) => (
            <div key={title[0]} className="grid gap-1 py-3 sm:grid-cols-[minmax(11rem,1fr)_2fr] sm:gap-5">
              <dt className="font-bold text-slate-900 dark:text-white">{title[locale]}</dt>
              <dd className={body}>{clue[locale]}</dd>
            </div>
          ))}
        </dl>
        <div className="space-y-3">
          <h4 className="flex items-center gap-2 font-display text-lg font-bold text-slate-900 dark:text-white">
            <Mountain className="h-5 w-5 text-emerald-700 dark:text-emerald-300" aria-hidden="true" />{copy('選鞋也看你常跑的路面', 'Try shoes for the terrain you run on')}
          </h4>
          <dl className="grid gap-3 md:grid-cols-3">
            {shoeChecks.map(({ title, description }) => (
              <div key={title[0]} className={surface + ' p-4'}>
                <dt className="font-bold text-slate-900 dark:text-white">{title[locale]}</dt>
                <dd className={body + ' mt-1'}>{description[locale]}</dd>
              </div>
            ))}
          </dl>
        </div>
        {sources(['shin', 'kneeDeck'])}
      </section>

      <p className="border-t border-slate-200 pt-3 text-xs leading-6 text-slate-600 dark:border-slate-800 dark:text-slate-400">
        {copy('內容整理自《WL Run – 2023-01》，並參考運動科學研究與臨床指引。', 'Adapted from WL Run – 2023-01 with updates from sports science and clinical guidance.')}
      </p>
    </div>
  );
}
