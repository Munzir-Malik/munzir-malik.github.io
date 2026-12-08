// src/components/SkillBar.jsx
import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { useInViewOnce } from '../hooks/useInViewOnce.js';

const DURATION_MS = 1200;

function useAnimatedCount(target, active) {
  const [value, setValue] = useState(0);
  const reduceMotion = useReducedMotion();
  const frameRef = useRef(null);

  useEffect(() => {
    if (!active) return undefined;

    if (reduceMotion) {
      setValue(target);
      return undefined;
    }

    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / DURATION_MS, 1);
      setValue(Math.round(progress * target));
      if (progress < 1) frameRef.current = requestAnimationFrame(tick);
    };
    frameRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameRef.current);
  }, [active, target, reduceMotion]);

  return value;
}

export default function SkillBar({ skill }) {
  const [ref, inView] = useInViewOnce({ threshold: 0.5 });
  const value = useAnimatedCount(skill.percent, inView);

  return (
    <div className="skill-bar" ref={ref}>
      <div className="skill-bar-head">
        <span className="skill-bar-name" dir="ltr">{skill.name}</span>
        <span className="skill-bar-percent">{value}%</span>
      </div>
      <div className="skill-bar-track" role="progressbar" aria-valuenow={skill.percent} aria-valuemin={0} aria-valuemax={100} aria-label={skill.name}>
        <div className="skill-bar-fill" style={{ width: inView ? `${skill.percent}%` : '0%' }} />
      </div>
    </div>
  );
}
