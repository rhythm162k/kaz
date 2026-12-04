import { asset } from './assets';
import './methodologies.css';

const methods = [
  {
    title: "Waterfall",
    copy: "The development process moves through sequential phases, with each stage starting only after the previous one is complete. Waterfall is best for projects with strict requirements, fixed budgets, and clearly defined outcomes—such as compliance-driven or government systems.",
    example: "For example, we applied the Waterfall model while building an ERP module for a manufacturing client with strict audit requirements.",
    icon: "company/methodology-1.webp"
  },
  {
    title: "Scrum",
    copy: "Scrum is one of the most widely used Agile frameworks at Kaz Software. Work is divided into short sprints, supported by constant communication with clients, ensuring flexibility, speed, and transparency. Teams adapt quickly, delivering incremental value every two to four weeks.",
    example: "Scrum proved effective when we delivered a healthcare application that required rapid iterations and continuous stakeholder feedback.",
    icon: "company/methodology-2.webp"
  },
  {
    title: "Kanban",
    copy: "Kanban enables high mobility and continuous workflow. Tasks are visualized on boards and moved across stages, allowing our teams to adapt to changing priorities and release updates as they are ready. It’s ideal for dynamic projects with evolving requirements.",
    example: "We used Kanban to manage the roll-out of an eCommerce platform, ensuring continuous feature delivery without disrupting live operations.",
    icon: "company/methodology-3.webp"
  }
];

export function Methodologies({ id, className }: { id: string; className?: string }) {
  return (
    <section className={className} aria-labelledby={id}>
      <div className="methodology-section">
        <div className="methodology-intro">
          <h2 id={id}>Software development methodologies</h2>
          <p>At Kaz Software, we apply a variety of software development life cycle models, from structured to Agile, to ensure smooth delivery and maximum value for our clients.</p>
        </div>
        <div className="methodology-grid" id={id + '-cards'} data-mobile-limit="2" data-more-label="See more methodologies">
          {methods.map(({ title, copy, example, icon }) => (
            <article className="methodology-card" key={title} data-reveal="rise">
              <img src={asset(icon)} alt="" width="48" height="48" loading="lazy" />
              <h3>{title}</h3>
              <p>{copy}</p>
              <p className="methodology-example">{example}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
