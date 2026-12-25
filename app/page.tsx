import Link from "next/link";
import Contact from "@/components/Contact";
import Header from "@/components/Header";
import Icon from "@/components/Icon";
import Picture, { homeSizes } from "@/components/Picture";
import Stage from "@/components/Stage";
import { experience, pictures, pieces, profile, projects, replies, skills, type Piece } from "@/lib/content";

/** Where a piece floats, for globals.css to place on each kind of screen. */
function place({ crop, picture, wide, phone, depth }: Piece) {
  const [, , w, h] = crop;
  const { width, height } = pictures[picture];
  const half = wide[1] / 360;
  return {
    aspectRatio: `${w * width} / ${h * height}`,
    "--x": wide[0] / 1280,
    "--y": wide[1] / 720,
    "--w": wide[2],
    "--t": half < 1 ? half : half - 1,
    "--turn": `${((0.5 - wide[0] / 1280) * 24).toFixed(2)}deg`,
    "--z": depth,
    ...(phone && { "--px": phone[0] / 390, "--py": Math.abs(phone[1]), "--pw": phone[2] }),
  } as React.CSSProperties;
}

const cut = ([x, y, w, h]: Piece["crop"]) => ({
  width: `${100 / w}%`,
  left: `${(-x / w) * 100}%`,
  top: `${(-y / h) * 100}%`,
});

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Stage>
          <section className="sc hero c-open" data-scene="">
            <div className="pcs" aria-hidden="true">
              {pieces.map((p, i) => (
                <a
                  key={i}
                  href={`#${p.slug}`}
                  tabIndex={-1}
                  className={`pc ${p.wide[1] < 360 ? "up" : "down"}${p.phone ? "" : " not-phone"}`}
                  style={place(p)}
                >
                  <Picture id={p.picture} sizes={homeSizes(p.picture)} style={cut(p.crop)} decorative />
                </a>
              ))}
            </div>
            <div className="words">
              <h1>
                You want X.
                <br />
                You get X.
              </h1>
              <p>{profile.intro}</p>
              <div className="a">
                <a className="bt" href={profile.cv} target="_blank" rel="noopener">
                  <Icon name="download" />
                  Download CV
                </a>
                <a className="bt q" href="#contact">
                  <Icon name="mail" />
                  Contact
                </a>
              </div>
              <p className="av">{profile.status}</p>
            </div>
          </section>

          {projects.map((p, i) => (
            <section key={p.slug} id={p.slug} className={`sc c-${p.hue}`} data-scene={p.name}>
              {/* Older links to this site end in #work. */}
              {i === 0 && <span id="work" />}
              <div className="words tx">
                <div>
                  <h2>{p.name}</h2>
                  <p className="o">{p.note}</p>
                </div>
                <div>
                  <p className="s">
                    You want {p.want}.
                    <br />
                    You get {p.get}.
                  </p>
                  <Link className="bt" href={`/work/${p.slug}`} aria-label={`Open project: ${p.name}`}>
                    Open project
                    <Icon name="arrow-right" />
                  </Link>
                </div>
              </div>
              <div className={`px n${p.scene.length}`}>
                {p.scene.map((id) => (
                  <div key={id} className={`so${pictures[id].phone ? " fo" : ""}`}>
                    <Picture id={id} sizes={homeSizes(id)} />
                  </div>
                ))}
              </div>
            </section>
          ))}
        </Stage>

        <section className="sec also">
          <h2>{replies.title}</h2>
          <div>
            <p>{replies.body}</p>
            <p className="o">{replies.status}</p>
          </div>
        </section>

        <section className="sec" id="experience">
          <h2>Experience</h2>
          <ul className="xp">
            {experience.map((e) => (
              <li key={e.org}>
                <b>{e.org}</b>
                <p>
                  <strong>{e.role}</strong>
                  {e.body}
                </p>
                <span>{e.when}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="sec">
          <h2>What I work with</h2>
          <dl className="sk">
            {skills.map((s) => (
              <div key={s.name}>
                <dt>{s.name}</dt>
                <dd>{s.items}</dd>
              </div>
            ))}
          </dl>
        </section>
      </main>
      <Contact />
    </>
  );
}
