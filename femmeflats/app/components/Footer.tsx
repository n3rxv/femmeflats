/* Same footer as the landing page, which is where it used to live inline. */

const LINKS = ["Safety", "Contact us", "Privacy Policy", "Terms"];

export default function Footer() {
  return (
    <footer className="site-foot">
      <div className="site-foot-mark">
        <span className="font-display">FemmeFlats</span>
        <span>© 2026</span>
      </div>
      <nav>
        {LINKS.map((l) => (
          <a key={l} href="#" className="footer-link">{l}</a>
        ))}
      </nav>
    </footer>
  );
}
