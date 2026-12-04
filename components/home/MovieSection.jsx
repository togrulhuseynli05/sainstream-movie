import MovieCard from '../ui/MovieCard';
import SectionHeader from '../ui/SectionHeader';

export default function MovieSection({ title, items }) {
  return (
    <section className="section">
      <SectionHeader title={title} />

      <div className="row">
        {items.map((m) => (
          <div key={m.id} className="card-item">
            <MovieCard movie={m} />
          </div>
        ))}
      </div>
    </section>
  );
}