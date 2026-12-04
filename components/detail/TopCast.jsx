import Img from '../ui/Img';
import SectionHeader from '../ui/SectionHeader';

export default function TopCast({ cast }) {
  return (
    <section className="section">
      <SectionHeader title="Top Cast" />

      <div className="row">
        {cast.map((actor) => (
          <div key={actor.id} className="flex w-[180px] flex-none items-center gap-3">
            <div className="relative h-12 w-12 flex-none overflow-hidden rounded-full bg-surface">
              <Img src={actor.photo} alt={actor.actorName} sizes="48px" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">{actor.actorName}</p>
              <p className="truncate text-xs text-gray-400">{actor.characterName}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}