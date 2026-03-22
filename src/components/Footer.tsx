const footerNav = [
  { href: "#services", label: "Services" },
  { href: "#process", label: "Process" },
  { href: "#about", label: "About" },
  { href: "#quote", label: "Quote" },
];

export function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="site-footer__inner">
        <div className="site-footer__brand-block">
          <p className="site-footer__name">Summit Cleaners</p>
          <p className="site-footer__area">Serving Bend, Redmond & Central Oregon</p>
        </div>

        <nav className="site-footer__nav" aria-label="Footer">
          <ul>
            {footerNav.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-footer__contact">
          <p>
            <a href="mailto:connor@summitprocleaningllc.com">connor@summitprocleaningllc.com</a>
          </p>
          <p>
            <a href="tel:+15419122048">(541) 912-2048</a>
          </p>
          <p className="site-footer__social">
            <a href="https://instagram.com" rel="noopener noreferrer" target="_blank">
              Instagram
            </a>
            <span className="site-footer__dot" aria-hidden>
              ·
            </span>
            <a href="https://facebook.com" rel="noopener noreferrer" target="_blank">
              Facebook
            </a>
          </p>
        </div>
      </div>

      <div className="site-footer__base">
        <p>© {new Date().getFullYear()} Summit Cleaners. All rights reserved.</p>
      </div>
    </footer>
  );
}
