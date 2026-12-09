import Link from "next/link";
import { BrandLockup } from "./brand";
import { chrome, footer } from "@/content/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-copy">
          <Link href="/" aria-label={chrome.homeAria}><BrandLockup variant="dark" /></Link>
          <p>{footer.brandLine}</p>
          <p>{footer.founded}</p>
        </div>
        <nav className="footer-links" aria-label={footer.brandLine}>
          {footer.links.map(link => (
            <Link key={link.href} href={link.href}>{link.label}</Link>
          ))}
        </nav>
        {footer.contactLabel ? (
          <p className="footer-contact">
            <Link href={footer.contactHref}>{footer.contactLabel}</Link>
          </p>
        ) : null}
        <div className="footer-bottom">
          <span>{footer.copyright}</span>
        </div>
      </div>
    </footer>
  );
}
