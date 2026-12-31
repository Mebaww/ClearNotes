"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, FileText, UploadCloud } from "lucide-react";

const UPLOAD_DURATION = 3000;
const SCAN_DURATION = 4000;
const NOTES_DURATION = 6500;
const TOTAL = UPLOAD_DURATION + SCAN_DURATION + NOTES_DURATION;

const DOC_LINES = [
  { text: "Enterprise expansion grew 14% this quarter,", signal: true },
  { text: "driven largely by adoption of automated", signal: true },
  { text: "compliance tools across EMEA markets.", signal: true },
  { text: "Total headcount as of September 30th is", signal: false },
  { text: "4,821 employees across 22 global offices.", signal: false },
  { text: "Three open risk items flagged by leadership", signal: true },
  { text: "ahead of the Q4 planning cycle.", signal: true },
  { text: "Catering budget for Q3 offsite: $14,200.", signal: false },
  { text: "Product timeline confirmed for Q1 launch.", signal: true },
];

const NOTE_LINES = [
  { type: "date", content: "Sep 30, 2024" },
  { type: "folder", content: "Business" },
  { type: "h2", content: "Key takeaways" },
  {
    type: "li",
    content:
      "Enterprise expansion grew **14% this quarter**, driven by automated compliance adoption across EMEA.",
  },
  {
    type: "li",
    content:
      "Leadership flagged **three open risk items** ahead of the Q4 planning cycle.",
  },
  {
    type: "li",
    content:
      "Product timeline **confirmed for Q1 launch** — no blockers reported.",
  },
  { type: "h2", content: "Action items" },
  {
    type: "li",
    content: "Resolve all 3 risk items before Q4 planning closes.",
  },
  {
    type: "li",
    content: "Confirm Q1 launch timeline with engineering lead.",
  },
] as const;

const TOTAL_REVEAL = NOTE_LINES.length;

function renderBold(text: string) {
  const parts = text.split(/\*\*(.*?)\*\*/g);
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-semibold text-foreground">
        {part}
      </strong>
    ) : (
      <span key={i}>{part}</span>
    )
  );
}

function UploadPhase({ progress }: { progress: number }) {
  const done = progress >= 100;
  const entryProgress = Math.min(1, progress / 15);
  const cardOpacity = entryProgress;
  const cardY = (1 - entryProgress) * 16;

  return (
    <div className="relative flex h-full animate-in flex-col items-center justify-center gap-6 px-6 duration-500 fade-in">
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-1000"
        style={{
          width: done ? "180px" : "140px",
          height: done ? "180px" : "140px",
          background: done
            ? "radial-gradient(circle, rgba(34,197,94,0.08) 0%, transparent 70%)"
            : "radial-gradient(circle, color-mix(in srgb, var(--foreground) 6%, transparent) 0%, transparent 70%)",
        }}
      />

      <div
        className="relative z-10 flex items-center justify-center transition-all duration-700"
        style={{
          opacity: cardOpacity,
          transform: `translateY(${cardY}px)`,
        }}
      >
        <div
          className={`flex size-12 items-center justify-center rounded-2xl border transition-all duration-700 ${
            done
              ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-500"
              : "border-border bg-secondary/60 text-foreground"
          }`}
          style={{
            animation: done ? "none" : "breathe 3s ease-in-out infinite",
          }}
        >
          {done ? (
            <CheckCircle2 className="size-6 animate-in zoom-in-50 duration-400" />
          ) : (
            <UploadCloud className="size-6" />
          )}
        </div>
      </div>

      <div
        className="relative z-10 w-full max-w-[270px] transition-all duration-500"
        style={{
          opacity: cardOpacity,
          transform: `translateY(${cardY * 0.6}px)`,
        }}
      >
        <div
          className={`flex items-center gap-3 rounded-xl border px-4 py-3 transition-all duration-500 ${
            done
              ? "border-emerald-500/20 bg-emerald-500/[0.03]"
              : "border-border bg-background/60"
          }`}
        >
          <div
            className={`flex size-9 shrink-0 items-center justify-center rounded-lg transition-all duration-500 ${
              done
                ? "bg-emerald-500/10 text-emerald-500"
                : "bg-muted text-muted-foreground"
            }`}
          >
            <FileText className="size-4" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] font-medium text-foreground">
              Q3_Report_2024.pdf
            </p>
            <p className="mt-0.5 text-[11px] text-muted-foreground">
              {done ? "Ready" : "2.4 MB"}
            </p>
          </div>
          <span
            className={`text-[11px] font-semibold tabular-nums transition-colors duration-300 ${
              done ? "text-emerald-500" : "text-muted-foreground"
            }`}
          >
            {done ? (
              <CheckCircle2 className="size-3.5" />
            ) : (
              `${Math.min(100, Math.round(progress))}%`
            )}
          </span>
        </div>

        <div className="mt-3 h-[3px] w-full overflow-hidden rounded-full bg-muted/50">
          <div
            className="h-full rounded-full transition-all duration-200 ease-out"
            style={{
              width: `${Math.min(100, progress)}%`,
              background: done ? "#22c55e" : "var(--foreground)",
              opacity: done ? 1 : 0.5,
            }}
          />
        </div>

        <p
          className={`mt-2.5 text-center text-[11px] font-medium transition-colors duration-500 ${
            done ? "text-emerald-500" : "text-muted-foreground"
          }`}
        >
          {done ? "Upload complete" : "Uploading…"}
        </p>
      </div>

      <style jsx>{`
        @keyframes breathe {
          0%,
          100% {
            transform: scale(1);
            opacity: 0.9;
          }
          50% {
            transform: scale(1.06);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}

function ScanPhase({ scanPct }: { scanPct: number }) {
  return (
    <div className="flex h-full animate-in flex-col gap-2 px-4 py-3 duration-300 fade-in">
      <div className="flex items-center justify-between gap-3 border-b border-border/40 pb-2">
        <div className="flex items-center gap-1.5">
          <FileText className="size-3 text-muted-foreground" />
          <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
            Source document
          </span>
        </div>
        <div className="flex items-center gap-1.5 text-[9px] font-medium uppercase tracking-[0.12em] text-muted-foreground">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-foreground/30" />
            <span className="relative inline-flex size-1.5 rounded-full bg-foreground/50" />
          </span>
          Reading for signal
        </div>
      </div>

      <div className="relative flex-1 space-y-1 overflow-hidden">
        {scanPct > 0 && scanPct < 98 && (
          <div
            className="pointer-events-none absolute left-0 right-0 z-10 h-[1px]"
            style={{
              top: `${scanPct}%`,
              background: "var(--foreground)",
              opacity: 0.35,
            }}
          />
        )}
        {DOC_LINES.map((line, i) => {
          const linePct = (i / (DOC_LINES.length - 1)) * 100;
          const passed = scanPct > linePct + 5;
          return (
            <p
              key={i}
              className={`text-[11.5px] leading-relaxed transition-all duration-500 ${
                passed && !line.signal
                  ? "text-muted-foreground/40 line-through decoration-muted-foreground/40"
                  : passed && line.signal
                  ? "font-semibold text-foreground"
                  : "text-foreground/60"
              }`}
            >
              {passed && line.signal ? (
                <span className="rounded-[2px] bg-foreground/[0.07] px-0.5">
                  {line.text}
                </span>
              ) : (
                line.text
              )}
            </p>
          );
        })}
      </div>
    </div>
  );
}

function NotesPhase({ revealCount }: { revealCount: number }) {
  const done = revealCount >= TOTAL_REVEAL;
  const headerVisible = revealCount > 0;
  const folderVisible = revealCount > 1;

  return (
    <div className="flex h-full animate-in flex-col duration-300 fade-in">
      <div className="scrollbar-hide flex-1 overflow-y-auto px-5 pb-8 pt-4">
        <div
          className="flex items-center justify-between gap-3 transition-all duration-400"
          style={{ opacity: headerVisible ? 1 : 0 }}
        >
          <p className="text-[10px] text-muted-foreground">
            September 30, 2024
          </p>
          <div
            className="transition-all duration-400"
            style={{
              opacity: folderVisible ? 1 : 0,
              transform: folderVisible ? "scale(1)" : "scale(0.9)",
            }}
          >
            {folderVisible && (
              <span className="inline-flex items-center gap-1 rounded-full bg-secondary/80 px-2 py-0.5 text-[9px] font-medium text-secondary-foreground">
                <svg
                  className="size-2.5 text-muted-foreground"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z"
                  />
                </svg>
                Business
              </span>
            )}
          </div>
        </div>

        <h3
          className="mt-2 font-heading text-[17px] font-semibold leading-tight tracking-[-0.02em] text-foreground transition-all duration-400"
          style={{
            opacity: headerVisible ? 1 : 0,
            transform: headerVisible ? "translateY(0)" : "translateY(4px)",
          }}
        >
          Q3 business review
        </h3>
        <div
          className="mt-2 h-px w-8 bg-border transition-all duration-400"
          style={{ opacity: headerVisible ? 1 : 0 }}
        />

        <div className="mt-3 space-y-0">
          {NOTE_LINES.slice(2).map((line, i) => {
            const step = i + 2;
            const visible = revealCount > step;
            const transStyle = {
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(6px)",
              transition: "all 0.4s cubic-bezier(0.16,1,0.3,1)",
            };

            if (line.type === "h2") {
              return (
                <h2
                  key={i}
                  className="mb-1.5 mt-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground first:mt-0"
                  style={transStyle}
                >
                  {line.content}
                </h2>
              );
            }

            if (line.type === "li") {
              return (
                <div
                  key={i}
                  className="flex items-start gap-1.5 py-0.5 pl-2.5"
                  style={transStyle}
                >
                  <span className="mt-[7px] size-[3px] shrink-0 rounded-full bg-muted-foreground/60" />
                  <p className="text-[11px] leading-relaxed text-muted-foreground">
                    {renderBold(line.content)}
                  </p>
                </div>
              );
            }

            return null;
          })}
        </div>

        {done && (
          <div className="mt-3 flex justify-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/15 bg-emerald-500/8 px-2.5 py-0.5 text-[9px] font-semibold text-emerald-500 animate-in duration-300 fade-in">
              <CheckCircle2 className="size-2.5" />
              Notes ready
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

export function HeroAnimation() {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setTick((t) => (t + 50) % TOTAL);
    }, 50);
    return () => clearInterval(id);
  }, []);

  const phase: "upload" | "scan" | "notes" =
    tick < UPLOAD_DURATION
      ? "upload"
      : tick < UPLOAD_DURATION + SCAN_DURATION
      ? "scan"
      : "notes";

  let uploadProgress = 100;
  let scanPct = 0;
  let noteReveal = 0;

  if (phase === "upload") {
    uploadProgress = (tick / UPLOAD_DURATION) * 100;
  } else if (phase === "scan") {
    const elapsed = tick - UPLOAD_DURATION;
    scanPct = (elapsed / SCAN_DURATION) * 100;
  } else {
    scanPct = 100;
    const elapsed = tick - UPLOAD_DURATION - SCAN_DURATION;
    const fraction = elapsed / NOTES_DURATION;
    const revealFraction = Math.min(1, fraction / 0.8);
    const easedReveal = revealFraction * revealFraction;
    noteReveal = Math.floor(easedReveal * (TOTAL_REVEAL + 1));
  }

  const phaseLabel =
    phase === "upload"
      ? "Uploading document"
      : phase === "scan"
      ? "Reading for signal"
      : "Notes ready";

  const phaseStep = phase === "upload" ? 0 : phase === "scan" ? 1 : 2;

  return (
    <div className="relative overflow-hidden rounded-xl border border-border bg-card">
      <div className="flex items-center justify-between gap-4 border-b border-border/70 px-4 py-3">
        <div className="flex min-w-0 items-center gap-2">
          <span className="grid size-6 shrink-0 place-items-center rounded-md bg-secondary/70 text-foreground/70">
            <FileText className="size-3.5" />
          </span>
          <span className="text-[11px] font-semibold text-foreground">
            ClearNotes
          </span>
          <span className="text-border">/</span>
          <span className="truncate text-[11px] text-muted-foreground">
            Q3_Report_2024.pdf
          </span>
        </div>
        <span className="hidden shrink-0 text-[10px] uppercase tracking-[0.14em] text-muted-foreground sm:block">
          {phaseLabel}
        </span>
      </div>

      <div className="flex items-center gap-1.5 border-b border-border/50 bg-background/40 px-4 py-2.5">
        {["Upload", "Extract", "Notes"].map((label, i) => (
          <div key={label} className="flex items-center gap-1.5">
            <div
              className={`flex h-5 items-center gap-1 rounded-full px-2 text-[9px] font-semibold transition-all duration-300 ${
                i === phaseStep
                  ? "bg-secondary text-foreground ring-1 ring-border"
                  : i < phaseStep
                  ? "text-muted-foreground"
                  : "text-muted-foreground/40"
              }`}
            >
              {i < phaseStep ? (
                <CheckCircle2 className="size-2.5" />
              ) : (
                `${i + 1}`
              )}{" "}
              {label}
            </div>
            {i < 2 && <div className="h-px w-2 bg-border/60" />}
          </div>
        ))}
      </div>

      <div className="h-[340px] sm:h-[320px]">
        {phase === "upload" && <UploadPhase progress={uploadProgress} />}
        {phase === "scan" && <ScanPhase scanPct={scanPct} />}
        {phase === "notes" && <NotesPhase revealCount={noteReveal} />}
      </div>
    </div>
  );
}
