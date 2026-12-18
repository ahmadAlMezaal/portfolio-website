"use client";

import { motion } from "motion/react";
import { personalInfo } from "@/lib/data";
import { AvailabilityPanel } from "./AvailabilityPanel";
import { SectionHeading } from "./SectionHeading";
import { openContactModal } from "./shortcutsBus";
import { sectionContainerVariants, sectionItemVariants, useSectionInView } from "@/lib/motion";

const buttonBase =
  "inline-flex items-center justify-center whitespace-nowrap rounded-[3px] border border-[rgb(var(--accent-rgb))] px-5 py-3 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[rgb(var(--accent-rgb))]";

export const Contact = () => {
  const { ref, isInView } = useSectionInView();

  return (
    <section id="contact" className="relative py-16 sm:py-20 section-tint">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          variants={sectionContainerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.div variants={sectionItemVariants} className="mb-10">
            <SectionHeading title="Get in touch" path="contact" cycle={1} />
          </motion.div>

          <div className="grid items-center gap-10 lg:grid-cols-[420px_minmax(0,1fr)] lg:gap-12">
            <motion.div variants={sectionItemVariants}>
              <AvailabilityPanel />
            </motion.div>

            <motion.div variants={sectionItemVariants} className="flex flex-col gap-6">
              <p className="max-w-[60ch] text-base text-gray-400">
                Tell me what you&apos;re building. The form fills in your email
                client, so nothing is sent through this site.
              </p>

              {personalInfo.helpWith && personalInfo.helpWith.length > 0 && (
                <ul className="flex flex-wrap gap-1.5" aria-label="What I can help with">
                  {personalInfo.helpWith.map((topic) => (
                    <li
                      key={topic}
                      className="rounded-[3px] border border-gray-700 bg-[rgb(var(--accent-rgb)/0.05)] px-2.5 py-0.5 text-sm text-gray-200"
                    >
                      {topic}
                    </li>
                  ))}
                </ul>
              )}

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={openContactModal}
                  aria-haspopup="dialog"
                  className={`${buttonBase} bg-[rgb(var(--accent-rgb))] text-[var(--background)] hover:bg-transparent hover:text-[rgb(var(--accent-rgb))]`}
                >
                  send me a message
                </button>

                {personalInfo.bookingUrl && (
                  <a
                    href={personalInfo.bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${buttonBase} text-[rgb(var(--accent-rgb))] hover:bg-[rgb(var(--accent-rgb)/0.12)]`}
                  >
                    book a chat
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
