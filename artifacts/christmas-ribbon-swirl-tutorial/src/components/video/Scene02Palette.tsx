import { motion } from 'framer-motion';
import { Eyebrow, Photo, SceneShell, Tag } from './shotKit';

export function Scene02Palette() {
  return (
    <SceneShell background="#143c3b" color="#fff8e9" className="scene-palette">
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(148deg, #143c3b 0 48%, #087d7d 48% 100%)' }} />
      <motion.div className="safe-copy" style={{ top: '8%' }} initial={{ y: 25, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.5 }}>
        <Eyebrow style={{ color: '#ffc83d', marginBottom: '2vmin' }}>The palette is the trick</Eyebrow>
        <h1 className="display" style={{ fontSize: '8.5vmin', lineHeight: 0.91, margin: 0 }}>THREE COLORS.<br /><span style={{ color: '#ffc83d' }}>ONE BASE.</span></h1>
      </motion.div>
      <Photo
        src="christmas-ribbon-step-divide-color.jpeg"
        alt="Separate red, green, and ivory soap batter portions in pouring pitchers"
        style={{ left: '7%', width: '86%', top: '31%', height: '48%', border: '.5vmin solid #fff8e9', borderRadius: '3vmin' }}
        delay={0.22}
      />
      <motion.div className="pill" style={{ position: 'absolute', top: '34%', left: '9%', zIndex: 12, color: '#fff8e9', background: '#a82537' }} initial={{ x: -24, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.9, duration: 0.35 }}>CRANBERRY MICA</motion.div>
      <motion.div className="pill" style={{ position: 'absolute', top: '42%', right: '9%', zIndex: 12, color: '#fff8e9', background: '#23583e' }} initial={{ x: 24, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 1.6, duration: 0.35 }}>EVERGREEN MICA</motion.div>
      <motion.div className="pill" style={{ position: 'absolute', bottom: '24%', left: '31%', zIndex: 12, color: '#143c3b', background: '#fff8e9' }} initial={{ y: 18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 2.3, duration: 0.35 }}>NATURAL IVORY</motion.div>
      <motion.div style={{ position: 'absolute', bottom: '10%', left: '7%', right: '7%', borderTop: '1px solid rgba(255,248,233,.38)', paddingTop: '2.5vmin', font: '600 3vmin/1.2 var(--font-body)' }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.5 }}>
        Soap-safe colorants only. No berries, no pine needles.
      </motion.div>
      <motion.div style={{ position: 'absolute', right: '7%', top: '23%', color: '#ffc83d', font: '700 6vmin var(--font-display)' }} initial={{ rotate: -15, scale: 0 }} animate={{ rotate: 0, scale: 1 }} transition={{ delay: 0.4, type: 'spring', stiffness: 250 }}>01</motion.div>
      <Tag style={{ position: 'absolute', left: '7%', bottom: '5%', fontSize: '1.65vmin', color: '#ffc83d' }}>MICA IN MEASURED OLIVE OIL</Tag>
    </SceneShell>
  );
}
