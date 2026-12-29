import {
  DIVORCE_LADY_STATEMENT,
  HANNAH_INTERVIEW,
  INTERVIEW_TRANSCRIPT_ESTHER,
  INTERVIEW_WU_GE,
  INTERVIEW_ZHEYU_PART1,
  QIAO_INTERVIEW,
  RECEIPT_HONG_KONG,
  RESTAURANT_OWNER_INTERVIEW,
  XIAOGAO_INTERVIEW,
} from '../constants/main';
import MarkdownRenderer from './MarkdownRenderer';
import { useT } from '../i18n/strings';
import { useLocaleStore } from '../store/useLocaleStore';
import { personName, roleZh, dutyZh } from '../i18n/names';
import FIELD_NOTES_ZH_TW from '../i18n/fieldNotes.zh-TW';

const ROLE_MAP = {
  pastor: { title: '牧师', titleEn: 'Pastor' },
  elder: { title: '长老', titleEn: 'Elder' },
  deacon: { title: '执事', titleEn: 'Deacon' },
  groupleader: { title: '组长', titleEn: 'Group Leader' },
  volunteer: { title: '义工', titleEn: 'Volunteer' },
  congregation: { title: '会众', titleEn: 'Congregation' },
};

const EXTRA_INFO_MAP = {
  'pastor-001':
    'Field Note: Principal of Yong Xing Community Laboratory Middle School, known as Principal Shi. No longer in Beijing.',
  'elder-002': RECEIPT_HONG_KONG.content,
  'deacon-001': INTERVIEW_TRANSCRIPT_ESTHER.content,
  'deacon-002':
    'Field note: Zhou Zhe refused to comment. A note was found in his office with just three words, "Share your accusations."',
  'groupleader-003': 'Field note: Yong Xing Road Unit 3.',
  'volunteer-003': INTERVIEW_WU_GE.content,
  'groupleader-004': `Field Note: Zhang FengDi shared River Oak Dorm 373 with Song Changning. His laptop, an Acer W3D-416, was seized. He only asked me to look into the [Zhenjiu](<Zhenjiu: Chinese term for "acupuncture.">) Event. No further comments.`,
  'volunteer-006': RESTAURANT_OWNER_INTERVIEW.content,
  'volunteer-009': XIAOGAO_INTERVIEW.content,
  'volunteer-010': QIAO_INTERVIEW.content,
  'volunteer-007': DIVORCE_LADY_STATEMENT.content,
  'volunteer-008':
    'Field Note: Song Changning, also known as Isaac. A former university student. He lived in River Oak Dorm 373.',
  'volunteer-001':
    'Field Note: Wang Can. Not interviewed. A volunteer schedule lists her with a note beside her name: arriving T14.',
  'volunteer-002': INTERVIEW_ZHEYU_PART1.content,
  'groupleader-002': HANNAH_INTERVIEW.content,
  'elder-001': 'Field note: Xu Haibo passed away from cancer.',
};

const getTitleFromId = id => {
  const rolePrefix = id.split('-')[0];
  return ROLE_MAP[rolePrefix] || { title: '', titleEn: '' };
};

const getMonthName = month => {
  const months = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];
  return months[month - 1] || '';
};

export default function DateFoundContent({ person }) {
  const t = useT();
  const locale = useLocaleStore(state => state.locale);
  const zh = locale === 'zh-TW';
  const positionTitle = getTitleFromId(person.id).titleEn;
  const extraInfo =
    (zh && FIELD_NOTES_ZH_TW[person.id]) || EXTRA_INFO_MAP[person.id] || '';
  // Who they were, from the chart: in Chinese, in traditional characters.
  const duty = zh ? person.details && dutyZh(person.details) : person.detailsEn;
  const joined = t('dateFound.sentence', {
    name: personName(person, locale),
    month: zh ? person.joinMonth : getMonthName(person.joinMonth),
    year: person.joinYear,
    article: /^[AEIOU]/.test(positionTitle) ? 'an' : 'a',
    role: zh ? roleZh(person.id) : positionTitle,
    duty: duty ? t('dateFound.duty', { duty }) : '',
  });

  return (
    <>
      <div className="flex font-newspaper h-full gap-4 w-full">
        <div className="w-1/4 bg-black/70 flex items-center justify-center">
          <img
            src={person.photo}
            alt={person.nameEn}
            className="w-full h-auto"
          />
        </div>
        {/* No scrolling of its own: the popup's body scrolls, and a second
            scroll box here, never full, would keep the wheel from reaching it. */}
        <div className="p-4 pt-8 flex-1 min-w-0">
          <p className="text-md text-gray-600 mb-4">{joined}</p>
          {extraInfo && (
            <div className="text-md text-gray-800 mt-auto mb-4 font-chinese">
              <MarkdownRenderer content={extraInfo} />
            </div>
          )}
        </div>
      </div>
    </>
  );
}
