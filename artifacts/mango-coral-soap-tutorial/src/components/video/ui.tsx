import { motion, type MotionProps } from 'framer-motion';
import type { ReactNode } from 'react';

export const IMG = (n: string) => `${import.meta.env.BASE_URL}images/${n}`;
export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export interface Note { x: number; y: number; label: string; side?: 'left' | 'right'; up?: boolean; color?: string; delay: number; duration?: number }

export function Annotation({ x, y, label, side = 'right', up = false, color = 'var(--orange)', delay, duration = 2.45 }: Note) {
  const dir = side === 'right' ? 1 : -1;
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 1, 0] }}
      transition={{ delay, duration, times: [0, 0.1, 0.82, 1], ease: 'easeInOut' }}
      style={{ position: 'absolute', inset: 0, zIndex: 5, pointerEvents: 'none' }}
    >
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: [0, 1.6, 1], opacity: 1 }}
        transition={{ delay, duration: 0.6, ease: EASE }}
        style={{ position: 'absolute', left: `${x}%`, top: `${y}%`, translate: '-50% -50%', width: '1.8vh', height: '1.8vh', borderRadius: '50%', background: color, border: '0.35vh solid var(--paper)', boxShadow: '0 0.4vh 1.2vh rgba(20,60,59,.35)' }}
      />
      <motion.div
        initial={{ scale: 0.6, opacity: 0.8 }}
        animate={{ scale: [0.6, 2.6], opacity: [0.7, 0] }}
        transition={{ delay: delay + 0.2, duration: 1.6, repeat: Infinity, repeatDelay: 0.4, ease: 'easeOut' }}
        style={{ position: 'absolute', left: `${x}%`, top: `${y}%`, translate: '-50% -50%', width: '2.8vh', height: '2.8vh', borderRadius: '50%', border: `0.25vh solid ${color}` }}
      />
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: delay + 0.25, duration: 0.5, ease: EASE }}
        style={{ position: 'absolute', top: `calc(${y}% - 0.15vh)`, left: side === 'right' ? `${x}%` : `calc(${x}% - 6vh)`, width: '6vh', height: '0.3vh', background: 'var(--paper)', transformOrigin: side === 'right' ? 'left' : 'right', boxShadow: '0 0 0.6vh rgba(20,60,59,.4)' }}
      />
      {up && (
        <motion.div initial={{ scaleY: 0 }} animate={{ scaleY: 1 }} transition={{ delay: delay + 0.1, duration: 0.3 }}
          style={{ position: 'absolute', left: `calc(${x}% - 0.15vh)`, top: `calc(${y}% - 5vh)`, width: '0.3vh', height: '5vh', background: 'var(--paper)', transformOrigin: 'bottom' }} />
      )}
      <motion.div
        initial={{ opacity: 0, x: dir * -12, scale: 0.9 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={{ delay: delay + 0.45, duration: 0.45, ease: EASE }}
        style={{
          position: 'absolute', top: `calc(${y}% - ${up ? '7.1vh' : '2.1vh'})`, whiteSpace: 'normal',
          left: side === 'right' ? `calc(${x}% + 6vh)` : undefined,
          right: side === 'left' ? `calc(100% - ${x}% + 6vh)` : undefined,
          maxWidth: side === 'right' ? `calc(100% - ${x}% - 7vh)` : `calc(${x}% - 7vh)`,
          boxSizing: 'border-box',
          background: 'var(--paper)', color: 'var(--teal)', padding: '0.9vh 1.6vh', borderRadius: '2vh',
          fontWeight: 700, fontSize: '1.95vh', borderLeft: side === 'right' ? `0.7vh solid ${color}` : undefined,
          borderRight: side === 'left' ? `0.7vh solid ${color}` : undefined, boxShadow: '0 0.8vh 2vh rgba(20,60,59,.18)',
        } as React.CSSProperties}
      >{label}</motion.div>
    </motion.div>
  );
}

export function Kicker({ children, delay = 0, color = 'var(--orange)' }: { children: ReactNode; delay?: number; color?: string }) {
  return (
    <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay, duration: 0.6, ease: EASE }}
      className="fm" style={{ fontSize: '1.7vh', letterSpacing: '0.35em', textTransform: 'uppercase', color, fontWeight: 700 }}>
      {children}
    </motion.div>
  );
}

export function Words({ text, delay = 0, size = '5vh', italic = false, color = 'var(--teal)', stagger = 0.08 }: { text: string; delay?: number; size?: string; italic?: boolean; color?: string; stagger?: number }) {
  return (
    <div className="fd" style={{ fontSize: size, lineHeight: 1.02, fontWeight: 700, fontStyle: italic ? 'italic' : 'normal', color, letterSpacing: '-0.02em' }}>
      {text.split(' ').map((w, i) => (
        <span key={i} style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'bottom', paddingBottom: '0.08em', marginRight: '0.22em' }}>
          <motion.span style={{ display: 'inline-block' }} initial={{ y: '110%', rotate: 6 }} animate={{ y: 0, rotate: 0 }}
            transition={{ delay: delay + i * stagger, duration: 0.7, ease: EASE }}>{w}</motion.span>
        </span>
      ))}
    </div>
  );
}

export function Chip({ children, delay, tone = 'teal' }: { children: ReactNode; delay: number; tone?: 'teal' | 'coral' | 'mango' | 'orange' }) {
  const bg = { teal: 'var(--teal)', coral: 'var(--coral)', mango: 'var(--mango)', orange: 'var(--orange)' }[tone];
  const fg = tone === 'mango' ? 'var(--teal)' : 'var(--paper)';
  return (
    <motion.div initial={{ opacity: 0, y: 20, scale: 0.85 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay, type: 'spring', stiffness: 220, damping: 18 }}
      style={{ background: bg, color: fg, padding: '1vh 1.8vh', borderRadius: '1.4vh', fontSize: '1.9vh', fontWeight: 700, whiteSpace: 'nowrap' }}>
      {children}
    </motion.div>
  );
}

export const sceneMotion = {
  initial: { opacity: 0, clipPath: 'circle(0% at 50% 50%)' },
  animate: { opacity: 1, clipPath: 'circle(150% at 50% 50%)', transition: { duration: 0.9, ease: EASE } },
  exit: { opacity: 0, y: -40, scale: 0.97, transition: { duration: 0.5, ease: EASE } },
} as unknown as MotionProps;

export function ImageWindow({ src, size = '48vh', delay = 0.15, children, radius = '4vh' }: { src: string; size?: string; delay?: number; children?: ReactNode; radius?: string }) {
  return (
    <motion.div initial={{ opacity: 0, y: 40, rotate: -2 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ delay, duration: 0.9, ease: EASE }}
      style={{ position: 'relative', width: size, height: size }}>
      <div style={{ position: 'absolute', inset: 0, borderRadius: radius, overflow: 'hidden', boxShadow: '0 2.4vh 5vh rgba(20,60,59,.22)', border: '0.6vh solid var(--paper)' }}>
        <motion.img src={src} alt="" initial={{ scale: 1.18 }} animate={{ scale: 1.02 }} transition={{ duration: 7.5, ease: 'easeOut' }}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
      </div>
      {children}
    </motion.div>
  );
}
