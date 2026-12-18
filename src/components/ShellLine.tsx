"use client";

import { useTheme } from "./ThemeProvider";
import { shellCommand, shellSymbol, type ShellCommand } from "@/lib/shell";

type Props = {
  command: ShellCommand;
  path?: string;
  className?: string;
};

export const ShellLine = ({ command, path, className }: Props) => {
  const { theme } = useTheme();

  return (
    <span className={className}>
      <span aria-hidden="true" className="text-[rgb(var(--accent-rgb))]">
        {shellSymbol(theme)}
      </span>{" "}
      <span>{shellCommand(theme, command, path)}</span>
    </span>
  );
};
