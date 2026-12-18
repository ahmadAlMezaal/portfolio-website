"use client";

import { motion } from "motion/react";
import { useState, useMemo } from "react";
import { projects } from "@/lib/data";
import type { ProjectPlatform } from "@/types";
import { filterByPlatform, searchProjects, sortProjects } from "@/lib/projects";
import { gridContainerVariants } from "@/lib/motion";
import { ProjectCard } from "@/components/ProjectCard";
import { FilterPill } from "@/components/FilterPill";
import { ProjectSearch } from "@/components/ProjectSearch";
import { SectionHeading } from "@/components/SectionHeading";

type FilterOption = "all" | ProjectPlatform;

const PLATFORM_FILTERS: { label: string; value: ProjectPlatform }[] = [
  { label: "Web", value: "web" },
  { label: "Mobile", value: "mobile" },
  { label: "Tools", value: "tools" },
];

export const ProjectsShowcase = () => {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("all");
  const [query, setQuery] = useState("");

  const allProjectsSorted = useMemo(() => sortProjects(projects), []);

  const filters = useMemo(
    () => [
      {
        label: "All",
        value: "all" as FilterOption,
        count: allProjectsSorted.length,
      },
      ...PLATFORM_FILTERS.map((filter) => ({
        label: filter.label,
        value: filter.value as FilterOption,
        count: filterByPlatform(allProjectsSorted, filter.value).length,
      })).filter((filter) => filter.count > 0),
    ],
    [allProjectsSorted],
  );

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return allProjectsSorted;
    return filterByPlatform(allProjectsSorted, activeFilter);
  }, [allProjectsSorted, activeFilter]);

  const trimmed = query.trim();
  const isSearching = trimmed.length > 0;

  const results = useMemo(
    () => (trimmed ? searchProjects(allProjectsSorted, trimmed) : []),
    [allProjectsSorted, trimmed],
  );

  const visibleProjects = isSearching ? results : filteredProjects;

  return (
    <section className="pt-28 pb-16 sm:pt-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <SectionHeading title="All projects" path="projects" as="h1" cycle={2} />
        </div>

        <div className="mb-8 flex flex-col gap-4 border-b border-gray-800 pb-4 sm:flex-row sm:items-center sm:gap-6">
          <ProjectSearch
            value={query}
            onChange={setQuery}
            resultCount={isSearching ? results.length : null}
            totalCount={allProjectsSorted.length}
          />

          {isSearching ? (
            <p className="text-sm text-gray-400">
              {results.length} of {allProjectsSorted.length} projects
            </p>
          ) : (
            <div className="flex flex-wrap gap-1" role="group" aria-label="Filter by platform">
              {filters.map((filter) => (
                <FilterPill
                  key={filter.value}
                  label={filter.label}
                  badge={filter.count}
                  isActive={activeFilter === filter.value}
                  onClick={() => setActiveFilter(filter.value)}
                />
              ))}
            </div>
          )}
        </div>

        {visibleProjects.length > 0 ? (
          <motion.div
            key={isSearching ? "results" : activeFilter}
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            variants={gridContainerVariants}
            initial="hidden"
            animate="visible"
          >
            {visibleProjects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </motion.div>
        ) : isSearching ? (
          <p className="py-16 text-sm text-gray-400">
            No project matches{" "}
            <span className="text-[rgb(var(--accent-rgb))]">{trimmed}</span>.
          </p>
        ) : (
          <p className="py-16 text-gray-400">No projects in this category yet.</p>
        )}
      </div>
    </section>
  );
};
