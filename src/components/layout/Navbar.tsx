"use client";
import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/routing";
import LanguageSwitcher from "@/components/ui/LanguageSwitcher";
import { Menu, X, ArrowRight } from "lucide-react";

export default function Navbar() {
  const t = useTranslations("navigation");
  const brand = useTranslations("footer");
  const copy = useTranslations("refinement");
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const menuButton = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const links = ["home", "about", "services", "blog", "contact"] as const;
  useEffect(() => {
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    const outside = (event: PointerEvent) => {
      if (
        !menu.current?.contains(event.target as Node) &&
        !menuButton.current?.contains(event.target as Node)
      )
        setOpen(false);
    };
    document.addEventListener("keydown", close);
    document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", outside);
    };
  }, [open]);
  return (
    <header className="site-header">
      <nav className="container site-nav" aria-label={brand("navigation")}>
        <Link href="/" className="brand-link" aria-label="AM Teachings">
          <span className="monogram" aria-hidden="true">
            AM
          </span>
          <span>
            <span className="brand-name">{brand("brandName")}</span>
            <span className="brand-tagline block">{brand("brandTagline")}</span>
          </span>
        </Link>
        <div className="desktop-links">
          {links.map((key) => {
            const href = key === "home" ? "/" : (`/${key}` as const);
            const active =
              pathname === href ||
              (href !== "/" && pathname.startsWith(`${href}/`));
            return (
              <Link
                key={key}
                href={href}
                className="nav-link"
                aria-current={active ? "page" : undefined}
              >
                {t(key)}
              </Link>
            );
          })}
        </div>
        <div className="nav-tools">
          <LanguageSwitcher />
          <Link href="/contact" className="button button-primary nav-contact">
            {t("contact")}
            <ArrowRight
              size={14}
              className="direction-arrow"
              aria-hidden="true"
            />
          </Link>
          <button
            ref={menuButton}
            type="button"
            className="menu-toggle"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls={open ? "mobile-navigation" : undefined}
            aria-label={open ? copy("closeMenu") : copy("openMenu")}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
      {open && (
        <div id="mobile-navigation" ref={menu} className="mobile-nav">
          <nav aria-label={brand("navigation")}>
            {links.map((key) => {
              const href = key === "home" ? "/" : (`/${key}` as const);
              const active =
                pathname === href ||
                (href !== "/" && pathname.startsWith(`${href}/`));
              return (
                <Link
                  href={href}
                  key={key}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {t(key)}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
