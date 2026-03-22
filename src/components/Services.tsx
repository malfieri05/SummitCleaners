import { Section } from "./ui/Section";
import { ServiceCard } from "./ui/ServiceCard";

const items = [
  {
    title: "Standard",
    copy: "Consistent, thorough care for everyday upkeep—surfaces, finishes, and flow attended to with calm precision.",
  },
  {
    title: "Deep Clean",
    copy: "An elevated pass for areas that benefit from extra attention: detail-led work for a noticeably refreshed space.",
  },
  {
    title: "Move In / Move Out",
    copy: "Turnkey preparation for transitions—meticulous attention where it matters most for handover, arrival, or closing.",
  },
] as const;

export function Services() {
  return (
    <Section id="services" muted>
      <div className="section-heading">
        <p className="section-heading__label">Services</p>
        <h2 className="section-heading__title">Composed for the way you live</h2>
        <p className="section-heading__desc">
          Choose the level of care your space needs—each visit is delivered
          with the same measured quality and respect for your space.
        </p>
      </div>

      <div className="services-grid">
        {items.map((item) => (
          <ServiceCard key={item.title} title={item.title}>
            {item.copy}
          </ServiceCard>
        ))}
      </div>
    </Section>
  );
}
