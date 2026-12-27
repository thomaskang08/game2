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

// Chinese characters, traditional and simplified.
const CHINESE = /[\u3400-\u9fff]/;
export const isChinese = text => CHINESE.test(text);

// Latin letters and digits make up words; a run of Chinese characters is one
// word too, kept apart from any Latin beside it.
export const tokenize = text =>
  text.toLowerCase().match(/[a-z0-9]+|[\u3400-\u9fff]+/g) ?? [];

// Chinese is written without spaces, so a searched run such as 彼得的信 holds
// the keyword 彼得 inside it: every stretch of two or more characters of a run
// counts, up to the longest keyword worth matching.
const MAX_CHINESE_KEYWORD = 10;
const chineseStretches = run => {
  const stretches = [];
  for (let start = 0; start < run.length; start++) {
    const longest = Math.min(run.length, start + MAX_CHINESE_KEYWORD);
    for (let end = start + 2; end <= longest; end++) {
      stretches.push(run.slice(start, end));
    }
  }
  return stretches;
};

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
    if (isChinese(tokens[start])) {
      chineseStretches(tokens[start]).forEach(stretch => runs.add(stretch));
    }
  }
  return runs;
};

// The text a player can actually read: image markup is dropped, tooltip text is kept.
const visibleText = evidence =>
  `${evidence.shownTitle ?? evidence.title} ${evidence.content.replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')}`;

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
  const text = visibleText(evidence).toLowerCase();
  const tokens = tokenize(text);
  const words = new Set(tokens);
  // Chinese has no spaces between words: a Chinese term is found anywhere in
  // the text.
  const chineseText = tokens.filter(isChinese).join(' ');
  const has = term =>
    isChinese(term) ? chineseText.includes(term) : words.has(term);
  return (
    parsedQuery.terms.every(has) ||
    joinedRuns(tokens).has(parsedQuery.joined) ||
    (isChinese(parsedQuery.joined) && chineseText.includes(parsedQuery.joined))
  );
};
