import { useMemo } from "react";

/** Seeded so the sky looks the same on every load. */
function seededRandom(seed) {
  let value = seed;
  return () => {
    value = (value * 1664525 + 1013904223) % 4294967296;
    return value / 4294967296;
  };
}

/** Fixed animated night sky: aurora glows, a slow gradient mesh, stars and meteors. */
export default function Backdrop() {
  const stars = useMemo(() => {
    const random = seededRandom(2026);

    return Array.from({ length: 90 }, () => {
      const size = random();
      const top = random();

      return {
        left: `${(random() * 100).toFixed(2)}%`,
        top: `${(top * 100).toFixed(2)}%`,
        size: size > 0.82 ? 3 : size > 0.55 ? 2 : 1.4,
        delay: `${(random() * 7).toFixed(2)}s`,
        duration: `${(3.5 + size * 4).toFixed(2)}s`,
        opacity: 0.25 + top * 0.55,
      };
    });
  }, []);

  const meteors = [
    { top: "12%", left: "-10%", delay: "1.5s", duration: "11s" },
    { top: "38%", left: "18%", delay: "6s", duration: "14s" },
    { top: "6%", left: "46%", delay: "9.5s", duration: "16s" },
  ];

  return (
    <div className="backdrop" aria-hidden="true">
      <div className="backdrop__gradient" />
      <div className="backdrop__mesh" />
      <div className="backdrop__aurora backdrop__aurora--blue" />
      <div className="backdrop__aurora backdrop__aurora--violet" />
      <div className="backdrop__aurora backdrop__aurora--pink" />
      <div className="backdrop__grid" />
      <div className="backdrop__stars">
        {stars.map((star, i) => (
          <span
            key={i}
            className="star"
            style={{
              left: star.left,
              top: star.top,
              width: star.size,
              height: star.size,
              opacity: star.opacity,
              animationDelay: star.delay,
              animationDuration: star.duration,
            }}
          />
        ))}
      </div>
      {meteors.map((meteor, i) => (
        <span
          key={`meteor-${i}`}
          className="shooting-star"
          style={{
            top: meteor.top,
            left: meteor.left,
            animationDelay: meteor.delay,
            animationDuration: meteor.duration,
          }}
        />
      ))}
      <div className="backdrop__vignette" />
    </div>
  );
}
