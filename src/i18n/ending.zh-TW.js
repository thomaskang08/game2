// The ending's choices and notes in Traditional Chinese. The choices are
// shown translated, but kept and checked in English (constants/reports).

export const REASONS_ZH_TW = {
  'Was abroad at the time': '當時人在國外',
  'Was in hospital at the time': '當時正在住院',
  'Died before the disappearance': '在失蹤案之前就已過世',
  'Had not yet joined the church': '當時還沒有入會',
  'Was in custody at the time': '當時正被羈押',
  'Had already left the church': '當時已經離開教會',
  'Was in another city that month': '那個月人在別的城市',
  'Never met the victim': '從未見過被害人',
  'Was a child at the time': '當時還是個孩子',
  'Was seen elsewhere by witnesses': '有目擊者看見他當時在別處',
  'Jealousy over a woman': '為了一個女人而嫉妒',
  'To escape a marriage': '為了逃避一樁婚事',
  'To take the overseas money': '為了侵吞海外的捐款',
  'To stop him exposing the money': '為了阻止他揭發捐款的事',
  'To hide a false diploma': '為了掩蓋假學歷',
  "Revenge for a friend's death": '為朋友的死報仇',
  'He was blackmailing them': '被害人在勒索他',
  'A quarrel over leading the English corner': '為了誰帶英文角而起爭執',
  'To protect the church from the authorities': '為了保護教會不被當局查辦',
  'Hatred of foreigners': '仇視外國人',
};

const COUNT_ZH = ['零', '一', '兩', '三', '四', '五'];
export const crossNoteZh = count =>
  `北京來函：教會已被拆除，十字架也被拆了下來。在十字架裡找到了${COUNT_ZH[count] ?? count}份文件。`;
