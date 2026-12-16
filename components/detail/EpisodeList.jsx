'use client';
import { useEffect, useState } from 'react';
import DragRow from '../ui/DragRow';
import SectionHeader from '../ui/SectionHeader';
import SeasonDropdown from './SeasonDropdown';
import EpisodeCard from './EpisodeCard';
import { fetchSeasonEpisodes } from '../../lib/tmdb';


export default function EpisodeList({ tvId, seasons }) {
  const [seasonId, setSeasonId] = useState(seasons[0].id);
  const [episodes, setEpisodes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(false);

    fetchSeasonEpisodes(tvId, seasonId)
      .then((list) => {
        if (active) setEpisodes(list);
      })
      .catch(() => {
        if (active) setError(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [tvId, seasonId]);

  return (
    <div>
      <SectionHeader title={episodes.length > 0 ? `1-${episodes.length} Episode` : 'Episode'}>
        <SeasonDropdown seasons={seasons} value={seasonId} onChange={setSeasonId} />
      </SectionHeader>

      {loading && <div className="h-48 animate-pulse rounded-xl bg-surface" />}

      {!loading && error && <p className="text-gray-400">Epizodlar yüklənə bilmədi.</p>}

      {!loading && !error && episodes.length === 0 && (
        <p className="text-gray-400">Bu sezon üçün epizodlar hələ əlavə olunmayıb.</p>
      )}

      {!loading && !error && episodes.length > 0 && (
        <DragRow>
          {episodes.map((ep) => (
            <div key={ep.id} className="w-[300px] flex-none">
              <EpisodeCard episode={ep} />
            </div>
          ))}
        </DragRow>
      )}
    </div>
  );
}