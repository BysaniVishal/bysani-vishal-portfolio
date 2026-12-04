import React, { useState } from 'react';

const KEY = 'bv-intro-seen';

const shouldPlay = () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || window.location.hash) return false;
  try {
    if (sessionStorage.getItem(KEY)) return false;
    sessionStorage.setItem(KEY, '1');
  } catch {
    return false; // storage blocked: skip the intro rather than replay it every time
  }
  return true;
};

/** BV monogram curtain, about a second, once per visit. Never blocks input. */
const Loader = () => {
  const [playing, setPlaying] = useState(shouldPlay);
  if (!playing) return null;

  return (
    <div
      className="loader"
      aria-hidden="true"
      onAnimationEnd={(e) => e.target === e.currentTarget && setPlaying(false)}
    >
      <span className="loader-mark">
        <span>B</span>
        <span>V</span>
        <i />
      </span>
    </div>
  );
};

export default Loader;
