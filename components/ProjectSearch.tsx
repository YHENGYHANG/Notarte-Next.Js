"use client";

import { useState } from "react";
import Link from "next/link";
import type { Project } from "@/lib/projects";

// Client Component: needs useState to react to typing.
export default function ProjectSearch({ projects }: { projects: Project[] }) {
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const results = projects.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
  );

  return (
    <section>
      <label htmlFor="project-search" className="visually-hidden">
        Search projects
      </label>
      <input
        id="project-search"
        type="search"
        className="search"
        placeholder="Search projects"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        autoComplete="off"
      />

      {results.length === 0 ? (
        <p className="empty" role="status">
          No projects found.
        </p>
      ) : (
        <ul className="project-list">
          {results.map((project) => (
            <li key={project.id}>
              <Link href={`/projects/${project.id}`} className="project-link">
                <span className="project-name">{project.name}</span>
                <span className="project-desc">{project.description}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
