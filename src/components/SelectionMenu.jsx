import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { NotebookPen, SearchIcon } from 'lucide-react';
import { Tooltip } from 'react-tooltip';
import { useNotebookStore } from '../store/useNotebookStore';
import { useSearchStore } from '../store/useSearchStore';
import { useT } from '../i18n/strings';

// Longer selections are passages, not search terms.
const MAX_SEARCH_LENGTH = 60;
const MENU_WIDTH = 30;
const MENU_HEIGHT = 58;
const GAP = 2;

// The words the player has selected inside a document, and where they are on
// the screen. Null when the selection is empty or outside a document.
function readSelection() {
  const selection = window.getSelection();
  if (!selection || selection.isCollapsed || selection.rangeCount === 0) {
    return null;
  }
  const text = selection.toString().replace(/\s+/g, ' ').trim();
  if (!text) return null;
  const range = selection.getRangeAt(0);
  const start =
    range.startContainer.nodeType === Node.ELEMENT_NODE
      ? range.startContainer
      : range.startContainer.parentElement;
  if (!start?.closest('[data-doc-text]')) return null;
  // The box around everything selected: the menu goes outside it.
  const box = range.getBoundingClientRect();
  if (![box.right, box.top, box.bottom].every(Number.isFinite)) return null;
  if (box.width === 0 && box.height === 0) return null;
  // Its right edge is where the lowest selected line ends, so the menu sits
  // by the last words and not out at the edge of the paragraph.
  const lowest = [...range.getClientRects()]
    .filter(rect => rect.width > 0 && box.bottom - rect.bottom < 2)
    .reduce((right, rect) => Math.max(right, rect.right), -Infinity);
  const right = Number.isFinite(lowest) ? lowest : box.right;
  return { text, right, top: box.top, bottom: box.bottom };
}

// Selecting words in a document offers two things to do with them: search
// for them, or add them to the free-form notes.
export default function SelectionMenu() {
  const t = useT();
  const [selected, setPicked] = useState(null);
  // Only a selection with a known place on the screen gets a menu.
  const picked = Number.isFinite(selected?.bottom) ? selected : null;

  useEffect(() => {
    const handleMouseUp = event => {
      if (event.target.closest?.('[data-selection-menu]')) return;
      // The selection is settled only after the click has finished.
      setTimeout(() => setPicked(readSelection()), 0);
    };
    const handleSelectionChange = () => {
      if (window.getSelection()?.isCollapsed) setPicked(null);
    };
    const close = () => setPicked(null);
    document.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('selectionchange', handleSelectionChange);
    window.addEventListener('scroll', close, true);
    window.addEventListener('resize', close);
    return () => {
      document.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('selectionchange', handleSelectionChange);
      window.removeEventListener('scroll', close, true);
      window.removeEventListener('resize', close);
    };
  }, []);

  const finish = () => {
    window.getSelection()?.removeAllRanges();
    setPicked(null);
  };

  const handleSearch = () => {
    useSearchStore.getState().requestSearch(picked.text, 'selection');
    finish();
  };

  const handleAddToNotes = () => {
    useNotebookStore.getState().appendNote(picked.text);
    finish();
  };

  // Off the bottom right corner of the selection, never over it. Near the
  // right edge it slides left but stays below; with no room below, it goes
  // above the selection.
  const fitsBelow =
    picked && picked.bottom + GAP + MENU_HEIGHT <= window.innerHeight;
  const position = picked && {
    left: Math.max(
      GAP,
      Math.min(picked.right + GAP, window.innerWidth - MENU_WIDTH - GAP)
    ),
    top: fitsBelow
      ? picked.bottom + GAP
      : Math.max(GAP, picked.top - GAP - MENU_HEIGHT),
  };

  const buttonClass =
    'w-7 h-7 flex items-center justify-center hover:bg-amber-300 transition-colors';

  return (
    <>
      <Tooltip
        id="selection-tooltip"
        place="right"
        offset={6}
        noArrow
        style={{
          zIndex: 210,
          padding: '1px 6px',
          fontSize: '11px',
          lineHeight: '16px',
          borderRadius: '2px',
        }}
      />
      <AnimatePresence>
        {picked && (
          <motion.div
            key="selection-menu"
            data-selection-menu
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            // Keeps the words selected while a button is pressed.
            onMouseDown={event => event.preventDefault()}
            className="fixed z-[200] flex flex-col bg-amber-100 border border-gray-700 shadow-md text-black"
            style={position}
          >
            {picked.text.length <= MAX_SEARCH_LENGTH && (
              <button
                type="button"
                onClick={handleSearch}
                aria-label={t('selection.search')}
                data-tooltip-id="selection-tooltip"
                data-tooltip-content={t('selection.search')}
                className={buttonClass}
              >
                <SearchIcon size={14} />
              </button>
            )}
            <button
              type="button"
              onClick={handleAddToNotes}
              aria-label={t('selection.addToNotes')}
              data-tooltip-id="selection-tooltip"
              data-tooltip-content={t('selection.addToNotes')}
              className={buttonClass}
            >
              <NotebookPen size={14} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
