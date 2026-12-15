import ContactPicker from "@/components/layout/ContactPicker";
import Script from "next/script";
const ga = process.env.NEXT_PUBLIC_GA_ID;
import { Tracking } from "@/lib/track";
import "./globals.css";
import localFont from "next/font/local";
import { Chrome, Actions } from "@/components/layout/Chrome";
import Wordmark from "@/components/brand/Wordmark";
import { site } from "@/content/site";
import { nav } from "@/content/copy";
const geist = localFont({
  src: "../../node_modules/next/dist/next-devtools/server/font/geist-latin.woff2",
});
const mono = localFont({
  src: "../../node_modules/next/dist/next-devtools/server/font/geist-mono-latin.woff2",
  variable: "--mono",
  preload: false,
});
export const viewport = { viewportFit: "cover" };
export const metadata = { metadataBase: new URL(site.url) };
export default function Root({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={geist.className + " " + mono.variable}>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Chrome />
        <Tracking />
        <ContactPicker />
        <main id="main">{children}</main>
        <footer className="dark">
          <Wordmark />
          <p>{site.area}</p>
          <Actions />
          <nav>
            {Object.entries(nav).map(([url, n]) => (
              <a key={url} href={url}>
                {n}
              </a>
            ))}
            <a href="/privacy">Privacy</a>
            {site.socials.map((s) => (
              <a key={s.url} href={s.url}>
                {s.name}
              </a>
            ))}
          </nav>
        </footer>
        {ga && /^G-[A-Z0-9]+$/.test(ga) && (
          <>
            <Script src={"https://www.googletagmanager.com/gtag/js?id=" + ga} />
            <Script id="ga">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${ga}')`}</Script>
          </>
        )}
        {process.env.VERCEL === "1" && (
          <Script src="/_vercel/insights/script.js" />
        )}
      </body>
    </html>
  );
}
