import React, { useEffect, useRef } from 'react';

const VERTEX = 'attribute vec2 p; void main() { gl_Position = vec4(p, 0., 1.); }';

// A slow blue mesh gradient, printed as halftone dots. Dots swell where light falls,
// and the cursor is a light. uQuiet keeps the area behind the copy free of dots.
const FRAGMENT = `
precision highp float;
uniform vec2 uSize, uPointer;
uniform float uTime, uRatio, uGlow;
uniform vec4 uQuiet;
uniform vec3 uDeep, uMain, uBright, uDot;

float flow(vec2 q, float t) {
  q += .35 * vec2(sin(q.y * 2.3 + t), cos(q.x * 1.9 - t * .8));
  q += .22 * vec2(sin(q.y * 4.1 - t * 1.2), cos(q.x * 3.7 + t));
  return .5 + .25 * (sin(q.x * 2.1 + t * .6) + cos(q.y * 2.6 - t * .5));
}

void main() {
  vec2 px = vec2(gl_FragCoord.x, uSize.y - gl_FragCoord.y);
  float scale = max(uSize.x, uSize.y);
  float t = uTime * .12;

  float wave = flow(px / scale * 2.2, t);
  vec3 colour = mix(uDeep, uMain, smoothstep(.05, .62, wave));
  colour = mix(colour, uBright, smoothstep(.62, 1.05, wave) * .7);

  float pitch = 15. * uRatio;
  mat2 turn = mat2(.866, .5, -.5, .866);
  vec2 cell = (floor(turn * px / pitch) + .5) * pitch;
  vec2 centre = cell * turn;

  vec2 fromCopy = (centre / uSize - uQuiet.xy) / uQuiet.zw;
  float open = smoothstep(.75, 1.35, length(fromCopy));
  float light = smoothstep(.42, 1., flow(centre / scale * 2.2 + .4, t)) * open;
  vec2 d = (centre - uPointer) / (190. * uRatio);
  light += exp(-dot(d, d)) * uGlow * mix(.35, .8, open);

  float radius = pitch * .46 * sqrt(clamp(light, 0., 1.));
  float dotMask = smoothstep(.75, -.75, length(px - centre) - radius) * step(.6, radius);
  colour = mix(colour, uDot, dotMask * .42);

  float grain = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  gl_FragColor = vec4(colour + (grain - .5) * .028, 1.);
}`;

const toRgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.trim().slice(i, i + 2), 16) / 255);

/** Decorative WebGL background. The parent's CSS gradient shows if WebGL is unavailable. */
const HalftoneField = ({ quiet = [0.5, 0.5, 0.4, 0.5] }) => {
  const canvasRef = useRef(null);
  const quietKey = quiet.join();

  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' });
    if (!gl) {
      canvas.hidden = true;
      return undefined;
    }

    const program = gl.createProgram();
    [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]].forEach(([type, source]) => {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    });
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      canvas.hidden = true;
      return undefined;
    }
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(gl.getAttribLocation(program, 'p'));
    gl.vertexAttribPointer(gl.getAttribLocation(program, 'p'), 2, gl.FLOAT, false, 0, 0);

    const uniform = (name) => gl.getUniformLocation(program, name);
    const css = getComputedStyle(document.documentElement);
    const colours = { uDeep: '--royal', uMain: '--cobalt', uBright: '--electric', uDot: '--sky' };
    Object.entries(colours).forEach(([name, token]) => {
      gl.uniform3fv(uniform(name), toRgb(css.getPropertyValue(token)));
    });
    gl.uniform4fv(uniform('uQuiet'), quietKey.split(',').map(Number));
    const u = {
      size: uniform('uSize'),
      pointer: uniform('uPointer'),
      time: uniform('uTime'),
      ratio: uniform('uRatio'),
      glow: uniform('uGlow'),
    };

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pointer = { x: 0, y: 0, glow: 0, targetX: 0, targetY: 0, targetGlow: 0 };
    let ratio = 1;
    let frame = 0;

    const draw = (now) => {
      pointer.x += (pointer.targetX - pointer.x) * 0.09;
      pointer.y += (pointer.targetY - pointer.y) * 0.09;
      pointer.glow += (pointer.targetGlow - pointer.glow) * 0.06;
      gl.uniform2f(u.pointer, pointer.x * ratio, pointer.y * ratio);
      gl.uniform1f(u.glow, pointer.glow);
      gl.uniform1f(u.time, still ? 8 : 8 + now / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const loop = (now) => {
      draw(now);
      frame = requestAnimationFrame(loop);
    };

    const resize = new ResizeObserver(() => {
      ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(canvas.clientWidth * ratio);
      canvas.height = Math.round(canvas.clientHeight * ratio);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(u.size, canvas.width, canvas.height);
      gl.uniform1f(u.ratio, ratio);
      draw(0);
    });
    resize.observe(canvas);

    // Only animate while on screen.
    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting && !still) frame = requestAnimationFrame(loop);
    });
    visibility.observe(canvas);

    const onMove = (e) => {
      if (e.pointerType !== 'mouse') return;
      const box = canvas.getBoundingClientRect();
      pointer.targetX = e.clientX - box.left;
      pointer.targetY = e.clientY - box.top;
      if (pointer.glow < 0.02) {
        pointer.x = pointer.targetX;
        pointer.y = pointer.targetY;
      }
      pointer.targetGlow = 1;
    };
    const onLeave = () => {
      pointer.targetGlow = 0;
    };
    const host = canvas.parentElement;
    if (!still) {
      host.addEventListener('pointermove', onMove);
      host.addEventListener('pointerleave', onLeave);
    }

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      visibility.disconnect();
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
      gl.deleteProgram(program);
    };
  }, [quietKey]);

  return <canvas ref={canvasRef} className="halftone-field" aria-hidden="true" />;
};

export default HalftoneField;
