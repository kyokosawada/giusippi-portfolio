import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { profile } from "@/lib/content";
import { share } from "@/lib/share";
import "./globals.css";

const mona = localFont({
  src: "./fonts/mona-sans.woff2",
  weight: "200 900",
  declarations: [{ prop: "font-stretch", value: "75% 125%" }],
  variable: "--font-mona",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://apa-dev.netlify.app"),
  ...share({ path: "/", title: "Giusippi Apa - web apps, AI assistants and automations", description: profile.intro, picture: "home" }),
};

export const viewport: Viewport = { themeColor: "#bfb2f6" };

// Runs before the first paint, so the still opening never flashes before the
// moving one. Without it the page stays in its complete, still form.
const before = `var d=document.documentElement;d.dataset.js="";if(!matchMedia("(prefers-reduced-motion: reduce)").matches)d.dataset.moving=""`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={mona.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: before }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
