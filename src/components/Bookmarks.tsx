"use client";

import { useMemo, useState } from "react";
import { motion } from "motion/react";
import {
  Check,
  ChevronRight,
  Copy,
  Folder,
  FolderOpen,
  Search,
} from "lucide-react";
import type { BookmarkFolder } from "@/types";
import type { BookmarkHit } from "@/lib/bookmarks";
import {
  KIND_ICONS,
  bookmarkUrlLabel,
  countBookmarks,
  folderSlug,
  queryTokens,
  searchBookmarks,
} from "@/lib/bookmarks";
import { useClipboard, useHash } from "@/lib/hooks";
import { cardVariants, gridContainerVariants } from "@/lib/motion";
import { SectionHeading } from "./SectionHeading";

const ROOT = "";

const longestPrefixToken = (word: string, tokens: string[]): string | null => {
  let best: string | null = null;
  for (const token of tokens) {
    if (word.startsWith(token) && (best === null || token.length > best.length)) {
      best = token;
    }
  }
  return best;
};

const Highlighted = ({ text, tokens }: { text: string; tokens: string[] }) => {
  if (tokens.length === 0) return <>{text}</>;

  return (
    <>
      {text.split(/([a-zA-Z0-9]+)/).map((segment, index) => {
        if (index % 2 === 0) return segment;

        const token = longestPrefixToken(segment.toLowerCase(), tokens);
        if (token === null) return segment;

        return (
          <span key={index}>
            <mark className="rounded-sm bg-[rgb(var(--accent-rgb)/0.22)] px-px text-[rgb(var(--accent-rgb))]">
              {segment.slice(0, token.length)}
            </mark>
            {segment.slice(token.length)}
          </span>
        );
      })}
    </>
  );
};

const BookmarkRow = ({
  row,
  showFolder,
  tokens,
}: {
  row: BookmarkHit;
  showFolder: boolean;
  tokens: string[];
}) => {
  const { copied, copy } = useClipboard();
  const { bookmark } = row;
  const KindIcon = KIND_ICONS[bookmark.kind];

  return (
    <li className="group relative border-t border-gray-800">
      <a
        href={bookmark.url}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-start gap-3.5 px-5 py-3 pr-14 transition-colors hover:bg-[rgb(var(--accent-rgb)/0.05)]"
      >
        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[3px] border border-gray-700 text-[rgb(var(--accent-rgb))]">
          <KindIcon className="h-3.5 w-3.5" />
        </span>

        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-baseline gap-x-2">
            <span className="truncate text-sm font-bold text-gray-100">
              <Highlighted text={bookmark.title} tokens={tokens} />
            </span>
            {showFolder && (
              <span className="shrink-0 font-mono text-xs text-gray-400">
                {row.folder}/
              </span>
            )}
          </span>

          <span className="mt-0.5 block truncate font-mono text-xs text-gray-400">
            {bookmarkUrlLabel(bookmark.url)}
          </span>

          {bookmark.note && (
            <span className="mt-1 block max-w-[90ch] text-sm text-gray-200">
              {bookmark.note}
            </span>
          )}
        </span>

        {bookmark.added && (
          <span className="hidden shrink-0 pt-0.5 font-mono text-xs text-gray-400 sm:block">
            {bookmark.added}
          </span>
        )}
      </a>

      <button
        onClick={() => copy(bookmark.url)}
        aria-label={`Copy link to ${bookmark.title}`}
        className="absolute right-4 top-3 rounded p-1.5 text-gray-400 opacity-0 transition-opacity hover:text-[rgb(var(--accent-rgb))] focus-visible:opacity-100 group-hover:opacity-100"
      >
        {copied ? (
          <Check className="h-3.5 w-3.5 text-green-500" />
        ) : (
          <Copy className="h-3.5 w-3.5" />
        )}
      </button>
    </li>
  );
};

const SidebarItem = ({
  label,
  count,
  isActive,
  isRoot,
  onSelect,
}: {
  label: string;
  count: number;
  isActive: boolean;
  isRoot: boolean;
  onSelect: () => void;
}) => (
  <button
    onClick={onSelect}
    aria-current={isActive ? "true" : undefined}
    className={`flex w-auto shrink-0 items-center gap-2 whitespace-nowrap rounded-[3px] px-2.5 py-1.5 text-left transition-colors md:w-full ${
      isActive
        ? "bg-[rgb(var(--accent-rgb)/0.14)] text-[rgb(var(--accent-rgb))]"
        : "text-gray-200 hover:text-[rgb(var(--accent-rgb))]"
    }`}
  >
    {isRoot ? (
      <FolderOpen className="h-4 w-4 shrink-0" />
    ) : (
      <Folder className="h-4 w-4 shrink-0" />
    )}
    <span className="flex-1 truncate font-mono text-sm">{label}</span>
    <span className="shrink-0 font-mono text-xs text-gray-400">{count}</span>
  </button>
);

export const Bookmarks = ({
  folders,
  owner,
}: {
  folders: BookmarkFolder[];
  owner: string;
}) => {
  const [query, setQuery] = useState("");
  const [picked, setPicked] = useState<string | null>(null);
  const hash = useHash();

  const searching = query.trim().length > 0;
  const total = countBookmarks(folders);

  const activeName = useMemo(() => {
    if (picked !== null) return picked;
    const fromHash = folders.find((f) => folderSlug(f.name) === hash);
    if (fromHash) return fromHash.name;
    return ROOT;
  }, [picked, hash, folders]);

  const tokens = useMemo(
    () => (searching ? queryTokens(query) : []),
    [query, searching]
  );

  const rows = useMemo<BookmarkHit[]>(() => {
    if (searching) return searchBookmarks(folders, query);

    return folders
      .filter((f) => activeName === ROOT || f.name === activeName)
      .flatMap((folder) =>
        folder.bookmarks.map((bookmark) => ({ folder: folder.name, bookmark }))
      );
  }, [folders, query, searching, activeName]);

  const location = searching
    ? `bookmarks://${owner}/?q=${query.trim()}`
    : `bookmarks://${owner}/${activeName}`;

  return (
    <section className="pt-28 pb-16 sm:pt-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={gridContainerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={cardVariants} className="mb-8">
            <SectionHeading
              title="Bookmarks"
              path="bookmarks"
              subtitle="Things worth keeping. Articles, repos and packages I come back to, filed by topic."
              as="h1"
              cycle={3}
            />
          </motion.div>

          {folders.length === 0 ? (
            <motion.p
              variants={cardVariants}
              className="font-mono text-sm text-gray-400"
            >
              {"// nothing here yet. add `bookmarks` to your portfolio data"}
            </motion.p>
          ) : (
            <motion.div
              variants={cardVariants}
              className="overflow-hidden rounded-lg border border-[var(--card-border)] bg-[var(--card-bg)]"
            >
              <div className="flex items-center gap-3 border-b border-[var(--card-border)] px-4 py-2.5">
                <div className="flex shrink-0 items-center gap-1.5">
                  <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                  <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                  <span className="h-3 w-3 rounded-full bg-[#28c840]" />
                </div>

                <div className="flex min-w-0 flex-1 items-center gap-2 rounded-[3px] border border-gray-700 bg-[var(--background)] px-3 py-1.5">
                  <ChevronRight className="h-3 w-3 shrink-0 text-[rgb(var(--accent-rgb))]" />
                  <span className="truncate font-mono text-xs text-gray-400">
                    {location}
                  </span>
                </div>

                <div className="hidden items-center gap-2 rounded-[3px] border border-gray-700 bg-[var(--background)] px-3 py-1.5 sm:flex">
                  <Search className="h-3 w-3 shrink-0 text-gray-400" />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search bookmarks"
                    aria-label="Search bookmarks"
                    className="w-40 bg-transparent font-mono text-xs text-gray-100 placeholder:text-gray-400 outline-none lg:w-56"
                  />
                </div>
              </div>

              <div className="border-b border-[var(--card-border)] px-4 py-2 sm:hidden">
                <div className="flex items-center gap-2 rounded-[3px] border border-gray-700 px-3 py-1.5">
                  <Search className="h-3.5 w-3.5 shrink-0 text-gray-400" />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search bookmarks"
                    aria-label="Search bookmarks"
                    className="w-full bg-transparent font-mono text-xs text-gray-100 placeholder:text-gray-400 outline-none"
                  />
                </div>
              </div>

              <div className="md:grid md:grid-cols-[13rem_1fr]">
                <nav
                  aria-label="Bookmark folders"
                  className="flex gap-1 overflow-x-auto border-b border-[var(--card-border)] p-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:flex-col md:overflow-visible md:border-b-0 md:border-r"
                >
                  <SidebarItem
                    label="All bookmarks"
                    count={total}
                    isActive={!searching && activeName === ROOT}
                    isRoot
                    onSelect={() => {
                      setPicked(ROOT);
                      setQuery("");
                    }}
                  />
                  {folders.map((folder) => (
                    <SidebarItem
                      key={folder.name}
                      label={folder.name}
                      count={folder.bookmarks.length}
                      isActive={!searching && activeName === folder.name}
                      isRoot={false}
                      onSelect={() => {
                        setPicked(folder.name);
                        setQuery("");
                      }}
                    />
                  ))}
                </nav>

                <div className="min-w-0">
                  {rows.length === 0 ? (
                    <p className="px-4 py-16 text-center font-mono text-sm text-gray-400">
                      {`// nothing matches "${query.trim()}"`}
                    </p>
                  ) : (
                    !searching && activeName === ROOT ? (
                      folders.map((folder) => (
                        <div key={folder.name} id={folderSlug(folder.name)} className="scroll-mt-24">
                          <p className="flex flex-wrap items-baseline gap-x-3 px-5 pt-5 pb-2 text-sm">
                            <span className="font-bold text-[rgb(var(--accent-rgb))]">{folder.name}/</span>
                            {folder.description && (
                              <span className="text-gray-400">{folder.description}</span>
                            )}
                          </p>
                          <ul>
                            {folder.bookmarks.map((bookmark) => (
                              <BookmarkRow
                                key={bookmark.url}
                                row={{ folder: folder.name, bookmark }}
                                tokens={tokens}
                                showFolder={false}
                              />
                            ))}
                          </ul>
                        </div>
                      ))
                    ) : (
                      <ul>
                        {rows.map((row) => (
                          <BookmarkRow
                            key={row.bookmark.url}
                            row={row}
                            tokens={tokens}
                            showFolder={searching}
                          />
                        ))}
                      </ul>
                    )
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-[var(--card-border)] px-4 py-2 font-mono text-xs text-gray-400">
                <span>
                  {rows.length} of {total} bookmarks
                </span>
                <span>
                  {folders.length} {folders.length === 1 ? "folder" : "folders"}
                </span>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
};
