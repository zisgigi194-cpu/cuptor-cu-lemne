"use client";

import Link from "next/link";
import { rememberList } from "@/lib/browse";

/** A link to a product card that also sets what the card swipes through. Usable from server components. */
export function ListLink({ list, ...props }: React.ComponentProps<typeof Link> & { list: readonly string[] }) {
  return (
    <Link
      {...props}
      onClick={(e) => {
        rememberList(list);
        props.onClick?.(e);
      }}
    />
  );
}
