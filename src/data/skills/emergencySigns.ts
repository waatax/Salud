/** First block of the site-wide emergency dialog. Kept apart from the skills so the dialog stays light. */
export interface EmergencySign {
  sign: string;
  first: string;
  hash?: string;
  linkLabel?: string;
}

export const EMERGENCY_SIGNS: EmergencySign[] = [
  { sign: '叫不醒，也沒有正常呼吸', first: '開始壓胸，請人拿 AED。', hash: 'skills/cpr', linkLabel: 'CPR 與 AED' },
  { sign: '噎到，說不出話、咳不出聲', first: '拍背 5 下、推腹 5 下，交替進行。', hash: 'skills/choking', linkLabel: '噎到急救' },
  { sign: '胸口悶痛、壓迫，或冒冷汗喘不過氣', first: '坐下休息，不要自己開車就醫。' },
  { sign: '臉歪、單側手腳無力、說話不清', first: '記下發作時間，不要餵食、餵藥。' },
  { sign: '接觸過敏原後喘、喉嚨緊或快昏倒', first: '有腎上腺素筆就先打，然後躺平。', hash: 'skills/anaphylaxis', linkLabel: '嚴重過敏' },
  { sign: '大量出血，壓不住或噴出來', first: '用布直接用力壓住，不要掀開。', hash: 'skills/bleeding', linkLabel: '止血' },
  { sign: '抽搐超過 5 分鐘，或第一次發作', first: '護住頭、不塞東西，停止後側躺。', hash: 'skills/seizure', linkLabel: '抽搐與側躺' },
  { sign: '大面積或很深的燒燙傷', first: '流動涼水沖 20 分鐘，其他部位保暖。', hash: 'skills/burn', linkLabel: '燒燙傷' },
];
