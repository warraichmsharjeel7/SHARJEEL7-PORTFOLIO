import { useState } from "react";
import { profile } from "../data/profile";
import Icon from "./Icon";
import Reveal from "./Reveal";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState("");
  const whatsappHref = profile.whatsapp
    ? `https://wa.me/${profile.whatsapp}?text=${encodeURIComponent(
        "Hi! I found your portfolio and would like to talk."
      )}`
    : "";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setStatus(`Copy did not work — my email is ${profile.email}`);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();

    const subject = encodeURIComponent(`Portfolio enquiry from ${name || "a visitor"}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}\n${email}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus("Your email app should open with the message ready to send.");
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">06 — Contact</p>
          <h2 className="section-title">
            Let&apos;s build something <span className="text-gradient">great</span>
          </h2>
          <p className="section-sub">
            Have a project, an internship or just a question? My inbox is always open.
          </p>
        </Reveal>

        <div className="contact">
          <Reveal className="contact__card card" delay={60}>
            <h3 className="contact__title">Start a conversation</h3>
            <p className="contact__text">
              Tell me a little about what you need. WhatsApp is fastest — {profile.whatsappDisplay} — but email works too.
            </p>

            <a className="contact__email" href={`mailto:${profile.email}`}>
              <span className="contact__email-icon">
                <Icon name="mail" size={20} />
              </span>
              <span>
                <small>Email me at</small>
                {profile.email}
              </span>
            </a>

            <div className="contact__actions">
              <button type="button" className="btn btn--ghost btn--sm" onClick={handleCopy}>
                <Icon name={copied ? "check" : "copy"} size={16} />
                {copied ? "Copied!" : "Copy email"}
              </button>
              {whatsappHref && (
                <a className="btn btn--ghost btn--sm" href={whatsappHref} target="_blank" rel="noreferrer">
                  <Icon name="whatsapp" size={16} />
                  WhatsApp
                </a>
              )}
            </div>

            <ul className="contact__socials">
              {profile.socials
                .filter((social) => social.icon !== "mail")
                .map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target={social.href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer"
                      aria-label={social.label}
                    >
                      <Icon name={social.icon} size={18} />
                    </a>
                  </li>
                ))}
            </ul>
          </Reveal>

          <Reveal as="form" className="contact__form card" delay={140} onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="name">Your name</label>
              <input id="name" name="name" type="text" placeholder="Your name" required autoComplete="name" />
            </div>

            <div className="field">
              <label htmlFor="email">Email address</label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                required
                autoComplete="email"
              />
            </div>

            <div className="field">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                rows={5}
                placeholder="Hi! I'd like to talk about…"
                required
              />
            </div>

            <button className="btn btn--primary contact__submit" type="submit">
              Send message
              <Icon name="arrow" size={18} />
            </button>

            <p className="form__status" role="status">
              {status}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
