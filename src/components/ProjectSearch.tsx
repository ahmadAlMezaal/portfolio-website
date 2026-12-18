"use client";

import { X } from "lucide-react";
import { ShellLine } from "./ShellLine";

export const ProjectSearch = ({
  value,
  onChange,
  resultCount,
  totalCount,
}: {
  value: string;
  onChange: (value: string) => void;
  resultCount: number | null;
  totalCount: number;
}) => (
  <div className="flex w-full flex-col gap-1.5 sm:w-auto">
    <label className="flex w-full items-center gap-2 rounded-[3px] border border-gray-700 bg-[var(--background)] px-3 py-2 transition-colors focus-within:border-[rgb(var(--accent-rgb)/0.6)] sm:w-[22rem]">
      <ShellLine command="grep" className="shrink-0 select-none text-sm text-gray-400" />
      <input
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="name, tag or tech"
        autoComplete="off"
        spellCheck={false}
        aria-label="Search projects"
        className="min-w-0 flex-1 border-0 bg-transparent text-sm text-gray-100 outline-none placeholder:text-gray-400"
      />
      {value.length > 0 && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="shrink-0 text-gray-400 transition-colors hover:text-[rgb(var(--accent-rgb))]"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </label>
    <p className="sr-only" aria-live="polite">
      {resultCount === null ? "" : `${resultCount} of ${totalCount} projects`}
    </p>
  </div>
);
