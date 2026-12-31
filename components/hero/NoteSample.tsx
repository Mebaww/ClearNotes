const TAKEAWAYS = [
  {
    before: "Participants who slept after learning recalled ",
    mark: "23% more",
    highlight: "bg-stone-100 dark:bg-stone-400/20",
    after: " the next morning than the wakeful group.",
  },
  {
    before: "A 90-minute nap produced ",
    mark: "the same gain",
    highlight: "bg-rose-100 dark:bg-rose-400/20",
    after: ", pointing to consolidation rather than total sleep time.",
  },
  {
    before: "The effect appeared for ",
    mark: "declarative memory only",
    highlight: "bg-orange-100 dark:bg-orange-400/20",
    after: ", with no change on the motor task.",
  },
];

const ACTIONS = [
  "Replicate the nap condition with the next cohort.",
  "Review the sleep-tracking protocol before recruitment.",
];

export function NoteSample() {
  return (
    <figure
      id="the-notes"
      className="scroll-mt-24"
      aria-label="Illustrative example of a generated note"
    >
      <article className="rounded-xl border border-border bg-card">
        <div className="flex flex-wrap justify-between gap-2 border-b border-border px-5 py-3 text-xs text-muted-foreground sm:px-7">
          <span>Example note</span>
          <span>sleep_memory_2024.pdf</span>
        </div>

        <div className="px-5 py-6 sm:px-7 sm:py-7">
          <h2 className="font-heading text-[clamp(1.3rem,1.9vw,1.55rem)] font-semibold leading-[1.15] tracking-[-0.025em] text-foreground">
            Sleep and memory consolidation
          </h2>
          <section className="mt-5">
            <h3 className="text-sm font-semibold">
              Key takeaways
            </h3>
            <ul className="mt-3 space-y-2.5">
              {TAKEAWAYS.map((item, index) => (
                <li
                  key={index}
                  className="grid grid-cols-[auto_1fr] gap-2 text-sm leading-[1.5] text-muted-foreground"
                >
                  <span className="mt-2 size-1 shrink-0 rounded-full bg-muted-foreground/40" />
                  <p>
                    {item.before}
                    <mark className={`rounded-sm px-1 font-medium text-foreground ${item.highlight}`}>
                      {item.mark}
                    </mark>
                    {item.after}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-5 border-t border-border pt-5">
            <h3 className="text-sm font-semibold">
              Action items
            </h3>
            <ul className="mt-3 grid gap-2.5">
              {ACTIONS.map((action) => (
                <li key={action}>
                  <label className="flex cursor-pointer items-start gap-2.5 text-sm leading-5">
                    <input
                      type="checkbox"
                      className="peer mt-0.5 size-4 shrink-0 cursor-pointer accent-stone-700 dark:accent-stone-400"
                    />
                    <span className="text-muted-foreground transition-colors peer-checked:line-through hover:text-foreground">
                      {action}
                    </span>
                  </label>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </article>
    </figure>
  );
}
