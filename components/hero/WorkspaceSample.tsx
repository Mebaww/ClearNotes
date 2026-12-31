"use client";

import { FileText, Search } from "lucide-react";
import { useState } from "react";

const folderColors = {
  Psychology: "text-orange-600 dark:text-orange-300",
  "Research methods": "text-rose-700 dark:text-rose-300",
  "Lab meetings": "text-stone-700 dark:text-stone-300",
};

const notes = [
  { title: "Sleep and memory consolidation", folder: "Psychology" },
  { title: "Working memory and attention", folder: "Psychology" },
  { title: "Interview questions", folder: "Research methods" },
  { title: "Weekly lab meeting", folder: "Lab meetings" },
] as const;

export function WorkspaceSample() {
  const [query, setQuery] = useState("");
  const matches = notes.filter(({ title, folder }) =>
    [title, folder].some((value) => value.toLowerCase().includes(query.trim().toLowerCase()))
  );

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card">
      <label className="flex items-center gap-3 border-b border-border px-5 focus-within:ring-2 focus-within:ring-inset focus-within:ring-stone-600 dark:focus-within:ring-stone-400">
        <Search aria-hidden className="size-4 shrink-0 text-muted-foreground" />
        <input
          type="search"
          aria-label="Search example notes and folders"
          placeholder="Search example notes and folders"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="h-14 w-full min-w-0 bg-transparent text-base outline-none placeholder:text-muted-foreground sm:text-sm"
        />
      </label>
      <div className="min-h-72 px-5" aria-live="polite">
        {matches.map(({ title, folder }) => (
          <div key={title} className="flex min-h-18 items-center gap-3 border-b border-border py-3 last:border-0">
            <FileText aria-hidden className={`size-5 shrink-0 ${folderColors[folder]}`} />
            <div>
              <p className="text-sm font-medium">{title}</p>
              <p className="mt-1 text-xs text-muted-foreground">{folder}</p>
            </div>
          </div>
        ))}
        {!matches.length && (
          <p className="py-6 text-sm text-muted-foreground">
            No matches. Try “memory” or “lab”.
          </p>
        )}
      </div>
    </div>
  );
}
