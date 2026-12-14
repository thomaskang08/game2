// The ending. Once every join date is verified, the four members who joined in
// the Year of the Ox become suspects. The player opens each one's file, in an
// order the game sets. Three files clear a suspect and tell part of the story;
// the killer's file tells the rest.

export const KILLER_ID = 'groupleader-004';

// In the order they are investigated: the dead man, who is the easiest to
// rule out; the massage dead end; the money; the killer.
export const SUSPECT_IDS = [
  'volunteer-008',
  'volunteer-002',
  'volunteer-001',
  'groupleader-004',
];

// The letter's last line, 牛鬼蛇神, read as four people.
export const FOUR = [
  { id: 'groupleader-004', char: '牛', gloss: 'Ox' },
  { id: 'volunteer-008', char: '鬼', gloss: 'Ghost' },
  { id: 'groupleader-003', char: '蛇', gloss: 'Snake' },
  { id: 'pastor-001', char: '神', gloss: 'God' },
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

// The suspect who was dead long before the killing.
export const DEAD_SUSPECT_ID = 'volunteer-008';

// Each suspect merits further investigation, and the investigation turns up a
// small file of documents: things people wrote or said, like the rest of the
// case file, each with where it came from on its first line. Each file tells
// one part of the story. Beijing's ruling closes the last document of a file.

const doc = (title, content) => ({
  keywords: [],
  date: '2006-09',
  title,
  revealed: false,
  isRead: false,
  content,
});

// ---- Song Changning: the ghost ----

const SONG_NOTEBOOK = doc(
  "Isaac's Notebook",
  `A page from the notebook of Song Changning, kept in English, provided by his mother:

August 28

I stayed behind to stack the chairs. It is my job now and I like it. A room is easier when it is empty.

The laowai and the professor were still at the front, talking fast, the way people talk when they are sure nobody can follow.

I understood everything they said.

I put the last chair down very quietly. They did not turn around.

I told my friend this is a place where people are simply received as they are. I told him to come.

*The lower half of the page has been torn out.*`
);

const SONG_MOTHER = doc(
  "Statement of Isaac's Mother",
  `Field Note: The mother of Song Changning lives alone. His room is as he left it.

She said her son came home in June happier than she had ever seen him and spoke of nothing but the church. In the last week of August he stopped speaking of it. He was found on the last day of the month.

> "Nobody from that church came. Not one. I waited for them to come and tell me what a good boy he was."

One person came, his friend from the university, the short-haired one. He has come every Qingming since and sweeps the stone himself. She said he always asks to sit in the room for a while, and she lets him.

She keeps the notebook because it is in her son's handwriting. She does not read English and has never asked anyone to read it to her.

> "If it was meant for me, he would have written it so I could read it."

Asked about the torn page, she looked at it for some time. She said it was not torn when he died.

---

Note from Beijing: Song Changning died on 31 August 1997. It was recorded as a suicide. The church did not record it at all: he is still listed on the Chart of Servants, under Cleaning. He is ruled out.`
);

// ---- Cui Yu: the dead end ----

const CUI_YU_INTERVIEW = doc(
  'Third Interview - Cui Yu',
  `Field Note: Brother Cui Yu was told that four members joined in the Year of the Ox and that he is one of them. He laughed, then asked whether he needed a lawyer.

He repeated that David was the one to look at. He was asked how he came to know of the photograph, since he is not in it and did not take it. He was quiet for some time.

"Somebody showed it to me. Back in ninety-eight, when it was new. He wanted to know who the woman was. I said that's Ruth, that's David's wife, everybody knows she works there."

"He didn't laugh. It wasn't gossip with him. He wrote her name on the back and put it away."

Asked who, Cui Yu said they never used real names then. "One of the two students who always came together. The one who was left."

He said he had always assumed David found out in the end. He had never asked himself who was standing behind the camera.`
);

const RUTH_STATEMENT = doc(
  'Statement of Ruth',
  `Field Note: Ruth still works at the clinic in the photograph. She asked that her husband not be present.

She confirmed the date. On 12 October 1998 she left the Zhenjiu seminar early and walked back to work. The laowai walked with her because he had an appointment.

> "He had a bad shoulder. He came every two weeks, he lay down, he fell asleep. That is all there is. People want it to be more."

She said he was easy to work on because he did not expect her to talk. She has no English and he had very little Chinese.

> "The last year he came, he paid in Hong Kong dollars and never wanted change. I thought foreigners were just like that."

She stated that David knew nothing of the photograph until our investigator put it in front of him, and that she would have told him herself if anyone had asked her instead of whispering.

She added that we were not the first to ask. Years ago a young man waited outside the clinic for two or three afternoons, then came in and asked her what the foreigner did in there. She told him the same thing.

> "He looked disappointed. As if he had wanted it to be worse."

---

Note from Beijing: The massage clinic leads nowhere. David had no knowledge of it and Cui Yu had no part in it. Cui Yu is ruled out.

Someone followed this trail eight years before we did.`
);

// ---- Wang Can: the money and the diplomas ----

const WANG_CAN_STATEMENT = doc(
  'Statement of Wang Can',
  `Field Note: Wang Can was interviewed at home. Her father, Principal Shi, left for Hong Kong in 2003. She said she would answer anything, provided we did not call him a pastor in front of her.

> "After eighty-nine nobody came and nobody gave. He had a school to run and a church nobody dared to sit in. Then another pastor told him how it is done. Foreigners will pay for a house church in Beijing, but you have to ask them in English, and you need a face they will believe."

She said this is why Professor L was made an elder the month he arrived, and why the laowai was brought to a service the following summer.

> "My father made me a member the same month. I was not asked. The laowai was the visa and the donations were the fare. That was the whole plan. All of us in America."

Asked whether she had wanted to marry him, she said nobody had asked the laowai either.

She stated that the money came, far more than anyone expected. In the summer of 2001 it stopped. The laowai said the donors had lost interest. Her father did not believe him and could not prove it. That November he made the laowai a member and a group leader, so that he would always be in the room.

> "When he disappeared, I was the only person in that church who lost something. Put that in your notes."

She then handed over what her father left in his desk when he went: two letters, a page of accounts and a note. She said he never had to use the letters. It was enough that the professor knew where they were.

She also gave us a letter she found when she was sent to clear the laowai's room. She has never shown it to her father.`
);

const CHINATOWN_LETTERS = doc(
  'Letters to Chinatown',
  `Two letters kept in Principal Shi's desk, provided by Wang Can:

From Professor L to an address in Chinatown, San Francisco, January 1996:

> The department is asking about Midwestern again. They wrote to the address on the certificate and the letter came back.
>
> I need a native teacher here who holds the same degree and will say he studied there. Send him with paper identical to mine. I will see that he is placed.

The reply, February 1996:

> I have a man. Bryan Stenburg. He needs to be out of the country and he does not ask questions.
>
> Same university, same seal, same signature as yours. He will apply to your department as you say. The fee is as before.

*In the margin, in Principal Shi's hand:* The university would not have him. I took him at the school. In the autumn they sent me the professor as well. Two certificates, one seal. Keep these.`
);

const SHI_ACCOUNTS = doc(
  "Principal Shi's Accounts",
  `A page from a notebook kept in Principal Shi's desk, in his hand, provided by Wang Can:

| 2000, fourth quarter | |
| ------- | -------------: |
| Received from Hong Kong, by hand of B. | ¥18743 |
| Rent, Unit 3 | ¥900 |
| Bibles and hymnals | ¥260 |
| **Announced to the fellowship** | **¥1160** |
| L. | ¥5800 |
| Kept | ¥5800 |
| America (Can) | ¥5983 |

June 2001. B. brought ¥141. He says the donors are tired.

September. ¥141 again. L. says write to Hong Kong and ask. I say what do we tell them when they ask what the last two years bought?

November. Made him a member and gave him a group. A man does not steal from his own church.`
);

const BRYAN_LETTER = doc(
  'Letter to Jonathan',
  `A letter found in Bryan Stenburg's room at the school, never posted, provided by Wang Can:

Jonathan,

I never mailed the last one, so you don't know any of this.

You remember how I got here. A guy in Chinatown, a diploma from a school that doesn't exist, and a professor in Beijing who needed a second one on a wall so his own would stop looking strange. That's my whole job. I'm a matching frame.

Turns out I'm good at the other part. I write the letters that make church ladies in Hong Kong cry. A lamb seller, a bicycle repairman, "Eternal Joy". They send money. I carry it back across the border in my jacket, and two men of God split it in an office with the door shut.

Since last summer I've stopped handing it over. I told them the donors got bored. They can't check without writing to Hong Kong themselves, and they can't write to Hong Kong without explaining where the rest of it went. So they smile at me. They made me a group leader.

The principal still thinks I'm marrying his daughter and taking the whole family to America. She's the only decent person in the building and she knows I'm not.

One more trip in the summer and I'm gone. Not home, you know why. Somewhere warm.

Nobody here will miss me. Half of them I couldn't name.

Bryan

---

Note from Beijing: The donations never stopped. Professor L learned this in July 2002, when he wrote to Hong Kong himself, three months too late.

Wang Can gained nothing by this death. She is ruled out.`
);

// ---- Zhang FengDi: the killing and what was done about it ----

const GRAVE_LETTER = doc(
  'Letter at the Grave',
  `A letter found half burned at the grave of Song Changning in April 2002, kept by his mother:

Changning,

I was here at Qingming and had nothing to tell you. Your mother's oranges are still on the stone. Now I have something.

I joined them the month they buried you, like I said I would. Nobody there ever asked me why I came.

For a long time I thought I knew what broke you. You gave up everything to be clean enough for them, and the man they all admired walked into a massage clinic in the middle of the afternoon. I borrowed a camera. I followed him. I thought, so this is what Isaac saw.

I was wrong, and it took me four years to be wrong properly.

It was never the women. It was the money. The letters abroad, the photographs of the lamb seller and the bicycle man, the trips to Hong Kong. Two certificates on two walls with the same seal. I counted what they announced against what they spent *[burned]*

Last autumn your mother let me take your notebook home. I tore out the half page so that she would never have it translated. It goes into the fire with this.

*They were laughing about their university. It is a print shop. The professor said people here will kneel to anything said in English. The laowai said, then keep me talking.*

What took me four years, you learned in one afternoon, stacking chairs.

And still I did nothing. I led my group. I shook his hand.

In January he was translating their chart for the foreigners. Real names this time. He stopped at one and asked me who Song Changning was.

He was not pretending. You were the first person in that church he ever spoke to, and he did not know your name. You are still on their chart, under Cleaning, because a long list looks better abroad. That is what you are to them. A line.

Three nights ago, after the English corner, when the others had gone, he was by the altar *[burned]*

*[burned]* did not turn around.

I went home and waited for the police. Nobody came. On Sunday they told everyone the laowai had gone home. So they are hiding it for me, and I will be at service next week, and we will *[burned]*

I am not sorry about him. I am sorry I went home that summer.

I am burning this so that it reaches you.`
);

const PROFESSOR_NOTE = doc(
  'Note from Professor L',
  `A note in Professor L's hand, kept in Principal Shi's desk, provided by Wang Can:

Principal,

It is done. Do not go to Unit 3 before Sunday.

I do not know who, and I do not want to know, and neither do you. If we ask who, someone will ask why, and then they will open the cabinet. The accounts are in that room. Both certificates are ten minutes' walk from it.

His passport and his bag have gone with him. The school will be told he broke his contract and went home. Foreigners do. Announce it plainly on Sunday and pray for his journey.

Wash the cloth by the altar yourself. Do not give it to the cleaning volunteers.

Whatever he was keeping in Hong Kong is still in Hong Kong. I will write to them in the summer, when it is natural for us to ask.

Burn this.

L.`
);

const SHI_LETTER = doc(
  'Letter from Principal Shi',
  `A letter from Principal Shi to his daughter, posted from Hong Kong in August 2006, provided by Wang Can:

Can,

You will not answer this, and you are right not to.

I have written to the people who are looking for the laowai. I did not sign it. I gave them two zodiac years and a verse, because I am still a coward, and because a foreigner who wants the truth should have to learn how we count.

I know who did it. I have known since that week. He sat in the third row the next Sunday and sang. I looked at him and he looked at me, and we both understood that I would say nothing, because of what I had already carried out of that room.

I did not kill the laowai. My sin is smaller and worse. A boy died in my church in 1997, and I left his name on a list because the list was worth more with him on it. Everything after grew out of that.

You know the old phrase. They shouted it at your grandfather in the street when I was a child. 牛鬼蛇神. I used to think it meant other people.

The ox is the one who waited four years. The ghost is the boy. The snake is the foreigner we brought in. And the god is the one who was supposed to be watching, and was counting money.

That is the four of us. That is my church.

Forgive me or do not.

Your father

---

Note from Beijing: The letter at the grave is unsigned. Zhang FengDi was the other student. He joined in September 1997, the Year of the Ox, and he still leads his group.

Bao Laowai joined in November 2001, the Year of the Snake.`
);

// Each suspect's file, in reading order.
export const FILES = {
  'volunteer-008': [SONG_NOTEBOOK, SONG_MOTHER],
  'volunteer-002': [CUI_YU_INTERVIEW, RUTH_STATEMENT],
  'volunteer-001': [
    WANG_CAN_STATEMENT,
    CHINATOWN_LETTERS,
    SHI_ACCOUNTS,
    BRYAN_LETTER,
  ],
  'groupleader-004': [GRAVE_LETTER, PROFESSOR_NOTE, SHI_LETTER],
};

// Every document of every file, for the documents panel.
export const REPORTS = Object.values(FILES).flat();
