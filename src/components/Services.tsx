import { Section } from "./ui/Section";
import { ServiceCard } from "./ui/ServiceCard";

const items = [
  {
    title: "Home Clean",
    copy: "A thorough, room-by-room refresh tailored to your home—surfaces, finishes, and flow considered with care.",
  },
  {
    title: "Move In / Move Out",
    copy: "Turnkey preparation for life’s transitions: meticulous attention where it matters most for handover or arrival.",
  },
  {
    title: "One-Time",
    copy: "A single, elevated visit for seasonal resets, events, or when you want the space to feel unmistakably renewed.",
  },
  {
    title: "Recurring",
    copy: "Consistent cadence and a steady standard—your home maintained to the same quiet benchmark, visit after visit.",
  },
] as const;

export function Services() {
  return (
    <Section id="services" muted>
      <div className="section-heading">
        <p className="section-heading__label">Services</p>
        <h2 className="section-heading__title">Composed for the way you live</h2>
        <p className="section-heading__desc">
          Select the rhythm that fits—each engagement is delivered with the
          same measured quality and respect for your space.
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
