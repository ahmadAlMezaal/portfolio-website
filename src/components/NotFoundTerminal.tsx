"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { navLinks } from "@/lib/data";
import { useTheme } from "./ThemeProvider";
import { shellCommand, shellHost } from "@/lib/shell";
import { ShellLine } from "./ShellLine";

const pageLinks = navLinks.map((link) => ({
  name: `${link.name.toLowerCase()}/`,
  href: link.href.startsWith("#") ? `/${link.href}` : `${link.href}/`,
}));

const FALLBACK_PATH = "/missing-page";

const subscribeNever = (): (() => void) => () => {};
const readPath = (): string => window.location.pathname;
const readFallback = (): string => FALLBACK_PATH;

export const NotFoundTerminal = () => {
  const { theme } = useTheme();
  const requested = useSyncExternalStore(subscribeNever, readPath, readFallback);

  return (
    <div className="w-full max-w-2xl overflow-hidden rounded-lg border border-[var(--card-border)] bg-[var(--card-bg)] font-mono">
      <div className="flex items-center gap-2 border-b border-[var(--card-border)] px-4 py-2.5">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-2 text-xs text-gray-400">{shellHost(theme)}</span>
      </div>

      <div className="flex flex-col gap-2 p-5 text-sm sm:p-7 sm:text-base">
        <p className="text-gray-100">
          <ShellLine command="cdMissing" path={requested} />
        </p>
        <p className="text-gray-400">{shellCommand(theme, "missing", requested)}</p>
        <h1 className="theme-headline py-3 text-6xl font-bold tracking-tight text-[rgb(var(--accent-rgb))] sm:text-7xl">
          404
        </h1>
        <p className="text-gray-400">The page you asked for is not on this machine.</p>

        <p className="pt-4 text-gray-100">
          <ShellLine command="ls" />
        </p>
        <ul className="flex flex-wrap gap-x-5 gap-y-1">
          {pageLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-[rgb(var(--accent-rgb))] underline underline-offset-4 hover:text-gray-100 transition-colors"
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        <p className="pt-3">
          <Link
            href="/"
            className="text-[rgb(var(--accent-rgb))] underline underline-offset-4 hover:text-gray-100 transition-colors"
          >
            <ShellLine command="home" />
          </Link>
        </p>
      </div>
    </div>
  );
};
