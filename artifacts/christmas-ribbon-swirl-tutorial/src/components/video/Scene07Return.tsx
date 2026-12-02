import { motion } from 'framer-motion';
import { Photo, SceneShell, Tag } from './shotKit';

export function Scene07Return() {
  return (
    <SceneShell background="#143c3b" color="#fff8e9" className="scene-return">
      <motion.div style={{ position: 'absolute', top: '7%', left: '7%', right: '7%', zIndex: 12 }} initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }} animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }} transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}>
        <div className="micro-label" style={{ color: '#ffc83d', marginBottom: '1.6vmin' }}>Color placement matters</div>
        <h1 className="display" style={{ fontSize: '8.5vmin', lineHeight: 0.91, margin: 0 }}>RETURN TO<br />THE POT.</h1>
      </motion.div>
      <Photo
        src="christmas-ribbon-step-return-colors.jpeg"
        alt="Red and green soap batter poured into opposite sides of an ivory base"
        fullBleed
        camera="push"
        position="center"
        delay={0}
      />
      <div style={{ position: 'absolute', inset: 0, zIndex: 2, background: 'linear-gradient(180deg,rgba(17,13,12,.54),rgba(17,13,12,.05) 42%,rgba(17,13,12,.08) 63%,rgba(17,13,12,.58) 100%)' }} />
      <motion.div style={{ position: 'absolute', left: '7%', top: '33%', zIndex: 13 }} initial={{ x: -14, opacity: 0, scale: 0.82 }} animate={{ x: 0, opacity: 1, scale: [1.08, 0.96, 1] }} transition={{ delay: 0.9, duration: 0.45, type: 'spring', stiffness: 280, damping: 18 }}>
        <Tag background="#a82537" color="#fff8e9">RED · ONE SIDE</Tag>
      </motion.div>
      <motion.div style={{ position: 'absolute', right: '7%', top: '45%', zIndex: 13 }} initial={{ x: 14, opacity: 0, scale: 0.82 }} animate={{ x: 0, opacity: 1, scale: [1.08, 0.96, 1] }} transition={{ delay: 1.5, duration: 0.45, type: 'spring', stiffness: 280, damping: 18 }}>
        <Tag background="#23583e" color="#fff8e9">GREEN · OTHER</Tag>
      </motion.div>
      <motion.div style={{ position: 'absolute', left: '7%', right: '7%', top: '82%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 12 }} initial={{ opacity: 0, y: 14, clipPath: 'inset(100% 0 0 0)' }} animate={{ opacity: 1, y: 0, clipPath: 'inset(0% 0 0 0)' }} transition={{ delay: 2.15, duration: 0.42, ease: [0.22, 1, 0.36, 1] }}>
        <span className="body-copy" style={{ fontSize: '3.5vmin' }}>Keep the colors distinct.</span>
        <span className="mono" style={{ color: '#ffc83d', fontSize: '2.2vmin', border: '.2vmin solid #ffc83d', borderRadius: '50%', width: '12vmin', height: '12vmin', display: 'grid', placeItems: 'center', textAlign: 'center', transform: 'rotate(9deg)' }}>NO<br />SPLASH</span>
      </motion.div>
    </SceneShell>
  );
}
