"use client";

import { useEffect, useRef } from "react";
import { startStage } from "@/lib/stage";

/**
 * Its children are complete without scripts: the opening and one section per
 * project. The script lays the moving pieces over them.
 */
export default function Stage({ children }: { children: React.ReactNode }) {
  const stage = useRef<HTMLDivElement>(null);
  const pin = useRef<HTMLDivElement>(null);

  useEffect(() => startStage(stage.current!, pin.current!), []);

  return (
    <div className="stage" ref={stage}>
      {children}
      <div ref={pin} className="pinned" />
    </div>
  );
}
