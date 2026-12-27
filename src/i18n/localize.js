import DOCUMENTS_ZH_TW from './documents.zh-TW.js';

const DOCUMENTS = { 'zh-TW': DOCUMENTS_ZH_TW };

// Whether a document is in the game in this language: a few exist in only
// one (evidence.locales), such as Jonathan's letter in Chinese.
export const shownIn = (evidence, locale) =>
  !evidence.locales || evidence.locales.includes(locale);

// A document as the player reads it in the given language: its title and
// text translated where a translation exists. Its keywords are those of both
// languages, so it can be found by either. evidence.title stays the English
// title, the id saves and the code know it by: read the shown one from
// shownTitle.
export function localizeEvidence(evidence, locale) {
  const translated = DOCUMENTS[locale]?.[evidence.title];
  const keywords = [
    ...(evidence.keywords ?? []),
    ...Object.values(DOCUMENTS)
      .map(documents => documents[evidence.title]?.keywords ?? [])
      .flat(),
  ];
  return {
    ...evidence,
    date: translated?.date ?? evidence.date,
    shownTitle: translated?.title ?? evidence.title,
    content: translated?.content ?? evidence.content,
    keywords,
  };
}
