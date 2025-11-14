export type Capability = {
  id: string;
  title: string;
  description: string;
  highlights: string[];
};

export const capabilities: Capability[] = [
  {
    id: "strategy",
    title: "Strategize & Discover",
    description:
      "Rapidly digest product briefs, analyze constraints, and produce actionable execution plans without slow turnaround cycles.",
    highlights: [
      "Translate loosely defined goals into clear requirements",
      "Outline multi-phase roadmaps inclusive of validation and QA",
      "Surface risks, dependencies, and opportunity areas proactively"
    ]
  },
  {
    id: "ship",
    title: "Design & Ship Interfaces",
    description:
      "Craft modern component-driven interfaces using React, Next.js, and Tailwind or bespoke CSS with attention to detail.",
    highlights: [
      "Develop pixel-polished layouts optimised for desktops & mobile",
      "Create reusable component systems with typed props and docs",
      "Instrument accessibility, SEO, and performance best-practices"
    ]
  },
  {
    id: "integrate",
    title: "Integrate with APIs",
    description:
      "Connect to REST, GraphQL, Supabase, or custom backends and model data flows while maintaining clean separation of concerns.",
    highlights: [
      "Implement data fetching using SWR, React Query, or server actions",
      "Model domain entities with TypeScript and runtime validation",
      "Handle edge cases, optimistic updates, and graceful degradation"
    ]
  },
  {
    id: "automate",
    title: "Automate & Deploy",
    description:
      "Set up CI workflows, testing suites, and production deployments on Vercel with confidence and flare.",
    highlights: [
      "Author unit, integration, and visual regression test scaffolding",
      "Optimise build tooling and linting for frictionless developer DX",
      "Own end-to-end deployment pipelines with guardrails and alerts"
    ]
  }
];
