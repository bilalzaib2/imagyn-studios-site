"use client";

import { useMemo, useState } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { ProjectCard } from "@/components/modules/ProjectCard";
import { WorkFilter, type WorkFilterOption } from "@/components/modules/WorkFilter";
import type { ProjectListing } from "@/lib/projects";

/** Every project is branding work, so this one tag would filter nothing. */
const SHARED_CATEGORY = "Brand Identity";

/**
 * The design portfolio. The lead project runs the full width, the rest sit
 * in a two-column gallery, and a closing odd project takes the full width
 * so the page never ends on an empty half. Filters are the disciplines
 * that at least two projects genuinely share; counts come from the data.
 */
export function WorkGrid({ projects, allLabel = "All work" }: { projects: ProjectListing[]; allLabel?: string }) {
  const [active, setActive] = useState("all");

  const options = useMemo<WorkFilterOption[]>(() => {
    const counts = new Map<string, number>();
    for (const project of projects) {
      for (const category of project.categories) {
        if (category !== SHARED_CATEGORY) counts.set(category, (counts.get(category) ?? 0) + 1);
      }
    }
    const shared = [...counts].filter(([, count]) => count > 1).map(([value, count]) => ({ value, label: value, count }));
    return [{ value: "all", label: allLabel, count: projects.length }, ...shared];
  }, [projects, allLabel]);

  const visible = useMemo(
    () => (active === "all" ? projects : projects.filter((p) => p.categories.includes(active))),
    [active, projects],
  );

  const closesFull = (visible.length - 1) % 2 === 1;

  return (
    <div>
      {options.length > 1 && <WorkFilter options={options} active={active} onChange={setActive} />}

      <ul className="mt-12 grid grid-cols-1 gap-x-[var(--grid-gap)] gap-y-[var(--space-section-sm)] md:mt-16 md:grid-cols-2">
        {visible.map((project, i) => {
          const variant = i === 0 ? "feature" : closesFull && i === visible.length - 1 ? "wide" : "pair";
          return (
            <li key={project.slug} className={variant === "pair" ? "" : "md:col-span-2"}>
              <Reveal>
                <ProjectCard project={project} variant={variant} priority={i === 0} />
              </Reveal>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
