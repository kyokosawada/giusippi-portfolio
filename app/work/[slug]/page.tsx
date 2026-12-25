import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Contact from "@/components/Contact";
import Grow from "@/components/Grow";
import Header from "@/components/Header";
import Icon from "@/components/Icon";
import Picture from "@/components/Picture";
import { pictures, projects, type PictureId } from "@/lib/content";
import { share } from "@/lib/share";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((q) => q.slug === slug);
  if (!p) return {};
  return share({ path: `/work/${slug}`, title: `${p.name} - Giusippi Apa`, description: p.line, picture: slug });
}

const pageSizes = (id: PictureId, row: PictureId[]) => {
  if (pictures[id].phone) return row.length === 2 ? "(max-width: 760px) 228px, 22vw" : "(max-width: 760px) 228px, 25vw";
  return row.length > 1 ? "(max-width: 760px) 100vw, 75vw" : "100vw";
};

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const at = projects.findIndex((p) => p.slug === slug);
  if (at < 0) notFound();
  const p = projects[at];
  const next = projects[(at + 1) % projects.length];
  const facts = [
    ["Role", p.role],
    ["When", p.when],
    ["Status", p.status],
    ["Built with", p.tools],
  ];

  return (
    <>
      <Header />
      <main>
        <Grow slug={slug}>
          <div className={`top c-${p.hue}`}>
            <Link className="bk" href={`/#${slug}`}>
              <Icon name="arrow-left" />
              All work
            </Link>
            <div className="tt">
              <h1>{p.name}</h1>
              <p>{p.line}</p>
            </div>
          </div>
          <div className={`shots c-${p.hue}`}>
            {p.rows.map((row, i) => {
              const phones = row.every((id) => pictures[id].phone);
              return (
                <div key={i} className={`row ${phones ? "phones" : row.length > 1 ? "pair" : "one"}`}>
                  {row.map((id, j) => (
                    <div key={id} className={`so${pictures[id].phone ? " fo" : ""}`}>
                      <Picture id={id} sizes={pageSizes(id, row)} first={i === 0 && j === 0} />
                    </div>
                  ))}
                </div>
              );
            })}
            {p.caption && <p className="n">{p.caption}</p>}
          </div>
          <div className="fx">
            <div>
              <dl>
                {facts.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
              {p.live && (
                <a className="bt" href={p.live.href} target="_blank" rel="noopener">
                  {p.live.label}
                  <Icon name="arrow-up-right" />
                </a>
              )}
            </div>
            <div>
              <h2>What I built</h2>
              <ul className="did">
                {p.built.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          </div>
        </Grow>
        <Link className={`nx c-${next.hue}`} href={`/work/${next.slug}`}>
          <span>Next project</span>
          <b>
            {next.name}
            <Icon name="arrow-right" />
          </b>
        </Link>
      </main>
      <Contact />
    </>
  );
}
