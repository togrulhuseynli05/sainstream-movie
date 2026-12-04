import Img from '../ui/Img';
import SectionHeader from '../ui/SectionHeader';

export default function PopularOfWeek({ items }) {
  return (
    <section className="section">
      <SectionHeader title="Popular of the week" />

      <div className="row">
        {items.map((m) => (
          <div key={m.id} className="popular-item">
            <span className="popular-rank">{m.rank}</span>

            <div className="popular-poster">
              <Img src={m.posterImage} alt={`${m.title} posteri`} sizes="90px" />
            </div>

            <div className="popular-info">
              <span className="age-badge">{m.ageRating}</span>
              <h3>{m.title}</h3>
              <p className="movie-card-meta">{m.genres.join(' • ')}</p>
              <p className="movie-card-meta">
                <span className="star">★</span> {m.rating} | {m.type}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}