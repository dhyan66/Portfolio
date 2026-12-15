import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";

// A deliberately quiet background: sparse, softly twinkling stars and an
// occasional meteor. With prefers-reduced-motion, stars are static and there
// are no meteors.

const MAX_STARS = 90;
const PIXELS_PER_STAR = 22000;
const METEOR_COUNT = 2;

const makeStars = () => {
  const count = Math.min(
    MAX_STARS,
    Math.floor((window.innerWidth * window.innerHeight) / PIXELS_PER_STAR)
  );
  return Array.from({ length: count }, (_, id) => ({
    id,
    size: Math.random() * 1.5 + 1,
    x: Math.random() * 100,
    y: Math.random() * 100,
    opacity: Math.random() * 0.4 + 0.35,
    animationDuration: Math.random() * 4 + 5,
  }));
};

const makeMeteors = () =>
  Array.from({ length: METEOR_COUNT }, (_, id) => ({
    id,
    size: Math.random() * 1 + 1,
    x: Math.random() * 80 + 20,
    y: Math.random() * 20,
    // Long cycle; the streak itself only takes the first ~12% (see @keyframes meteor)
    delay: Math.random() * 12 + id * 8,
    animationDuration: Math.random() * 10 + 20,
  }));

export const StarBackground = () => {
  const reduceMotion = usePrefersReducedMotion();
  const [stars, setStars] = useState([]);
  const [meteors, setMeteors] = useState([]);

  useEffect(() => {
    setStars(makeStars());
    setMeteors(makeMeteors());

    // Only regenerate on real width changes: mobile browsers fire resize
    // whenever the address bar shows/hides, which made the stars jump.
    let lastWidth = window.innerWidth;
    let timer;
    const handleResize = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (window.innerWidth !== lastWidth) {
          lastWidth = window.innerWidth;
          setStars(makeStars());
        }
      }, 200);
    };

    window.addEventListener("resize", handleResize);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 overflow-hidden pointer-events-none z-0"
      aria-hidden="true"
    >
      {stars.map((star) => (
        <div
          key={star.id}
          className={reduceMotion ? "star" : "star animate-pulse-subtle"}
          style={{
            width: star.size + "px",
            height: star.size + "px",
            left: star.x + "%",
            top: star.y + "%",
            opacity: star.opacity,
            animationDuration: star.animationDuration + "s",
          }}
        />
      ))}

      {!reduceMotion &&
        meteors.map((meteor) => (
          <div
            key={meteor.id}
            className="meteor animate-meteor"
            style={{
              width: meteor.size * 50 + "px",
              height: meteor.size + "px",
              left: meteor.x + "%",
              top: meteor.y + "%",
              animationDelay: meteor.delay + "s",
              animationDuration: meteor.animationDuration + "s",
            }}
          />
        ))}
    </div>
  );
};
