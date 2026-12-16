// The ending. Once every join date is verified, the four members who joined in
// the Year of the Ox become suspects. Each one's stamp gives a note from
// Beijing with a word to search, and that search finds their documents.

// The four, in the order the notes are easiest to follow: the dead man, the
// massage dead end, the one who struck the blow, and Wang Can, whose
// documents are her father's papers.
export const SUSPECT_IDS = [
  'volunteer-008',
  'volunteer-002',
  'groupleader-004',
  'volunteer-001',
];

// The letter's last line, 牛鬼蛇神, read as four people. These are not the
// killer and victim the join dates give: they are the ones the letter's
// writer held to be the true killer, the true victim, and the two who stood
// by.
export const FOUR = [
  { id: 'elder-002', char: '牛', gloss: 'Ox' },
  { id: 'groupleader-003', char: '鬼', gloss: 'Demon, ghost' },
  { id: 'volunteer-008', char: '蛇', gloss: 'Snake' },
  { id: 'pastor-001', char: '神', gloss: 'Spirit, god' },
];

// Where the ox stamp lands beside each suspect's card on the chart, in the
// card's own pixels (a card is 570 by 650), and how it is tilted. The spots
// are fixed but chosen to look as if someone stamped the chart by hand.
export const STAMP_SPOTS = {
  'groupleader-004': { top: -75, left: 455, rotate: -14 },
  'volunteer-008': { top: 235, left: -145, rotate: 9 },
  'volunteer-001': { top: 345, left: 475, rotate: -7 },
  'volunteer-002': { top: -95, left: -85, rotate: 17 },
};

// Each suspect merits further investigation, and the investigation turns up a
// small file of documents: things people wrote or said, like the rest of the
// case file, each with where it came from on its first line. Each file tells
// one part of the story.

// The search that the cross above the pastor runs: "secret".
export const SECRET_QUERY = '秘密';

const doc = (title, content, extra = {}) => ({
  keywords: [],
  date: '2006-09',
  title,
  revealed: false,
  isRead: false,
  content,
  ...extra,
});

// ---- Song Changning: the ghost ----

const SONG_WINTER = doc(
  "Isaac's Journal I",
  `**1995.01**

I write in English because nobody can read it.

I have a best friend now. He told the teacher they cheated in the exam. Then every day they make things difficult for him.

There was fight in the dorm. I punched one. I remember falling.

The school says I can't go there anymore. They are rich kids. I guess it's a good thing. No more River Oak Dorm 373.

I have a best friend now.`,
  {
    keywords: ['riveroakdorm373', 'riveroak373'],
    date: '1995-01',
  }
);

const SONG_NOTEBOOK = doc(
  "Isaac's Journal II",
  `**1997.08**

I am twenty this year. My English is getting better now, how ironic.

Tonight, I stayed late at the church to put away the chairs after the meeting.

Laowai and professor L were still talking near the front of the room. They were speaking English, and they thought nobody else could understand them.

But I could understand every word.

They said Hong Kong. Professor L said Hong Kong needs proof, to show their own people that the work here is real. Give them something to show so they will send money back. Laowai said then we send pictures of Bibles. He said he is good at pictures.

I don't have the courage to tell the truth, like my friend in River Oak Dorm 373. I no longer have faith.`,
  {
    keywords: ['riveroakdorm373', 'riveroak373'],
    date: '1997-08',
  }
);

// ---- Wang Can: the money and the diplomas ----

const SHI_TO_PROFESSOR = doc(
  'Letter to Professor L',
  `March 1996

Dear Professor L,

Peace to you this Easter.

The Lord has been patient with us. Since 1989 our doors have been nearly shut, and a shut door lets in neither wind nor blessing. I believe the season is changing. The mainland is building its faith brick by brick, and it cannot build alone. It needs God's help, and God, in my experience, sends His help through people who can write a good letter. The Apostle Paul built half the church with letters, and he was never too proud to mention a collection in them.

Our name is Everlasting Prosperity. I have long felt that we honour only the first word.

There are brothers and sisters overseas who long to open their hands to China, and they open them most readily to a man of learning, who can speak to them in their own language about our needs. You are such a man. Your years at Midwestern International University have prepared you for this work in ways that I am sure even you did not expect.

I hear that you may not be staying at the university much longer. I was sorry to hear it, and not very surprised.

I had the pleasure of seeing your certificate when I visited your department. It is a handsome piece of paper, and I have never understood the modern habit of writing to America to ask about such things. The principal of a small school has no such habits. I look at a man's certificate once, with admiration, and then I hang it on the wall.

That reminds me, I owe you an apology. A letter for you came to my school last month, from San Francisco, and I opened it by accident before I noticed the name. I have left it on your desk for you to collect. If you cannot find it, please do not worry. I am careful with letters, and I always keep a copy of them.

There is a place for you at my school when you need one, and a place among our elders when the new school year begins.

Let us open the door together, Professor L, and see what prosperity the Lord sends through it. What He sends, we will steward quietly, as shepherds should.

In His service,  
Principal Shi`,
  {
    keywords: [SECRET_QUERY],
    lockedBy: 'cross',
    date: '1996-03',
  }
);

const CHINATOWN_REPLY = doc(
  'Letter from Chinatown',
  `February 1996

Professor L,

I have a man for you. A [gweilo](<鬼佬 (gweilo): Cantonese, literally "demon man" or "ghost man". A common word for a Westerner.>), Bryan Stenburg. He needs to be out of the country and he does not ask questions.

Same university, same seal, same signatures as yours. A photograph of his is enclosed so you can see for yourself. He will come to you as an English teacher, as you asked.

The fee is as before.

![diploma](./assets/diploma.png)`,
  {
    keywords: [SECRET_QUERY],
    lockedBy: 'cross',
    date: '1996-02',
  }
);

// ---- Zhang FengDi: the killing and what was done about it ----

const GRAVE_LETTER = doc(
  'Last Letter to Isaac',
  `April 2002

Isaac,

I still use your shepherd name, ironic as it may be. It was the last thing you asked me to do.

You shouldn't have gotten down from your bunk that night. And stop telling me my guilt can be washed away, I know you still want to.

I always knew there was more to it than the massage clinic. I just didn't know what could have driven you so far.

I wish I had understood sooner.

In January, the [foreign devil](<洋鬼子 (yáng guǐzi): literally "foreign demon". An old insult for a Westerner, also translated "foreign devil".>) was translating the church membership chart for some foreigners. He used the real names this time. He stopped at one and asked me who Song Changning was.

I told him.

He didn't seem to remember you.

That's when I have decided.

I'm not going to burn this letter at your grave on Qingming. I don't believe in that anymore. I'll read it there, then delete it. You'll hear it.
`,
  { keywords: ['acerw3d416', 'w3d416'], date: '2002-04' }
);

// Each suspect's file, in reading order.
export const FILES = {
  'volunteer-008': [SONG_WINTER, SONG_NOTEBOOK],
  'volunteer-002': [],
  'volunteer-001': [SHI_TO_PROFESSOR, CHINATOWN_REPLY],
  'groupleader-004': [GRAVE_LETTER],
};

// The documents of the tray part carry lockedBy: 'cross', and cannot be
// found until the red cross above the pastor has been clicked. That cross
// appears once the second letter has been read.

// Shown once the chart is marked.
export const ACCUSE_NOTE = `Four members joined in the Year of the Ox. Click a stamp to give your verdict.`;

// The accusation. For each suspect the player answers either with what
// rules them out or, for the killer, with why they did it. The two lists
// share no entry, so an answer also says which kind it is.
export const ALIBIS = [
  'Was abroad at the time',
  'Was in hospital at the time',
  'Died before the disappearance',
  'Had not yet joined the church',
  'Was in custody at the time',
  'Had already left the church',
  'Was in another city that month',
  'Never met the victim',
  'Was a child at the time',
  'Was seen elsewhere by witnesses',
];
export const MOTIVES = [
  'Jealousy over a woman',
  'To escape a marriage',
  'To take the overseas money',
  'To stop him exposing the money',
  'To hide a false diploma',
  "Revenge for a friend's death",
  'He was blackmailing them',
  'A quarrel over leading the English corner',
  'To protect the church from the authorities',
  'Hatred of foreigners',
];
export const VERDICTS = {
  'volunteer-008': 'Died before the disappearance',
  'volunteer-002': 'Was in custody at the time',
  'volunteer-001': 'Was in another city that month',
  'groupleader-004': "Revenge for a friend's death",
};

// The second letter, which arrives once all four suspects have been judged
// rightly. It
// names the true killer as the ox that boasts, says who the god was, and
// says where the proof is.
export const SECOND_LETTER = `

你们找到了杀人的牛。
他只是那只手。

但真的牛，是吹牛的牛。
他才是真凶，因为鬼是他请进来的。

蛇死了，是被害的。
不是人们看见的那个，是人们忘记的那个。
他才是真的蛇，他生来就是。

我曾是那家里的神。
真的牛，是我请进来的。

「他从起初是杀人的，不守真理，因他心里没有真理。」
——约翰福音 8:44

看我头上的十字架！`;

export const SECOND_LETTER_ENGLISH = `

You have found the ox that killed.
He is only the hand.

But the true ox is the boasting ox. He puffs up the ox.
That ox is the true killer, since he brought in the demon.

The snake is dead. Not the one people notice, the one people forget.
He is the true snake. He was born as one.

I was the spirit of that house. Its god.
I brought the true ox in.

"He was a murderer from the beginning, not holding to the truth, for there is no truth in him." — John 8:44

See the cross above me!`;

// Shown the first time the cross is clicked.
const COUNT_WORDS = ['No', 'One', 'Two', 'Three', 'Four', 'Five'];
export const crossNote = count =>
  `Note from Beijing: The church was demolished and its cross was taken down. ${COUNT_WORDS[count] ?? count} ${count === 1 ? 'document was' : 'documents were'} found inside it.`;

// The English of the second letter with its hover hint, for the paper and
// for the documents.
export const SECOND_LETTER_ENGLISH_HINTED = SECOND_LETTER_ENGLISH.replace(
  'puffs up the ox',
  '[puffs up the ox](<吹牛 (chuī niú): literally "to blow up the ox". To boast, to bluff.>)'
);

// Beijing's request for an accusation and the second letter are also kept as
// documents, added to the player's own when each is first shown, since
// neither can be called up again. The player has just read them, so they are
// never marked unread.
export const ACCUSE_NOTE_TITLE = 'Note on the Four Suspects';
export const SECOND_LETTER_TITLE = 'The Second Letter';
const KEPT = [
  doc(ACCUSE_NOTE_TITLE, ACCUSE_NOTE, { isRead: true }),
  // English only, like the first letter in the documents.
  doc(SECOND_LETTER_TITLE, SECOND_LETTER_ENGLISH_HINTED.trim(), {
    isRead: true,
  }),
];

// Every document of the ending, for the documents panel.
export const REPORTS = [...Object.values(FILES).flat(), ...KEPT];

// The documents hidden in the cross.
export const CROSS_TITLES = REPORTS.filter(
  report => report.lockedBy === 'cross'
).map(report => report.title);
