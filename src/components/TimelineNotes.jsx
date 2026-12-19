import { BookIcon, SearchIcon, SettingsIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useSearchStore } from '../store/useSearchStore';
import AllEvidence from './AllEvidence';
import SearchEvidence from './SearchEvidence';
import Settings from './Settings';

function TimelineNotes() {
  const [activeTab, setActiveTab] = useState('evidence');
  // A search asked for from the chart opens the search tab.
  useEffect(
    () =>
      useSearchStore.subscribe(state => {
        if (state.request) setActiveTab('search');
      }),
    []
  );

  return (
    <div className="flex flex-col h-full">
      {/* Tabs */}
      <div className="flex border-b-[0.2px] border-gray-700 justify-between">
        <button
          onClick={() => setActiveTab('evidence')}
          className={`w-full font-medium transition-colors flex items-center justify-center ${
            activeTab === 'evidence' ? 'border-hand-drawn' : ''
          }`}
        >
          <BookIcon size={16} />
        </button>
        <button
          onClick={() => setActiveTab('search')}
          className={`w-full font-medium transition-colors flex items-center justify-center ${
            activeTab === 'search' ? 'border-hand-drawn' : ''
          }`}
        >
          <SearchIcon size={16} />
        </button>
        <button
          onClick={() => setActiveTab('settings')}
          className={`font-medium w-full transition-colors flex items-center justify-center ${
            activeTab === 'settings' ? 'border-hand-drawn' : ''
          }`}
        >
          <SettingsIcon size={16} />
        </button>
      </div>
      {/* Tab Content */}
      <div className="flex-1 overflow-auto overscroll-contain relative">
        <div className={activeTab === 'evidence' ? '' : 'hidden'}>
          <AllEvidence />
        </div>
        <div className={activeTab === 'search' ? '' : 'hidden'}>
          <SearchEvidence />
        </div>
        <div className={activeTab === 'settings' ? '' : 'hidden'}>
          <Settings />
        </div>
      </div>
    </div>
  );
}

export default TimelineNotes;
