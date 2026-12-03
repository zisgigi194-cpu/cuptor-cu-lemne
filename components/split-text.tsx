import { cn } from "@/lib/utils";

/**
 * Splits a line into words and letters; components/motion-scope.tsx makes
 * each letter rise out of a soft blur. Screen readers get the plain text.
 * Words never break inside, so the layout is the same before and after.
 *
 * Wrap words in *asterisks* to set them in the italic, gilded cut:
 * "Trei meserii, *o singură* casă". Trailing punctuation stays plain.
 */
export function SplitText({
  text,
  className,
  as: Tag = "span",
  delay,
  id,
  emClass = "gild",
}: {
  text: string;
  className?: string;
  as?: "span" | "h1" | "h2" | "h3" | "p";
  delay?: number;
  id?: string;
  emClass?: string;
}) {
  const plain = text.replace(/\*/g, "");
  /* A word is gilded if an opening "*" came before it (or on it) and no closing one yet. */
  const raws = text.split(" ");
  const words = raws.map((raw, i) => {
    const before = raws.slice(0, i).join(" ");
    const openBefore = (before.match(/\*/g)?.length ?? 0) % 2 === 1;
    const em = openBefore || raw.startsWith("*");
    let word = raw.startsWith("*") ? raw.slice(1) : raw;
    let tail = "";
    const close = word.match(/^(.*)\*(\W*)$/);
    if (close) {
      word = close[1];
      tail = close[2];
    }
    return { word, tail, em };
  });

  /* Extra room so italic overhangs and descenders are not clipped by background-clip. */
  const emChar = cn("ch inline-block will-change-transform pr-[0.08em] pb-[0.16em] -mb-[0.16em] -mr-[0.04em]", emClass);

  return (
    <Tag id={id} className={className} data-split data-split-delay={delay}>
      <span className="sr-only">{plain}</span>
      {words.map(({ word, tail, em }, w) => (
        <span key={`${word}-${w}`} aria-hidden="true" className="inline-block whitespace-nowrap">
          {em ? (
            <em>
              {Array.from(word).map((char, c) => (
                <span key={c} className={emChar}>
                  {char}
                </span>
              ))}
            </em>
          ) : (
            Array.from(word).map((char, c) => (
              <span key={c} className="ch inline-block will-change-transform">
                {char}
              </span>
            ))
          )}
          {Array.from(tail).map((char, c) => (
            <span key={`t${c}`} className="ch inline-block will-change-transform">
              {char}
            </span>
          ))}
          {w < words.length - 1 ? <span className="inline-block w-[0.24em]" /> : null}
        </span>
      ))}
    </Tag>
  );
}
