"use client";

import type { ReactNode } from "react";

type Props = {
  label: string;
  isActive: boolean;
  onClick: () => void;
  badge?: ReactNode;
};

export const FilterPill = ({ label, isActive, onClick, badge }: Props) => {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={isActive}
      className={`whitespace-nowrap rounded-[3px] px-3 py-1.5 text-sm lowercase transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[rgb(var(--accent-rgb))] ${
        isActive
          ? "bg-[rgb(var(--accent-rgb)/0.12)] text-[rgb(var(--accent-rgb))]"
          : "text-gray-400 hover:text-gray-100"
      }`}
    >
      {label}
      {badge !== undefined && <span className="ml-1.5 tabular-nums">{badge}</span>}
    </button>
  );
};
