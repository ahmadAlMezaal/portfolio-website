"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { motion } from "motion/react";
import { ExternalLink, Github, Globe, FileText, Lock } from "lucide-react";
import Image from "next/image";
import type { Project, ProjectLink, ProjectLinkType } from "@/types";
import { useIsMobile, usePrefersReducedMotion } from "@/lib/hooks";
import { shellOpen } from "@/lib/shell";
import { useTheme } from "./ThemeProvider";
import { OrganisationLink } from "./OrganisationLink";
import { personalInfo } from "@/lib/data";
import { projectPlatform, shouldHideLinks } from "@/lib/projects";
import { assetPath } from "@/lib/utils";
import { cardVariants } from "@/lib/motion";

const AppStoreIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M8.8086 14.9194l6.1107-11.0368c.0837-.1513.1682-.302.2437-.4584.0685-.142.1267-.2854.1646-.4403.0803-.3259.0588-.6656-.066-.9767-.1238-.3095-.3417-.5678-.6201-.7355a1.4175 1.4175 0 0 0-.921-.1924c-.3207.043-.6135.1935-.8443.4288-.1094.1118-.1996.2361-.2832.369-.092.1463-.175.2979-.259.4492l-.3864.6979-.3865-.6979c-.0837-.1515-.1667-.303-.2587-.4492-.0837-.1329-.1739-.2572-.2835-.369-.2305-.2353-.5233-.3857-.844-.429a1.4181 1.4181 0 0 0-.921.1926c-.2784.1677-.4964.426-.6203.7355-.1246.311-.1461.6508-.066.9767.038.155.0962.2984.1648.4403.0753.1564.1598.307.2437.4584l1.248 2.2543-4.8625 8.7825H2.0295c-.1676 0-.3351-.0007-.5026.0092-.1522.009-.3004.0284-.448.0714-.3108.0906-.5822.2798-.7783.548-.195.2665-.3006.5929-.3006.9279 0 .3352.1057.6612.3006.9277.196.2683.4675.4575.7782.548.1477.043.296.0623.4481.0715.1675.01.335.009.5026.009h13.0974c.0171-.0357.059-.1294.1-.2697.415-1.4151-.6156-2.843-2.0347-2.843zM3.113 18.5418l-.7922 1.5008c-.0818.1553-.1644.31-.2384.4705-.067.1458-.124.293-.1611.452-.0785.3346-.0576.6834.0645 1.0029.1212.3175.3346.583.607.7549.2727.172.5891.2416.9013.1975.3139-.044.6005-.1986.8263-.4402.1072-.1148.1954-.2424.2772-.3787.0902-.1503.1714-.3059.2535-.4612L6 19.4636c-.0896-.149-.9473-1.4704-2.887-.9218m20.5861-3.0056a1.4707 1.4707 0 0 0-.779-.5407c-.1476-.0425-.2961-.0616-.4483-.0705-.1678-.0099-.3352-.0091-.503-.0091H18.648l-4.3891-7.817c-.6655.7005-.9632 1.485-1.0773 2.1976-.1655 1.0333.0367 2.0934.546 3.0004l5.2741 9.3933c.084.1494.167.299.2591.4435.0837.131.1739.2537.2836.364.231.2323.5238.3809.8449.4232.3192.0424.643-.0244.9217-.1899.2784-.1653.4968-.4204.621-.7257.1246-.3072.146-.6425.0658-.9641-.0381-.1529-.0962-.2945-.165-.4346-.0753-.1543-.1598-.303-.2438-.4524l-1.216-2.1662h1.596c.1677 0 .3351.0009.5029-.009.1522-.009.3007-.028.4483-.0705a1.4707 1.4707 0 0 0 .779-.5407A1.5386 1.5386 0 0 0 24 16.452a1.539 1.539 0 0 0-.3009-.9158Z" />
  </svg>
);

const GooglePlayIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 0 1 0 2.594zM1.337.924a1.486 1.486 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924zm12.207 10.065l3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.179l11.04 10.973zm0 2.067l-11 10.933c.298.036.612-.016.906-.183l13.324-7.54-3.23-3.21z" />
  </svg>
);

const linkIcons: Record<
  ProjectLinkType,
  React.ComponentType<{ className?: string }>
> = {
  website: Globe,
  github: Github,
  appstore: AppStoreIcon,
  playstore: GooglePlayIcon,
  "case-study": FileText,
};

const linkWords: Record<ProjectLinkType, string> = {
  website: "site",
  github: "github",
  appstore: "app store",
  playstore: "play store",
  "case-study": "case study",
};

const PLAY_MS = 1600;

const slugOf = (title: string): string =>
  title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

const WindowBar = ({ address }: { address?: boolean }) => (
  <div className="flex items-center gap-[1.1cqw] px-[1.8cqw] py-[1.6cqw] border-b border-gray-700">
    <span className="w-[1.5cqw] h-[1.5cqw] rounded-full bg-gray-700" />
    <span className="w-[1.5cqw] h-[1.5cqw] rounded-full bg-gray-700" />
    <span className="w-[1.5cqw] h-[1.5cqw] rounded-full bg-gray-700" />
    {address && <span className="ml-[1cqw] flex-1 h-[1.8cqw] rounded-full bg-gray-800" />}
  </div>
);

const Line = ({ width }: { width: string }) => (
  <span
    className="block h-[1.8cqw] rounded-full bg-[rgb(var(--accent-rgb)/0.26)]"
    style={{ width }}
  />
);

const PlaceholderObject = ({ project }: { project: Project }) => {
  const platform = projectPlatform(project);
  const logo = project.image && project.imageFit === "contain" ? project.image : null;

  if (platform === "tools") {
    return (
      <div className="w-[46cqw] rounded-[1.4cqw] border border-gray-700 bg-gray-900">
        <WindowBar />
        <div className="flex flex-col gap-[1.6cqw] px-[2.2cqw] pt-[2.4cqw] pb-[3cqw] text-[max(12px,3.3cqw)] leading-tight text-gray-400 whitespace-nowrap overflow-hidden">
          <span>
            <span className="text-[rgb(var(--accent-rgb))]">$</span> {slugOf(project.title)}
          </span>
          <span className="block w-[2cqw] h-[3.6cqw] bg-[rgb(var(--accent-rgb))]" />
        </div>
      </div>
    );
  }

  if (platform === "web") {
    return (
      <div className="w-[38cqw] rounded-[1.4cqw] border border-gray-700 bg-gray-900">
        <WindowBar address />
        <div className="flex flex-col gap-[1.6cqw] px-[2.2cqw] pt-[2.4cqw] pb-[3cqw]">
          {logo ? (
            <span className="relative block h-[11cqw] w-[11cqw]">
              <Image src={assetPath(logo)} alt="" fill sizes="80px" className="object-contain" />
            </span>
          ) : (
            <>
              <Line width="70%" />
              <Line width="100%" />
              <Line width="46%" />
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="flex w-[20cqw] aspect-[9/17] flex-col items-center gap-[1.8cqw] rounded-[3.4cqw] border border-gray-700 bg-gray-900 px-[2.2cqw] py-[1.8cqw]">
      <span className="h-[1.4cqw] w-[6cqw] shrink-0 rounded-full bg-gray-700" />
      {logo ? (
        <span className="relative mt-[5cqw] block h-[11cqw] w-[11cqw] overflow-hidden rounded-[2.6cqw]">
          <Image src={assetPath(logo)} alt="" fill sizes="80px" className="object-cover" />
        </span>
      ) : (
        <>
          <span className="mt-[4cqw] w-full"><Line width="100%" /></span>
          <span className="w-full"><Line width="70%" /></span>
          <span className="w-full"><Line width="100%" /></span>
        </>
      )}
    </div>
  );
};

const ProjectPlaceholder = ({ project }: { project: Project }) => (
  <div className="absolute inset-0 flex items-stretch justify-between gap-[4cqw] px-[6cqw] py-[5.5cqw] bg-[radial-gradient(110%_120%_at_100%_0%,rgb(var(--accent-rgb)/0.15),transparent_62%)]">
    <div className="flex min-w-0 flex-col justify-between">
      <span aria-hidden="true" className="text-[max(12px,3.6cqw)] tracking-wide text-gray-400">
        <b className="text-[rgb(var(--accent-rgb))]">&gt;_</b> {projectPlatform(project)}
      </span>
      <span className="text-[8.2cqw] font-bold leading-[1.08] tracking-tight text-gray-100">
        {project.title}
      </span>
    </div>
    <div className="self-center shrink-0">
      <PlaceholderObject project={project} />
    </div>
  </div>
);

const LinkButton = ({ link, small }: { link: ProjectLink; small?: boolean }) => {
  const { theme } = useTheme();
  const Icon = linkIcons[link.type] || ExternalLink;
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={link.label}
      className={`fx-link inline-flex items-center gap-1.5 whitespace-nowrap rounded-[3px] border border-[rgb(var(--accent-rgb))] bg-[var(--background)] font-bold text-[rgb(var(--accent-rgb))] transition-colors hover:bg-[rgb(var(--accent-rgb))] hover:text-[var(--background)] focus-visible:bg-[rgb(var(--accent-rgb))] focus-visible:text-[var(--background)] focus-visible:outline-none ${
        small ? "px-2.5 py-1 text-xs" : "px-3.5 py-2 text-[13px]"
      }`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" />
      <span>
        {theme === "matrix" && <b>$ </b>}
        {shellOpen(theme, linkWords[link.type])}
      </span>
    </a>
  );
};

const LinkRow = ({ project }: { project: Project }) => (
  <div className="flex flex-wrap gap-2">
    {project.links.map((link) => {
      const Icon = linkIcons[link.type] || ExternalLink;
      return (
        <a
          key={`${link.type}-${link.url}`}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded border border-gray-700 px-3 py-1.5 text-xs text-[rgb(var(--accent-rgb))] active:bg-[rgb(var(--accent-rgb)/0.12)]"
        >
          <Icon className="w-3.5 h-3.5" />
          {link.label}
        </a>
      );
    })}
  </div>
);

export const ProjectThumb = ({
  project,
  small,
  priority,
  sizes,
}: {
  project: Project;
  small?: boolean;
  priority?: boolean;
  sizes: string;
}) => {
  const { theme } = useTheme();
  const isMobile = useIsMobile();
  const reduceMotion = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [playing, setPlaying] = useState(false);
  const hideLinks = shouldHideLinks(project);
  const isPicture = Boolean(project.image) && project.imageFit !== "contain";
  const prompt = `$ open ${slugOf(project.title)}`;

  useEffect(() => {
    const node = ref.current;
    if (!isMobile || reduceMotion || !node) {
      return;
    }
    let timer = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          return;
        }
        observer.disconnect();
        setPlaying(true);
        timer = window.setTimeout(() => setPlaying(false), PLAY_MS);
      },
      { threshold: 0.6 }
    );
    observer.observe(node);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, [isMobile, reduceMotion]);

  return (
    <div
      ref={ref}
      data-fx={hovered || playing ? "on" : undefined}
      onPointerEnter={(event) => event.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      style={{ "--fx-chars": prompt.length } as CSSProperties}
      className={`project-fx fx-${theme} @container relative isolate aspect-[40/21] overflow-hidden bg-[var(--background)]`}
    >
      <div className="fx-art absolute inset-0">
        {isPicture ? (
          <>
            <Image
              src={assetPath(project.image as string)}
              alt={project.title}
              fill
              className="object-cover"
              sizes={sizes}
              priority={priority}
            />
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgb(0_0_0/0.32),rgb(0_0_0/0.08)_45%,transparent_75%)]" />
          </>
        ) : (
          <ProjectPlaceholder project={project} />
        )}
      </div>

      <div aria-hidden="true" className="fx-tint" />

      {theme === "matrix" && (
        <div aria-hidden="true" className="fx-prompt">
          <span className="fx-typed">{prompt}</span>
          <span className="fx-caret" />
        </div>
      )}

      {theme === "cyberpunk" && (
        <div aria-hidden="true" className="fx-hud">
          <i />
          <i />
          <i />
          <i />
        </div>
      )}

      {theme === "amber" && (
        <>
          <div aria-hidden="true" className="fx-lines" />
          <div aria-hidden="true" className="fx-roll" />
        </>
      )}

      {!isMobile && !hideLinks && (
        <div className="fx-links">
          {project.links.map((link) => (
            <LinkButton key={`${link.type}-${link.url}`} link={link} small={small} />
          ))}
        </div>
      )}
    </div>
  );
};

const Chips = ({ tags }: { tags: string[] }) => (
  <ul className="flex flex-wrap gap-1.5">
    {tags.map((tag) => (
      <li
        key={tag}
        className="whitespace-nowrap rounded-[3px] border border-gray-700 bg-[rgb(var(--accent-rgb)/0.05)] px-2.5 py-0.5 text-xs text-gray-200"
      >
        {tag}
      </li>
    ))}
  </ul>
);

const StatusTag = ({ project }: { project: Project }) => {
  if (project.status === "in_progress") {
    return (
      <span className="shrink-0 whitespace-nowrap rounded-[3px] border border-amber-500/40 px-2 py-0.5 text-xs text-amber-400">
        in progress
      </span>
    );
  }
  if (project.status === "private") {
    return (
      <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-[3px] border border-gray-700 px-2 py-0.5 text-xs text-gray-400">
        <Lock className="w-3 h-3" aria-hidden="true" />
        private
      </span>
    );
  }
  return null;
};

const ProjectOrigin = ({ project, className }: { project: Project; className: string }) => {
  if (project.shippedAt) {
    return (
      <p className={`text-[rgb(var(--accent-rgb))] ${className}`}>
        shipped at {project.shippedAt}
      </p>
    );
  }
  if (project.partOfOrganisation && personalInfo.organisation) {
    return (
      <p className={`text-[rgb(var(--accent-rgb))] ${className}`}>
        part of <OrganisationLink organisation={personalInfo.organisation} />
      </p>
    );
  }
  return null;
};

const CARD_TAG_LIMIT = 4;

export const ProjectCard = ({
  project,
  priority,
}: {
  project: Project;
  variant?: "full" | "compact";
  priority?: boolean;
}) => {
  const isMobile = useIsMobile();
  const hideLinks = shouldHideLinks(project);

  return (
    <motion.article
      variants={cardVariants}
      className="group flex h-full min-w-0 flex-col overflow-hidden rounded-lg border border-[var(--card-border)] bg-[var(--card-bg)] transition-colors duration-200 hover:border-[rgb(var(--accent-rgb)/0.5)]"
    >
      <div className="border-b border-[var(--card-border)]">
        <ProjectThumb
          project={project}
          small
          priority={priority}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        />
      </div>

      <div className="flex flex-1 flex-col gap-2.5 px-4 pt-3.5 pb-4">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-base font-bold text-gray-100">{project.title}</h3>
          <StatusTag project={project} />
        </div>
        <ProjectOrigin project={project} className="-mt-1 text-xs" />
        <p className="flex-1 text-sm text-gray-400 line-clamp-3">
          {project.summary ?? project.description}
        </p>
        <Chips tags={project.tags.slice(0, CARD_TAG_LIMIT)} />
        {isMobile && !hideLinks && <LinkRow project={project} />}
        {hideLinks && project.status !== "private" && (
          <p className="flex items-center gap-1.5 text-xs text-gray-400">
            <Lock className="w-3 h-3" aria-hidden="true" />
            Available on request
          </p>
        )}
      </div>
    </motion.article>
  );
};

export const ProjectFeature = ({
  project,
  priority,
}: {
  project: Project;
  priority?: boolean;
}) => {
  const isMobile = useIsMobile();
  const hideLinks = shouldHideLinks(project);

  return (
    <motion.article
      variants={cardVariants}
      className="group grid items-center gap-6 md:grid-cols-[minmax(0,13fr)_minmax(0,12fr)] md:gap-9"
    >
      <div className="overflow-hidden rounded-lg border border-[var(--card-border)]">
        <ProjectThumb
          project={project}
          priority={priority}
          sizes="(min-width: 768px) 50vw, 100vw"
        />
      </div>
      <div className="flex flex-col gap-4">
        <h3 className="text-2xl sm:text-3xl font-bold text-gray-100">{project.title}</h3>
        <ProjectOrigin project={project} className="-mt-2 text-sm" />
        <p className="max-w-[52ch] text-base leading-relaxed text-gray-400">
          {project.description}
        </p>
        <Chips tags={project.tags} />
        {isMobile && !hideLinks && <LinkRow project={project} />}
      </div>
    </motion.article>
  );
};
