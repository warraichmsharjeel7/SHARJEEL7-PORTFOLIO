import { profile } from "../data/profile";
import Icon from "./Icon";
import Mountains from "./Mountains";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <Mountains id="footer" className="footer__mountains" />

      <div className="container footer__inner">
        <p className="footer__note">{profile.footerNote}</p>

        <div className="footer__signoff">
          <span className="footer__script">{profile.footerSignoff}</span>
          <Icon name="sparkle" size={18} />
        </div>

        <div className="footer__row">
          <p className="footer__copy">
            © {year} {profile.name}. Built with React.
          </p>

          <ul className="footer__socials">
            {profile.socials.map((social) => (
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

          <a className="footer__top" href="#home">
            Back to top
            <Icon name="arrow" size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
