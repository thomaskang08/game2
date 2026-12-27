// The Traditional Chinese text of the documents, by each document's English
// title, which stays the document's id in saves and in the code. A document
// not listed here shows its English text.
//
// Each entry: { title, content, keywords }, and date where it differs.
// keywords are added to the English ones, so a document can be found in
// either language. Names are given in both traditional and simplified
// characters, since players type either.
//
// The anonymous letters are the originals, in simplified characters, as they
// were written in Beijing (docs/localization.md, the props rule).
import PART_A from './zh-docs/part-a.js';
import PART_B from './zh-docs/part-b.js';
import PART_C from './zh-docs/part-c.js';
import PART_D from './zh-docs/part-d.js';

const DOCUMENTS_ZH_TW = {
  // In Chinese, New Lead Notice is Jonathan's letter to the player, a
  // Taiwanese investigator: why they have the file. It keeps the notice's
  // work: Bryan's names, the detective's name to search, and the victim being
  // Bryan. Dated after the anonymous letter, which it speaks of.
  'New Lead Notice': {
    title: 'Jonathan 的來信',
    date: '2006-08',
    content: `您好：

我是 Jonathan Stenburg。我的兄弟 Bryan Stenburg 2002 年在北京失蹤，當地人叫他「包老外」。

之前請的偵探張德龍說他找到了新消息，卻要我再付一萬元人民幣，才肯重啟調查。我付不起，也不再信任他。他之前的信，搜尋他的名字就能找到。

最近有人寄來一封匿名信，提到了殺人的和被殺的。我有充分理由相信，信中說的被害人，就是我的兄弟。信上還說「你們老外不懂這些」。他說得沒錯：很多事情，只有熟悉那個地方的人才看得出來。我需要一位讀得懂這些資料、又能在華人圈子裡打聽消息的人。

原本是英文的資料，我都已請人譯成中文，方便您審閱。目前所有的資料都附在這裡，拜託您了。

Jonathan`,
    keywords: ['jonathan', '強納森'],
  },

  'Detective Letter': {
    title: '偵探來信',
    content: `Jonathan Stenburg 先生：

如先前所談，經過大量實地調查，我已查明 Bryan 最後一次被人看見的地點，是「北京永興家庭教會」。

很遺憾，我無法再繼續處理這個案子。

若您希望繼續，需另付一萬元人民幣，作為後續調查工作及相關開支。

此致
偵探 張德龍
2003-01-26`,
    keywords: [
      '張德龍',
      '张德龙',
      '張偵探',
      '张侦探',
      '強納森',
      '永興家庭教會',
      '永兴家庭教会',
    ],
  },

  'The New Lead': {
    title: '新線索',
    content: `我决定致信于您，只因经上记着说：

「你们要彼此认罪，互相代求，使你们可以得医治。」——雅各书 5:16

杀人的，于牛年入会。

被杀的，于蛇年入会。

你们老外不懂这些。说了，你们便懂了。

这叫，[牛鬼蛇神](<文化大革命期間（1966–1976）用來醜化所謂「敵人」的說法。>)！`,
    keywords: [],
  },

  'Note from Beijing': {
    title: '北京來函',
    content: `#### 重要 · 北京來函

此線索可信，值得深入調查。請查明每位成員正式入會的時間。請注意，有些人在正式入會前，已經來聚會多年。圖表左側列有各生肖對應的年份。

案件資料已全數歸檔，見右側面板：
- 搜尋 ![](icon:search)：可依寫信人或收信人，或文中的地點與特殊詞語查找紀錄。
- 只在紀錄中被提到的名字，未必能搜到那份紀錄。
- 選取文件中的任何文字，即可搜尋，或加入筆記。

整理資料時，圖表右下角的筆記本 ![](icon:notebook) 或許很有幫助。更多遊戲選項，請見右側面板的設定 ![](icon:settings)。`,
    keywords: [],
  },
  // The rest, in four parts by storyline (zh-docs/).
  ...PART_A,
  ...PART_B,
  ...PART_C,
  ...PART_D,
};

export default DOCUMENTS_ZH_TW;
