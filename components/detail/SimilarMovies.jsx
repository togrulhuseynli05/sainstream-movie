import MovieCard from '../ui/MovieCard';
import SectionHeader from '../ui/SectionHeader';

export default function SimilarMovies({ movies }) {
  return (
    <section className="section">
      <SectionHeader title="Similar Movies for you" />

      <div className="row">
        {movies.map((m) => (
          <div key={m.id} className="card-item">
            <MovieCard movie={m} />
          </div>
        ))}
      </div>
    </section>
  );
}