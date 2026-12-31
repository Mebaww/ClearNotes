"use client";

import { LogoMark } from "@/components/LogoMark";

import { ModeToggle } from "../toggle";
import { GetStartedButton } from "./GetStartedButton";

const Navbar = () => {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background">
      <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-2 px-4 sm:gap-4 sm:px-6 lg:px-8">
        <a
          href="#"
          className="group flex items-center gap-2 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          aria-label="ClearNotes home"
        >
          <LogoMark size={32} />
          <span className="font-heading text-base font-semibold tracking-tight sm:text-lg text-foreground">
            ClearNotes
          </span>
        </a>

        <nav className="hidden items-center gap-5 md:flex lg:gap-8" aria-label="Page">
          {[
            ["#the-notes", "Example note"],
            ["#how-it-works", "How it works"],
            ["#workspace", "Workspace"],
            ["#faq", "FAQ"],
          ].map(([href, label]) => (
            <a
              key={href}
              href={href}
              className="text-[13px] text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3.5">
          <ModeToggle />
          <GetStartedButton
            label="Get started"
            className="inline-flex h-9 shrink-0 items-center justify-center whitespace-nowrap rounded-lg border border-border px-2.5 text-[13px] font-medium text-foreground transition-colors hover:border-foreground/20 hover:bg-secondary/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:px-4"
          />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
