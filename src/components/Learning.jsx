import { profile } from "../data/profile";
import Icon from "./Icon";
import Reveal from "./Reveal";

export default function Learning() {
  return (
    <section id="learning" className="section section--tight">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">04 — Currently learning</p>
          <h2 className="section-title">
            Where I&apos;m <span className="text-gradient">heading next</span>
          </h2>
          <p className="section-sub">
            The skills I&apos;m actively building so I can ship faster, safer and more
            scalable web applications.
          </p>
        </Reveal>

        <div className="learning">
          {profile.learning.map((item, index) => (
            <Reveal key={item.title} className="learning__card card" delay={index * 55}>
              <span className="learning__icon" aria-hidden="true">
                <Icon name={item.icon} size={20} />
              </span>
              <h3 className="learning__title">{item.title}</h3>
              <p className="learning__stack">{item.stack}</p>
              <p className="learning__desc">{item.description}</p>
              <span className="learning__shine" aria-hidden="true" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
