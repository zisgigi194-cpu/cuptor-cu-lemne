import { Flourish } from "@/components/brand";
import { SplitText } from "@/components/split-text";
import { cn } from "@/lib/utils";

/**
 * Top of every inner page: script accent, eyebrow, big serif title with a
 * gilded word, a lead line. Sits on the dawn gradient with the toile.
 */
export function PageIntro({
  accent,
  eyebrow,
  title,
  lead,
  children,
  className,
}: {
  accent: string;
  eyebrow: string;
  /** Wrap a word in *asterisks* to gild it. */
  title: string;
  lead?: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("bg-dawn toile relative overflow-hidden pt-[calc(var(--header-h)+5rem)] pb-16 text-center md:pb-20", className)}>
      <div className="mx-auto max-w-4xl px-6">
        <p data-reveal className="t-script text-[2.4rem] leading-none text-gold">
          {accent}
        </p>
        <p data-reveal className="t-eyebrow mt-3 text-bordeaux">
          {eyebrow}
        </p>
        <Flourish className="mx-auto mt-5" />
        <SplitText as="h1" text={title} className="t-h1 mt-5 text-balance" />
        {lead ? (
          <p data-reveal className="t-lead mx-auto mt-6 max-w-2xl text-cocoa-soft">
            {lead}
          </p>
        ) : null}
        {children}
      </div>
    </section>
  );
}

/** Section heading: eyebrow + split title, left or centred. */
export function SectionHead({
  accent,
  eyebrow,
  title,
  lead,
  center,
  className,
  id,
  onDark,
}: {
  accent?: string;
  eyebrow: string;
  title: string;
  lead?: string;
  center?: boolean;
  className?: string;
  id?: string;
  onDark?: boolean;
}) {
  return (
    <div className={cn(center && "mx-auto text-center", "max-w-3xl", className)}>
      {accent ? (
        <p data-reveal className="t-script text-[2.1rem] leading-none text-gold">
          {accent}
        </p>
      ) : null}
      <p data-reveal className={cn("t-eyebrow mt-2", onDark ? "text-gold-light" : "text-bordeaux")}>
        {eyebrow}
      </p>
      <SplitText as="h2" id={id} text={title} className="t-h2 mt-4 text-balance" />
      {lead ? (
        <p data-reveal className={cn("t-lead mt-5", center && "mx-auto", "max-w-2xl", onDark ? "text-paper/75" : "text-cocoa-soft")}>
          {lead}
        </p>
      ) : null}
    </div>
  );
}
