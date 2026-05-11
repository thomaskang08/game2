import { BookIcon, SearchIcon, SettingsIcon } from 'lucide-react';
import { useState } from 'react';
import AllEvidence from './AllEvidence';
import SearchEvidence from './SearchEvidence';
import Settings from './Settings';

function TimelineNotes() {
  const [activeTab, setActiveTab] = useState('evidence');

  return (
    <div className="flex flex-col h-full">
      {/* Tabs */}
      <div className="flex mb-6 border-b-[0.2px] border-gray-700 justify-between">
        <button
          onClick={() => setActiveTab('evidence')}
          className={`px-4 py-2 w-full font-medium transition-colors flex items-center justify-center ${
            activeTab === 'evidence' ? 'border-hand-drawn' : ''
          }`}
        >
          <BookIcon />
        </button>
        <button
          onClick={() => setActiveTab('search')}
          className={`px-4 py-2 w-full font-medium transition-colors flex items-center justify-center ${
            activeTab === 'search' ? 'border-hand-drawn' : ''
          }`}
        >
          <SearchIcon />
        </button>
        <button
          onClick={() => setActiveTab('settings')}
          className={`px-4 py-2 font-medium w-full transition-colors flex items-center justify-center ${
            activeTab === 'settings' ? 'border-hand-drawn' : ''
          }`}
        >
          <SettingsIcon />
        </button>
      </div>

      {/* Header */}

      {/* Tab Content */}
      <div className="flex-1 overflow-auto">
        {activeTab === 'evidence' && <AllEvidence />}
        {activeTab === 'search' && <SearchEvidence />}
        {activeTab === 'settings' && <Settings />}
      </div>
    </div>
  );
}

export default TimelineNotes;
