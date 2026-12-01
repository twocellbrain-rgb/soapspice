import { motion } from 'framer-motion';
import { Eyebrow, SceneShell } from './shotKit';

const OILS = [
  ['225 g', 'OLIVE'],
  ['150 g', 'PALM'],
  ['100 g', 'COCONUT'],
  ['25 g', 'CASTOR'],
];

export function Scene03Formula() {
  return (
    <SceneShell background="#fffdf7" color="#143c3b" className="scene-formula">
      <motion.div style={{ position: 'absolute', top: '6%', left: '7%', right: '7%' }} initial={{ y: 18, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
        <Eyebrow style={{ color: '#087d7d' }}>Exact four-oil batch</Eyebrow>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '2vmin', marginTop: '2vmin' }}>
          <span className="display" style={{ fontSize: '25vmin', lineHeight: 0.82, letterSpacing: '-.08em', color: '#a82537' }}>500</span>
          <span className="mono" style={{ fontSize: '5vmin', fontWeight: 700 }}>g<br />OILS</span>
        </div>
      </motion.div>
      <div style={{ position: 'absolute', top: '36%', left: '8%', right: '8%' }}>
        {OILS.map(([amount, name], index) => (
          <motion.div
            key={name}
            style={{ display: 'flex', alignItems: 'baseline', gap: '5vmin', borderBottom: '1px solid rgba(20,60,59,.2)', padding: '1.4vmin 0' }}
            initial={{ x: -40, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.55 + index * 0.34, duration: 0.38 }}
          >
            <span className="mono" style={{ width: '25vmin', fontSize: '4.1vmin', fontWeight: 700, color: '#087d7d' }}>{amount}</span>
            <span className="body-copy" style={{ fontSize: '4vmin', letterSpacing: '.08em' }}>{name} OIL</span>
            <div style={{ flex: 1, borderTop: '1px solid rgba(20,60,59,.25)', alignSelf: 'center' }} />
          </motion.div>
        ))}
      </div>
      <motion.div style={{ position: 'absolute', left: '7%', right: '7%', top: '64%', display: 'flex', gap: '2vmin' }} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 2.25, duration: 0.45 }}>
        <div style={{ flex: 1, background: '#143c3b', color: '#fff8e9', padding: '2.3vmin 2.2vmin', borderRadius: '2vmin' }}>
          <div className="mono" style={{ color: '#ffc83d', fontSize: '2.15vmin' }}>SUPERFAT</div>
          <div className="display" style={{ fontSize: '7vmin', lineHeight: 1 }}>5%</div>
        </div>
        <div style={{ flex: 1.35, background: '#f26b24', color: '#fffdf7', padding: '2.3vmin 2.2vmin', borderRadius: '2vmin' }}>
          <div className="mono" style={{ fontSize: '2.15vmin' }}>NaOH*</div>
          <div className="display" style={{ fontSize: '6.2vmin', lineHeight: 1 }}>69.52 g</div>
        </div>
      </motion.div>
      <motion.div style={{ position: 'absolute', left: '8%', right: '8%', top: '77%', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.8 }}>
        <span className="mono" style={{ fontSize: '2.7vmin', color: '#087d7d' }}>DISTILLED WATER</span>
        <span className="display" style={{ fontSize: '5.5vmin' }}>160.63 g</span>
      </motion.div>
      <motion.div style={{ position: 'absolute', left: '8%', right: '8%', bottom: '7%', font: '500 2.05vmin/1.35 var(--font-body)', color: '#35605e' }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.4 }}>
        *Exact blend only. Confirm in calculator; NaOH assumes 100% purity. Do not substitute oils.
      </motion.div>
      <motion.div style={{ position: 'absolute', left: '6%', top: '31%', width: '88%', borderTop: '.35vmin solid #ffc83d' }} initial={{ scaleX: 0, transformOrigin: 'left' }} animate={{ scaleX: 1 }} transition={{ delay: 1.7, duration: 0.5 }} />
    </SceneShell>
  );
}
