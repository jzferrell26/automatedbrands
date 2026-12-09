import type { SVGProps } from "react";
import { chrome } from "@/content/site";

export function Arrow({ diagonal = false, ...props }: SVGProps<SVGSVGElement> & { diagonal?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      {diagonal ? <path d="M6 18 18 6M6 6h12v12" /> : <path d="M4 12h15m-6-6 6 6-6 6" />}
    </svg>
  );
}

export function BurstMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="24 4.7 110 110" className={className} aria-hidden="true">
      <polygon points="79.00,4.70 89.52,34.29 117.89,20.81 104.41,49.18 134.00,59.70 104.41,70.22 117.89,98.59 89.52,85.11 79.00,114.70 68.48,85.11 40.11,98.59 53.59,70.22 24.00,59.70 53.59,49.18 40.11,20.81 68.48,34.29" fill="#F2542D" />
      <path d="M79.0,31.1 Q87.008,51.692 107.6,59.7 Q87.008,67.708 79.0,88.3 Q70.992,67.708 50.4,59.7 Q70.992,51.692 79.0,31.1 Z" fill="#FFC53D" />
    </svg>
  );
}

export function BrandLockup({ variant = "light" }: { variant?: "light" | "dark" }) {
  const src = variant === "dark" ? "/brand/wordmark-dark.svg" : "/brand/wordmark-light.svg";
  return (
    <span className="brand-lockup">
      <BurstMark className="brand-mark" />
      <img className="brand-wordmark" src={src} alt={chrome.logoAlt} />
    </span>
  );
}
