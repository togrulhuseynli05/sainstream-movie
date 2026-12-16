const links = ['Home', 'Discover', 'Influence', 'Release'];

const socials = [
  { label: 'Instagram', icon: '/icons/instagram.svg' },
  { label: 'Facebook', icon: '/icons/facebook.svg' },
  { label: 'Twitter', icon: '/icons/twitter.svg' },
  { label: 'Google', icon: '/icons/google.svg' },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <p className="footer-slogan">
          Our platform is trusted by millions &amp; features best updated movies all around the world.
        </p>

        <div className="footer-right">
          <div className="social order-1 sm:order-2">
            {socials.map((s) => (
              <a key={s.label} href="#" aria-label={s.label} className="social-icon">
                <img src={s.icon} alt="" className="h-5 w-5" />
              </a>
            ))}
          </div>

          <nav className="footer-links order-2 sm:order-1">
            {links.map((l, i) => (
              <span key={l}>
                {i > 0 && ' / '}
                <a href="#">{l}</a>
              </span>
            ))}
          </nav>
        </div>
      </div>

      <div className="footer-bottom flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-2">
          <a href="#">Privacy policy</a>
          <a href="#">Term of service</a>
          <a href="#">Language</a>
        </div>
        <span>© 2026</span>
      </div>
    </footer>
  );
}