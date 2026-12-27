// Traditional Chinese documents, batch D: the pictures, which need only a
// title and search words, and the two notes kept from the ending. See
// docs/zh-glossary.md.
import { SECOND_LETTER } from '../../constants/reports.js';

const PART_D = {
  'Yong An Gathering': {
    title: '永安聚餐',
    keywords: ['永安'],
  },
  'English Corner I': {
    title: '英文角 I',
    keywords: ['海鷗', '海鸥'],
  },
  'Titanic Ticket': {
    title: '鐵達尼號電影票',
    keywords: ['鐵達尼號', '铁达尼号', '泰坦尼克'],
  },
  Massage: {
    title: '按摩',
    keywords: ['路得'],
  },
  'English Corner II': {
    title: '英文角 II',
    keywords: ['海鷗', '海鸥'],
  },
  'Yong An Coupon': {
    title: '永安飯館優惠券',
    keywords: ['永安'],
  },
  'Missing Poster': {
    title: '尋人啟事',
    keywords: ['永興路3單元', '永兴路3单元'],
  },
  'Postcard from Shanghai': {
    title: '上海明信片',
  },
  'Note on the Four Suspects': {
    title: '四名嫌疑人',
    content: '四名成員在牛年入會。點擊印章，做出你的判斷。',
  },
  // The letter as it was written, in simplified characters, like the first.
  'The Second Letter': {
    title: '第二封信',
    content: SECOND_LETTER.trim(),
  },
};

export default PART_D;
