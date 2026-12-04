import React, { useEffect, useRef, useState } from 'react';

const ASPECT = 1.1919; // printed by scripts/halftone_portrait.py
const UNIT = 30000;
const MARGIN = 0.14; // room around the portrait for scattered dots, as a share of its width
const REACH = 62; // how far the cursor pushes dots, in px

const CANVAS_BOX = {
  left: `${-MARGIN * 100}%`,
  top: `${(-MARGIN / ASPECT) * 100}%`,
  width: `${(1 + 2 * MARGIN) * 100}%`,
  height: `${(1 + (2 * MARGIN) / ASPECT) * 100}%`,
};

const wantsParticles = () =>
  window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches;

/**
 * Bysani's photo as ~6,800 halftone dots (see scripts/halftone_portrait.py).
 * With a mouse the dots are live particles; otherwise it is a static image.
 */
const HalftonePortrait = () => {
  const canvasRef = useRef(null);
  const [live, setLive] = useState(wantsParticles);

  useEffect(() => {
    if (!live) return undefined;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const css = getComputedStyle(document.documentElement);
    const ink = css.getPropertyValue('--ink');
    const abort = new AbortController();
    const pointer = { x: -999, y: -999 };
    let dots = null; // x, y, radius, isWhite, offsetX, offsetY, velocityX, velocityY
    let width = 0;
    let frame = 0;

    const paint = (white) => {
      ctx.beginPath();
      for (let i = 0; i < dots.length; i += 8) {
        if (dots[i + 3] !== white) continue;
        const x = (dots[i] + MARGIN) * width + dots[i + 4];
        const y = (dots[i + 1] + MARGIN) * width + dots[i + 5];
        const r = dots[i + 2] * width;
        ctx.moveTo(x + r, y);
        ctx.arc(x, y, r, 0, 6.2832);
      }
      ctx.fillStyle = white ? '#fff' : ink;
      ctx.fill();
    };

    const step = () => {
      let energy = 0;
      for (let i = 0; i < dots.length; i += 8) {
        const dx = (dots[i] + MARGIN) * width + dots[i + 4] - pointer.x;
        const dy = (dots[i + 1] + MARGIN) * width + dots[i + 5] - pointer.y;
        const distance = Math.hypot(dx, dy);
        if (distance < REACH) {
          const push = ((1 - distance / REACH) * 2.4) / (distance || 1);
          dots[i + 6] += dx * push;
          dots[i + 7] += dy * push;
        }
        dots[i + 6] = (dots[i + 6] - dots[i + 4] * 0.055) * 0.84;
        dots[i + 7] = (dots[i + 7] - dots[i + 5] * 0.055) * 0.84;
        dots[i + 4] += dots[i + 6];
        dots[i + 5] += dots[i + 7];
        energy = Math.max(energy, Math.abs(dots[i + 6]) + Math.abs(dots[i + 7]));
      }
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      paint(0);
      paint(1);
      frame = energy > 0.02 ? requestAnimationFrame(step) : 0; // rest once settled
    };
    const wake = () => {
      if (dots && !frame) frame = requestAnimationFrame(step);
    };

    const resize = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth / (1 + 2 * MARGIN);
      canvas.width = Math.round(canvas.clientWidth * ratio);
      canvas.height = Math.round(canvas.clientHeight * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      wake();
    });
    resize.observe(canvas);

    const onMove = (e) => {
      const box = canvas.getBoundingClientRect();
      pointer.x = e.clientX - box.left;
      pointer.y = e.clientY - box.top;
      const near = pointer.x > -REACH && pointer.y > -REACH && pointer.x < box.width + REACH && pointer.y < box.height + REACH;
      if (near) wake();
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    fetch('/assets/portrait-dots.bin', { signal: abort.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`Portrait data: HTTP ${res.status}`);
        return res.arrayBuffer();
      })
      .then((buffer) => {
        const packed = new Uint16Array(buffer);
        dots = new Float32Array(packed.length * 2);
        for (let i = 0, j = 0; i < packed.length; i += 4, j += 8) {
          dots[j] = packed[i] / UNIT;
          dots[j + 1] = packed[i + 1] / UNIT;
          dots[j + 2] = packed[i + 2] / UNIT;
          dots[j + 3] = packed[i + 3];
          // Start scattered; the springs assemble the face.
          const angle = Math.random() * 6.2832;
          const spread = 30 + Math.random() * 150;
          dots[j + 4] = Math.cos(angle) * spread;
          dots[j + 5] = Math.sin(angle) * spread;
        }
        wake();
      })
      .catch((error) => {
        if (error.name !== 'AbortError') setLive(false);
      });

    return () => {
      abort.abort();
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener('pointermove', onMove);
    };
  }, [live]);

  return (
    <div
      className="portrait"
      role="img"
      aria-label="Halftone portrait of Bysani Vishal, smiling, in a white collared shirt"
      style={{ aspectRatio: `1 / ${ASPECT}` }}
    >
      {live ? (
        <canvas ref={canvasRef} style={CANVAS_BOX} />
      ) : (
        <img src="/assets/portrait.webp" alt="" width="720" height="858" />
      )}
    </div>
  );
};

export default HalftonePortrait;
