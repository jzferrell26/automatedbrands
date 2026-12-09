import type { Metadata } from "next";
import { brandName, og } from "@/content/site";

/** Change only when the custom primary domain is connected. */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://automatedbrands.vercel.app").replace(/\/$/, "");
/** Existing verified contact; do not invent an unconfigured company mailbox. */
export const contactEmail = "jonathan@jonathanferrell.com";

const ogPath: Record<string, { url: string; alt: string }> = {
  "/": { url: "/opengraph-image", alt: og.home.alt },
  "/personas": { url: "/personas/opengraph-image", alt: og.personas.alt },
  "/waitlist": { url: "/waitlist/opengraph-image", alt: og.waitlist.alt },
  "/disclosure": { url: "/disclosure/opengraph-image", alt: og.disclosure.alt },
};

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const image = ogPath[path] || ogPath["/"];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: `${siteUrl}${path === "/" ? "" : path}`,
      siteName: brandName,
      type: "website",
      images: [{ url: image.url, width: 1200, height: 630, alt: image.alt }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}
