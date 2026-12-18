"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { projects } from "@/lib/data";
import { sortProjects } from "@/lib/projects";
import {
  gridContainerVariants,
  cardVariants,
  useSectionInView,
} from "@/lib/motion";
import { ProjectCard, ProjectFeature } from "@/components/ProjectCard";
import { SectionHeading } from "@/components/SectionHeading";
import { ShellLine } from "@/components/ShellLine";

const FEATURE_LIMIT = 3;
const MORE_LIMIT = 6;

const sorted = sortProjects(projects);
const features = sorted.filter((project) => project.featured).slice(0, FEATURE_LIMIT);
const more = sorted.filter((project) => !features.includes(project)).slice(0, MORE_LIMIT);
const shownCount = features.length + more.length;

export const Projects = () => {
  const { ref, isInView } = useSectionInView();

  return (
    <section id="projects" className="py-16 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          variants={gridContainerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.div variants={cardVariants} className="mb-10">
            <SectionHeading title="Selected work" path="work" cycle={3} />
          </motion.div>

          {features.length > 0 && (
            <div className="flex flex-col gap-10 sm:gap-8">
              {features.map((project, index) => (
                <ProjectFeature
                  key={project.title}
                  project={project}
                  priority={index === 0}
                />
              ))}
            </div>
          )}

          {more.length > 0 && (
            <div className={features.length > 0 ? "mt-16" : ""}>
              <motion.p variants={cardVariants} className="mb-6 text-sm text-gray-400">
                <ShellLine command="more" />
              </motion.p>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {more.map((project) => (
                  <ProjectCard key={project.title} project={project} />
                ))}
              </div>
            </div>
          )}

          {projects.length > 0 && (
            <motion.p variants={cardVariants} className="mt-8 text-sm text-gray-400">
              {shownCount} of {projects.length} shown.{" "}
              <Link
                href="/projects/"
                className="text-[rgb(var(--accent-rgb))] underline-offset-4 hover:underline"
              >
                <ShellLine command="all" />
              </Link>
            </motion.p>
          )}
        </motion.div>
      </div>
    </section>
  );
};
