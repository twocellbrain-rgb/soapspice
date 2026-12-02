import { motion } from 'framer-motion';
import { Photo, SceneShell, imagePath } from './shotKit';

export function Scene08Sweep() {
  return (
    <SceneShell background="#fff8e9" color="#143c3b" className="scene-sweep">
      <Photo
        src="christmas-ribbon-step-slow-sweep.jpeg"
        alt="One broad spatula sweep through red, green, and ivory soap batter"
        fullBleed
        camera="push"
        position="center"
        delay={0}
      />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(17,13,12,.48),transparent 34%,transparent 65%,rgba(17,13,12,.48))', zIndex: 2 }} />
      <motion.div style={{ position: 'absolute', top: '8%', left: '7%', zIndex: 7 }} initial={{ opacity: 0, clipPath: 'inset(0 100% 0 0)' }} animate={{ opacity: 1, clipPath: 'inset(0 0% 0 0)' }} transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}>
        <div className="micro-label" style={{ color: '#ffc83d', marginBottom: '1.4vmin' }}>The signature move</div>
        <h1 className="display" style={{ fontSize: '8.5vmin', lineHeight: 0.9, color: '#fff8e9', margin: 0 }}>ONE BROAD<br /><span style={{ color: '#ffc83d' }}>SWEEP.</span></h1>
      </motion.div>
      <motion.div style={{ position: 'absolute', left: '7%', right: '7%', bottom: '9%', zIndex: 8, color: '#fff8e9', display: 'flex', justifyContent: 'space-between', alignItems: 'end' }} initial={{ y: 18, opacity: 0, clipPath: 'inset(100% 0 0 0)' }} animate={{ y: 0, opacity: 1, clipPath: 'inset(0% 0 0 0)' }} transition={{ delay: 1.9, duration: 0.42, ease: [0.22, 1, 0.36, 1] }}>
        <span className="body-copy" style={{ fontSize: '4vmin', lineHeight: 1.05 }}>Then stop.<br /><span style={{ color: '#ffc83d' }}>Keep the ribbons.</span><br /><small style={{ display: 'inline-block', marginTop: '1.5vmin', fontSize: '2.6vmin' }}>Repeated stirring can muddy colors.</small></span>
        <span className="mono" style={{ fontSize: '2.3vmin', textAlign: 'right' }}>RED<br />IVORY<br />EVERGREEN</span>
      </motion.div>
      <motion.div style={{ position: 'absolute', right: '7%', top: '50%', zIndex: 9, background: '#a82537', color: '#fff8e9', borderRadius: '50%', width: '15vmin', height: '15vmin', display: 'grid', placeItems: 'center', font: '700 2.1vmin/1.1 var(--font-mono)', textAlign: 'center', transform: 'rotate(9deg)' }} initial={{ scale: 0, rotate: -30 }} animate={{ scale: [1.12, 0.94, 1], rotate: 9 }} transition={{ delay: 3.1, duration: 0.5, type: 'spring', stiffness: 270, damping: 17 }}>NO<br />OVERMIX</motion.div>
      <motion.div style={{ position: 'absolute', inset: 0, zIndex: 20, pointerEvents: 'none', backgroundImage: `url(${imagePath('christmas-ribbon-step-slow-sweep.jpeg')})`, backgroundSize: 'cover', backgroundPosition: 'center', clipPath: 'circle(0% at 52% 53%)' }} animate={{ clipPath: ['circle(0% at 52% 53%)', 'circle(18% at 52% 53%)', 'circle(18% at 52% 53%)'] }} transition={{ duration: 0.65, delay: 5.25 }} />
    </SceneShell>
  );
}
