import { NEWSPAPER_AD } from '../constants/newspaper-ad';
import { REJECTION_LETTER } from '../constants/rejection-letter';
import { FAKE_DIPLOMA } from '../constants/fake-diploma';
import { ACCEPTANCE_LETTER } from '../constants/acceptance-letter';
import { ASK_MONEY_LETTER } from '../constants/detective-ask-money';

export const ALL_EVIDENCES = {
  start: [
    {
      type: `image`,
      imageUrl: `src/assets/missing_poster.png`,
    },
    {
      type: `text`,
      text: ASK_MONEY_LETTER,
    },

    {
      type: 'text',
      text: `我决定致信于您，只因经上记着说：
      「你们要彼此认罪，互相代求，使你们可以得医治。」
      ——雅各书 5:16

杀人与被杀的，均属牛，且皆于蛇年入会。
你们老外不懂这些。说了，你们便懂了。

牛鬼蛇神！
2020 March`,
    },
    {
      type: 'text',
      text: `English Corner leader meeting, 10/12/1996
      Wang Shuya,
      Yang Qian,
      Lao wai,
      Zhou zhe,
      Brother Xu
      
      Identified last known location. Found four suspects, find their join date and birth date. Verify victim join date and birth date zodiac matches too.`,
    },
  ],
  america: [
    {
      type: 'text',
      text: NEWSPAPER_AD,
    },
  ],
  'groupleader-004': [
    {
      type: `text`,
      text: REJECTION_LETTER,
    },
    {
      type: `text`,
      text: FAKE_DIPLOMA,
    },
    {
      type: `text`,
      text: ACCEPTANCE_LETTER,
    },
    {
      type: `text`,
      text: `<check list - passport, camera, cash>`,
    },
    {
      type: `text`,
      text: `jounral 1`,
    },
    {
      type: `image`,
      imageUrl: `src/assets/two-laowai.png`,
      name: '1993-01-09',
    },
    {
      type: `text`,
      text: `jounral 2`,
    },
  ],
};
