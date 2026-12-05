import { profile } from "../data/profile";
import Reveal from "./Reveal";

function Ticker() {
  const items = [...profile.skills, ...profile.skills];

  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker__track">
        {items.map((skill, index) => (
          <span className="ticker__item" key={`${skill.name}-${index}`}>
            <span className="ticker__dot" style={{ background: skill.color }} />
            {skill.name}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="section section--tight">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">02 — Tech stack</p>
          <h2 className="section-title">
            Tools I <span className="text-gradient">work with</span>
          </h2>
          <p className="section-sub">
            A practical toolkit for building everything from a landing page to a full
            stack application.
          </p>
        </Reveal>

        <div className="skills">
          {profile.skills.map((skill, index) => (
            <Reveal
              key={skill.name}
              className="skill"
              delay={index * 45}
              style={{ "--skill": skill.color }}
            >
              <span className="skill__mark">{skill.mark}</span>
              <span className="skill__name">{skill.name}</span>
              <span className="skill__shine" aria-hidden="true" />
            </Reveal>
          ))}
        </div>
      </div>

      <Ticker />
    </section>
  );
}
