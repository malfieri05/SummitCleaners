import { Button } from "./ui/Button";

export function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-heading">
      <div className="hero__media" aria-hidden>
        <img
          className="hero__image"
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=80"
          alt=""
          width={2000}
          height={1333}
          fetchPriority="high"
        />
        <div className="hero__overlay" />
      </div>

      <div className="hero__content">
        <p className="hero__eyebrow">Bend, Redmond & Central Oregon</p>
        <h1 id="hero-heading" className="hero__title">
          Refined care for the place you call home
        </h1>
        <p className="hero__lead">
          Premium residential cleaning with quiet precision—thoughtfully
          maintained spaces for discerning homeowners across Bend, Redmond,
          and Central Oregon.
        </p>

        <div className="hero__actions">
          <Button variant="primary" href="#quote">
            Request a Quote
          </Button>
          <Button
            variant="secondary"
            className="hero__btn-secondary"
            href="#services"
          >
            View Services
          </Button>
        </div>

        <p className="hero__trust">
          Locally trusted · Fully insured · Detail-led service
        </p>
      </div>
    </section>
  );
}
