"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { projects } from "@/lib/brand-config";

const filters = ["All", ...new Set(projects.map((project) => project.category))];

export function WorkGallery() {
  const [activeFilter, setActiveFilter] = useState("All");
  const filteredProjects = useMemo(
    () =>
      activeFilter === "All"
        ? projects
        : projects.filter((project) => project.category === activeFilter),
    [activeFilter],
  );

  return (
    <>
      <div className="work-filters" role="group" aria-label="Filter projects by category">
        {filters.map((filter) => (
          <button
            type="button"
            className={activeFilter === filter ? "is-active" : ""}
            aria-pressed={activeFilter === filter}
            key={filter}
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
          </button>
        ))}
      </div>
      <div className="work-grid">
        {filteredProjects.map((project) => {
          const contents = (
            <>
              <div
                className="work-image project-art"
                style={{
                  backgroundImage: `radial-gradient(circle at 72% 28%, ${project.accent}88, transparent 30%), linear-gradient(135deg, ${project.accent}55, #080a10 76%)`,
                }}
                aria-hidden="true"
              >
                <span className="project-image-wordmark">{project.shortName}</span>
                <span className="project-image-caption">{project.category}</span>
              </div>
              <span className="eyebrow">{project.category}</span>
              <h2>{project.name}</h2>
              <p>{project.description}</p>
            </>
          );

          return (
            <article className="work-card" key={project.slug}>
              {project.externalUrl ? (
                <a
                  href={project.externalUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Visit ${project.name} website (opens in a new tab)`}
                >
                  {contents}
                </a>
              ) : (
                <Link
                  href={`/work/${project.slug}`}
                  aria-label={`View ${project.name} project overview`}
                >
                  {contents}
                </Link>
              )}
            </article>
          );
        })}
        {filteredProjects.length === 0 && (
          <p className="empty-work">No projects in this category yet.</p>
        )}
      </div>
    </>
  );
}
