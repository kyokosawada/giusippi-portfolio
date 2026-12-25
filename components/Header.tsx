"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { profile } from "@/lib/content";

export default function Header() {
  const bar = useRef<HTMLElement>(null);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 3) return;
      // While the pieces move, nothing passes under the bar, so it stays clear.
      const pin = document.querySelector<HTMLElement>("[data-pin]");
      const past = y > (pin ? pin.offsetHeight - (pin.firstElementChild as HTMLElement).offsetHeight : 70);
      bar.current?.classList.toggle("solid", past);
      bar.current?.classList.toggle("away", past && y > last);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header ref={bar} className="bar">
      <Link href="/" className="nm">
        {profile.name}
      </Link>
      <nav aria-label="Site">
        <Link href="/#work">Work</Link>
        <Link href="/#experience" className="wide">
          Experience
        </Link>
        <a href={profile.cv} target="_blank" rel="noopener">
          CV
        </a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}
