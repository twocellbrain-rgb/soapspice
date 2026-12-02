import { motion } from 'framer-motion';
import { Eyebrow, Photo, SceneShell } from './shotKit';

const portions = [
  { label: '½ PLAIN', x: '36%', y: '58%', color: '#143c3b', bg: '#fff8e9', delay: 0.7 },
  { label: '¼ RED', x: '9%', y: '34%', color: '#fff8e9', bg: '#a82537', delay: 1.3 },
  { label: '¼ GREEN', x: '57%', y: '29%', color: '#fff8e9', bg: '#23583e', delay: 1.9 },
];

export function Scene06Divide() {
  return (
    <SceneShell background="#fff8e9" color="#143c3b" className="scene-divide">
      <Photo
        src="christmas-ribbon-step-divide-color.jpeg"
        alt="One ivory and two colored soap batter pitchers divided into portions"
        fullBleed
        camera="pull"
        position="center"
        delay={0}
      />
      <div style={{ position: 'absolute', inset: 0, zIndex: 2, background: 'linear-gradient(180deg,rgba(17,13,12,.6),rgba(17,13,12,.04) 37%,rgba(17,13,12,.08) 63%,rgba(17,13,12,.64) 100%)' }} />
      <motion.div style={{ position: 'absolute', top: '6%', left: '7%', right: '7%', zIndex: 10, color: '#fff8e9', background: 'rgba(17,13,12,.42)', padding: '1.5vmin 2vmin' }} initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }} animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }} transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}>
        <Eyebrow style={{ color: '#ffc83d', marginBottom: '1.2vmin' }}>Keep half natural</Eyebrow>
        <h1 className="display" style={{ fontSize: '9vmin', lineHeight: 0.92, margin: 0, color: '#fff8e9' }}>DIVIDE,<br />THEN COLOR.</h1>
      </motion.div>
      {portions.map((portion) => (
        <motion.div
          key={portion.label}
          className="pill"
          style={{ position: 'absolute', left: portion.x, top: portion.y, background: portion.bg, color: portion.color, zIndex: 11, fontSize: '3.2vmin', padding: '1.8vmin 2.4vmin', boxShadow: '0 1vmin 2vmin rgba(20,60,59,.18)' }}
          initial={{ opacity: 0, scale: 0.65, rotate: -8 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ delay: portion.delay, duration: 0.42, type: 'spring', stiffness: 230 }}
        >
          {portion.label}
        </motion.div>
      ))}
      <motion.div style={{ position: 'absolute', left: '7%', right: '7%', bottom: '7%', display: 'grid', gap: '1.5vmin', zIndex: 12, color: '#fff8e9', background: 'rgba(17,13,12,.78)', padding: '2vmin 2.8vmin', borderLeft: '.7vmin solid #ffc83d' }} initial={{ y: 12, opacity: 0, clipPath: 'inset(100% 0 0 0)' }} animate={{ y: 0, opacity: 1, clipPath: 'inset(0% 0 0 0)' }} transition={{ delay: 2.45, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
        <span className="mono" style={{ fontSize: '4vmin', fontWeight: 700, color: '#ffc83d' }}>½ PLAIN + ¼ RED + ¼ GREEN</span>
        <span className="body-copy" style={{ fontSize: '2.8vmin', lineHeight: 1.2 }}>Disperse mica smoothly in reserved olive oil.</span>
      </motion.div>
    </SceneShell>
  );
}
