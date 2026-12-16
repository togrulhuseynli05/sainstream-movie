'use client';
import { useState } from 'react';
import EpisodeList from './EpisodeList';

const TABS = ['Episode', 'Universe', 'News', 'Reviews'];

export default function ContentTabs({ tvId, seasons }) {
  const [activeTab, setActiveTab] = useState('Episode');
  const hasSeasons = seasons.length > 0;

  return (
    <section className="section">
      <div className="flex gap-8 border-b border-zinc-800">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`-mb-px border-b-2 pb-3 text-sm font-semibold transition ${
              activeTab === tab ? 'border-brand text-white' : 'border-transparent text-gray-500 hover:text-gray-300'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="pt-8">
        {activeTab === 'Episode' && (hasSeasons ? (
          <EpisodeList tvId={tvId} seasons={seasons} />
        ) : (
          <p className="text-gray-400">Bu məzmun üçün epizod məlumatı yoxdur.</p>
        ))}

        {activeTab !== 'Episode' && <p className="text-gray-400">Yaxında</p>}
      </div>
    </section>
  );
}