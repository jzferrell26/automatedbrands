import Link from "next/link";
import { BrandLockup } from "./brand";
import { chrome, footer } from "@/content/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-copy">
          <Link href="/" aria-label={chrome.homeAria}><BrandLockup id="footer" /></Link>
          <p>{footer.line1}</p>
          <p>{footer.line2}</p>
          <p>{footer.line3}</p>
          <p>{footer.line4}</p>
          <p className="footer-small">{footer.line5}</p>
        </div>
        <nav className="footer-links" aria-label={footer.line1}>
          {footer.links.map(link => (
            <Link key={link.href} href={link.href}>{link.label}</Link>
          ))}
          <span>{footer.privacy}</span>
        </nav>
        <p className="footer-contact">{footer.contact}</p>
        <div className="footer-bottom">
          <span>{footer.copyright}</span>
        </div>
      </div>
    </footer>
  );
}
