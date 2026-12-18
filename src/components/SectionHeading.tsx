"use client";

import { DecodeText } from "./DecodeText";
import { useTheme } from "./ThemeProvider";
import { shellPath } from "@/lib/shell";

type Props = {
  title: string;
  subtitle?: string;
  path?: string;
  as?: "h1" | "h2";
  cycle?: 1 | 2 | 3;
};

export const SectionHeading = ({
  title,
  subtitle,
  path,
  as: Tag = "h2",
  cycle = 1,
}: Props) => {
  const { theme } = useTheme();
  const titleText = (
    <DecodeText
      className={`glitch-text glitch-idle glitch-delay-${cycle} inline-block text-gradient`}
      text={title}
      trigger="view"
    />
  );

  if (path) {
    return (
      <>
        <div className="flex items-center gap-6">
          <Tag className="flex flex-wrap items-baseline gap-x-4 gap-y-1 text-4xl sm:text-5xl font-bold">
            <span
              aria-hidden="true"
              className="text-sm sm:text-base font-medium tracking-normal text-gray-500"
            >
              {shellPath(theme, path)}
            </span>
            {titleText}
          </Tag>
          <span
            aria-hidden="true"
            className="hidden sm:block h-px flex-1 translate-y-1 bg-[rgb(var(--accent-rgb)/0.2)]"
          />
        </div>
        {subtitle && (
          <p className="mt-4 max-w-2xl text-gray-600 dark:text-gray-400">
            {subtitle}
          </p>
        )}
      </>
    );
  }

  return (
    <>
      <Tag className="text-4xl sm:text-5xl font-bold mb-4">{titleText}</Tag>
      {subtitle && (
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </>
  );
};
