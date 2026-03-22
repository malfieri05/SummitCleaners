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
          <a href="#top" className="site-footer__logo-link">
            <img
              className="site-footer__logo"
              src="/logo.png"
              alt="Summit Cleaners"
              loading="lazy"
              decoding="async"
            />
          </a>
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
        </div>
      </div>

      <div className="site-footer__base">
        <p>© {new Date().getFullYear()} Summit Cleaners. All rights reserved.</p>
      </div>
    </footer>
  );
}
