/** Sources for the skills handbook. Each page or abstract was opened and checked in 2026-12. */
export interface SkillSource {
  label: string;
  url: string;
}

const pm = (label: string, id: string): SkillSource => ({ label, url: `https://pubmed.ncbi.nlm.nih.gov/${id}/` });

export const SKILL_SOURCES = {
  mohwCpr: { label: '衛福部民眾版心肺復甦術參考指引摘要表（110 年修訂）', url: 'https://dep.mohw.gov.tw/DOMA/dl-13882-22bd0839-e9ad-45b6-8665-1bdd2344446a.html' },
  aha2025: { label: '美國心臟協會 2025 年急救指引重點', url: 'https://newsroom.heart.org/news/updated-cpr-guidelines-tackle-choking-response-opioid-related-emergencies-and-a-revised-chain-of-survival' },
  rcChoking: { label: '美國紅十字會：成人與兒童噎到', url: 'https://www.redcross.org/take-a-class/resources/learn-first-aid/adult-child-choking' },
  rcBleeding: { label: '美國紅十字會：危及生命的外出血', url: 'https://www.redcross.org/take-a-class/resources/learn-first-aid/bleeding-life-threatening-external' },
  nhsCuts: { label: '英國 NHS：割傷與擦傷（2026）', url: 'https://www.nhs.uk/conditions/cuts-and-grazes/' },
  nhsNose: { label: '英國 NHS：流鼻血', url: 'https://www.nhs.uk/conditions/nosebleed/' },
  cdcTetanus: { label: '疾管署：破傷風問答', url: 'https://www.cdc.gov.tw/En/Category/QAPage/Fb6eoaLDn0r0iM5B3TmiuQ' },
  hpaBurn: { label: '國健署：沖脫泡蓋送', url: 'https://www.mohw.gov.tw/cp-16-81443-1.html' },
  nhsBurn: { label: '英國 NHS：燒燙傷（2026）', url: 'https://www.nhs.uk/conditions/burns-and-scalds/treatment/' },
  nhsHeat: { label: '英國 NHS：熱衰竭與熱中暑（2026）', url: 'https://www.nhs.uk/conditions/heat-exhaustion-heatstroke/' },
  rcHeat: { label: '美國紅十字會：熱中暑', url: 'https://www.redcross.org/take-a-class/resources/learn-first-aid/heat-stroke' },
  nhsAnaphylaxis: { label: '英國 NHS：全身型過敏反應', url: 'https://www.nhs.uk/conditions/anaphylaxis/' },
  nhsSeizure: { label: '英國 NHS：有人抽搐時怎麼辦', url: 'https://www.nhs.uk/symptoms/what-to-do-if-someone-has-a-seizure-fit/' },
  nhsTeeth: { label: '英國 NHS：如何清潔牙齒（2025）', url: 'https://www.nhs.uk/live-well/healthy-teeth-and-gums/how-to-keep-your-teeth-clean/' },
  cochraneFloss: pm('牙線與牙間刷系統性回顧（Cochrane 2019）', '30968949'),
  mohwTeeth: { label: '衛福部：口腔保健', url: 'https://www.mohw.gov.tw/cp-16-40211-1.html' },
  aaoAmsler: { label: '美國眼科醫學會：阿姆斯勒方格', url: 'https://www.aao.org/eye-health/tips-prevention/facts-about-amsler-grid-daily-vision-test' },
  aaoScreen: { label: '美國眼科醫學會：螢幕與眼睛疲勞', url: 'https://www.aao.org/eye-health/tips-prevention/computer-usage' },
  neiDetach: { label: '美國國家眼科研究所：視網膜剝離', url: 'https://www.nei.nih.gov/learn-about-eye-health/eye-conditions-and-diseases/retinal-detachment' },
  hpaEye: { label: '國健署：用眼 30 分鐘、休息 10 分鐘', url: 'https://www.mohw.gov.tw/cp-16-70420-1.html' },
  whoNoise: { label: 'WHO：安全聆聽', url: 'https://www.who.int/news-room/questions-and-answers/item/deafness-and-hearing-loss-safe-listening' },
  nhsEarwax: { label: '英國 NHS：耳垢堆積', url: 'https://www.nhs.uk/conditions/earwax-build-up/' },
  nidcdSudden: { label: '美國國家耳聾研究所：突發性耳聾', url: 'https://www.nidcd.nih.gov/health/sudden-deafness' },
  aadSunscreen: { label: '美國皮膚科醫學會：防曬怎麼擦', url: 'https://www.aad.org/public/everyday-care/sun-protection/shade-clothing-sunscreen/how-to-apply-sunscreen' },
  aadAbcde: { label: '美國皮膚科醫學會：黑色素瘤 ABCDE', url: 'https://www.aad.org/public/diseases/skin-cancer/find/at-risk/abcdes' },
  twMelanoma: pm('台灣黑色素瘤診療共識（2024）', '37690868'),
  iwgdf: { label: '國際糖尿病足工作小組實務指引（2023）', url: 'https://iwgdfguidelines.org/wp-content/uploads/2023/07/IWGDF-2023-01-Practical-Guidelines.pdf' },
  nicePelvic: { label: '英國 NICE NG123：婦女尿失禁', url: 'https://www.nice.org.uk/guidance/ng123/chapter/Recommendations' },
  cochranePelvic: pm('骨盆底肌訓練系統性回顧（Cochrane 2018）', '30288727'),
  nhsPelvic: { label: '英國 NHS：減少漏尿的方法', url: 'https://www.nhs.uk/conditions/urinary-incontinence/10-ways-to-stop-leaks/' },
  cdcHands: { label: '疾管署：正確洗手', url: 'https://www.mohw.gov.tw/cp-16-28146-1.html' },
  cdcHands2: { label: '衛福部：肥皂洗手與乾洗手', url: 'https://www.mohw.gov.tw/cp-16-20777-1.html' },
  fdaDispose: { label: '食藥署：廢棄藥品處理六步驟', url: 'https://www.mohw.gov.tw/cp-2704-19178-1.html' },
  fdaAcet: { label: '食藥署：含乙醯胺酚藥品提醒', url: 'https://www.mohw.gov.tw/fp-16-22349-1.html' },
  nhsParacetamol: { label: '英國 NHS：成人乙醯胺酚用法', url: 'https://www.nhs.uk/medicines/paracetamol-for-adults/how-and-when-to-take-paracetamol-for-adults/' },
  medlineMdi: { label: 'MedlinePlus：吸入器搭配吸藥輔助艙', url: 'https://medlineplus.gov/ency/patientinstructions/000042.htm' },
  medlineSmbg: { label: 'MedlinePlus：居家驗血糖', url: 'https://medlineplus.gov/ency/patientinstructions/000324.htm' },
  medlineHypo: { label: 'MedlinePlus：低血糖自我處理', url: 'https://medlineplus.gov/ency/patientinstructions/000085.htm' },
  nhsHypo: { label: '英國 NHS：低血糖', url: 'https://www.nhs.uk/conditions/low-blood-sugar-hypoglycaemia/' },
  fdaFever: { label: '食藥署：兒童正確使用退燒藥', url: 'https://www.mohw.gov.tw/fp-16-39575-1.html' },
  nhsFever: { label: '英國 NHS：兒童發燒', url: 'https://www.nhs.uk/symptoms/fever-in-children/' },
  ntuhFever: { label: '臺大醫院：小兒發燒之處置', url: 'https://epaper.ntuh.gov.tw/health/202101/PDF/小兒發燒之處置.pdf' },
  steadi: { label: '美國 CDC STEADI：30 秒椅子坐站', url: 'https://www.nj.gov/humanservices/doas/forms/STEADI-Assessment-30Sec-508.pdf' },
  oneLeg: { label: '單腳站 10 秒與存活追蹤研究（BJSM 2022）', url: 'https://www.bristol.ac.uk/news/2022/june/tne-second-one-legged-stance.html' },
  awgs: pm('亞洲肌少症工作小組 2025 共識更新', '41188603'),
} satisfies Record<string, SkillSource>;

export type SkillSourceId = keyof typeof SKILL_SOURCES;
