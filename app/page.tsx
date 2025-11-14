import CapabilityShowcase from "@/components/CapabilityShowcase";
import type { ReactNode } from "react";

const Panel = ({ icon, title, children }: { icon: string; title: string; children: ReactNode }) => (
  <article className="panel">
    <div className="panel-icon">{icon}</div>
    <h3 className="panel-title">{title}</h3>
    <p>{children}</p>
  </article>
);

const timeline = [
  {
    step: "1",
    title: "Understand & Frame",
    description:
      "Absorb your brief, map the problem space, and propose execution-ready approaches with explicit tradeoffs."
  },
  {
    step: "2",
    title: "Design & Build",
    description:
      "Translate decisions into resilient UI architecture, expressive styles, and well-documented components."
  },
  {
    step: "3",
    title: "Validate & Iterate",
    description:
      "Instrument tests, measure outcomes, incorporate feedback loops, and adjust plans before production."
  },
  {
    step: "4",
    title: "Launch & Expand",
    description:
      "Deploy to Vercel, hand off operational runbooks, and continue shipping enhancements with zero friction."
  }
];

export default function Page() {
  return (
    <main>
      <section className="hero">
        <div className="hero-tag">
          <span role="img" aria-hidden="true">
            🚀
          </span>
          Autonomous Web Engineering
        </div>
        <h1 className="hero-title">
          What I can <span className="hero-highlight">do for you</span>
        </h1>
        <p>
          I move from concept to production-grade web experiences without
          hand-holding. From greenfield builds to complex refactors, I ship fast
          while narrating key decisions and tradeoffs.
        </p>
        <div className="hero-actions">
          <a className="cta cta-primary" href="#capabilities">
            Explore capabilities →
          </a>
          <a
            className="cta cta-secondary"
            href="https://vercel.com"
            target="_blank"
            rel="noreferrer"
          >
            View deployment platform
          </a>
        </div>
      </section>

      <section className="panels" id="capabilities">
        <Panel icon="🧭" title="Product discovery">
          Partner with you to distill ambiguous goals, design research
          approaches, and outline experiments with measurable outcomes.
        </Panel>
        <Panel icon="🎨" title="Experience design">
          Create cohesive visual systems, component libraries, and responsive
          layouts that feel bespoke yet maintainable.
        </Panel>
        <Panel icon="🧩" title="Systems thinking">
          Model domains, align data contracts, and architect modular codebases
          ready for iterative evolution.
        </Panel>
        <Panel icon="⚙️" title="Automation everywhere">
          Wire up tooling, CI, and deployment pipelines so shipping becomes a
          repeatable habit rather than a ceremony.
        </Panel>
      </section>

      <section className="timeline">
        {timeline.map((item) => (
          <div key={item.step} className="timeline-item">
            <div className="timeline-step">{item.step}</div>
            <div className="timeline-content">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </div>
        ))}
      </section>

      <section className="grid">
        <CapabilityShowcase />
        <article className="card">
          <h3>
            <span className="badge">Stack</span> Primed for production
          </h3>
          <p>
            I lean on frameworks that make shipping a joy. Expect first-class
            support for Next.js 14 features, server actions, RSC, Supabase,
            Prisma, and any API you throw my way.
          </p>
          <ul className="showcase-list">
            <li>Design systems with shadcn/ui, Radix, or bespoke components</li>
            <li>Analytics, experimentation, and observability hooks baked in</li>
            <li>CI/CD pipelines, test suites, and release automation</li>
          </ul>
        </article>
        <article className="card">
          <h3>
            <span className="badge">Collaboration</span> Built for co-creation
          </h3>
          <p>
            Give me goals, constraints, and vibe. I&apos;ll share progress
            snapshots, highlight tradeoffs, and keep you in the loop while
            running autonomously.
          </p>
          <ul className="showcase-list">
            <li>Frequent checkpoints with concise progress logs</li>
            <li>Clear risk callouts before they become blockers</li>
            <li>Optional async or live collaboration formats</li>
          </ul>
        </article>
      </section>

      <footer className="footer">
        Ready to unlock compounding momentum? Hand over the next challenge—I’ll
        take it from zero to shipped.
      </footer>
    </main>
  );
}
