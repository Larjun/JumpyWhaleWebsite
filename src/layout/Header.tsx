import { NavLink, Link } from "react-router-dom";
import { LINKS } from "../data/links";

export default function Header() {
  return (
    <header className="jw-header">
      <div className="jw-wrap jw-header-inner">
        <Link to="/" className="jw-logo" aria-label="Jumpy Whale home">
          jumPy whAle
        </Link>
        <nav className="jw-nav" aria-label="Main">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/projects">Projects</NavLink>
          <a href={LINKS.liveries} target="_blank" rel="noreferrer">
            Liveries
          </a>
          <NavLink to="/about">About Me</NavLink>
        </nav>
      </div>
    </header>
  );
}
