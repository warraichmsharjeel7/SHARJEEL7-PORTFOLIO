import { useEffect, useState } from "react";
import { profile } from "../data/profile";
import Icon from "./Icon";

const LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "learning", label: "Learning" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = LINKS.map((link) => document.getElementById(link.id)).filter(Boolean);
    if (!sections.length || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="container nav">
        <a className="brand" href="#home" onClick={() => setOpen(false)}>
          <span className="brand__crest" aria-hidden="true">
            {profile.initials}
          </span>
          <span className="brand__text">
            <span className="brand__name">{profile.name}</span>
            <span className="brand__role">{profile.roles[0]}</span>
          </span>
        </a>

        <nav className="nav__desktop" aria-label="Primary">
          <ul className="nav__list">
            {LINKS.map((link) => (
              <li key={link.id}>
                <a
                  className={`nav__link${active === link.id ? " is-active" : ""}`}
                  href={`#${link.id}`}
                  aria-current={active === link.id ? "true" : undefined}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav__actions">
          <a className="btn btn--primary btn--sm nav__cta" href="#contact">
            Hire me
            <Icon name="arrow" size={16} />
          </a>
          <button
            type="button"
            className="nav__toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close navigation" : "Open navigation"}
            onClick={() => setOpen((value) => !value)}
          >
            <Icon name={open ? "close" : "menu"} size={22} />
          </button>
        </div>
      </div>

      <div id="mobile-menu" className={`mobile-menu${open ? " is-open" : ""}`}>
        <nav aria-label="Mobile">
          <ul className="mobile-menu__list">
            {LINKS.map((link, index) => (
              <li key={link.id} style={{ "--i": index }}>
                <a
                  className={`mobile-menu__link${active === link.id ? " is-active" : ""}`}
                  href={`#${link.id}`}
                  onClick={() => setOpen(false)}
                >
                  <span className="mobile-menu__index">0{index + 1}</span>
                  {link.label}
                  <Icon name="arrow" size={18} />
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a className="btn btn--primary mobile-menu__cta" href="#contact" onClick={() => setOpen(false)}>
          Let&apos;s work together
        </a>
      </div>

      {open && (
        <button
          type="button"
          className="menu-scrim"
          aria-label="Close navigation"
          tabIndex={-1}
          onClick={() => setOpen(false)}
        />
      )}
    </header>
  );
}
