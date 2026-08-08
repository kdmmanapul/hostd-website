"use client";

import { useState } from "react";

import type { Department, ModuleTab } from "@/sanity/lib/types";

export function ModuleDemo({
  modules,
  departments,
  brandName,
}: {
  modules: ModuleTab[];
  departments: Department[];
  brandName: string;
}) {
  const [activeName, setActiveName] = useState(modules[0]?.name ?? "");
  // Falls back to the first tab so removing the selected module in the Studio
  // cannot leave the panel blank.
  const active = modules.find((module) => module.name === activeName) ?? modules[0];

  if (!active) return null;

  return (
    <div className="module-demo">
      <div className="module-tabs">
        {modules.map((module) => (
          <button
            key={module.name}
            className={active.name === module.name ? "active" : ""}
            onClick={() => setActiveName(module.name)}
          >
            {module.name}
          </button>
        ))}
      </div>
      <div className="module-screen">
        <div className="module-title">
          <div>
            <small>
              {brandName.toUpperCase()} / {active.name.toUpperCase()}
            </small>
            <h3>{active.headline}</h3>
          </div>
          <span className="live-pill">● LIVE</span>
        </div>
        <div className="module-content">
          <div className="module-chart">
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
          <div className="module-list">
            {departments.map((department, index) => (
              <div key={department.name}>
                <i className={`person p${index}`} />
                <span>
                  <b>{department.name}</b>
                  <small>{department.memberCount} team members</small>
                </span>
                <em>{department.percent}%</em>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
