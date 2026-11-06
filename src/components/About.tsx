"use client";

import { motion } from "motion/react";
import { personalInfo, stats, focusAreas } from "@/lib/data";
import { useShouldReduceMotion } from "@/lib/hooks";
import { SectionBackground } from "./SectionBackground";
import { SectionHeading } from "./SectionHeading";
import { sectionContainerVariants, sectionItemVariants, useSectionInView } from "@/lib/motion";

const ProfileRow = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div className="grid grid-cols-[5.5rem_1fr] sm:grid-cols-[7.5rem_1fr] gap-3 sm:gap-4 py-3 border-t border-gray-800 first:border-t-0">
    <dt className="text-gray-500">{label}</dt>
    <dd className="text-gray-200 min-w-0">{children}</dd>
  </div>
);

export const About = () => {
  const { ref, isInView } = useSectionInView();
  const shouldReduceMotion = useShouldReduceMotion();

  return (
    <section id="about" className="relative py-24 section-tint overflow-hidden">
      {!shouldReduceMotion && <SectionBackground type="particles" />}

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          variants={sectionContainerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.div variants={sectionItemVariants} className="mb-14">
            <SectionHeading title="About Me" path="about" cycle={1} />
          </motion.div>

          <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <motion.div variants={sectionItemVariants} className="lg:col-span-7">
              <p className="text-lg sm:text-xl text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-line max-w-[65ch]">
                {personalInfo.bio}
              </p>
            </motion.div>

            <motion.div variants={sectionItemVariants} className="lg:col-span-5">
              <div className="rounded-xl border border-gray-700 bg-gray-900/70 backdrop-blur-sm overflow-hidden">
                <div className="px-5 py-3 border-b border-gray-700 bg-gray-800/50 text-sm">
                  <span className="text-gray-500">$</span>{" "}
                  <span className="text-purple-400">cat</span>{" "}
                  <span className="text-gray-400">profile.yml</span>
                </div>

                <dl className="px-5 py-2 text-sm sm:text-[0.95rem]">
                  <ProfileRow label="location">{personalInfo.location}</ProfileRow>
                  <ProfileRow label="status">
                    <span className="inline-flex items-center gap-2">
                      <span
                        aria-hidden="true"
                        className="w-2 h-2 rounded-full bg-[rgb(var(--accent-rgb))]"
                      />
                      {personalInfo.status}
                    </span>
                  </ProfileRow>

                  {focusAreas.length > 0 ? (
                    <ProfileRow label="focus">
                      <ul className="space-y-1.5">
                        {focusAreas.map((area) => (
                          <li key={area} className="flex gap-2">
                            <span aria-hidden="true" className="text-purple-400">-</span>
                            <span>{area}</span>
                          </li>
                        ))}
                      </ul>
                    </ProfileRow>
                  ) : (
                    stats.map((stat) => (
                      <ProfileRow key={stat.label} label={stat.label.toLowerCase()}>
                        <span className="text-purple-400 font-semibold tabular-nums">
                          {stat.value}
                        </span>
                      </ProfileRow>
                    ))
                  )}
                </dl>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
