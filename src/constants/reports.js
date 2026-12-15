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
  'groupleader-004': { top: -120, left: 410, rotate: -14 },
  'volunteer-008': { top: 190, left: -190, rotate: 9 },
  'volunteer-001': { top: 300, left: 430, rotate: -7 },
  'volunteer-002': { top: -140, left: -130, rotate: 17 },
};

// Each suspect merits further investigation, and the investigation turns up a
// small file of documents: things people wrote or said, like the rest of the
// case file, each with where it came from on its first line. Each file tells
// one part of the story.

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
  'Journal I',
  `**1995.01**

I write in English because nobody can read it.

I have a best friend now. He told the teacher they cheated in the exam. Then every day they make things difficult for him.

There was fight in the dorm. I punched one. I remember falling.

The school says I can't go there anymore. They are rich kids.

I have a best friend now.`,
  {
    keywords: ['riveroakdorm373', 'riveroak373', 'dorm373', 'riveroakdorm'],
    lockedBy: 'stamp:volunteer-008',
  }
);

const SONG_NOTEBOOK = doc(
  'Journal II',
  `**1997.08**

My English is getting better now, how ironic.

Tonight, I stayed late at the church to put away the chairs after the meeting.

Laowai and professor L were still talking near the front of the room. They were speaking English, and they thought nobody else could understand them.

But I could understand every word.

This is something else. 

They were talking about Hong Kong. Professor L said Hong Kong also needs proof, to show their own people that the work here is real. If we give them something to show, they will send money back. Laowai said then we send them pictures of Bibles. He said he is good at pictures.`,
  {
    keywords: ['riveroakdorm373', 'riveroak373', 'dorm373', 'riveroakdorm'],
    lockedBy: 'stamp:volunteer-008',
  }
);

// ---- Wang Can: the money and the diplomas ----

const SHI_TO_PROFESSOR = doc(
  'Letter to Professor L',
  `December 1995

Dear Professor L,

Peace to you this Christmas.

The Lord has been patient with us. Since 1989 our doors have been nearly shut, and a shut door lets in neither wind nor blessing. I believe the season is changing. The mainland is building its faith brick by brick, and it cannot build alone. It needs God's help, and God, in my experience, sends His help through people who can write a good letter. The Apostle Paul built half the church with letters, and he was never too proud to mention a collection in them.

Our name is Everlasting Prosperity. I have long felt that we honour only the first word.

There are brothers and sisters overseas who long to open their hands to China, and they open them most readily to a man of learning, who can speak to them in their own language about our needs. You are such a man. Your years at Midwestern International University have prepared you for this work in ways that I am sure even you did not expect.

I hear that you may not be staying at the university much longer. I was sorry to hear it, and not very surprised.

I had the pleasure of seeing your certificate when I visited your department. It is a handsome piece of paper, and I have never understood the modern habit of writing to America to ask about such things. The principal of a small school has no such habits. I look at a man's certificate once, with admiration, and then I hang it on the wall.

There is a place for you at my school when you need one, and a place among our elders when the new school year begins.

Let us open the door together, Professor L, and see what prosperity the Lord sends through it. What He sends, we will steward quietly, as shepherds should.

In His service,  
Principal Shi`,
  {
    keywords: ['41planetreeroad', 'planetreeroad'],
    lockedBy: 'letter',
  }
);

const FOUR_CHARACTERS = doc(
  'Four Characters',
  `*A page in Principal Shi's hand, found with his papers*

**牛** The ox.

The killer. The true one. To "[blow the ox](<吹牛 (chuī niú): literally "to blow the ox". To boast, to bluff.>)" is to boast. Ours pulled a foreigner across an ocean to stand beside it, so that two lies would look like one truth. Whoever carries the knife into the house is the killer, whatever hand is on it at the end.

**鬼** The demon. Also, the ghost.

Every outsider is called a [ghost](<鬼佬 (gweilo): Cantonese, literally "ghost man". A common word for a Westerner in Hong Kong.>). Ours came with nothing and was believed by everyone. It can't be trusted. It is a ghost in fact now.

**蛇** The snake.

The victim. The true one. It is no demon. It keeps still. It hears through the floor and understands more than anyone thinks.`,
  {
    keywords: ['41planetreeroad', 'planetreeroad'],
    lockedBy: 'letter',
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

In January, he was translating the church membership chart for some foreigners. He used the real names this time. He stopped at one and asked me who Song Changning was.

I told him.

He didn't seem to remember you.

That's when I have decided.

I'm not going to burn this letter at your grave on Qingming. I don't believe in that anymore. I'll read it there, then delete it. You'll hear it.
`,
  { keywords: ['acerw3d416', 'w3d416'], lockedBy: 'doc:Journal I' }
);

// Each suspect's file, in reading order.
export const FILES = {
  'volunteer-008': [SONG_WINTER, SONG_NOTEBOOK],
  'volunteer-002': [],
  'volunteer-001': [SHI_TO_PROFESSOR, FOUR_CHARACTERS],
  'groupleader-004': [GRAVE_LETTER],
};

// The ending is one trail, and each lock below is a step of it:
//   'stamp:<id>'  the suspect's stamp has been clicked
//   'doc:<title>' that document has been found
//   'letter'      the second letter has been read
// Accusing Song Changning gives his dorm; the journals found there show who
// his friend was; accusing that friend then gives his laptop; the letter on
// the laptop makes the accusation stick; and the second letter gives the
// address where the pastor's papers are.
export const KILLER_ID = 'groupleader-004';
export const KILLER_LEAD_TITLE = 'Journal I';
export const KILLER_PROOF_TITLE = 'Letter to Isaac';

// Shown once the chart is marked.
export const ACCUSE_NOTE = `Note from Beijing: Four members joined in the Year of the Ox. One of them killed Bryan Stenburg. Click a stamp to accuse.`;

// What Beijing answers to each accusation.
export const NOTES = {
  'volunteer-008': `Note from Beijing: Song Changning, also known as Isaac, was a former university student. His death was recorded as a suicide in August 1997, years before the disappearance. He is ruled out. He lived in River Oak Dorm 373.`,
  'volunteer-002': `Note from Beijing: The massage clinic leads nowhere. David had no knowledge of it and Cui Yu had no part in it. Cui Yu is ruled out.`,
  'volunteer-001': `Note from Beijing: Wang Can was in Shanghai during the month Bryan disappeared. She is ruled out.`,
};

// The killer's answer depends on what has been found.
export const KILLER_NOTES = {
  nothing: `Note from Beijing: Zhang FengDi joined in September 1997. Nothing we hold ties him to the foreigner. A join date is not evidence.`,
  lead: `Note from Beijing: Zhang FengDi shared River Oak Dorm 373 with Song Changning. His laptop, an Acer W3D-416, has been seized.`,
  proof: `Note from Beijing: The letter recovered from Zhang FengDi's laptop is enough. He has been detained.`,
};

// The second letter, which arrives once the killer has been accused. It
// gives the last address and the fourth of the four characters.
export const SECOND_LETTER = `

你们找到了那只手。
手，不是凶手。

我留下的，在我女儿那里：
上海，梧桐路41号。

我曾是那家里的神。
一切由我而起。牛，是我请进来的。

再问：谁是真的牛，鬼，蛇，神？

这叫，牛鬼蛇神!`;

export const SECOND_LETTER_ENGLISH = `

You have found the hand.
The hand is not the killer.

What I kept is with my daughter:
41 Plane Tree Road, Shanghai.

I was the god of that house.
I started all of it. I brought in the ox.

Now ask: who is the true ox, the true demon, the true snake, the true spirit?

This is called, Ox-demons and snake-spirits!`;

// The people a character can be put on: the four it belongs to, and the
// three other suspects.
export const TRAY_IDS = [
  ...FOUR.map(entry => entry.id),
  'groupleader-004',
  'volunteer-001',
  'volunteer-002',
];

// Every document of every file, for the documents panel.
export const REPORTS = Object.values(FILES).flat();
