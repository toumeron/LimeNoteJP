import { useEffect, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { Link } from "@/redesign/lib/router";
import { navigation } from "@/content/site";
import { AccountIcon } from "@/components/layout/AccountIcon";

export function Logo() {
  return (
    <a
      href="#/"
      className="logo font-display"
      aria-label="LimeService"
    >
      <span>Lime</span>
      <span>Service</span>
    </a>
  );
}

const mainNav = navigation.filter((n) => n.en !== "CONTACT");
const contactNav = navigation.find((n) => n.en === "CONTACT")!;

export function Header({ path }: { path: string }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const isCurrent = (to: string) =>
    path === to || (to !== "/" && path.startsWith(to + "/"));
  const overHero = path === "/" && !scrolled && !open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [path]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 1081px)");
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  return (
    <header
      className={`site-header ${overHero ? "is-over-hero" : ""} ${
        scrolled ? "is-scrolled" : ""
      }`}
    >
      <a className="skip-link" href="#main-content">
        本文へスキップ
      </a>
      <div className="site-header-inner">
        <Logo />
        <nav className="site-nav" aria-label="メインナビゲーション">
          {mainNav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              aria-current={isCurrent(item.to) ? "page" : undefined}
            >
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>
        <div className="site-header-actions">
          <div className="site-header-account"><AccountIcon /></div>
          <Link
            to={contactNav.to}
            className="site-contact"
            aria-current={isCurrent(contactNav.to) ? "page" : undefined}
          >
            {contactNav.label}
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
          <button
            type="button"
            className="menu-toggle"
            aria-label="メニューを開く"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`mobile-menu${open ? " is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="サイトメニュー"
        aria-hidden={!open}
      >
        <div className="mobile-menu-top">
          <Logo />
          <button
            type="button"
            className="menu-close"
            aria-label="メニューを閉じる"
            onClick={() => setOpen(false)}
            tabIndex={open ? 0 : -1}
          >
            <X size={22} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="モバイルナビゲーション">
          {navigation.map((item, i) => (
            <Link
              key={item.to}
              to={item.to}
              tabIndex={open ? 0 : -1}
              aria-current={isCurrent(item.to) ? "page" : undefined}
              style={{ transitionDelay: open ? `${80 + i * 45}ms` : "0ms" }}
            >
              <small>{item.en}</small>
              <span>{item.label}</span>
              <ArrowUpRight size={22} strokeWidth={1.3} aria-hidden="true" />
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-inner">
        <div className="footer-brand">
          <Logo />
          <p>LimeService株式会社</p>
        </div>
        <nav aria-label="フッターナビゲーション">
          {navigation.map((n) => (
            <Link key={n.to} to={n.to}>
              {n.label}
            </Link>
          ))}
        </nav>
        <small>© {new Date().getFullYear()} LimeService, Inc.</small>
      </div>
    </footer>
  );
}
