import { Section } from "./ui/Section";

const steps = [
  { step: "1", title: "Request Quote", text: "Share your home and priorities—we respond with a clear, tailored proposal." },
  { step: "2", title: "Schedule Service", text: "Choose a time that suits your rhythm; confirmations are simple and prompt." },
  { step: "3", title: "We Clean", text: "Our team works efficiently and respectfully, with careful attention throughout." },
] as const;

export function Process() {
  return (
    <Section id="process" muted>
      <div className="section-heading">
        <p className="section-heading__label">Process</p>
        <h2 className="section-heading__title">A straightforward path</h2>
      </div>

      <ol className="process-steps">
        {steps.map((s) => (
          <li key={s.step} className="process-step">
            <span className="process-step__num-wrap" aria-hidden>
              <span className="process-step__num">{s.step}</span>
            </span>
            <div className="process-step__body">
              <h3 className="process-step__title">{s.title}</h3>
              <p className="process-step__text">{s.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
