import { Button } from "./ui/Button";

export function CtaSection() {
  return (
    <section
      className="cta-block"
      id="quote"
      aria-labelledby="cta-heading"
    >
      <div className="cta-block__inner">
        <div className="cta-block__content">
          <p className="cta-block__label">Begin with clarity</p>
          <h2 id="cta-heading" className="cta-block__title">
            Request a personalized quote
          </h2>
          <p className="cta-block__text">
            Tell us about your home and preferred cadence. We’ll respond with a
            thoughtful estimate and next steps—no pressure, no clutter.
          </p>
        </div>
        <div className="cta-block__action">
          <Button
            variant="primary"
            className="cta-block__btn"
            onClick={() =>
              window.location.assign(
                "mailto:connor@summitprocleaningllc.com?subject=Quote%20request"
              )
            }
          >
            Request a Quote
          </Button>
          <p className="cta-block__note">
            Prefer a call? <a href="tel:+15419122048">(541) 912-2048</a>
          </p>
        </div>
      </div>
    </section>
  );
}
