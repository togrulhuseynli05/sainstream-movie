'use client';
import { useState } from 'react';
import SectionHeader from '../ui/SectionHeader';
import SeasonDropdown from './SeasonDropdown';
import EpisodeCard from './EpisodeCard';

export default function EpisodeList({ seasons, episodes }) {
  const [seasonId, setSeasonId] = useState(seasons[0].id);
  const visible = episodes.filter((e) => e.seasonId === seasonId);

  return (
    <div>
      <SectionHeader title="1-9 Episode">
        <SeasonDropdown seasons={seasons} value={seasonId} onChange={setSeasonId} />
      </SectionHeader>

      <div className="row">
        {visible.length > 0 ? (
          visible.map((ep) => (
            <div key={ep.id} className="w-[300px] flex-none">
              <EpisodeCard episode={ep} />
            </div>
          ))
        ) : (
          <p className="text-gray-400">Bu sezon üçün epizodlar hələ əlavə olunmayıb.</p>
        )}
      </div>
    </div>
  );
}