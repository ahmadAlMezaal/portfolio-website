"use client";

import { motion } from "motion/react";
import { Code2, Server, Wrench } from "lucide-react";
import { skills } from "@/lib/data";
import { useShouldReduceMotion } from "@/lib/hooks";
import { SectionBackground } from "./SectionBackground";
import { SectionHeading } from "./SectionHeading";
import { sectionContainerVariants, sectionItemVariants, useSectionInView } from "@/lib/motion";

const categoryIcons: Record<string, React.ReactNode> = {
  Frontend: <Code2 className="w-5 h-5" />,
  Backend: <Server className="w-5 h-5" />,
  "Tools & Others": <Wrench className="w-5 h-5" />,
  "Backend & Data": <Server className="w-5 h-5" />,
  "Cloud & DevOps": <Wrench className="w-5 h-5" />,
  "Frontend & Mobile": <Code2 className="w-5 h-5" />,
};

export const Skills = () => {
  const { ref, isInView } = useSectionInView();
  const shouldReduceMotion = useShouldReduceMotion();

  return (
    <section id="skills" className="relative py-20 overflow-hidden">
      {!shouldReduceMotion && <SectionBackground type="nodes" />}

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          variants={sectionContainerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.div variants={sectionItemVariants} className="mb-14">
            <SectionHeading title="Skills & Expertise" path="skills" cycle={2} />
          </motion.div>

          <div className="border-t border-gray-800">
            {skills.map((category, categoryIndex) => (
              <motion.div
                key={category.category}
                variants={sectionItemVariants}
                className="grid md:grid-cols-12 gap-4 md:gap-8 py-8 border-b border-gray-800"
              >
                <h3 className="md:col-span-4 lg:col-span-3 flex items-center gap-3 text-lg sm:text-xl font-bold text-gray-800 dark:text-white">
                  <span className="text-purple-400">{categoryIcons[category.category]}</span>
                  {category.category}
                </h3>

                <ul className="md:col-span-8 lg:col-span-9 flex flex-wrap gap-2">
                  {category.items.map((skill, skillIndex) => (
                    <motion.li
                      key={skill.name}
                      initial={{ opacity: 0, y: 4 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{
                        delay: 0.3 + categoryIndex * 0.1 + skillIndex * 0.03,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="px-3 py-1.5 rounded-md border border-gray-700 bg-gray-900/60 text-gray-300 text-sm font-medium transition-colors duration-200 hover:border-purple-400 hover:text-purple-400"
                    >
                      {skill.name}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
