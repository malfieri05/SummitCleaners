import { Section } from "./ui/Section";

export function About() {
  return (
    <Section id="about" muted>
      <div className="about">
        <div className="about__copy">
          <p className="section-heading__label">About</p>
          <h2 className="about__title">Summit Cleaners</h2>
          <p className="about__lead">
            We are a premium cleaning company serving the Bend, Redmond, and
            Central Oregon areas. Homes, Apartments, Offices, etc. Our work is
            grounded in respect for architecture, materials, and the rhythms
            of daily life.
          </p>
          <p className="about__tagline">
            Fast - Reliable - Show Ready Cleaning
          </p>
        </div>
        <div className="about__visual" aria-hidden>
          <div className="about__frame">
            <img
              src="/officeclean.png"
              alt=""
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </div>
    </Section>
  );
}
