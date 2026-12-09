"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { chrome, nav } from "@/content/site";
import { Arrow, BrandLockup } from "./brand";

export function Navigation() {
  const pathname = usePathname();
  return <NavigationMenu key={pathname} pathname={pathname} />;
}

function NavigationMenu({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); toggle.current?.focus(); }
    };
    const outside = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    };
    const media = window.matchMedia("(min-width: 961px)");
    const resize = () => { if (media.matches) setOpen(false); };
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", outside);
    media.addEventListener("change", resize);
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", outside);
      media.removeEventListener("change", resize);
    };
  }, [open]);

  return (
    <header className="site-header" ref={header}>
      <div className="nav-inner container">
        <Link className="home-link" href="/" aria-label={chrome.homeAria} onClick={() => setOpen(false)}>
          <BrandLockup id="header" />
        </Link>
        <nav className="desktop-nav" aria-label={chrome.primaryNavAria}>
          {nav.links.map(link => (
            <Link key={link.href} href={link.href} aria-current={pathname === link.href ? "page" : undefined}>
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="nav-actions">
          <Link
            className="button button-small button-silver"
            href={nav.cta.href}
            aria-current={pathname === nav.cta.href ? "page" : undefined}
            onClick={() => setOpen(false)}
          >
            {nav.cta.label} <Arrow diagonal />
          </Link>
          <button
            className="menu-toggle"
            ref={toggle}
            aria-label={open ? chrome.closeNav : chrome.openNav}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen(!open)}
          >
            <span className={open ? "menu-lines is-open" : "menu-lines"}><i /><i /></span>
          </button>
        </div>
      </div>
      <nav id="mobile-navigation" className="mobile-nav" aria-label={chrome.mobileNavAria} hidden={!open}>
        {nav.links.map((link, i) => (
          <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
            <span className="mono">0{i + 1}</span>{link.label}<Arrow />
          </Link>
        ))}
        <Link href={nav.cta.href} onClick={() => setOpen(false)}>
          <span className="mono">04</span>{nav.cta.label}<Arrow />
        </Link>
      </nav>
      <noscript><style>{`.menu-toggle { display: none !important; } .no-js-nav { display: flex !important; }`}</style></noscript>
      <nav className="no-js-nav container" aria-label={chrome.noJsNavAria}>
        {nav.links.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}
      </nav>
    </header>
  );
}
