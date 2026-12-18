"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ExternalLink } from "lucide-react";
import type {
  Learning,
  LearningCategory,
  LearningLanguage,
} from "@/types";
import type { HighlightedCode } from "@/lib/highlight";
import { SectionHeading } from "./SectionHeading";
import { CurrentlyLearning } from "./CurrentlyLearning";

export type LearningItem = {
  learning: Learning;
  html: HighlightedCode;
};

const LANGS: { id: LearningLanguage; ext: string }[] = [
  { id: "typescript", ext: "ts" },
  { id: "go", ext: "go" },
  { id: "python", ext: "py" },
];

type CategoryMeta = {
  label: string;
  description: string;
  reference?: { label: string; url: string };
};

const CATEGORY_META: Record<LearningCategory, CategoryMeta> = {
  pattern: {
    label: "patterns",
    description:
      "Reusable, named solutions to recurring design problems, and a shared vocabulary for structure.",
    reference: {
      label: "refactoring.guru",
      url: "https://refactoring.guru/design-patterns",
    },
  },
  law: {
    label: "laws",
    description:
      "Empirical observations about how software, and the people building it, actually behave.",
  },
  paradigm: {
    label: "paradigms",
    description:
      "Whole ways of structuring programs, each a different answer to “where does state live?”",
  },
  principle: {
    label: "principles",
    description:
      "Rules of thumb that keep systems safe to change, safe to retry, and safe to operate.",
  },
};

const FOLDERS: LearningCategory[] = ["pattern", "law", "principle", "paradigm"];

const fileSlug = (title: string): string =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");

const CodeEditor = ({
  slug,
  html,
}: {
  slug: string;
  html: HighlightedCode;
}) => {
  const [lang, setLang] = useState<LearningLanguage>("typescript");

  return (
    <div className="overflow-hidden rounded-md border border-[var(--card-border)] bg-[var(--background)]">
      <div role="tablist" aria-label="Language" className="flex overflow-x-auto border-b border-[var(--card-border)] text-xs">
        {LANGS.map((l) => (
          <button
            key={l.id}
            type="button"
            role="tab"
            aria-selected={lang === l.id}
            onClick={() => setLang(l.id)}
            className={`shrink-0 border-r border-[var(--card-border)] px-3.5 py-2.5 transition-colors ${
              lang === l.id
                ? "bg-[var(--card-bg)] text-gray-100 shadow-[inset_0_-2px_0_rgb(var(--accent-rgb))]"
                : "text-gray-400 hover:text-gray-100"
            }`}
          >
            {slug}.{l.ext}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        className="overflow-x-auto text-[14px] leading-relaxed [&_pre]:m-0 [&_pre]:bg-transparent! [&_pre]:p-5"
        dangerouslySetInnerHTML={{ __html: html[lang] }}
      />
    </div>
  );
};

const Note = ({ item }: { item: LearningItem }) => {
  const { learning, html } = item;

  return (
    <article className="flex min-w-0 flex-col gap-5 px-5 py-6 sm:px-8 sm:py-7">
      <div>
        <div className="flex flex-wrap items-center gap-3">
          <h2 className="text-2xl sm:text-[1.75rem] font-bold text-gray-100">{learning.title}</h2>
          <span className="rounded-[3px] border border-gray-700 px-2 py-0.5 text-xs text-[rgb(var(--accent-rgb))]">
            {learning.category}
          </span>
        </div>
        <p className="mt-2 text-[0.95rem] text-gray-400">{learning.oneLiner}</p>
      </div>

      <CodeEditor key={learning.title} slug={fileSlug(learning.title)} html={html} />

      <div className="max-w-[72ch] text-sm leading-relaxed text-gray-200">
        <span className="mb-1 block text-xs text-[rgb(var(--accent-rgb))]">{"// field note"}</span>
        {learning.fieldNote}
      </div>

      <p className="max-w-[76ch] border-t border-gray-800 pt-4 text-sm leading-relaxed text-gray-200">
        <span className="mr-2 text-xs text-[rgb(var(--accent-rgb))]">$ verdict</span>
        {learning.verdict}
      </p>
    </article>
  );
};

export const Learnings = ({
  items,
  currentlyLearning,
}: {
  items: LearningItem[];
  currentlyLearning: string[];
}) => {
  const folders = FOLDERS.map((category) => ({
    category,
    items: items.filter((item) => item.learning.category === category),
  })).filter((folder) => folder.items.length > 0);
  const ordered = folders.flatMap((folder) => folder.items);
  const [activeTitle, setActiveTitle] = useState(ordered[0]?.learning.title);
  const active = ordered.find((item) => item.learning.title === activeTitle) ?? ordered[0];
  const activeMeta = active ? CATEGORY_META[active.learning.category] : null;

  return (
    <section className="pt-28 pb-16 sm:pt-32">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <SectionHeading title="Field Notes" path="learnings" as="h1" cycle={3} />

        <div className="mt-6 mb-10 grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-14">
          <p className="max-w-[56ch] text-base text-gray-400">
            Patterns, laws and paradigms collected in production, with the scars to prove them.
          </p>
          <CurrentlyLearning items={currentlyLearning} linkToNotes={false} />
        </div>

        {!active ? (
          <p className="text-sm text-gray-400">
            {"// nothing here yet. add `learnings` to your portfolio data"}
          </p>
        ) : (
          <div className="grid overflow-hidden rounded-lg border border-[var(--card-border)] bg-[var(--card-bg)] md:grid-cols-[250px_minmax(0,1fr)]">
            <div className="border-b border-[var(--card-border)] p-4 md:hidden">
              <label className="flex flex-col gap-2 text-xs text-gray-400">
                notes/
                <select
                  value={active.learning.title}
                  onChange={(event) => setActiveTitle(event.target.value)}
                  className="rounded-[3px] border border-gray-700 bg-[var(--background)] px-3 py-2 text-sm text-gray-100"
                >
                  {folders.map((folder) => (
                    <optgroup key={folder.category} label={`${CATEGORY_META[folder.category].label}/`}>
                      {folder.items.map((item) => (
                        <option key={item.learning.title} value={item.learning.title}>
                          {item.learning.title}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </label>
            </div>

            <nav aria-label="Notes" className="hidden flex-col border-r border-[var(--card-border)] py-4 text-sm md:flex">
              <p className="px-4 pb-1.5 text-gray-400">notes/</p>
              {folders.map((folder) => (
                <div key={folder.category} className="flex flex-col">
                  <p className="flex justify-between px-4 pt-3 pb-1 text-[rgb(var(--accent-rgb))]">
                    {CATEGORY_META[folder.category].label}/
                    <span className="text-gray-400 tabular-nums">{folder.items.length}</span>
                  </p>
                  {folder.items.map((item) => {
                    const isActive = item.learning.title === active.learning.title;
                    return (
                      <button
                        key={item.learning.title}
                        type="button"
                        onClick={() => setActiveTitle(item.learning.title)}
                        aria-current={isActive ? "true" : undefined}
                        className={`mx-2 rounded-[3px] px-5 py-1.5 text-left transition-colors ${
                          isActive
                            ? "bg-[rgb(var(--accent-rgb)/0.12)] text-[rgb(var(--accent-rgb))]"
                            : "text-gray-200 hover:text-[rgb(var(--accent-rgb))]"
                        }`}
                      >
                        {item.learning.title}
                      </button>
                    );
                  })}
                </div>
              ))}
              {activeMeta && (
                <p className="mt-auto px-4 pt-6 text-xs leading-relaxed text-gray-400">
                  {activeMeta.description}
                  {activeMeta.reference && (
                    <a
                      href={activeMeta.reference.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-1 inline-flex items-center gap-1 text-[rgb(var(--accent-rgb))] hover:underline"
                    >
                      {activeMeta.reference.label}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </p>
              )}
            </nav>

            <Note item={active} />
          </div>
        )}
      </motion.div>
    </section>
  );
};
