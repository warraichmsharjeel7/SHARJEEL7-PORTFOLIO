import { profile } from "../data/profile";
import Icon from "./Icon";
import Reveal from "./Reveal";

export default function Stats() {
  return (
    <section className="section section--tight" aria-labelledby="facts-title">
      <div className="container">
        <Reveal className="numbers card">
          <div className="numbers__head">
            <div>
              <p className="eyebrow">03 — Snapshot</p>
              <h2 id="facts-title" className="section-title section-title--sm">
                Who I am, <span className="text-gradient">quickly</span>
              </h2>
            </div>
            <span className="numbers__badge">
              <span className="numbers__badge-dot" aria-hidden="true" />
              Learning every day
            </span>
          </div>

          <ul className="facts">
            {profile.facts.map((fact) => (
              <li className="fact" key={fact.label}>
                <span className="fact__icon" aria-hidden="true">
                  <Icon name={fact.icon} size={20} />
                </span>
                <span className="fact__value">{fact.value}</span>
                <span className="fact__label">{fact.label}</span>
              </li>
            ))}
          </ul>

          <div className="langs">
            <div className="langs__head">
              <h3 className="langs__title">Most used languages</h3>
              <span className="langs__hint">From my GitHub profile</span>
            </div>

            <div className="langs__bar" role="img" aria-label="Language usage breakdown">
              {profile.languages.map((language) => (
                <span
                  key={language.name}
                  className="langs__segment"
                  style={{ width: `${language.value}%`, background: language.color }}
                />
              ))}
            </div>

            <ul className="langs__legend">
              {profile.languages.map((language) => (
                <li key={language.name}>
                  <span className="langs__dot" style={{ background: language.color }} />
                  {language.name}
                  <b>{language.value}%</b>
                </li>
              ))}
            </ul>

            <p className="langs__note">
              These percentages come from the languages GitHub detects across my
              repositories, so they shift as I ship new projects.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
