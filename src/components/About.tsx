"use client";

import { motion } from "motion/react";
import { personalInfo, skills, currentlyLearning } from "@/lib/data";
import { SectionHeading } from "./SectionHeading";
import { CurrentlyLearning } from "./CurrentlyLearning";
import { OrganisationLink } from "./OrganisationLink";
import { sectionContainerVariants, sectionItemVariants, useSectionInView } from "@/lib/motion";

export const About = () => {
  const { ref, isInView } = useSectionInView();

  return (
    <section id="about" className="relative py-16 sm:py-20 section-tint">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          variants={sectionContainerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.div variants={sectionItemVariants} className="mb-10">
            <SectionHeading title="About" path="about" cycle={1} />
          </motion.div>

          <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-14">
            <motion.div
              variants={sectionItemVariants}
              className="flex max-w-[62ch] flex-col gap-6 text-base sm:text-lg leading-relaxed text-gray-200"
            >
              <p className="whitespace-pre-line">{personalInfo.bio}</p>
              {personalInfo.organisation && (
                <p>
                  {personalInfo.organisation.before}{" "}
                  <OrganisationLink organisation={personalInfo.organisation} />
                  {personalInfo.organisation.after}
                </p>
              )}
            </motion.div>

            {currentlyLearning.length > 0 && (
              <motion.div variants={sectionItemVariants}>
                <CurrentlyLearning items={currentlyLearning} />
              </motion.div>
            )}
          </div>

          {skills.length > 0 && (
            <motion.dl
              id="skills"
              variants={sectionItemVariants}
              className="mt-12 grid scroll-mt-24 gap-x-5 gap-y-4 border-t border-gray-800 pt-6 md:grid-cols-[180px_1fr]"
            >
              {skills.map((category) => (
                <div key={category.category} className="contents">
                  <dt className="pt-1 text-sm lowercase text-[rgb(var(--accent-rgb))]">
                    {category.category}
                  </dt>
                  <dd className="mb-3 md:mb-0">
                    <ul className="flex flex-wrap gap-1.5">
                      {category.items.map((skill) => (
                        <li
                          key={skill.name}
                          className="whitespace-nowrap rounded-[3px] border border-gray-700 bg-[rgb(var(--accent-rgb)/0.05)] px-2.5 py-0.5 text-xs sm:text-sm text-gray-200"
                        >
                          {skill.name}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              ))}
            </motion.dl>
          )}
        </motion.div>
      </div>
    </section>
  );
};
