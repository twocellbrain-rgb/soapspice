import { motion } from 'framer-motion';
import { Eyebrow, Photo, SceneShell } from './shotKit';

const OILS = [
  ['225 g', 'OLIVE'],
  ['150 g', 'PALM'],
  ['100 g', 'COCONUT'],
  ['25 g', 'CASTOR'],
];

export function Scene03Formula() {
  return (
    <SceneShell background="#143c3b" color="#fff8e9" className="scene-formula">
      <Photo
        src="christmas-ribbon-swirl-cover.jpeg"
        alt="Finished ribbon swirl soap bars behind the measured batch recipe"
        fullBleed
        camera="push"
        delay={0}
      />
      <div style={{ position: 'absolute', inset: 0, zIndex: 2, background: 'linear-gradient(180deg,rgba(14,12,11,.42),rgba(14,12,11,.12) 54%,rgba(14,12,11,.48))' }} />
      <motion.div style={{ position: 'absolute', top: '5%', left: '7%', right: '7%', zIndex: 10 }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.35 }}>
        <Eyebrow style={{ color: '#ffc83d' }}>Exact four-oil batch</Eyebrow>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '2vmin', marginTop: '1vmin' }}>
          <motion.span className="display" style={{ fontSize: '15vmin', lineHeight: 0.86, letterSpacing: '-.08em', color: '#ffc83d', transformOrigin: 'left center' }} initial={{ scale: 0.72, opacity: 0 }} animate={{ scale: [1.08, 0.97, 1], opacity: 1 }} transition={{ delay: 0.18, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>500</motion.span>
          <motion.span className="mono" style={{ fontSize: '4.2vmin', fontWeight: 700 }} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.35, duration: 0.38 }}>g TOTAL OILS</motion.span>
        </div>
      </motion.div>
      <div style={{ position: 'absolute', top: '24%', left: '8%', right: '8%', zIndex: 10, background: 'rgba(14,12,11,.68)', borderTop: '.35vmin solid #ffc83d', borderBottom: '.35vmin solid rgba(255,248,233,.3)', padding: '1vmin 3vmin' }}>
        {OILS.map(([amount, name], index) => (
          <motion.div
            key={name}
            style={{ display: 'flex', alignItems: 'baseline', gap: '5vmin', borderBottom: '1px solid rgba(255,248,233,.23)', padding: '1.05vmin 0' }}
            initial={{ x: -18, opacity: 0, clipPath: 'inset(0 100% 0 0)' }}
            animate={{ x: 0, opacity: 1, clipPath: 'inset(0 0% 0 0)' }}
            transition={{ delay: 0.55 + index * 0.34, duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="mono" style={{ width: '24vmin', fontSize: '3.5vmin', fontWeight: 700, color: '#ffc83d' }}>{amount}</span>
            <span className="body-copy" style={{ fontSize: '3.5vmin', letterSpacing: '.08em' }}>{name} OIL</span>
          </motion.div>
        ))}
      </div>
      <motion.div style={{ position: 'absolute', left: '7%', right: '7%', top: '53%', display: 'flex', gap: '2vmin', zIndex: 10 }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.25, duration: 0.28 }}>
        <motion.div style={{ flex: 1, background: 'rgba(14,12,11,.82)', color: '#fff8e9', padding: '2vmin', border: '.2vmin solid rgba(255,248,233,.35)', borderRadius: '1.5vmin', transformOrigin: 'bottom left' }} initial={{ opacity: 0, scale: 0.86, y: 12 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ delay: 2.28, duration: 0.42, type: 'spring', stiffness: 280, damping: 19 }}>
          <div className="mono" style={{ color: '#ffc83d', fontSize: '2.7vmin' }}>SUPERFAT</div>
          <motion.div className="display" style={{ fontSize: '7vmin', lineHeight: 1 }} initial={{ scale: 0.85 }} animate={{ scale: [1.1, 0.96, 1] }} transition={{ delay: 2.5, duration: 0.42 }}>5%</motion.div>
        </motion.div>
        <motion.div style={{ flex: 1.35, background: 'rgba(168,37,55,.94)', color: '#fff8e9', padding: '2vmin', border: '.2vmin solid rgba(255,248,233,.35)', borderRadius: '1.5vmin', transformOrigin: 'bottom right' }} initial={{ opacity: 0, scale: 0.86, y: 12 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ delay: 2.5, duration: 0.42, type: 'spring', stiffness: 280, damping: 19 }}>
          <div className="mono" style={{ color: '#ffc83d', fontSize: '2.7vmin' }}>NaOH*</div>
          <motion.div className="display" style={{ fontSize: '6.2vmin', lineHeight: 1 }} initial={{ scale: 0.85 }} animate={{ scale: [1.1, 0.96, 1] }} transition={{ delay: 2.72, duration: 0.42 }}>69.52 g</motion.div>
        </motion.div>
      </motion.div>
      <motion.div style={{ position: 'absolute', left: '8%', right: '8%', top: '68%', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', zIndex: 10, borderBottom: '1px solid rgba(255,248,233,.35)', paddingBottom: '1.5vmin' }} initial={{ opacity: 0, clipPath: 'inset(0 100% 0 0)' }} animate={{ opacity: 1, clipPath: 'inset(0 0% 0 0)' }} transition={{ delay: 2.8, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
        <span className="mono" style={{ fontSize: '2.8vmin', color: '#ffc83d' }}>DISTILLED WATER*</span>
        <span className="display" style={{ fontSize: '5.5vmin' }}>160.63 g</span>
      </motion.div>
      <motion.div style={{ position: 'absolute', left: '8%', right: '8%', bottom: '6%', font: '600 2.65vmin/1.35 var(--font-body)', color: '#fff8e9', zIndex: 10, background: 'rgba(14,12,11,.78)', padding: '1.8vmin 2vmin', borderLeft: '.7vmin solid #ffc83d' }} initial={{ opacity: 0, scale: 0.96, clipPath: 'inset(100% 0 0 0)' }} animate={{ opacity: 1, scale: 1, clipPath: 'inset(0% 0 0 0)' }} transition={{ delay: 3.4, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}>
        *Exact blend only. Confirm in calculator. NaOH assumes 100% purity. Do not substitute oils.
      </motion.div>
    </SceneShell>
  );
}
