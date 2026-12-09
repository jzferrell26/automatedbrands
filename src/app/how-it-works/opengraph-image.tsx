import { og } from "@/content/site";
import { ogContentType, ogImage, ogSize } from "@/lib/og";

export const alt = og.howItWorks.alt;
export const size = ogSize;
export const contentType = ogContentType;

export default function OpenGraphImage() {
  return ogImage("howItWorks");
}
