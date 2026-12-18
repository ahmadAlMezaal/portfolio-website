"use client";

import { motion } from "motion/react";
import { personalInfo } from "@/lib/data";
import { assetPath, isCvAvailable, isExternalUrl } from "@/lib/utils";
import { HeroIntro } from "./HeroIntro";
import { ShellLine } from "./ShellLine";

const cvIsHosted = isExternalUrl(personalInfo.resumeUrl);

const buttonBase =
  "inline-flex items-center whitespace-nowrap rounded-[3px] border border-[rgb(var(--accent-rgb))] px-5 py-3 text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[rgb(var(--accent-rgb))]";

export const Hero = () => {
  return (
    <section className="border-b border-gray-800 pt-28 pb-10 sm:pt-32 sm:pb-12">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between"
      >
        <HeroIntro />

        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex sm:hidden items-center gap-2 whitespace-nowrap rounded-[3px] border border-gray-700 px-3 py-1.5 text-xs text-[rgb(var(--accent-rgb))]">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[rgb(var(--accent-rgb))]" />
            {personalInfo.status}
          </span>
          <a
            href="#contact"
            aria-label="Contact me"
            className={`${buttonBase} bg-[rgb(var(--accent-rgb))] text-[var(--background)] hover:bg-transparent hover:text-[rgb(var(--accent-rgb))]`}
          >
            <ShellLine command="contact" className="[&>span:first-child]:hidden" />
          </a>
          {isCvAvailable() && (
            <a
              href={assetPath(personalInfo.resumeUrl)}
              {...(cvIsHosted
                ? { target: "_blank", rel: "noopener noreferrer" }
                : { download: true })}
              aria-label={cvIsHosted ? "View CV" : "Download CV"}
              className={`${buttonBase} text-[rgb(var(--accent-rgb))] hover:bg-[rgb(var(--accent-rgb)/0.12)]`}
            >
              <ShellLine command="cv" className="[&>span:first-child]:hidden" />
            </a>
          )}
        </div>
      </motion.div>
    </section>
  );
};
