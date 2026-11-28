"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { LogoMark } from "./Logo";
import Icon from "./Icons";
import Personalize from "./Personalize";
import { signOut } from "@/app/auth/actions";

const NAV = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/process", label: "Process" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
  { href: "/resources", label: "Guides" },
];

type Open = null | "pz" | "user" | "menu";

export default function HeaderClient({ user }: { user: { name: string; email: string } | null }) {
  const pathname = usePathname();
  const [open, setOpen] = useState<Open>(null);
  const shell = useRef<HTMLDivElement>(null);
  const links = useRef<HTMLDivElement>(null);
  const pill = useRef<HTMLSpanElement>(null);

  const place = useCallback((el: HTMLElement | null) => {
    const p = pill.current; const c = links.current;
    if (!p || !c) return;
    if (!el) { p.style.opacity = "0"; return; }
    p.style.opacity = "1";
    p.style.width = `${el.offsetWidth}px`;
    p.style.height = `${el.offsetHeight}px`;
    p.style.transform = `translate(${el.offsetLeft}px, ${el.offsetTop}px)`;
  }, []);
  const rest = useCallback(() => place(links.current?.querySelector<HTMLElement>('a[aria-current="page"]') ?? null), [place]);

  useLayoutEffect(() => { setOpen(null); rest(); }, [pathname, rest]);
  useEffect(() => { window.addEventListener("resize", rest); return () => window.removeEventListener("resize", rest); }, [rest]);

  useEffect(() => {
    if (!open) return;
    const down = (e: PointerEvent) => { if (!shell.current?.contains(e.target as Node)) setOpen(null); };
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(null); };
    document.addEventListener("pointerdown", down);
    document.addEventListener("keydown", key);
    return () => { document.removeEventListener("pointerdown", down); document.removeEventListener("keydown", key); };
  }, [open]);

  const toggle = (k: Exclude<Open, null>) => setOpen((o) => (o === k ? null : k));
  const isCurrent = (href: string) => pathname === href || pathname.startsWith(href + "/");
  const initial = (user?.name || user?.email || "?").trim().charAt(0).toUpperCase();

  return (
    <div className="nav-shell" ref={shell}>
      <div className="nav glass">
        <Link href="/" className="brand" aria-label="Nesting home"><LogoMark size={26} /> nesting</Link>
        <nav aria-label="Main" className="navlinks" ref={links} onPointerLeave={rest}>
          <span className="nav-pill" ref={pill} aria-hidden="true" />
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} aria-current={isCurrent(n.href) ? "page" : undefined}
              onPointerEnter={(e) => place(e.currentTarget)} onFocus={(e) => place(e.currentTarget)} onBlur={rest}>
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="nav-actions">
          <div className="pop-anchor">
            <button type="button" className="iconbtn" aria-label="Appearance and personalization" aria-expanded={open === "pz"} aria-controls="pz-pop" onClick={() => toggle("pz")}>
              <Icon name="sliders" />
            </button>
            {open === "pz" && <div id="pz-pop" role="dialog" aria-labelledby="pz-h" className="pop glass"><Personalize onClose={() => setOpen(null)} /></div>}
          </div>

          {user ? (
            <div className="pop-anchor">
              <button type="button" className="avatar" aria-label="Your account" aria-expanded={open === "user"} aria-controls="user-pop" onClick={() => toggle("user")}>{initial}</button>
              {open === "user" && (
                <div id="user-pop" className="pop glass">
                  <div className="pop-who"><b>{user.name}</b><span>{user.email}</span></div>
                  <div className="pop-menu">
                    <Link href="/account"><Icon name="user" /> Your account</Link>
                    <Link href="/start"><Icon name="inbox" /> New request</Link>
                    <form action={signOut}><button type="submit"><Icon name="logout" /> Sign out</button></form>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <Link href="/login" className="btn btn-sm btn-quiet nav-cta" style={{ marginInline: 4 }}>Sign in</Link>
          )}
          <Link href="/start" className="btn btn-sm nav-cta">Start a project</Link>
          <button type="button" className="iconbtn menu-btn" aria-label={open === "menu" ? "Close menu" : "Open menu"} aria-expanded={open === "menu"} aria-controls="sheet" onClick={() => toggle("menu")}>
            <Icon name={open === "menu" ? "close" : "menu"} />
          </button>
        </div>
      </div>

      {open === "menu" && (
        <div id="sheet" className="sheet glass">
          <nav aria-label="Menu">
            {NAV.map((n) => <Link key={n.href} href={n.href}>{n.label} <Icon name="arrow" /></Link>)}
            {!user && <Link href="/login">Sign in <Icon name="arrow" /></Link>}
          </nav>
          <Link href="/start" className="btn btn-block sheet-cta">Start a project</Link>
        </div>
      )}
    </div>
  );
}
