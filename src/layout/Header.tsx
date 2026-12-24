import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { LINKS } from "../data/links";

/** Logo and menu. On small screens the menu opens from a burger button. */
export default function Header() {
  const { key, pathname } = useLocation();
  // Remembers where the menu was opened, so going to any page closes it.
  const [openedAt, setOpenedAt] = useState<string | null>(null);
  const open = openedAt === key;
  const header = useRef<HTMLElement>(null);
  const burger = useRef<HTMLButtonElement>(null);

  // Escape, or a tap or tab outside the header, closes the menu.
  useEffect(() => {
    if (!open) return;
    const closeOutside = (event: Event) => {
      if (!header.current?.contains(event.target as Node)) setOpenedAt(null);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpenedAt(null);
      burger.current?.focus();
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  return (
    <header
      className={pathname === "/" ? "jw-header jw-header--home" : "jw-header"}
      ref={header}
    >
      <div className="jw-wrap jw-header-inner">
        <Link to="/" className="jw-logo" aria-label="Jumpy Whale home">
          jumPy whAle
        </Link>
        <button
          ref={burger}
          type="button"
          className="jw-burger"
          aria-label="Menu"
          aria-expanded={open}
          aria-controls="main-menu"
          onClick={() => setOpenedAt(open ? null : key)}
        >
          <span />
          <span />
          <span />
        </button>
        <nav
          id="main-menu"
          className={open ? "jw-nav jw-nav--open" : "jw-nav"}
          aria-label="Main"
        >
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/projects">Projects</NavLink>
          <a
            href={LINKS.liveries}
            target="_blank"
            rel="noreferrer"
            onClick={() => setOpenedAt(null)}
          >
            Liveries
          </a>
          <NavLink to="/about">About Me</NavLink>
        </nav>
      </div>
    </header>
  );
}
