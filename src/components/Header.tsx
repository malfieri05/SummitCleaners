import { useEffect, useState } from "react";

const nav = [
  { href: "#services", label: "Services" },
  { href: "#process", label: "Process" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`site-header ${scrolled ? "site-header--scrolled" : ""}`}
    >
      <div className="site-header__bar">
        <a className="site-header__brand" href="#top">
          <img
            className="site-header__brand-mark"
            src="/mountainlogo.png"
            alt=""
            decoding="async"
          />
          <span className="site-header__brand-text">Summit Cleaners</span>
        </a>

        <nav className="site-header__nav" aria-label="Primary">
          <ul className="site-header__list">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-header__actions">
          <a className="site-header__cta" href="#quote">
            Request a Quote
          </a>
          <button
            type="button"
            className="site-header__menu-btn"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="visually-hidden">
              {open ? "Close menu" : "Open menu"}
            </span>
            <span className="site-header__menu-icon" aria-hidden />
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`site-header__drawer ${open ? "is-open" : ""}`}
        hidden={!open}
        aria-hidden={!open}
      >
        <nav aria-label="Mobile">
          <ul className="site-header__drawer-list">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={() => setOpen(false)}>
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#quote" onClick={() => setOpen(false)}>
                Request a Quote
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
