"use client";

import { personalInfo } from "@/lib/data";
import { socialLabelMap } from "@/lib/social";
import { MakeItYours } from "./MakeItYours";
import { ShellLine } from "./ShellLine";

export const Footer = () => {
  return (
    <footer className="relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24 md:pb-20">
        <MakeItYours />

        <div className="mt-10 flex flex-wrap items-baseline gap-x-7 gap-y-3 border-t border-gray-800 pt-6 text-sm text-gray-400">
          <ShellLine command="exit" className="hidden sm:inline" />
          {personalInfo.socialLinks.map((link) => (
            <a
              key={link.platform}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="lowercase underline-offset-4 hover:text-[rgb(var(--accent-rgb))] hover:underline transition-colors"
            >
              {socialLabelMap[link.platform]}
            </a>
          ))}
          <span className="sm:ml-auto w-full sm:w-auto">
            {new Date().getFullYear()} {personalInfo.name}
          </span>
        </div>
      </div>
    </footer>
  );
};
