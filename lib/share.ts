import type { Metadata } from "next";

type Page = { path: string; title: string; description: string; picture: string };

/** The name, words and picture a link to a page shows when it is shared. */
export function share({ path, title, description, picture }: Page): Metadata {
  const image = { url: `/link/${picture}.jpg`, width: 1200, height: 630, alt: title };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: "Giusippi Apa", url: path, title, description, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
