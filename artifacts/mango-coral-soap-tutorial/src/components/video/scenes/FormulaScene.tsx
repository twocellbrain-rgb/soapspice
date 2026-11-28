import { motion, animate, useMotionValue, useTransform } from 'framer-motion';
import { useEffect } from 'react';
import { Chip, Kicker, Words, sceneMotion, EASE } from '../ui';

const OILS = [
  { name: 'Olive oil', g: 225, pct: 45, color: '#C9B24A' },
  { name: 'Palm oil (regular)', g: 150, pct: 30, color: '#F26B24' },
  { name: 'Coconut oil 76°', g: 100, pct: 20, color: '#F6EBD2' },
  { name: 'Castor oil', g: 25, pct: 5, color: '#EE6A5E' },
];

function Count({ to, delay, decimals = 0 }: { to: number; delay: number; decimals?: number }) {
  const v = useMotionValue(0);
  const t = useTransform(v, (x) => x.toFixed(decimals));
  useEffect(() => { const c = animate(v, to, { delay, duration: 1.4, ease: 'easeOut' }); return () => c.stop(); }, [v, to, delay]);
  return <motion.span>{t}</motion.span>;
}

export function FormulaScene() {
  return (
    <motion.div {...sceneMotion} style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '2.6vh', padding: '0 4.5vh' }}>
      <Kicker>The formula · 5% superfat</Kicker>
      <Words text="Weigh every gram." size="5.2vh" delay={0.2} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.6vh', marginTop: '1vh' }}>
        {OILS.map((o, i) => (
          <motion.div key={o.name} initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.7 + i * 0.35, duration: 0.6, ease: EASE }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontSize: '2.2vh', fontWeight: 700 }}>
              <span>{o.name}</span>
              <span className="fm" style={{ fontSize: '2.6vh' }}><Count to={o.g} delay={0.8 + i * 0.35} /> g</span>
            </div>
            <div style={{ height: '2.4vh', borderRadius: '1.2vh', background: 'rgba(20,60,59,.08)', overflow: 'hidden', marginTop: '0.6vh' }}>
              <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: o.pct / 45 }} transition={{ delay: 0.9 + i * 0.35, duration: 1.3, ease: [0.3, 1.3, 0.5, 1] }}
                style={{ height: '100%', width: '100%', transformOrigin: 'left', background: o.color, borderRadius: '1.2vh', border: '0.2vh solid rgba(20,60,59,.15)' }} />
            </div>
            <div className="fm" style={{ fontSize: '1.6vh', opacity: 0.6, marginTop: '0.3vh' }}>{o.pct}% of oils</div>
          </motion.div>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.4vh', marginTop: '1vh' }}>
        {[
          { l: 'NaOH', v: 69.52, c: 'var(--teal)', d: 2.6 },
          { l: 'Distilled water', v: 160.63, c: 'var(--link)', d: 3.0 },
        ].map((b) => (
          <motion.div key={b.l} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: b.d, type: 'spring', stiffness: 200, damping: 16 }}
            style={{ background: b.c, color: 'var(--paper)', borderRadius: '2.4vh', padding: '1.8vh 2vh' }}>
            <div style={{ fontSize: '1.8vh', opacity: 0.85, fontWeight: 600 }}>{b.l}</div>
            <div className="fm" style={{ fontSize: '3.6vh', fontWeight: 700 }}><Count to={b.v} delay={b.d + 0.1} decimals={2} /> g</div>
          </motion.div>
        ))}
      </div>
      <div style={{ display: 'flex', gap: '1vh', flexWrap: 'wrap' }}>
        <Chip delay={4.2} tone="coral">⅛ tsp coral mica</Chip>
        <Chip delay={4.4} tone="mango">⅛ tsp mango mica</Chip>
      </div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 5.4 }} style={{ fontSize: '1.9vh', fontWeight: 600, color: 'var(--link)' }}>
        Changed an oil or batch size? Recalculate everything.
      </motion.div>
    </motion.div>
  );
}
