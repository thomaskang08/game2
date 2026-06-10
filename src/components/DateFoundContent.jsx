const ROLE_MAP = {
  pastor: { title: '牧师', titleEn: 'Pastor' },
  elder: { title: '长老', titleEn: 'Elder' },
  deacon: { title: '执事', titleEn: 'Deacon' },
  groupleader: { title: '组长', titleEn: 'Group Leader' },
  volunteer: { title: '义工', titleEn: 'Volunteer' },
  congregation: { title: '会众', titleEn: 'Congregation' },
};

const EXTRA_INFO_MAP = {
  'pastor-001': 'Field Note: No longer in Beijing.',
  'elder-001': 'Extra details about secretarial responsibilities',
  'elder-002': 'Further information about administrative role',
  'deacon-001': 'More context on discipleship training programs',
  'deacon-002':
    'Field note: Zhou Zhe refused to comment. A note was found in his office with just three words, "Share your accusations."',
  'deacon-003': 'Extra information about Sunday School activities',
  'groupleader-001': 'More details about Wednesday Bible Study sessions',
  'groupleader-002': 'Additional context for Unit 2 Bible Study group',
  'groupleader-003': 'Field note: Yong Xing Road Unit 3.',
  'groupleader-004': 'More details about non-Christian group outreach',
  'volunteer-001': 'Additional hospitality service information',
  'volunteer-002': 'Extra details about worship team involvement',
  'volunteer-003':
    'Field note:  Wu Kang was interviewed. Refer to document code WK374 for details.',
  'volunteer-004': 'Additional hospitality service details',
  'volunteer-005': 'Extra information about cleaning responsibilities',
  'volunteer-006':
    'Field note:  Zhao was interviewed. Refer to document code ROS100C for details.',
  'volunteer-007': 'Additional prayer meeting service information',
  'volunteer-008': 'Extra context on cleaning duties',
  'volunteer-009':
    'Field note:  Gao Songhao was interviewed. Refer to document code GS7476 for details.',
  'volunteer-010':
    'Field note: Qiao Gang was interviewed. Refer to document code QG7489 for details.',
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
  const positionTitle = getTitleFromId(person.id).titleEn;
  const monthName = getMonthName(person.joinMonth);
  const extraInfo = EXTRA_INFO_MAP[person.id] || '';

  return (
    <div className="flex gap-6 items-top mb-4 font-chinese">
      <img
        src={person.photo}
        alt={person.nameEn}
        className="w-48 object-cover rounded"
      />
      <div className="text-gray-800 font-semibold flex-1 flex flex-col">
        <p className="text-xl font-bold mb-3 text-center">
          {person.nameEn} Join Date Found!
        </p>
        <p className="text-md text-gray-600 mb-4">
          {person.nameEn} joined in {monthName} {person.joinYear}. He served as
          a {positionTitle}
          {person.detailsEn && `, responsible for ${person.detailsEn}`}.
        </p>
        {extraInfo && (
          <p className="text-md text-gray-800 mt-auto mb-4">{extraInfo}</p>
        )}
      </div>
    </div>
  );
}
