type Box = { left: number; top: number; width: number };

let opened: { slug: string; box: Box; at: number } | null = null;

/** Remembers where a project's joined screen stood when its page was opened. */
export function rememberOpened(slug: string, box: Box) {
  opened = { slug, box, at: performance.now() };
}

/** Gives the box once. A slow page change would make the picture jump, so it is dropped. */
export function takeOpened(slug: string): Box | null {
  const o = opened;
  opened = null;
  return o && o.slug === slug && performance.now() - o.at < 2500 ? o.box : null;
}
