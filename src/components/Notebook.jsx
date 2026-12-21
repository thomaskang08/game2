import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChartGantt, NotebookPen, XIcon, Trash2, Users } from 'lucide-react';
import { useNotebookStore } from '../store/useNotebookStore';
import usePersonStore, { getTitleFromId } from '../store/usePersonStore';
import useSidebarStore from '../store/useSidebarStore';
import { useChartFocusStore } from '../store/useChartFocusStore';
import { useEvidenceStore } from '../store/useEvidenceStore';
import { canIdentify } from '../constants/hints';
import Enso from './Enso';

const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];
const FIRST_YEAR = 1980;
const LAST_YEAR = 2006;
const YEARS = Array.from(
  { length: LAST_YEAR - FIRST_YEAR + 1 },
  (_, index) => FIRST_YEAR + index
);

// Given on the chart's header, so it starts the timeline for the player.
const CHURCH_ESTABLISHED = {
  id: 'church-established',
  text: 'Everlasting Prosperity Church is established',
  year: 1982,
  month: 6,
  fixed: true,
};

const formatDate = ({ year, month }) => {
  if (!year) return '??';
  return `${year} ${month ? MONTHS[month - 1] : '??'}`;
};

// Fields are written straight onto the ruled page: no boxes.
const fieldClass =
  'h-8 bg-transparent border-0 p-0 focus:outline-none focus:bg-amber-200/60';
// Pickers drop the browser's arrow so a year and a month fit in the margin.
const pickerClass = `${fieldClass} appearance-none text-gray-600 cursor-pointer hover:bg-amber-200/60`;
const dateClass = 'w-[116px] shrink-0 text-gray-600';
const LINE = 32;
// Ruled paper: a faint line under every row, and a red margin after the dates.
const ruledPaper = margin => ({
  backgroundImage: `linear-gradient(to right, transparent ${margin - 1}px, rgba(185, 28, 28, 0.45) ${margin - 1}px, rgba(185, 28, 28, 0.45) ${margin}px, transparent ${margin}px), repeating-linear-gradient(to bottom, transparent 0, transparent ${LINE - 1}px, rgba(30, 64, 175, 0.22) ${LINE - 1}px, rgba(30, 64, 175, 0.22) ${LINE}px)`,
  backgroundAttachment: 'local',
});
const paperStyle = ruledPaper(116);
// On the members page the margin comes after the member's name and role.
const memberClass = 'w-[208px] shrink-0 truncate';
const membersPaperStyle = ruledPaper(208);

// One row: the note, an optional year and month. Used to add and to edit.
function EntryForm({ initial, submitLabel, onSubmit, onCancel, onDelete }) {
  const [text, setText] = useState(initial?.text ?? '');
  const [year, setYear] = useState(initial?.year ?? '');
  const [month, setMonth] = useState(initial?.month ?? '');

  const handleSubmit = e => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    onSubmit({
      text: trimmed,
      year: year === '' ? null : Number(year),
      month: year === '' || month === '' ? null : Number(month),
    });
    if (!initial) {
      setText('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center h-8 px-3">
      <div className="w-[116px] shrink-0 flex items-center">
        <select
          value={year}
          onChange={e => setYear(e.target.value)}
          aria-label="Year"
          className={`${pickerClass} mr-1.5`}
        >
          <option value="">??</option>
          {YEARS.map(option => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <select
          value={month}
          onChange={e => setMonth(e.target.value)}
          disabled={year === ''}
          aria-label="Month"
          className={`${pickerClass} disabled:opacity-0`}
        >
          <option value="">??</option>
          {MONTHS.map((name, index) => (
            <option key={name} value={index + 1}>
              {name}
            </option>
          ))}
        </select>
      </div>
      <input
        type="text"
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder={initial ? '' : 'Write a note...'}
        autoFocus={Boolean(initial)}
        className={`${fieldClass} flex-1 min-w-0 !pl-3 placeholder:text-gray-400 placeholder:italic`}
      />
      {onDelete && (
        <button
          type="button"
          onClick={onDelete}
          aria-label="Delete note"
          className="p-1 opacity-60 hover:opacity-100 transition-opacity"
        >
          <Trash2 size={16} />
        </button>
      )}
      {onCancel && (
        <button
          type="button"
          onClick={onCancel}
          className="px-2 text-sm text-gray-600 hover:text-black transition-colors"
        >
          Cancel
        </button>
      )}
      <button
        type="submit"
        className="px-2 text-sm font-bold underline underline-offset-4 hover:text-amber-800 transition-colors"
      >
        {submitLabel}
      </button>
    </form>
  );
}

// The free-form page: ruled lines, no margin, anything can be written.
const notesStyle = {
  backgroundImage: `repeating-linear-gradient(to bottom, transparent 0, transparent ${LINE - 1}px, rgba(30, 64, 175, 0.22) ${LINE - 1}px, rgba(30, 64, 175, 0.22) ${LINE}px)`,
  backgroundAttachment: 'local',
};

const TABS = [
  { id: 'timeline', label: 'Timeline', Icon: ChartGantt },
  { id: 'members', label: 'Members', Icon: Users },
  { id: 'notes', label: 'Notes', Icon: NotebookPen },
];

function Entry({ entry }) {
  const [isEditing, setIsEditing] = useState(false);
  const updateEntry = useNotebookStore(state => state.updateEntry);
  const deleteEntry = useNotebookStore(state => state.deleteEntry);

  if (isEditing) {
    return (
      <div className="bg-amber-200/60">
        <EntryForm
          initial={entry}
          submitLabel="Save"
          onSubmit={values => {
            updateEntry(entry.id, values);
            setIsEditing(false);
          }}
          onCancel={() => setIsEditing(false)}
          onDelete={() => deleteEntry(entry.id)}
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setIsEditing(true)}
      title="Click to edit"
      className="w-full text-left flex px-3 leading-8 hover:bg-amber-200/60 transition-colors"
    >
      <span className={dateClass}>{formatDate(entry)}</span>
      <span className="break-words min-w-0 pl-3">{entry.text}</span>
    </button>
  );
}

function Notebook() {
  const isSidebarVisible = useSidebarStore(state => state.isVisible);
  const isOpen = useNotebookStore(state => state.isOpen);
  const setOpen = useNotebookStore(state => state.setOpen);
  const entries = useNotebookStore(state => state.entries);
  const addEntry = useNotebookStore(state => state.addEntry);
  const persons = usePersonStore(state => state.persons);
  // With the hint option on, members the player can identify are circled
  // here as on the chart.
  const evidences = useEvidenceStore(state => state.evidences);
  const showHints = useSidebarStore(state => state.showHints);
  const tab = useNotebookStore(state => state.tab);
  const setTab = useNotebookStore(state => state.setTab);
  const notes = useNotebookStore(state => state.notes);
  const setNotes = useNotebookStore(state => state.setNotes);
  const memberNotes = useNotebookStore(state => state.memberNotes);
  const setMemberNote = useNotebookStore(state => state.setMemberNote);

  if (!isSidebarVisible) return null;

  // Solved join dates are placed on the timeline automatically.
  const joinEntries = Object.entries(persons)
    .filter(([, person]) => person.guessedDate)
    .map(([id, person]) => ({
      id: `joined-${id}`,
      text: `${person.nameEn} joined`,
      year: person.joinYear,
      month: person.joinMonth,
      fixed: true,
    }));

  const dated = [
    CHURCH_ESTABLISHED,
    ...entries.filter(entry => entry.year),
    ...joinEntries,
  ].sort(
    // Within a year, an unknown month goes after the known ones.
    (a, b) => a.year - b.year || (a.month ?? 13) - (b.month ?? 13)
  );
  const undated = entries.filter(entry => !entry.year);
  const timeline = [...dated, ...undated];

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(!isOpen)}
        aria-label={isOpen ? 'Close notebook' : 'Open notebook'}
        title="Notebook"
        className={`absolute bottom-4 right-[calc(var(--panel-w)_+_20px)] z-[60] w-10 h-10 rounded border-hand-drawn flex items-center justify-center hover:bg-amber-300 transition-colors ${isOpen ? 'bg-amber-300' : 'bg-white/50'}`}
      >
        <NotebookPen className="w-5 h-5 opacity-60" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="notebook"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            data-notebook-page
            className="absolute bottom-[64px] right-[calc(var(--panel-w)_+_20px)] w-[calc(100vw_-_var(--panel-w)_-_80px)] max-w-[900px] h-[50%] z-[60] flex flex-col bg-amber-50 border-hand-drawn font-newspaper shadow-lg"
          >
            <div className="h-8 shrink-0 flex items-center gap-4 px-3 border-b border-blue-800/20">
              {TABS.map(({ id, label, Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTab(id)}
                  className={`h-8 flex items-center gap-1.5 text-sm transition-opacity ${tab === id ? 'font-bold border-b-2 border-gray-700' : 'opacity-50 hover:opacity-100'}`}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </button>
              ))}
              <div className="flex-1" />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close notebook"
                className="opacity-60 hover:opacity-100 transition-opacity"
              >
                <XIcon size={16} />
              </button>
            </div>

            {tab === 'members' && (
              <div
                className="flex-1 min-h-0 overflow-y-auto overscroll-contain"
                style={membersPaperStyle}
              >
                <div className="flex items-center h-8 px-3 border-b-2 border-gray-700 text-sm">
                  <span
                    className={`${memberClass} font-bold uppercase tracking-widest`}
                  >
                    Member
                  </span>
                  <span className="pl-3 italic text-gray-600 leading-4">
                    Note what you learn about each member, such as aliases.
                  </span>
                </div>
                {Object.entries(persons).map(([id, person]) => (
                  <div key={id} className="flex px-3 leading-8">
                    <button
                      type="button"
                      onClick={() =>
                        useChartFocusStore.getState().focusMember(id)
                      }
                      title="Show on the chart"
                      className={`${memberClass} text-left hover:underline decoration-dashed decoration-gray-500`}
                    >
                      <span className="inline-flex items-center gap-1.5">
                        {person.nameEn}
                        <AnimatePresence>
                          {showHints &&
                            !person.guessedDate &&
                            canIdentify(id, persons, evidences) && (
                              <Enso className="w-6 h-6" />
                            )}
                        </AnimatePresence>
                      </span>{' '}
                      <span className="text-xs text-gray-500">
                        {person.titleEn || getTitleFromId(id).titleEn}
                      </span>
                    </button>
                    <input
                      value={memberNotes?.[id] ?? ''}
                      onChange={e => setMemberNote(id, e.target.value)}
                      aria-label={`Note on ${person.nameEn}`}
                      className={`${fieldClass} flex-1 min-w-0 pl-3 text-sm`}
                    />
                  </div>
                ))}
              </div>
            )}
            {tab === 'notes' && (
              <textarea
                value={notes}
                onChange={e => setNotes(e.target.value)}
                placeholder="Write anything..."
                aria-label="Notes"
                className="flex-1 min-h-0 w-full resize-none bg-transparent border-0 px-3 py-0 leading-8 focus:outline-none placeholder:text-gray-400 placeholder:italic"
                style={notesStyle}
              />
            )}
            <div
              className={`flex-1 min-h-0 overflow-y-auto overscroll-contain ${tab === 'timeline' ? '' : 'hidden'}`}
              style={paperStyle}
            >
              <div className="flex items-center h-8 px-3 border-b-2 border-gray-700 text-sm">
                <span className="w-[116px] shrink-0 font-bold uppercase tracking-widest">
                  Date
                </span>
                <span className="pl-3 italic text-gray-600 leading-4">
                  Add notes below, dated or left as ??. Click a note to change
                  it.
                </span>
              </div>
              {/* A blank row to write in at the top as well as at the end, so a
                  long timeline does not have to be scrolled to add a note. */}
              <EntryForm submitLabel="Add" onSubmit={addEntry} />
              {timeline.map(entry =>
                entry.fixed ? (
                  <div key={entry.id} className="flex px-3 leading-8">
                    <span className={dateClass}>{formatDate(entry)}</span>
                    <span className="italic pl-3">{entry.text}</span>
                  </div>
                ) : (
                  <Entry key={entry.id} entry={entry} />
                )
              )}
              <EntryForm submitLabel="Add" onSubmit={addEntry} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default Notebook;
