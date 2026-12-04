import Img from '../ui/Img';

export default function PlatformRow({ platforms }) {
  return (
    <section className="platform-section">
      <div className="row platform-row">
        {platforms.map((p) => (
          <div key={p.id} className="platform-tile">
            <Img src={p.logoUrl} alt={`${p.name} logosu`} sizes="200px" className="platform-logo" />
          </div>
        ))}
      </div>
    </section>
  );
}