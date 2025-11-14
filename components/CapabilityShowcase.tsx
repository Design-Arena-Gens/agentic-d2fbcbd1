"use client";

import { useMemo, useState } from "react";
import { capabilities, type Capability } from "./capabilities";

type CapabilityShowcaseProps = {
  defaultActive?: Capability["id"];
};

const CapabilityShowcase = ({
  defaultActive = capabilities[0]?.id ?? ""
}: CapabilityShowcaseProps) => {
  const [activeId, setActiveId] = useState(defaultActive);

  const activeCapability = useMemo(
    () => capabilities.find((item) => item.id === activeId) ?? capabilities[0],
    [activeId]
  );

  return (
    <section className="card capability-showcase">
      <header className="showcase-header">
        <h3>
          <span className="badge">Interactive</span> Explore the toolkit
        </h3>
        <p>
          Switch between domains to see how execution unfolds from ideation to
          ship-ready deliverables.
        </p>
      </header>
      <div className="showcase-body">
        <nav className="showcase-tabs">
          {capabilities.map((item) => {
            const isActive = item.id === activeCapability?.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`tab ${isActive ? "tab-active" : ""}`}
                onClick={() => setActiveId(item.id)}
              >
                {item.title}
              </button>
            );
          })}
        </nav>
        {activeCapability ? (
          <article className="showcase-panel">
            <p className="showcase-description">
              {activeCapability.description}
            </p>
            <ul className="showcase-list">
              {activeCapability.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ) : null}
      </div>
    </section>
  );
};

export default CapabilityShowcase;
