"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePrefersReducedMotion } from "@/lib/hooks";
import { ShellLine } from "./ShellLine";

const FRAMES = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"];
const FRAME_MS = 90;
const STAGGER = 3;

type Props = {
  items: string[];
  linkToNotes?: boolean;
};

export const CurrentlyLearning = ({ items, linkToNotes = true }: Props) => {
  const reduceMotion = usePrefersReducedMotion();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (reduceMotion || items.length === 0) {
      return;
    }
    const id = setInterval(() => setTick((t) => t + 1), FRAME_MS);
    return () => clearInterval(id);
  }, [reduceMotion, items.length]);

  if (items.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-col gap-3 rounded-md border border-gray-700 bg-gray-900/70 px-5 pt-4 pb-5">
      <h3 className="text-base font-bold text-gray-100">Currently learning</h3>
      <p className="text-sm text-gray-400">
        <ShellLine command="learn" />
      </p>
      <ul className="flex flex-col gap-2 text-[0.95rem] text-gray-200">
        {items.map((item, index) => (
          <li key={item} className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="w-5 shrink-0 text-lg leading-none text-[rgb(var(--accent-rgb))]"
            >
              {FRAMES[(tick + index * STAGGER) % FRAMES.length]}
            </span>
            {item}
          </li>
        ))}
      </ul>
      {linkToNotes && (
        <p className="text-sm text-gray-400">
          Notes so far in{" "}
          <Link
            href="/learnings/"
            className="text-[rgb(var(--accent-rgb))] underline underline-offset-4 hover:text-gray-100 transition-colors"
          >
            Field Notes
          </Link>
        </p>
      )}
    </div>
  );
};
