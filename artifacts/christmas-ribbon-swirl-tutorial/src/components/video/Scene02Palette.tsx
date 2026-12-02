import { motion } from 'framer-motion';
import { Annotation, Eyebrow, Photo, SceneShell, Tag } from './shotKit';

export function Scene02Palette() {
  return (
    <SceneShell background="#143c3b" color="#fff8e9" className="scene-palette">
      <Photo
        src="christmas-ribbon-step-divide-color.jpeg"
        alt="Separate red, green, and ivory soap batter portions in pouring pitchers"
        fullBleed
        camera="pull"
        delay={0}
      />
      <div style={{ position: 'absolute', inset: 0, zIndex: 2, background: 'linear-gradient(180deg,rgba(17,13,12,.56) 0%,rgba(17,13,12,.2) 31%,rgba(17,13,12,.06) 66%,rgba(17,13,12,.48) 100%)' }} />
      <motion.div className="safe-copy" style={{ top: '8%' }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
        <Eyebrow style={{ color: '#ffc83d', marginBottom: '2vmin' }}>The palette is the trick</Eyebrow>
        <motion.h1 className="display" style={{ fontSize: '8.5vmin', lineHeight: 0.91, margin: 0, transformOrigin: 'left top' }} initial={{ opacity: 0, scale: 0.94, clipPath: 'inset(0 100% 0 0)' }} animate={{ opacity: 1, scale: 1, clipPath: 'inset(0 0% 0 0)' }} transition={{ delay: 0.1, duration: 0.62, ease: [0.22, 1, 0.36, 1] }}>THREE COLORS.<br /><span style={{ color: '#ffc83d' }}>ONE BASE.</span></motion.h1>
      </motion.div>
      <Annotation x={23} y={44} label="CRANBERRY MICA" color="#a82537" side="right" delay={0.55} />
      <Annotation x={78} y={52} label="EVERGREEN MICA" color="#23583e" side="left" delay={2.35} />
      <Annotation x={49} y={67} label="NATURAL IVORY" color="#ffc83d" side="right" delay={4.15} />
      <motion.div style={{ position: 'absolute', bottom: '10%', left: '7%', right: '7%', borderTop: '1px solid rgba(255,248,233,.52)', paddingTop: '2.5vmin', font: '600 3vmin/1.2 var(--font-body)', zIndex: 12 }} initial={{ opacity: 0, clipPath: 'inset(0 0 0 100%)' }} animate={{ opacity: 1, clipPath: 'inset(0 0 0 0%)' }} transition={{ delay: 3.5, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
        Soap-safe colorants only. No berries, no pine needles.
      </motion.div>
      <motion.div style={{ position: 'absolute', right: '7%', top: '23%', color: '#ffc83d', font: '700 6vmin var(--font-display)' }} initial={{ rotate: -15, scale: 0 }} animate={{ rotate: 0, scale: [1.12, 0.96, 1] }} transition={{ delay: 0.4, duration: 0.5, type: 'spring', stiffness: 260, damping: 18 }}>01</motion.div>
      <Tag style={{ position: 'absolute', left: '7%', bottom: '4%', fontSize: '2vmin', color: '#ffc83d', zIndex: 12 }}>MICA IN MEASURED OLIVE OIL</Tag>
    </SceneShell>
  );
}
