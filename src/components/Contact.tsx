"use client";

import { motion } from "motion/react";
import { Mail, MessageSquare, Calendar } from "lucide-react";
import { personalInfo } from "@/lib/data";
import { useShouldReduceMotion } from "@/lib/hooks";
import { AvailabilityPanel } from "./AvailabilityPanel";
import { SectionBackground } from "./SectionBackground";
import { DecodeText } from "./DecodeText";
import { SectionHeading } from "./SectionHeading";
import { openContactModal } from "./shortcutsBus";
import { sectionContainerVariants, sectionItemVariants, useSectionInView } from "@/lib/motion";

export const Contact = () => {
  const { ref, isInView } = useSectionInView();
  const shouldReduceMotion = useShouldReduceMotion();

  return (
    <section id="contact" className="relative py-20 section-tint overflow-hidden">
      {!shouldReduceMotion && <SectionBackground type="wave" />}

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          variants={sectionContainerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.div variants={sectionItemVariants} className="mb-14">
            <SectionHeading
              title="Get In Touch"
              path="contact"
              subtitle="Have a project in mind? Let's work together to bring your ideas to life"
              cycle={1}
            />
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-x-12 gap-y-8">
            <motion.div
              variants={sectionItemVariants}
              className="lg:col-start-1 lg:row-start-1"
            >
              <AvailabilityPanel />
            </motion.div>

            {personalInfo.helpWith && personalInfo.helpWith.length > 0 && (
              <motion.div
                variants={sectionItemVariants}
                className="lg:col-start-1 lg:row-start-2"
              >
                <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">
                  What I can help with
                </h3>
                <div className="flex flex-wrap gap-2">
                  {personalInfo.helpWith.map((topic) => (
                    <span
                      key={topic}
                      className="px-3 py-1.5 rounded-lg font-mono text-sm border border-[rgb(var(--accent-rgb)/0.3)] bg-[rgb(var(--accent-rgb)/0.1)] text-[rgb(var(--accent-rgb))]"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </motion.div>
            )}

            <motion.div
              variants={sectionItemVariants}
              className="lg:col-start-2 lg:row-start-1"
            >
              <div className="h-full bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border border-gray-200 dark:border-gray-700">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-3 rounded-xl bg-gradient-to-r from-purple-600 via-pink-500 to-blue-500 text-gray-900">
                    <MessageSquare className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 dark:text-white">
                    Start a conversation
                  </h3>
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-8">
                  Tell me what you&apos;re building. The form fills in your email
                  client, so nothing is sent through this site.
                </p>

                <div className="space-y-3">
                  <motion.button
                    type="button"
                    onClick={openContactModal}
                    aria-haspopup="dialog"
                    className="glitch-box w-full py-4 bg-gradient-to-r from-purple-600 via-pink-500 to-blue-500 text-gray-900 font-bold rounded-xl shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-all flex items-center justify-center gap-2"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Mail className="w-5 h-5" />
                    <DecodeText className="glitch-text" text="Send me a Message" />
                  </motion.button>

                  {personalInfo.bookingUrl && (
                    <motion.a
                      href={personalInfo.bookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-4 bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-white font-semibold rounded-xl border border-gray-300 dark:border-gray-600 hover:border-purple-500 dark:hover:border-purple-500 transition-all flex items-center justify-center gap-2"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Calendar className="w-5 h-5" />
                      Book a Chat
                    </motion.a>
                  )}
                </div>

                <div className="mt-6 font-mono text-xs text-gray-500 dark:text-gray-400">
                  <span className="text-[rgb(var(--accent-rgb))]">$</span> awaiting input
                  <span className="ml-1 inline-block h-3.5 w-2 align-middle bg-[rgb(var(--accent-rgb))] motion-safe:animate-pulse" />
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
