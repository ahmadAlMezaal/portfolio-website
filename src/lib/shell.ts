import type { Theme } from "@/components/ThemeProvider";
import { personalInfo } from "@/lib/data";

const user = personalInfo.name.split(" ")[0].toLowerCase();

export type ShellCommand =
  | "more"
  | "all"
  | "learn"
  | "exit"
  | "contact"
  | "cv"
  | "grep"
  | "cdMissing"
  | "missing"
  | "ls"
  | "home";

const COMMANDS: Record<ShellCommand, Record<Theme, string>> = {
  more: { matrix: "ls work/ --more", cyberpunk: "query work --more", amber: "DIR WORK /MORE" },
  all: { matrix: "ls projects/ --all", cyberpunk: "query projects --all", amber: "DIR PROJECTS /ALL" },
  learn: { matrix: "learn --watch", cyberpunk: "watch learning", amber: "LEARN /WATCH" },
  exit: { matrix: "exit", cyberpunk: "close channel", amber: "EXIT" },
  contact: { matrix: "./contact", cyberpunk: "open channel", amber: "CONTACT.EXE" },
  cv: { matrix: "open cv", cyberpunk: "read cv", amber: "TYPE CV" },
  grep: { matrix: "grep projects", cyberpunk: "search projects", amber: "FIND PROJECTS" },
  cdMissing: { matrix: "cd $PATH", cyberpunk: "open $PATH", amber: "CD $PATH" },
  missing: {
    matrix: "bash: cd: $PATH: No such file or directory",
    cyberpunk: "error: route not found: $PATH",
    amber: "The system cannot find the path specified.",
  },
  ls: { matrix: "ls ~", cyberpunk: `list sys://${user}`, amber: `DIR C:\\${user.toUpperCase()}` },
  home: { matrix: "cd ~", cyberpunk: "open home", amber: "CD \\" },
};

export const shellSymbol = (theme: Theme): string => {
  if (theme === "cyberpunk") {
    return ">";
  }
  if (theme === "amber") {
    return `C:\\${user.toUpperCase()}>`;
  }
  return "$";
};

export const shellPath = (theme: Theme, path: string): string => {
  if (theme === "cyberpunk") {
    return `sys://${user}/${path} >`;
  }
  if (theme === "amber") {
    return `C:\\${user.toUpperCase()}\\${path.toUpperCase()}>`;
  }
  return `~/${path} $`;
};

export const shellCommand = (
  theme: Theme,
  command: ShellCommand,
  path = ""
): string => {
  const dosPath = path.toUpperCase().replaceAll("/", "\\");
  return COMMANDS[command][theme].replace(
    "$PATH",
    theme === "amber" ? dosPath : path
  );
};

export const shellHost = (theme: Theme): string => {
  if (theme === "cyberpunk") {
    return `sys://${user}`;
  }
  if (theme === "amber") {
    return `C:\\${user.toUpperCase()}`;
  }
  return `${user}@portfolio: ~`;
};

export const shellOpen = (theme: Theme, target: string): string => {
  if (theme === "cyberpunk") {
    return `link://${target.replaceAll(" ", "-")}`;
  }
  if (theme === "amber") {
    return `RUN ${target.toUpperCase().replaceAll(" ", "")}`;
  }
  return `open ${target}`;
};
