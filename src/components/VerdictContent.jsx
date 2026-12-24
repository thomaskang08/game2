import { useState } from 'react';
import { usePopupStore } from '../store/usePopupStore';
import { useCaseStore } from '../store/useCaseStore';
import { tallied, tally, track } from '../analytics';
import { ALIBIS, MOTIVES, VERDICTS } from '../constants/reports';

const buttonClass =
  'px-4 py-2 border-hand-drawn hover:bg-amber-300 transition-colors';

// The accusation. The player says whether this suspect is the killer, and
// then why, or what clears them. The answer is kept and can be changed; nothing here
// says whether it is right.
export default function VerdictContent({ person }) {
  const closePopup = usePopupStore(state => state.closePopup);
  const judge = useCaseStore(state => state.judge);
  const saved = useCaseStore(state => state.verdicts[person.id]) ?? '';
  // 'yes' asks for a motive, 'no' for what rules the suspect out.
  const [side, setSide] = useState(
    MOTIVES.includes(saved) ? 'yes' : ALIBIS.includes(saved) ? 'no' : null
  );
  const [reason, setReason] = useState(saved);
  const options = side === 'yes' ? MOTIVES : ALIBIS;

  const choose = next => {
    if (next !== side) setReason('');
    setSide(next);
  };

  return (
    <div className="p-6 flex flex-col gap-4 font-newspaper text-black">
      <p className="text-[1.125em]">Did {person.nameEn} kill Bryan Stenburg?</p>
      <div className="flex gap-3">
        {['yes', 'no'].map(each => (
          <button
            key={each}
            type="button"
            className={`${buttonClass} capitalize ${side === each ? 'bg-amber-300' : ''}`}
            onClick={() => choose(each)}
          >
            {each}
          </button>
        ))}
      </div>
      {side && (
        <div className="flex flex-col gap-3">
          <p>{side === 'yes' ? 'Why?' : `What rules ${person.nameEn} out?`}</p>
          <div className="flex gap-3">
            <select
              value={reason}
              onChange={event => setReason(event.target.value)}
              className="flex-1 p-2 bg-amber-50 outline-none cursor-pointer"
            >
              <option value="">Choose</option>
              {options.map(option => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <button
              type="button"
              disabled={!options.includes(reason)}
              className={`${buttonClass} disabled:opacity-40`}
              onClick={() => {
                judge(person.id, reason, VERDICTS);
                tally('verdicts');
                track('verdict_submitted', {
                  suspect: person.nameEn,
                  answer: reason,
                  is_right: VERDICTS[person.id] === reason,
                });
                if (useCaseStore.getState().accused) {
                  track('accusation_solved', {
                    submissions_this_visit: tallied('verdicts'),
                  });
                }
                closePopup();
              }}
            >
              Submit
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
