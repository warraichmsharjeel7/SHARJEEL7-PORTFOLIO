import { useRef, useState } from "react";
import { profile } from "../data/profile";
import { prefersReducedMotion, useTypewriter } from "../hooks/useMotion";
import Icon from "./Icon";
import Mountains from "./Mountains";

export default function Hero() {
  const typed = useTypewriter(profile.roles);
  const tiltRef = useRef(null);
  const [photoFailed, setPhotoFailed] = useState(false);
  const hasPhoto = Boolean(profile.photo) && !photoFailed;

  const handleMove = (event) => {
    const el = tiltRef.current;
    if (!el || prefersReducedMotion()) return;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty("--ry", `${(x * 10).toFixed(2)}deg`);
    el.style.setProperty("--rx", `${(-y * 8).toFixed(2)}deg`);
  };

  const handleLeave = () => {
    const el = tiltRef.current;
    if (!el) return;
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--rx", "0deg");
  };

  return (
    <section id="home" className="hero">
      <div className="hero__glow" aria-hidden="true" />

      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="hero__badge">
            <span className="hero__badge-dot" aria-hidden="true" />
            {profile.status}
          </p>

          <h1 className="hero__name">{profile.name}</h1>

          <p className="hero__typed">
            <span className="hero__typed-text">{typed}</span>
            <span className="hero__caret" aria-hidden="true" />
          </p>

          <p className="hero__tagline">{profile.tagline}</p>

          <p className="hero__desc">{profile.bio}</p>

          <div className="hero__actions">
            <a className="btn btn--primary" href="#projects">
              View my work
              <Icon name="arrow" size={18} />
            </a>
            {profile.cv ? (
              <a className="btn btn--ghost" href={profile.cv} target="_blank" rel="noreferrer">
                <Icon name="download" size={18} />
                Download CV
              </a>
            ) : (
              <a className="btn btn--ghost" href="#contact">
                <Icon name="mail" size={18} />
                Get in touch
              </a>
            )}
          </div>

          <ul className="hero__socials">
            {profile.socials.map((social) => (
              <li key={social.label}>
                <a
                  className="social-pill"
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                >
                  <Icon name={social.icon} size={16} />
                  {social.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="hero__visual">
          <div className="hero__orbit" aria-hidden="true" />

          <div
            ref={tiltRef}
            className="portrait"
            onMouseMove={handleMove}
            onMouseLeave={handleLeave}
          >
            <div className="portrait__frame">
              {hasPhoto ? (
                <img
                  className="portrait__img"
                  src={profile.photo}
                  alt={`${profile.name} — ${profile.role}`}
                  loading="eager"
                  onError={() => setPhotoFailed(true)}
                />
              ) : (
                <div className="portrait__fallback" aria-hidden="true">
                  {profile.initials}
                </div>
              )}
              <span className="portrait__scan" aria-hidden="true" />
            </div>

            <span className="portrait__tag portrait__tag--top">
              <Icon name="sparkle" size={14} />
              Open to work
            </span>
            <span className="portrait__tag portrait__tag--bottom">
              <Icon name="pin" size={14} />
              {profile.location}
            </span>
          </div>

          <span className="float-chip float-chip--a" aria-hidden="true">
            <b>{"</>"}</b> React
          </span>
          <span className="float-chip float-chip--b" aria-hidden="true">
            <b>{"{ }"}</b> JavaScript
          </span>
        </div>
      </div>

      <Mountains id="hero" className="hero__mountains" />
      <a className="hero__scroll" href="#about" aria-label="Scroll to about section">
        <span className="hero__scroll-line" aria-hidden="true" />
        scroll
      </a>
    </section>
  );
}
