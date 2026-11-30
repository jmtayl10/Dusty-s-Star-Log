import { useEffect, useState } from 'react';

// These are vlaues from the previous project.
const TILT = 2; // degrees the background tilts
const MOVE = 15; // pixels the background shifts
const FOLLOW = 30; // pixels the title shifts with the mouse
const EASE = 0.08; // how quickly the layers catch up to the mouse (0-1)

/*
  This is the landing page, with the cool spatial effect image. 
  The mouse position is kept in React state
  and the transforms are computed from it during render.
  Turned off on touch screens and for people who set "reduce motion".
*/
export default function HeroBanner({ onScrollCue }) {
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hasMouse = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (reduceMotion || !hasMouse) return undefined;

    let target = { x: 0, y: 0 }; // where the mouse is (-0.5 to 0.5)
    let frameId;

    function handleMouseMove(event) {
      target = {
        x: event.clientX / window.innerWidth - 0.5,
        y: event.clientY / window.innerHeight - 0.5,
      };
    }

    // Each frame, ease the layers toward the mouse. Returning the previous
    // object when nothing changed tells React it can skip re-rendering.
    function animate() {
      setPos((prev) => {
        const x = prev.x + (target.x - prev.x) * EASE;
        const y = prev.y + (target.y - prev.y) * EASE;
        if (Math.abs(x - prev.x) < 0.0001 && Math.abs(y - prev.y) < 0.0001) return prev;
        return { x, y };
      });
      frameId = requestAnimationFrame(animate);
    }

    window.addEventListener('mousemove', handleMouseMove);
    frameId = requestAnimationFrame(animate);

    // Cleanup when leaving the home page: stop listening and stop the loop.
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(frameId);
    };
  }, []);

  const backgroundMotion = {
    transform: `perspective(1200px) rotateY(${pos.x * TILT}deg) rotateX(${-pos.y * TILT}deg) translate3d(${-pos.x * MOVE}px, ${-pos.y * MOVE}px, 0)`,
  };
  const contentMotion = {
    transform: `translate3d(${pos.x * FOLLOW}px, ${pos.y * FOLLOW}px, 0)`,
  };

  return (
    <header className="hero">
      <div className="hero-bg" style={backgroundMotion} aria-hidden="true"></div>
      <div className="hero-content" style={contentMotion}>
        <img src="CSS/img/mainTitle3.gif" alt="Animated gif of the title: Dusty's Star Log" className="title-gif" />
        <p className="hero-hint">Hover over a star on the right to choose a page.</p>
        <a href="#about" className="scroll-cue" onClick={onScrollCue}>
          Scroll down to learn more <span aria-hidden="true">&darr;</span>
        </a>
      </div>
    </header>
  );
}
