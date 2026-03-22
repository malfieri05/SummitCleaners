import { Section } from "./ui/Section";

export function About() {
  return (
    <Section id="about">
      <div className="about">
        <div className="about__copy">
          <p className="section-heading__label">About</p>
          <h2 className="about__title">Summit Cleaners</h2>
          <p className="about__lead">
            We are a premium residential cleaning company serving Bend, Redmond,
            and Central Oregon—homeowners who expect more than a quick tidy. Our
            work is grounded in respect for architecture, materials, and the
            rhythms of daily life.
          </p>
          <p className="about__text">
            From primary residences to second homes, we deliver a composed,
            consistent experience: calm scheduling, careful teams, and results
            that read as intentional rather than rushed. This is home care
            presented with the same restraint and polish you’d expect from a
            luxury service brand.
          </p>
        </div>
        <div className="about__visual" aria-hidden>
          <div className="about__frame">
            <img
              src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80"
              alt=""
              width={1200}
              height={900}
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </Section>
  );
}
