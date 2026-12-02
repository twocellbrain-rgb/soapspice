import type { CSSProperties, PropsWithChildren } from 'react';
import { motion } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1] as const;

export function imagePath(name: string) {
  return `${import.meta.env.BASE_URL}images/${name}`;
}

export function SceneShell({
  children,
  background,
  color,
  className = '',
}: PropsWithChildren<{
  background: string;
  color: string;
  className?: string;
}>) {
  return (
    <motion.section
      className={`shot ${className}`}
      style={{ background, color }}
      initial={{ opacity: 0, scale: 1.025 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.985, clipPath: 'inset(6% 4% 6% 4% round 4vmin)' }}
      transition={{ duration: 0.52, ease: EASE }}
    >
      {children}
    </motion.section>
  );
}

export function Photo({
  src,
  alt,
  style,
  position = 'center',
  delay = 0,
  className = '',
}: {
  src: string;
  alt: string;
  style?: CSSProperties;
  position?: string;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={`photo-frame ${className}`}
      data-pos={position}
      style={style}
      initial={{ opacity: 0, scale: 0.94, rotate: -1 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ duration: 0.78, delay, ease: EASE }}
    >
      <img src={imagePath(src)} alt={alt} />
    </motion.div>
  );
}

export function Eyebrow({ children, style }: PropsWithChildren<{ style?: CSSProperties }>) {
  return <div className="micro-label" style={style}>{children}</div>;
}

export function Tag({
  children,
  style,
  background = 'transparent',
  color = 'inherit',
}: PropsWithChildren<{ style?: CSSProperties; background?: string; color?: string }>) {
  return (
    <div className="annotation" style={{ background, color, ...style }}>
      {children}
    </div>
  );
}

export function Annotation({
  x,
  y,
  label,
  side = 'right',
  color = '#a82537',
  delay = 0,
}: {
  x: number;
  y: number;
  label: string;
  side?: 'left' | 'right';
  color?: string;
  delay?: number;
}) {
  const right = side === 'right';
  return (
    <motion.div
      aria-hidden="true"
      style={{ position: 'absolute', inset: 0, zIndex: 14, pointerEvents: 'none' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 1, 0] }}
      transition={{ delay, duration: 1.65, times: [0, 0.12, 0.84, 1], ease: 'easeInOut' }}
    >
      <motion.span
        style={{
          position: 'absolute', left: `${x}%`, top: `${y}%`, width: '2.1vmin', height: '2.1vmin',
          borderRadius: '50%', border: '.45vmin solid #fff8e9', background: color,
          boxShadow: '0 .5vmin 1.5vmin rgba(20,60,59,.35)', transform: 'translate(-50%,-50%)',
        }}
        initial={{ scale: 0 }}
        animate={{ scale: [0, 1.25, 1] }}
        transition={{ delay, duration: .38, ease: EASE }}
      />
      <motion.span
        style={{
          position: 'absolute', left: right ? `${x}%` : `calc(${x}% - 10vmin)`,
          top: `${y}%`, width: '10vmin', height: '.35vmin', background: color,
          transformOrigin: right ? 'left' : 'right',
        }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: delay + .18, duration: .42, ease: EASE }}
      />
      <motion.span
        className="annotation"
        style={{
          position: 'absolute', top: `calc(${y}% - 4.4vmin)`,
          left: right ? `calc(${x}% + 10vmin)` : undefined,
          right: right ? undefined : `calc(100% - ${x}% + 10vmin)`,
          maxWidth: '42vmin', whiteSpace: 'normal', textAlign: 'center',
          color: '#143c3b', background: '#fffdf7', borderColor: color,
          boxShadow: '0 .8vmin 2vmin rgba(20,60,59,.2)',
        }}
        initial={{ opacity: 0, x: right ? -10 : 10, scale: .92 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={{ delay: delay + .3, duration: .35, ease: EASE }}
      >
        {label}
      </motion.span>
    </motion.div>
  );
}

export function Trace({ color = '#f26b24', delay = 0 }: { color?: string; delay?: number }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 720 300"
      style={{ position: 'absolute', inset: '0', width: '100%', height: '100%', pointerEvents: 'none', overflow: 'visible' }}
    >
      <motion.path
        d="M40 220 C180 60 275 250 390 130 S565 70 680 185"
        fill="none"
        stroke={color}
        strokeWidth="6"
        strokeLinecap="round"
        strokeDasharray="900"
        initial={{ strokeDashoffset: 900, opacity: 0 }}
        animate={{ strokeDashoffset: 0, opacity: [0, 1, 1] }}
        transition={{ duration: 1.1, delay, ease: EASE }}
      />
      <motion.circle
        cx="680"
        cy="185"
        r="10"
        fill={color}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: [0, 1.25, 1], opacity: 1 }}
        transition={{ duration: 0.35, delay: delay + 0.95, ease: EASE }}
      />
    </svg>
  );
}

export function SectionRule({ style }: { style?: CSSProperties }) {
  return <div className="hairline" style={style} />;
}
