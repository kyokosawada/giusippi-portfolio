"use client";

import { useLayoutEffect, useRef } from "react";
import { takeOpened } from "@/lib/opened";

/** Grows a project's first picture out of the screen that was joined on the home page. */
export default function Grow({ slug, children }: { slug: string; children: React.ReactNode }) {
  const page = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const from = takeOpened(slug);
    const shot = page.current?.querySelector<HTMLElement>(".so");
    if (!from || !shot) return;
    const to = shot.getBoundingClientRect();
    // The page is about to be put back at its top.
    const top = to.top + window.scrollY;
    shot.animate(
      [
        {
          transform: `translate(${from.left - to.left}px, ${from.top - top}px) scale(${from.width / to.width})`,
        },
        { transform: "none" },
      ],
      { duration: 850, easing: "cubic-bezier(.6,0,.1,1)" },
    );
    page.current!.querySelectorAll(".bk, .tt > *").forEach((e, i) =>
      e.animate(
        [
          { opacity: 0, transform: "translateY(30px)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 700, delay: 220 + i * 50, easing: "cubic-bezier(.16,1,.3,1)", fill: "backwards" },
      ),
    );
  }, [slug]);

  return <article ref={page}>{children}</article>;
}
