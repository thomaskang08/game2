// Words too common to be worth searching for on their own.
const STOP_WORDS = new Set([
  'a',
  'an',
  'the',
  'of',
  'and',
  'or',
  'to',
  'in',
  'on',
  'at',
  'for',
  'by',
  'with',
  'from',
  'as',
  'is',
  'are',
  'was',
  'were',
  'be',
  'been',
  'it',
  'its',
  'this',
  'that',
  'these',
  'those',
  'i',
  'me',
  'my',
  'we',
  'our',
  'you',
  'your',
  'he',
  'him',
  'his',
  'she',
  'her',
  'they',
  'them',
  'their',
  'not',
  'no',
  'so',
  'but',
  'if',
  'do',
  'did',
  'has',
  'have',
  'had',
  's',
]);

const MAX_RUN_LENGTH = 8;

export const tokenize = text =>
  text
    .toLowerCase()
    // Latin letters, digits and Chinese characters make up words.
    .split(/[^a-z0-9\u4e00-\u9fff]+/)
    .filter(Boolean);

// Every run of consecutive words, joined without spaces, so "Yong An" and
// "yongan" are the same thing while "truth" never counts as "ruth". A trailing
// "s" is also dropped so plurals still match.
const joinedRuns = tokens => {
  const runs = new Set();
  for (let start = 0; start < tokens.length; start++) {
    let joined = '';
    const end = Math.min(start + MAX_RUN_LENGTH, tokens.length);
    for (let i = start; i < end; i++) {
      joined += tokens[i];
      runs.add(joined);
      if (joined.endsWith('s')) runs.add(joined.slice(0, -1));
    }
  }
  return runs;
};

// The text a player can actually read: image markup is dropped, tooltip text is kept.
const visibleText = evidence =>
  `${evidence.title} ${evidence.content.replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')}`;

export const parseQuery = query => {
  const tokens = tokenize(query);
  return {
    runs: joinedRuns(tokens),
    joined: tokens.join(''),
    terms: tokens.filter(token => !STOP_WORDS.has(token)),
  };
};

// A document is unlocked only by one of its hidden keywords.
export const unlocksEvidence = (evidence, parsedQuery) =>
  evidence.keywords?.some(keyword =>
    parsedQuery.runs.has(keyword.toLowerCase())
  ) ?? false;

// A document mentions the query when every meaningful word of it appears in
// the document, or the whole query appears as one phrase.
export const mentionsQuery = (evidence, parsedQuery) => {
  if (parsedQuery.terms.length === 0) return false;
  const tokens = tokenize(visibleText(evidence));
  const words = new Set(tokens);
  return (
    parsedQuery.terms.every(term => words.has(term)) ||
    joinedRuns(tokens).has(parsedQuery.joined)
  );
};
