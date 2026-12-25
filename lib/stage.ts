import { rememberOpened } from "@/lib/opened";

/*
 * Twelve pieces move over the still page. Scrolling only picks a scene; time
 * plays the move, so it always finishes. Every place is read from the still
 * sections underneath, so the stylesheet alone decides the layout. A piece
 * changes picture and size when it is edge on, so nothing is seen to stretch.
 */

type Crop = [number, number, number, number];

/** Where one piece rests in a scene, and the part of a picture it shows. */
type Rest = {
  img: HTMLImageElement;
  crop: Crop;
  x: number;
  y: number;
  z: number;
  w: number;
  h: number;
  turn: number;
  /** Corners that are also corners of the joined screen, from the top left. */
  corners: boolean[];
  phone: boolean;
};

type Shot = { x: number; y: number; w: number; h: number; phone: boolean; box: HTMLElement; img: HTMLImageElement };
type Scene = { cx: number; cy: number; shots: Shot[]; rests: Rest[] };

type Tile = {
  el: HTMLElement;
  shade: HTMLElement;
  faces: HTMLImageElement[];
  shown: number;
  w: number;
  h: number;
  radius: string;
};

/** Seconds one move takes. */
const MOVE = 1.25;
/** Sizes of the cuts, so neighbouring pieces are not all alike. */
const COLUMNS: Record<number, number[]> = { 1: [1], 2: [0.52, 0.48], 3: [0.34, 0.31, 0.35], 4: [0.24, 0.27, 0.23, 0.26] };
const ROWS: Record<number, number[]> = { 2: [0.46, 0.54], 3: [0.31, 0.37, 0.32], 4: [0.23, 0.27, 0.24, 0.26] };

const clamp = (x: number, low = 0, high = 1) => Math.min(high, Math.max(low, x));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const easeInOut = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
const easeOut = (x: number) => 1 - Math.pow(1 - x, 4);
/** The same scatter on every visit. */
const scatter = (i: number) => {
  const v = Math.sin(i * 12.9898 + 4.1) * 43758.5453;
  return v - Math.floor(v);
};

const make = (className: string, tag = "div") => {
  const e = document.createElement(tag);
  e.className = className;
  return e;
};

/** Columns and rows of the cut, always twelve pieces to a scene. */
function cuts(shots: number, index: number, phone: boolean): [number, number] {
  if (shots === 1) return phone ? [3, 4] : [4, 3];
  if (shots === 2) {
    if (index === 1) return [1, 4];
    return phone ? [2, 4] : [4, 2];
  }
  return [1, 4];
}

function cropOf(img: HTMLImageElement, w: number, h: number): Crop {
  const picture = Number(img.getAttribute("width")) / Number(img.getAttribute("height"));
  const box = w / h;
  const [px, py] = getComputedStyle(img).objectPosition.split(" ").map((v) => parseFloat(v) / 100);
  if (box <= picture) {
    const seen = box / picture;
    return [px * (1 - seen), 0, seen, 1];
  }
  const seen = picture / box;
  return [0, py * (1 - seen), 1, seen];
}

function cutUp(shot: Shot, cols: number, rows: number, front: boolean): Rest[] {
  const [cx, cy, cw, ch] = cropOf(shot.img, shot.w, shot.h);
  const out: Rest[] = [];
  let top = 0;
  ROWS[rows].forEach((rh, r, allRows) => {
    let left = 0;
    COLUMNS[cols].forEach((w, c, allCols) => {
      const [isTop, isBottom, isLeft, isRight] = [r === 0, r === allRows.length - 1, c === 0, c === allCols.length - 1];
      out.push({
        img: shot.img,
        crop: [cx + cw * left, cy + ch * top, cw * w, ch * rh],
        x: shot.x + shot.w * (left + w / 2),
        y: shot.y + shot.h * (top + rh / 2),
        z: front ? 1 : 0,
        w: shot.w * w,
        h: shot.h * rh,
        turn: 0,
        corners: [isTop && isLeft, isTop && isRight, isBottom && isRight, isBottom && isLeft],
        phone: shot.phone,
      });
      left += w;
    });
    top += rh;
  });
  return out;
}

export function startStage(stage: HTMLElement, host: HTMLElement): () => void {
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  let stop: (() => void) | null = null;
  let queued = 0;

  const sections = [...stage.querySelectorAll<HTMLElement>(":scope > [data-scene]")];
  /** The section in the middle of the screen, and how much of it is scrolled past. */
  let place: { section: HTMLElement; past: number } | null = null;
  const note = () => {
    // Turning a phone scrolls the page by itself before the new layout is ready.
    if (`${probe.offsetWidth}x${probe.offsetHeight}` !== size || queued) return;
    const middle = window.innerHeight / 2;
    const section = sections.find((s) => {
      const { top, bottom } = s.getBoundingClientRect();
      return top <= middle && bottom > middle;
    });
    place = section ? { section, past: -section.getBoundingClientRect().top / section.offsetHeight } : null;
  };

  const restart = () => {
    queued = 0;
    stop?.();
    stop = null;
    if (place) {
      const { top, height } = place.section.getBoundingClientRect();
      window.scrollBy({ top: top + place.past * height, behavior: "instant" });
    }
    if (!still.matches) stop = play(stage, host);
    document.documentElement.toggleAttribute("data-moving", stop !== null);
  };
  // A phone's address bar changes only the height, and the layout does not follow it.
  const probe = stage.querySelector<HTMLElement>("[data-scene]")!;
  let size = "";
  const resized = new ResizeObserver(() => {
    const now = `${probe.offsetWidth}x${probe.offsetHeight}`;
    if (now === size) return;
    size = now;
    cancelAnimationFrame(queued);
    queued = requestAnimationFrame(restart);
  });
  resized.observe(probe);
  window.addEventListener("scroll", note, { passive: true });
  still.addEventListener("change", restart);

  return () => {
    resized.disconnect();
    window.removeEventListener("scroll", note);
    still.removeEventListener("change", restart);
    cancelAnimationFrame(queued);
    stop?.();
  };
}

/** Starts the pieces, or returns null where the scenes do not each fit one screen. */
function play(stage: HTMLElement, host: HTMLElement): (() => void) | null {
  const sections = [...stage.querySelectorAll<HTMLElement>(":scope > [data-scene]")];
  const W = stage.clientWidth;
  const H = sections[0].offsetHeight;
  const shortest = Math.min(window.innerHeight, document.documentElement.clientHeight);
  if (H < 530 || shortest > H * 1.35 || sections.some((s) => Math.abs(s.offsetHeight - H) > 1)) return null;

  const phone = matchMedia("(max-width: 760px)").matches;
  const u = parseFloat(getComputedStyle(sections[1].querySelector(".so")!).borderTopLeftRadius) / 14 || 1;

  const off = new AbortController();
  const on = { signal: off.signal };

  // ---- Build ----
  const pin = make("pin");
  const room = make("room");
  const set = make("set");
  room.append(set);
  room.ariaHidden = "true";

  const measure = (section: HTMLElement): Shot[] => {
    const from = section.getBoundingClientRect();
    return [...section.querySelectorAll<HTMLElement>(".so")]
      .filter((e) => e.offsetWidth)
      .map((e) => {
        const r = e.getBoundingClientRect();
        const box = e.cloneNode(true) as HTMLElement;
        box.style.width = `${r.width}px`;
        box.style.height = `${r.height}px`;
        // Out of its section, the copy no longer matches the rules that place the picture.
        const img = e.querySelector("img")!;
        box.querySelector("img")!.style.objectPosition = getComputedStyle(img).objectPosition;
        set.append(box);
        return {
          x: r.left - from.left,
          y: r.top - from.top,
          w: r.width,
          h: r.height,
          phone: e.classList.contains("fo"),
          box,
          img,
        };
      });
  };

  const opening: Scene = {
    cx: W / 2,
    cy: H / 2,
    shots: [],
    rests: [...sections[0].querySelectorAll<HTMLElement>(".pc")].map((e) => {
      const img = e.querySelector("img")!;
      const css = getComputedStyle(e);
      const [cw, cx, cy] = [img.style.width, img.style.left, img.style.top].map((v) => parseFloat(v) / 100);
      // Unrounded: a tall picture's offset is many times the piece's height, so
      // half a pixel lost here would slide the picture and cut its words.
      // A hidden piece answers "auto".
      const w = parseFloat(css.width) || 0;
      const h = parseFloat(css.height) || 0;
      const picture = Number(img.getAttribute("width")) / Number(img.getAttribute("height"));
      const seenW = 1 / cw;
      const seenH = w ? (seenW * picture * h) / w : 1;
      return {
        img,
        crop: [-cx * seenW, -cy * seenH, seenW, seenH] as Crop,
        // A piece this screen leaves out waits in the middle, unseen.
        x: w ? e.offsetLeft : W / 2,
        y: w ? e.offsetTop : H / 2,
        z: Number(css.getPropertyValue("--z")) * (phone ? 0.2 : u),
        w,
        h,
        turn: phone ? 0 : parseFloat(css.getPropertyValue("--turn")),
        corners: [],
        phone: false,
      };
    }),
  };

  const scenes: Scene[] = [
    opening,
    ...sections.slice(1).map((section) => {
      const box = section.querySelector<HTMLElement>(".px")!.getBoundingClientRect();
      const from = section.getBoundingClientRect();
      const shots = measure(section);
      return {
        cx: box.left - from.left + box.width / 2,
        cy: box.top - from.top + box.height / 2,
        shots,
        rests: shots.flatMap((s, i) => {
          const several = shots.length > 1 && shots.every((q) => q.phone);
          const [cols, rows] = several ? [phone ? 2 : 1, phone ? 3 : 4] : cuts(shots.length, i, phone);
          return cutUp(s, cols, rows, i > 0 && !several);
        }),
      };
    }),
  ];

  const tiles: Tile[] = opening.rests.map((_, n) => {
    const el = make("ti");
    const shade = make("", "u");
    const faces = scenes.map(({ rests }) => {
      const { img, crop } = rests[n];
      const face = img.cloneNode() as HTMLImageElement;
      face.alt = "";
      // Decoded with the paint, or a piece would turn over blank.
      face.decoding = "sync";
      face.style.cssText = `width:${100 / crop[2]}%;left:${(-crop[0] / crop[2]) * 100}%;top:${(-crop[1] / crop[3]) * 100}%`;
      return face;
    });
    el.append(...faces, shade);
    set.append(el);
    return { el, shade, faces, shown: -1, w: 0, h: 0, radius: "" };
  });

  // The words are copies of the sections' own, which stay in place for the
  // keyboard and for screen readers.
  const layers = sections.map((section) => {
    const layer = section.cloneNode() as HTMLElement;
    layer.removeAttribute("id");
    layer.removeAttribute("data-scene");
    layer.ariaHidden = "true";
    layer.append(section.querySelector(".words")!.cloneNode(true));
    const space = section.querySelector(".px")?.cloneNode();
    if (space) layer.append(space);
    layer.querySelectorAll("a").forEach((a) => (a.tabIndex = -1));
    return layer;
  });

  const tabs = make("tabs", "nav");
  tabs.ariaLabel = "Projects";
  const links = sections.slice(1).map((section) => {
    const a = document.createElement("a");
    a.href = `#${section.id}`;
    const name = document.createElement("span");
    name.textContent = section.dataset.scene!;
    a.append(name);
    tabs.append(a);
    return a;
  });

  pin.append(room, ...layers, tabs);
  host.dataset.pin = "";
  host.replaceChildren(pin);

  // ---- State ----
  const last = scenes.length - 1;
  /** The move runs from scene `a` to scene `b`; at rest they are the same. */
  let a = 0;
  let b = 0;
  let progress = 0;
  let target = 0;
  /** How far the page is scrolled, in screens. */
  let screens = 0;
  let loose = 0;
  let intro = 1;
  let lean = { x: 0, y: 0 };
  let leanTo = { x: 0, y: 0 };
  let held = -1;
  let painted = -1;
  let dirty = true;
  let frame = 0;
  let before = 0;

  const read = () => {
    screens = Math.max(0, -stage.getBoundingClientRect().top / H);
    target = Math.min(last, Math.floor(screens + 0.5));
  };
  const paint = (i: number) => {
    if (painted === i) return;
    painted = i;
    host.style.setProperty("--scene", getComputedStyle(sections[i]).backgroundColor);
    links.forEach((e, j) => (j === i - 1 ? e.setAttribute("aria-current", "true") : e.removeAttribute("aria-current")));
    tabs.classList.toggle("off", i === 0);
  };
  const say = (i: number) => layers.forEach((e, j) => (j ? e.classList.toggle("on", j === i) : e.classList.toggle("off", i !== 0)));
  const land = (i: number) => {
    a = b = i;
    progress = 0;
    paint(i);
    say(i);
    dirty = true;
  };

  // ---- Draw ----
  const draw = () => {
    const [A, B] = [scenes[a], scenes[b]];
    const flying = a !== b;
    const resting = !flying && a > 0 && loose < 0.012;
    const pull = a ? 0 : (flying ? 1 : clamp(screens / 0.5)) * 0.16;

    // A screen's own box keeps the shadow while its pieces are out; its
    // picture shows only once they have joined.
    scenes.forEach((scene, i) =>
      scene.shots.forEach(({ box, x, y }, j) => {
        let seen = !flying && i === a ? 1 : 0;
        if (flying && i === a) seen = clamp(1 - progress * 5);
        if (flying && i === b) seen = clamp(progress * 5 - 4);
        box.style.opacity = String(seen);
        box.style.visibility = seen ? "visible" : "hidden";
        box.style.transform = `translate3d(${x}px,${y}px,${j}px)`;
        (box.firstElementChild as HTMLElement).style.visibility = resting && i === a ? "visible" : "hidden";
      }),
    );
    const tilt = a || b ? 2.4 : 5;
    set.style.transform = phone ? "" : `rotateX(${(-lean.y * tilt).toFixed(3)}deg) rotateY(${(lean.x * tilt).toFixed(3)}deg)`;

    tiles.forEach((tile, n) => {
      const [P, Q] = [A.rests[n], B.rests[n]];
      const delay = !flying ? 0 : a && b ? 0.34 * clamp((P.x - A.cx) / (W * 0.7) + 0.5) : 0.34 * scatter(n);
      const e = easeInOut(flying ? clamp((progress - delay) / 0.66) : 0);
      const [face, key] = e < 0.5 ? [P, a] : [Q, b];
      const arc = Math.sin(Math.PI * e);
      const seen = face.w > 0;
      tile.el.style.visibility = seen ? "visible" : "hidden";
      if (!seen) return;

      if (tile.shown !== key) {
        tile.faces.forEach((f, i) => f.classList.toggle("on", i === key));
        tile.shown = key;
      }
      if (tile.w !== face.w || tile.h !== face.h) {
        tile.w = face.w;
        tile.h = face.h;
        tile.el.style.width = `${face.w}px`;
        tile.el.style.height = `${face.h}px`;
      }

      // Scrolling the opening already draws the pieces towards the first screen.
      const first = scenes[1].rests[n];
      let x = mix(mix(P.x, first.x, pull), Q.x, e);
      let y = mix(mix(P.y, first.y, pull), Q.y, e);
      let z = mix(P.z, Q.z, e);
      let opacity = 1;
      let angle = e < 0.5 ? 180 * e : 180 * e - 180;
      const [cx, cy] = [mix(A.cx, B.cx, e), mix(A.cy, B.cy, e)];
      const spread = 1 + arc * (a && b ? 0.2 : 0.06) + (a || b ? loose * 0.05 : 0);
      x = cx + (x - cx) * spread;
      y = cy + (y - cy) * spread;
      z += arc * (90 + 130 * scatter(n + 3)) * u + (a || b ? loose * 26 * scatter(n + 7) * u : 0);
      if (intro < 1 && !a) {
        const i = easeOut(clamp((intro - 0.3 * scatter(n + 1)) / 0.7));
        x = mix(mix(W / 2, x, 0.7), x, i);
        y = mix(mix(H / 2, y, 0.7), y, i);
        z = mix(-500 * u, z, i);
        opacity = clamp(i * 1.6 - 0.25);
        angle += (1 - i) * 80;
      }
      if (held === n && !flying && !a) z += 70 * u;
      // Joined pieces wait unseen under the whole screen. Safari still draws them
      // over it, so they are also all but clear; fully hidden, a busy browser
      // would bring them back blank.
      if (resting) {
        z = -3;
        opacity = 0.01;
      }

      const small = phone ? 0.8 : 1;
      const outer = (face.phone ? 24 : 14) * u * small;
      const radius = face.corners.length
        ? face.corners.map((c) => `${(c ? outer : 8 * u).toFixed(1)}px`).join(" ")
        : `${(12 * u * small).toFixed(1)}px`;
      if (tile.radius !== radius) {
        tile.radius = radius;
        tile.el.style.borderRadius = radius;
      }
      tile.el.style.opacity = String(opacity);
      tile.shade.style.opacity = (arc * 0.3).toFixed(3);
      tile.el.style.transform =
        `translate3d(${(x - face.w / 2).toFixed(2)}px,${(y - face.h / 2).toFixed(2)}px,${z.toFixed(1)}px)` +
        ` rotateY(${(angle + mix(P.turn, Q.turn, e)).toFixed(2)}deg)` +
        ` rotateX(${(arc * (scatter(n + 9) - 0.5) * 34).toFixed(2)}deg)` +
        ` rotateZ(${(arc * (scatter(n + 5) - 0.5) * 16).toFixed(2)}deg)`;
    });
  };

  // ---- Time ----
  const tick = (now: number) => {
    frame = requestAnimationFrame(tick);
    const dt = Math.min(0.05, (now - before) / 1000 || 0);
    before = now;
    const was = screens;
    read();
    const speed = Math.abs(screens - was) / Math.max(dt, 0.008);
    if (!a && !b && screens !== was) dirty = true;

    if (intro < 1) {
      intro = Math.min(1, intro + dt / 1.7);
      dirty = true;
    }
    if (a === b && target !== b) {
      b = target;
      progress = 0;
      say(-1);
    }
    if (a !== b) {
      dirty = true;
      if (target === a) {
        paint(a);
        progress -= (dt / MOVE) * 1.4;
        if (progress <= 0) land(a);
      } else {
        paint(b);
        progress += (dt / MOVE) * (target === b ? 1 : 2.4);
        if (progress > 0.5 && target === b) say(b);
        if (progress >= 1) land(b);
      }
    }
    // Pieces loosen a little while the page is scrolled, and close when it stops.
    const want = screens < last - 0.1 && a === b && a ? clamp(speed * 0.55) : 0;
    if (Math.abs(want - loose) > 0.001) {
      loose += (want - loose) * (1 - Math.exp(-dt * 8));
      if (loose < 0.004 && !want) loose = 0;
      dirty = true;
    }
    if (lean.x !== leanTo.x || lean.y !== leanTo.y) {
      const g = 1 - Math.exp(-dt * 7);
      lean = { x: lean.x + (leanTo.x - lean.x) * g, y: lean.y + (leanTo.y - lean.y) * g };
      if (Math.abs(leanTo.x - lean.x) + Math.abs(leanTo.y - lean.y) < 0.002) lean = { ...leanTo };
      dirty = true;
    }
    if (dirty) {
      dirty = false;
      draw();
    }
  };

  // ---- Listen ----
  const tileAt = (e: Event) => tiles.findIndex((t) => t.el.contains(e.target as Node));

  if (!phone) {
    pin.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType === "touch") return;
        leanTo = { x: (e.clientX / W) * 2 - 1, y: (e.clientY / H) * 2 - 1 };
        const n = tileAt(e);
        if (n === held) return;
        held = n;
        dirty = true;
        pin.style.cursor = n >= 0 && !a && !b ? "pointer" : "";
      },
      on,
    );
    pin.addEventListener(
      "pointerleave",
      () => {
        leanTo = { x: 0, y: 0 };
        held = -1;
      },
      on,
    );
  }

  // A press would leave the focus on a copy, which screen readers cannot see.
  pin.addEventListener(
    "mousedown",
    (e) => {
      if (layers.some((l) => l.contains(e.target as Node))) e.preventDefault();
    },
    on,
  );
  pin.addEventListener(
    "click",
    (e) => {
      const n = tileAt(e);
      if (n >= 0 && !a && !b) sections[0].querySelectorAll<HTMLElement>(".pc")[n].click();
      // The copy passes the press to the real link, which changes page without a reload.
      const link = (e.target as HTMLElement).closest("a");
      const layer = link && layers.findIndex((l) => l.contains(link));
      if (!link || layer === null || layer < 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      const at = [...layers[layer].querySelectorAll("a")].indexOf(link);
      sections[layer].querySelectorAll<HTMLElement>(".words a")[at].click();
    },
    on,
  );

  stage.addEventListener(
    "click",
    (e) => {
      const link = (e.target as HTMLElement).closest<HTMLAnchorElement>('.words a[href^="/work/"]');
      const i = link ? sections.findIndex((s) => s.contains(link)) : -1;
      if (i < 1 || a !== b || a !== i) return;
      const { left, top, width } = scenes[i].shots[0].box.getBoundingClientRect();
      rememberOpened(sections[i].id, { left, top, width });
    },
    on,
  );

  // The sections' own links keep the keyboard's place, under the pieces; their
  // copies show it.
  const mark = (e: FocusEvent) => {
    pin.querySelectorAll(".focused").forEach((q) => q.classList.remove("focused"));
    const link = e.type === "focusin" && (e.target as HTMLElement).closest?.<HTMLElement>(".words a");
    if (!link || pin.contains(link) || !link.matches(":focus-visible")) return;
    const i = sections.findIndex((s) => s.contains(link));
    const at = [...sections[i].querySelectorAll(".words a")].indexOf(link);
    layers[i].querySelectorAll(".words a")[at]?.classList.add("focused");
    if (i !== target) sections[i].scrollIntoView();
  };
  stage.addEventListener("focusin", mark, on);
  stage.addEventListener("focusout", mark, on);

  const watch = new IntersectionObserver(([e]) => {
    cancelAnimationFrame(frame);
    before = performance.now();
    if (e.isIntersecting) frame = requestAnimationFrame(tick);
  });
  watch.observe(stage);

  read();
  intro = target === 0 && screens < 0.1 ? 0 : 1;
  land(target);
  draw();

  return () => {
    off.abort();
    watch.disconnect();
    cancelAnimationFrame(frame);
    delete host.dataset.pin;
    host.replaceChildren();
  };
}
