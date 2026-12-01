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
      <div style={{ position: 'absolute', inset: '0', background: 'radial-gradient(ellipse at 50% 80%, rgba(8,125,125,.12), transparent 52%)' }} />
      <motion.div style={{ position: 'absolute', top: '7%', left: '7%', right: '7%', zIndex: 10 }} initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
        <Eyebrow style={{ color: '#087d7d', marginBottom: '1.2vmin' }}>Keep half natural</Eyebrow>
        <h1 className="display" style={{ fontSize: '9vmin', lineHeight: 0.92, margin: 0 }}>DIVIDE,<br />THEN COLOR.</h1>
      </motion.div>
      <Photo
        src="christmas-ribbon-step-divide-color.jpeg"
        alt="One ivory and two colored soap batter pitchers divided into portions"
        position="center"
        style={{ left: '6%', top: '29%', width: '88%', height: '47%', border: '.5vmin solid #143c3b', borderRadius: '2vmin' }}
        delay={0.14}
      />
      {portions.map((portion) => (
        <motion.div
          key={portion.label}
          className="pill"
          style={{ position: 'absolute', left: portion.x, top: portion.y, background: portion.bg, color: portion.color, zIndex: 11, fontSize: '3vmin', padding: '1.8vmin 2.4vmin', boxShadow: '0 1vmin 2vmin rgba(20,60,59,.18)' }}
          initial={{ opacity: 0, scale: 0.65, rotate: -8 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ delay: portion.delay, duration: 0.42, type: 'spring', stiffness: 230 }}
        >
          {portion.label}
        </motion.div>
      ))}
      <motion.div style={{ position: 'absolute', top: '79%', left: '7%', right: '7%', display: 'flex', alignItems: 'center', gap: '2vmin' }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.45 }}>
        <span className="mono" style={{ fontSize: '4vmin', fontWeight: 700, color: '#a82537' }}>½ + ¼ + ¼</span>
        <div style={{ height: '.4vmin', flex: 1, background: '#ffc83d' }} />
        <span className="mono" style={{ fontSize: '4vmin', fontWeight: 700 }}>= 1</span>
      </motion.div>
      <motion.div style={{ position: 'absolute', left: '7%', bottom: '7%', right: '7%', font: '600 2.6vmin/1.2 var(--font-body)', color: '#35605e' }} initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 3.1 }}>
        Disperse mica smoothly in reserved olive oil.
      </motion.div>
    </SceneShell>
  );
}
