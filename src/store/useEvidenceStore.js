import { NEWSPAPER_AD } from '../constants/newspaper-ad';
import { REJECTION_LETTER } from '../constants/rejection-letter';
import { ACCEPTANCE_LETTER } from '../constants/acceptance-letter';
import { ASK_MONEY_LETTER } from '../constants/detective-ask-money';
import { ANONYMOUS_LETTER } from '../constants/anonymous-letter';
import { ENGLISH_CORNER_MEETING } from '../constants/english-corner-meeting';
import { TRAVEL_CHECKLIST } from '../constants/travel-checklist';
import {
  ELDER_004_COMPLAINT_LETTER,
  ELDER_004_ENGLISH_CORNER_PAMPHLET,
  ELDER_004_POEM,
  ELDER_004_HEAVEN_SECRET,
  ELDER_004_COMPLAIN_LEADER,
  ELDER_004_BIBLE_NOTES,
} from '../constants/elder-004';

export const ALL_EVIDENCES = {
  start: [
    {
      type: `image`,
      imageUrl: `src/assets/missing_poster.png`,
      name: 'scratched date/no age',
    },
    {
      type: `text`,
      text: ASK_MONEY_LETTER,
    },

    {
      type: 'text',
      text: ANONYMOUS_LETTER,
    },
    {
      type: 'text',
      text: ENGLISH_CORNER_MEETING,
    },
  ],
  america: [
    {
      type: 'text',
      text: NEWSPAPER_AD,
    },
    {
      type: 'text',
      text: 'letter to ask for recommendation letter from his brother',
    },
    {
      type: 'text',
      text: REJECTION_LETTER,
    },
    {
      type: 'text',
      text: 'Fake diploma (Professor Li also has the same one)',
    },
    {
      type: 'text',
      text: ACCEPTANCE_LETTER,
    },
    {
      type: 'text',
      text: "Happy thanksgiving, I'm legit now, A leader in English corner. I won't miss home anymore this Christmas.",
    },
    {
      type: `text`,
      text: TRAVEL_CHECKLIST,
    },
  ],
  'groupleader-004': [
    {
      type: `text`,
      text: 'picture English corner',
    },
    {
      type: `text`,
      text: 'photo with brother',
    },
    {
      type: `text`,
      text: 'Landed way too early, met a few colleagues, girl kind of cute',
    },
    {
      type: `text`,
      text: 'classroom photo',
    },
    {
      type: `text`,
      text: 'bored, all I do take photos. ask the girl out, girl walked away.',
    },
    {
      type: 'text',
      text: 'classroom photo 2',
    },
    {
      type: `text`,
      text: 'The girl asked if I want to have a good time. It was a church. Met old guy in church,went through a lot if you know anything about Chinese history.',
    },
    {
      type: `text`,
      text: 'Suan ming tu from Xu says you two are no match.',
    },
    {
      type: `text`,
      text: 'One year has passed with no time, so much happened.  that old is still on me, that’s one that will never change. Thought becoming a church member would make him on his side, totally got Shuya if not for, but now I need to respect him more because he joined the church more than 10 years earlier than me',
    },
  ],
  'groupleader-003': [
    {
      type: 'text',
      text: "I don't want people to think I learned English just to lure laowai. He's way too over the board, and he doesn't know to be subtle.",
    },
    {
      type: 'text',
      text: 'I borrowed laowai camera, and he sent me these photos, which is too open but I appreciate the photos',
    },
    {
      type: 'text',
      text: "I tried to read the English bible today and I think it's actually easier to understand",
    },
    {
      type: 'text',
      text: 'Vocabulary list note',
    },
    {
      type: 'text',
      text: "反馈表 don't mention identifiable info, she wrote it and returned with a note from Xu mentioning Jiang (English worship song is weird, I'm not a member yet this form is for member, but I think it's weird) (Wang join 1)",
    },
    {
      type: 'text',
      text: 'Lao wai joined the church, not a good look cause rumor. (Wang join 2 solve)',
    },
    {
      type: 'text',
      text: 'Lao wai camera had a much better camera than Zhou. And Zhou no longer can brag about his china made camera, the Chinese date red print is ugly anyways.',
    },
    {
      type: 'text',
      text: 'Burned all letter with him',
    },
    {
      type: 'text',
      text: 'Yang’s sad because I sent her present, but I think her husband don’t remember my 30th birthday',
    },
  ],
  'deacon-002': [
    {
      type: 'text',
      text: "Pretty girl Wang shuya has a journal, I'm doing it too.",
    },
    {
      type: 'text',
      text: 'Wang shuya English is way worse than mine',
    },
    {
      type: 'text',
      text: 'I tried to ask Shuya about Laowai and is there something, but decided to leave it. I hope she becomes church member during easter, so I can ask her as an older church member to not hide secret. (Wang join 3 solve, Yang join 1)',
    },
    {
      type: 'text',
      text: 'English leader Trip with Shuya, Laowai, and Zhuozhe (photo copy)',
    },
  ],
  'deacon-001': [
    {
      type: 'text',
      text: 'Forrest Pump poster',
    },
    {
      type: 'text',
      text: "Testimony, before, after I joined, stopped watching hollywood movies easy, even Forrest Pump, it's not good for my addiction. (Join 1)",
    },
    {
      type: 'text',
      text: 'English corner rules- only church member can be a leader. (Join 2)',
    },
    {
      type: 'text',
      text: 'English corner notes and schedule (add a permanent English corner banner, approved by Pastor)',
    },
    {
      type: 'text',
      text: 'English questions to ask Laowai',
    },
    {
      type: 'text',
      text: 'Tou pai laowai he wang shuya',
    },
    {
      type: 'text',
      text: 'Tou pai wang shuya',
    },
    {
      type: 'text',
      text: 'Church photos (yang qian join conference, shorts)',
    },
    {
      type: 'text',
      text: 'Church new year photo',
    },
    {
      type: 'text',
      text: 'English corner photo yang qian group leader (Yang join 2)',
    },
  ],
  'elder-004': [
    {
      type: 'text',
      text: ELDER_004_COMPLAINT_LETTER,
    },
    {
      type: 'text',
      text: 'Established on Jan 1983 (dog year), code name Yong Xing Elementary school',
    },
    {
      type: 'text',
      text: ELDER_004_ENGLISH_CORNER_PAMPHLET,
    },
    {
      type: 'text',
      text: ELDER_004_POEM,
    },
    {
      type: 'text',
      text: ELDER_004_HEAVEN_SECRET,
    },
    {
      type: 'text',
      text: ELDER_004_COMPLAIN_LEADER,
    },
    {
      type: 'text',
      text: ELDER_004_BIBLE_NOTES,
    },
  ],
};
