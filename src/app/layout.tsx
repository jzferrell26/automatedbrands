import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Manrope } from "next/font/google";
import { brandName, chrome, meta } from "@/content/site";
import { siteUrl } from "@/lib/site";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Reveal } from "@/components/reveal";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: "800",
  variable: "--font-bricolage",
});

const body = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  title: { default: meta.home.title, template: meta.titleTemplate },
  description: meta.home.description,
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  openGraph: {
    title: meta.home.title,
    description: meta.home.description,
    url: siteUrl,
    siteName: brandName,
    type: "website",
  },
  twitter: { card: "summary_large_image", title: meta.home.title, description: meta.home.description },
  applicationName: brandName,
  robots: { index: true, follow: true },
  other: { "build-revision": process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) || "local" },
};

export const viewport: Viewport = { themeColor: "#FAF7F2", colorScheme: "light" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <a href="#main-content" className="skip-link">{chrome.skipToContent}</a>
        <Navigation />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <Footer />
        <Reveal />
      </body>
    </html>
  );
}
