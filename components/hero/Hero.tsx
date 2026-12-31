import Link from "next/link";
import { ArrowDown, ChevronDown } from "lucide-react";

import { GetStartedButton } from "./GetStartedButton";
import { NoteSample } from "./NoteSample";
import { WorkspaceSample } from "./WorkspaceSample";

const QUESTIONS = [
  {
    question: "Which files can I upload?",
    answer: "ClearNotes accepts PDFs, Word files (.doc and .docx), and PowerPoint slides (.pptx). PDFs can be up to 20 pages long.",
  },
  {
    question: "Can I change the generated notes?",
    answer: "Yes. Open a note in your workspace to correct details, add context, or rewrite a section in your own words.",
  },
  {
    question: "Can I share a whole folder?",
    answer: "Yes. Create a link for a folder to share several notes at once. You can turn sharing off later or generate a new link to invalidate the old one.",
  },
];

const STEPS = [
  {
    number: "01",
    title: "Upload",
    body: "Choose a PDF, Word document, or PowerPoint file. PDFs can be up to 20 pages.",
  },
  {
    number: "02",
    title: "Generate notes",
    body: "ClearNotes picks out key figures, definitions, decisions, and action items.",
  },
  {
    number: "03",
    title: "Review",
    body: "Edit the note in your workspace, search it later, or share it with your team.",
  },
];

export default function Hero() {
  return (
    <main className="bg-background text-foreground">
      <section className="mx-auto grid max-w-6xl items-center gap-14 px-6 py-14 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">
        <div>
          <h1 className="max-w-[16ch] text-balance text-4xl font-semibold leading-[1.12] tracking-tight sm:text-5xl lg:text-[3.5rem]">
            Turn documents into editable notes
          </h1>
          <p className="mt-5 max-w-[42ch] text-pretty text-base leading-7 text-muted-foreground">
            Upload a PDF, Word document, or slide deck. ClearNotes pulls out
            the main points and lists what needs doing next.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <GetStartedButton
              label="Get started free"
              className="inline-flex h-11 items-center rounded-lg bg-foreground px-5 text-sm font-medium text-background transition-opacity hover:opacity-85"
            />
            <a href="#how-it-works" className="group inline-flex items-center gap-2 text-sm font-medium">
              How it works <ArrowDown className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-y-1" />
            </a>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            No credit card required.
          </p>
        </div>
        <NoteSample />
      </section>

      <section id="how-it-works" className="scroll-mt-18 border-t border-border bg-card">
        <div className="mx-auto max-w-6xl px-6 py-12 lg:px-8 lg:py-16">
          <h2 className="text-2xl font-semibold tracking-tight">How it works</h2>
          <ol className="mt-7 grid gap-7 md:grid-cols-3 md:gap-12">
            {STEPS.map((step) => (
              <li key={step.number}>
                <h3 className="font-medium">
                  <span className="mr-3 text-sm tabular-nums text-muted-foreground">
                    {step.number}
                  </span>
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="workspace" className="scroll-mt-18 border-t border-border">
        <div className="mx-auto grid max-w-6xl items-center gap-9 px-6 py-14 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-20">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">
              Find a note by what you remember
            </h2>
            <p className="mt-4 max-w-[43ch] leading-7 text-muted-foreground">
              Keep readings, meeting notes, and project documents in separate
              folders. Search across them when you remember the topic but
              forget the file name.
            </p>
            <p className="mt-5 text-sm font-medium">
              Try searching for “memory” in the sample workspace.
            </p>
          </div>
          <WorkspaceSample />
        </div>
      </section>

      <section id="faq" className="scroll-mt-18 border-t border-border bg-card">
        <div className="mx-auto grid max-w-6xl gap-6 px-6 py-12 lg:grid-cols-[1fr_1.6fr] lg:gap-16 lg:px-8 lg:py-16">
          <h2 className="text-2xl font-semibold tracking-tight">
            Frequently asked questions
          </h2>
          <div className="divide-y divide-border border-y border-border">
            {QUESTIONS.map(({ question, answer }) => (
              <details key={question} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-medium [&::-webkit-details-marker]:hidden">
                  {question}
                  <ChevronDown aria-hidden className="size-4 shrink-0 motion-safe:transition-transform group-open:rotate-180" />
                </summary>
                <p className="max-w-[60ch] pb-5 text-sm leading-6 text-muted-foreground">
                  {answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-9 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <span className="font-heading text-sm font-semibold tracking-[-0.01em] text-foreground">
            ClearNotes
          </span>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} ClearNotes. Made by{" "}
            <Link
              href="https://meva.work"
              className="font-medium text-foreground transition-colors hover:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              meva.work
            </Link>
            .
          </p>
        </div>
      </footer>
    </main>
  );
}
