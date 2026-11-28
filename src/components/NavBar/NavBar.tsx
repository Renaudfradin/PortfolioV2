"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./NavBar.module.css";

const pages = [
  { href: "/", label: "Accueil", icon: "fas fa-home" },
  { href: "/about", label: "À propos", icon: "far fa-user" },
  { href: "/skills", label: "Compétences", icon: "fas fa-cog" },
  { href: "/project", label: "Projets", icon: "far fa-eye" },
  { href: "/contact", label: "Contact", icon: "far fa-envelope" },
];

const socials = [
  {
    href: "https://www.linkedin.com/in/renaudfradin/",
    label: "LinkedIn",
    icon: "fab fa-linkedin-in",
  },
  {
    href: "https://github.com/Renaudfradin",
    label: "GitHub",
    icon: "fab fa-github",
  },
];

export default function NavBar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuPath, setMenuPath] = useState(pathname);

  if (menuPath !== pathname) {
    setMenuPath(pathname);
    setMenuOpen(false);
  }

  const closeMenu = () => setMenuOpen(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className={`${styles.header} ${menuOpen ? styles.headerOpen : ""}`}>
      <div className={styles.topBar}>
        <Link className={styles.nav1} href="/" onClick={closeMenu}>
          <img className={styles.nav3} src="/logo.svg" alt="Renaud Fradin" />
        </Link>
        <button
          className={`${styles.burger} ${menuOpen ? styles.burgerOpen : ""}`}
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
      <div className={`${styles.menu} ${menuOpen ? styles.menuOpen : ""}`}>
        <p className={styles.menuKicker}>Navigation</p>
        <nav className={styles.menuList} aria-label="Pages">
          {pages.map((page, index) => (
            <Link
              key={page.href}
              className={`${styles.nav} ${isActive(page.href) ? styles.activeClass : ""}`}
              href={page.href}
              onClick={closeMenu}
              style={{ animationDelay: `${80 + index * 55}ms` }}
              aria-current={isActive(page.href) ? "page" : undefined}
            >
              <span className={styles.index}>
                {String(index + 1).padStart(2, "0")}
              </span>
              <i className={page.icon} aria-hidden="true"></i>
              <span className={styles.label}>{page.label}</span>
            </Link>
          ))}
        </nav>
      </div>
      <div className={`${styles.socials} ${menuOpen ? styles.menuOpen : ""}`}>
        {socials.map((social) => (
          <a
            key={social.href}
            className={styles.nav}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className={social.icon} aria-hidden="true"></i>
            <span className={styles.label}>{social.label}</span>
          </a>
        ))}
      </div>
    </div>
  );
}
