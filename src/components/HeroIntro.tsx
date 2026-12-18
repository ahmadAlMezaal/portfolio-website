"use client";

import { personalInfo } from "@/lib/data";
import { DecodeText } from "./DecodeText";
import { useTheme } from "./ThemeProvider";

const Headline = () => (
  <p className="mt-3 max-w-[62ch] text-sm sm:text-base leading-relaxed text-gray-400">
    <span className="font-semibold text-gray-100">{personalInfo.title}</span>{" "}
    {personalInfo.headline ?? personalInfo.tagline}
  </p>
);

const MatrixIntro = () => (
  <div>
    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-display tracking-tight leading-none">
      <DecodeText
        className="theme-headline inline-block text-gradient"
        text={personalInfo.name}
        trigger="idle"
      />
    </h1>
    <Headline />
  </div>
);

const CyberpunkIntro = () => (
  <div>
    <h1 className="hud-name theme-headline glitch-text glitch-idle text-gradient">
      {personalInfo.name}
    </h1>
    <Headline />
  </div>
);

const AmberIntro = () => (
  <div>
    <h1
      className="crt-name theme-headline glitch-text glitch-idle"
      data-text={personalInfo.name.toUpperCase()}
    >
      {personalInfo.name.toUpperCase()}
    </h1>
    <Headline />
  </div>
);

export const HeroIntro = () => {
  const { theme } = useTheme();
  if (theme === "cyberpunk") return <CyberpunkIntro />;
  if (theme === "amber") return <AmberIntro />;
  return <MatrixIntro />;
};
