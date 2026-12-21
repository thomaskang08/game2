// The hint option in Settings marks a member's Join Date once the player has
// what it takes to work it out. For each member: the documents that must be
// in the archive (found, opened or not), and the members whose dates must
// already be found (their field notes are part of the evidence, or the chart
// order or who is who depends on them). The order they are met in does not
// matter.
//
// allOthersSolvedBut: the member can only be placed by elimination, once
// everyone else but the listed members is solved.

const SUN_LIHUA = 'volunteer-007';
const CHEN_XIN = 'volunteer-005';

export const HINT_NEEDS = {
  // The chart itself gives the founding date.
  'pastor-001': {},
  'groupleader-003': {
    found: ['Letter to Family', 'The New Lead', 'Rejection Letter'],
  },
  'volunteer-010': { found: ['Overseas Missionary Jan. 2000'] },
  'volunteer-009': { found: ['Overseas Missionary Jan. 2000'] },
  'volunteer-008': {
    found: ['Newspaper Stand Owner', 'Spread the News', 'Rejection Letter'],
  },
  'volunteer-003': { found: ['Labor Day Celebration'] },
  'volunteer-006': {
    found: ['Share Your Reflection I', 'Yong An Gathering', 'Yong An Coupon'],
  },
  'deacon-003': {
    found: ['Zhenjiu Event Pamphlet', 'Feedback Letters - Zhenjiu'],
  },
  'deacon-002': { found: ['Letter from BSM', 'Yong An Gathering'] },
  'groupleader-004': {
    found: ['Newspaper Stand Owner', 'Justice for Isaac'],
    solved: ['volunteer-008', 'deacon-002'],
  },
  'deacon-001': {
    found: [
      'Share Your Reflection II',
      'Testimony - Esther',
      'Fellowship Survey - September 1993',
    ],
  },
  'volunteer-002': {
    found: [
      'English Corner I',
      'Share Your Accusation',
      'Warning Letter',
      'Suggestions from Bao Laowai',
    ],
  },
  'elder-001': {
    found: ['Heaven Secret', 'English Corner I', 'Feedback Letters - Zhenjiu'],
  },
  'elder-002': {
    found: [
      'Welcome Letter',
      'Share Your Reflection II',
      'Bridge of Grace Announcement',
    ],
  },
  'groupleader-001': {
    found: ['David Testimony', 'Titanic Ticket'],
    solved: ['groupleader-004'],
  },
  'volunteer-004': {
    found: ['Massage', 'Zhenjiu Event Pamphlet', 'Zodiac Complaint'],
  },
  'groupleader-002': {
    found: [
      'Grateful of Bridge of Grace',
      'New Sister Joins Bridge of Grace',
      'Accusation',
    ],
    solved: ['groupleader-003'],
  },
  'volunteer-001': {
    found: ['Spread the News'],
    solved: ['groupleader-002', 'pastor-001', 'volunteer-008', 'volunteer-002'],
  },
  [SUN_LIHUA]: {
    found: ['Feng Shui 3667', 'Internal Notice - Fellowship Pause'],
    allOthersSolvedBut: [SUN_LIHUA, CHEN_XIN],
  },
  [CHEN_XIN]: { solved: [SUN_LIHUA, 'elder-002'] },
};

// Wrong guesses on one member, in one visit, before the game points out the
// hint option. It is only done once.
export const HINT_NUDGE_AFTER = 5;

export function canIdentify(id, persons, evidences) {
  const needs = HINT_NEEDS[id];
  if (!needs) return false;
  const isSolved = other => Boolean(persons[other]?.guessedDate);
  const isFound = title =>
    evidences.some(evidence => evidence.title === title && evidence.revealed);
  if (!(needs.found ?? []).every(isFound)) return false;
  if (!(needs.solved ?? []).every(isSolved)) return false;
  if (needs.allOthersSolvedBut) {
    const others = Object.keys(persons).filter(
      other => !needs.allOthersSolvedBut.includes(other)
    );
    if (!others.every(isSolved)) return false;
  }
  return true;
}
