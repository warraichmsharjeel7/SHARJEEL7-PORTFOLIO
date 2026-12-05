import { profile } from "../data/profile";
import Icon from "./Icon";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">01 — About me</p>
          <h2 className="section-title">
            Building things for the <span className="text-gradient">web</span>
          </h2>
        </Reveal>

        <div className="about">
          <Reveal className="about__card card" delay={80}>
            <p className="about__bio">{profile.bio}</p>
            <p className="about__bio about__bio--muted">{profile.bioExtra}</p>

            <blockquote className="about__quote">
              <Icon name="sparkle" size={16} />
              <span>{profile.quote}</span>
            </blockquote>

            <a className="about__link" href="#contact">
              Let&apos;s build something together
              <Icon name="arrow" size={18} />
            </a>
          </Reveal>

          <Reveal className="about__side" delay={160}>
            <ul className="about__roles">
              {profile.rolesList.map((role) => (
                <li key={role.label} className="about__role">
                  <span className="about__role-icon">
                    <Icon name={role.icon} size={18} />
                  </span>
                  {role.label}
                </li>
              ))}
            </ul>

            <div className="about__meta">
              <span>
                <Icon name="pin" size={16} />
                {profile.location}
              </span>
              <span>
                <Icon name="mail" size={16} />
                {profile.email}
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
