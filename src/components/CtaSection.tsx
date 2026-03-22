function PhoneIcon() {
  return (
    <svg
      className="cta-block__phone-icon"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

export function CtaSection() {
  return (
    <section
      className="cta-block"
      id="quote"
      aria-labelledby="cta-heading"
    >
      <div className="cta-block__inner">
        <div className="cta-block__content">
          <p className="cta-block__text">
            Tell us about your home and preferred cadence. We’ll respond with a
            thoughtful estimate and next steps—no pressure, no clutter.
          </p>
        </div>
        <div className="cta-block__action">
          <div
            className="cta-block__action-row"
            role="group"
            aria-labelledby="cta-heading"
          >
            <h2 id="cta-heading" className="cta-block__quote-label">
              Request a Quote:
            </h2>
            <a
              className="cta-block__quote-btn"
              href="tel:+15419122048"
              aria-label="Call 541 912-2048 to request a quote"
            >
              <PhoneIcon />
              <span className="cta-block__quote-btn-num">541 912-2048</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
