import { useEffect, useRef, useState } from 'react';
import './InteractiveBg.css';

const TARGET_COUNT = 8;
const SHAPES = ['nested-squares', 'diamond-cross', 'hex-ring', 'tri-orbit', 'mini-grid', 'orbit-ring'];
const COLORS = [
  'var(--ctp-mauve)',
  'var(--ctp-blue)',
  'var(--ctp-teal)',
  'var(--ctp-lavender)',
  'var(--ctp-sapphire)',
  'var(--ctp-peach)',
  'var(--ctp-red)',
];

let nextUid = 1;
let nextBurstId = 1;

function randomBody(vw, vh, isPopSpawn = false) {
  const size = 56 + Math.floor(Math.random() * 48); // 56–103px
  const shape = SHAPES[Math.floor(Math.random() * SHAPES.length)];
  const color = COLORS[Math.floor(Math.random() * COLORS.length)];

  // Spawn anywhere inside the visible viewport with comfortable margin
  const pad = 40;
  const px = pad + Math.random() * Math.max(120, vw - size - pad * 2);
  const py = pad + Math.random() * Math.max(120, vh - size - pad * 2);

  return {
    uid: nextUid++,
    shape,
    color,
    size,
    px,
    py,
    vx: (Math.random() - 0.5) * 0.35,
    vy: (Math.random() - 0.5) * 0.35,
    baseDriftX: (Math.random() - 0.5) * 0.22,
    baseDriftY: (Math.random() - 0.5) * 0.22,
    angle: Math.random() * 360,
    spin: (Math.random() > 0.5 ? 1 : -1) * (0.08 + Math.random() * 0.14),
    spinBoost: 0,
    dragging: false,
    popSpawn: isPopSpawn,
  };
}

function getExitBurst(b, vw, vh) {
  const cx = b.px + b.size / 2;
  const cy = b.py + b.size / 2;

  let x = Math.max(0, Math.min(vw, cx));
  let y = Math.max(0, Math.min(vh, cy));
  let angle = 0; // degrees pointing inward from the blast edge

  if (b.px + b.size < 0) {
    x = 0;
    angle = 0; // blasts right (inward)
  } else if (b.px > vw) {
    x = vw;
    angle = 180; // blasts left (inward)
  } else if (b.py + b.size < 0) {
    y = 0;
    angle = 90; // blasts down (inward)
  } else if (b.py > vh) {
    y = vh;
    angle = -90; // blasts up (inward)
  }

  return {
    id: nextBurstId++,
    x,
    y,
    angle,
    color: b.color,
  };
}

function ShapeSvg({ shape }) {
  switch (shape) {
    case 'nested-squares':
      return (
        <svg viewBox="0 0 100 100" className="bg-shape-svg">
          <rect x="8" y="8" width="84" height="84" rx="6" />
          <rect x="22" y="22" width="56" height="56" rx="4" transform="rotate(22 50 50)" />
          <rect x="35" y="35" width="30" height="30" rx="3" transform="rotate(45 50 50)" />
        </svg>
      );
    case 'diamond-cross':
      return (
        <svg viewBox="0 0 100 100" className="bg-shape-svg">
          <polygon points="50,6 94,50 50,94 6,50" />
          <polygon points="50,24 76,50 50,76 24,50" />
          <line x1="50" y1="16" x2="50" y2="84" />
          <line x1="16" y1="50" x2="84" y2="50" />
        </svg>
      );
    case 'hex-ring':
      return (
        <svg viewBox="0 0 100 100" className="bg-shape-svg">
          <polygon points="50,6 88,28 88,72 50,94 12,72 12,28" />
          <polygon points="50,24 72,37 72,63 50,76 28,63 28,37" transform="rotate(15 50 50)" />
          <circle cx="50" cy="50" r="4" fill="currentColor" stroke="none" />
        </svg>
      );
    case 'tri-orbit':
      return (
        <svg viewBox="0 0 100 100" className="bg-shape-svg">
          <polygon points="50,8 90,82 10,82" />
          <polygon points="50,26 74,72 26,72" transform="rotate(180 50 56)" />
        </svg>
      );
    case 'mini-grid':
      return (
        <svg viewBox="0 0 100 100" className="bg-shape-svg">
          <rect x="14" y="14" width="30" height="30" rx="4" />
          <rect x="56" y="14" width="30" height="30" rx="4" />
          <rect x="14" y="56" width="30" height="30" rx="4" />
          <rect x="56" y="56" width="30" height="30" rx="4" />
        </svg>
      );
    case 'orbit-ring':
    default:
      return (
        <svg viewBox="0 0 100 100" className="bg-shape-svg">
          <circle cx="50" cy="50" r="40" strokeDasharray="8 6" />
          <circle cx="50" cy="50" r="22" />
          <circle cx="50" cy="10" r="4.5" fill="currentColor" stroke="none" />
          <circle cx="50" cy="90" r="3.5" fill="currentColor" stroke="none" />
        </svg>
      );
  }
}

export default function InteractiveBg() {
  const [bodies, setBodies] = useState(() => {
    const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
    const vh = typeof window !== 'undefined' ? window.innerHeight : 800;
    return Array.from({ length: TARGET_COUNT }, () => randomBody(vw, vh, false));
  });
  const [bursts, setBursts] = useState([]);

  const bodiesRef = useRef(bodies);
  bodiesRef.current = bodies;
  const elRefs = useRef(new Map());
  const dragRef = useRef({ uid: null, offsetX: 0, offsetY: 0, lastX: 0, lastY: 0, vx: 0, vy: 0 });

  useEffect(() => {
    let raf;

    const tick = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const newBursts = [];
      const kept = [];

      for (const b of bodiesRef.current) {
        if (!b.dragging) {
          b.vx = b.vx * 0.975 + b.baseDriftX * 0.025;
          b.vy = b.vy * 0.975 + b.baseDriftY * 0.025;
          b.px += b.vx;
          b.py += b.vy;

          b.spinBoost *= 0.97;
          b.angle = (b.angle + b.spin + b.spinBoost) % 360;
        }

        const outOfView =
          b.px + b.size < 0 ||
          b.px > vw ||
          b.py + b.size < 0 ||
          b.py > vh;

        if (outOfView && !b.dragging) {
          newBursts.push(getExitBurst(b, vw, vh));
        } else {
          kept.push(b);
          const el = elRefs.current.get(b.uid);
          if (el) {
            el.style.transform = `translate3d(${b.px}px, ${b.py}px, 0) rotate(${b.angle}deg)`;
          }
        }
      }

      if (kept.length < TARGET_COUNT) {
        const deficit = TARGET_COUNT - kept.length;
        for (let i = 0; i < deficit; i++) {
          kept.push(randomBody(vw, vh, true));
        }
        setBodies(kept);
      }

      if (newBursts.length > 0) {
        setBursts((prev) => [...prev, ...newBursts]);
        const ids = new Set(newBursts.map((nb) => nb.id));
        setTimeout(() => {
          setBursts((prev) => prev.filter((item) => !ids.has(item.id)));
        }, 680);
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);

    const onPointerDown = (e) => {
      if (e.button !== 0) return;
      if (
        e.target.closest(
          'a, button, input, .project-row, .skill-pill, .modal-panel, .hero-left, .hero-right, header, nav'
        )
      ) {
        return;
      }

      const cx = e.clientX;
      const cy = e.clientY;
      const list = bodiesRef.current;

      for (let i = list.length - 1; i >= 0; i--) {
        const b = list[i];
        if (cx >= b.px - 16 && cx <= b.px + b.size + 16 && cy >= b.py - 16 && cy <= b.py + b.size + 16) {
          e.preventDefault();
          b.dragging = true;
          dragRef.current = {
            uid: b.uid,
            offsetX: cx - b.px,
            offsetY: cy - b.py,
            lastX: cx,
            lastY: cy,
            vx: 0,
            vy: 0,
          };
          document.body.style.cursor = 'grabbing';
          break;
        }
      }
    };

    const onPointerMove = (e) => {
      const d = dragRef.current;
      if (d.uid === null) return;
      const b = bodiesRef.current.find((item) => item.uid === d.uid);
      if (!b) return;

      const dx = e.clientX - d.lastX;
      const dy = e.clientY - d.lastY;
      d.vx = d.vx * 0.45 + dx * 0.8;
      d.vy = d.vy * 0.45 + dy * 0.8;
      d.lastX = e.clientX;
      d.lastY = e.clientY;

      b.px = e.clientX - d.offsetX;
      b.py = e.clientY - d.offsetY;

      const el = elRefs.current.get(b.uid);
      if (el) {
        el.style.transform = `translate3d(${b.px}px, ${b.py}px, 0) rotate(${b.angle}deg)`;
      }
    };

    const onPointerUp = () => {
      const d = dragRef.current;
      if (d.uid !== null) {
        const b = bodiesRef.current.find((item) => item.uid === d.uid);
        if (b) {
          b.dragging = false;
          b.vx = Math.max(-32, Math.min(32, d.vx));
          b.vy = Math.max(-32, Math.min(32, d.vy));
          b.spinBoost = (d.vx - d.vy) * 0.16;
        }
        dragRef.current.uid = null;
        document.body.style.cursor = '';
      }
    };

    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
    window.addEventListener('blur', onPointerUp);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      window.removeEventListener('blur', onPointerUp);
      document.body.style.cursor = '';
    };
  }, []);

  return (
    <div className="interactive-bg" aria-hidden="true">
      <div className="bg-square-grid" />

      {bodies.map((b) => (
        <div
          key={b.uid}
          ref={(el) => {
            if (el) elRefs.current.set(b.uid, el);
            else elRefs.current.delete(b.uid);
          }}
          className={`bg-cluster ${b.popSpawn ? 'is-pop-spawn' : ''}`}
          style={{
            width: b.size,
            height: b.size,
            color: b.color,
            transform: `translate3d(${b.px}px, ${b.py}px, 0) rotate(${b.angle}deg)`,
          }}
        >
          <ShapeSvg shape={b.shape} />
        </div>
      ))}

      {/* Natural, subtle edge light + directional flare when a shape exits view */}
      {bursts.map((burst) => (
        <div
          key={burst.id}
          className="smash-ko-burst"
          style={{
            left: `${burst.x}px`,
            top: `${burst.y}px`,
            '--burst-angle': `${burst.angle}deg`,
            '--burst-color': burst.color,
          }}
        >
          <span className="smash-aura" />
          <span className="smash-streak" />
          <span className="smash-core" />
        </div>
      ))}
    </div>
  );
}
