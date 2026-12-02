import { motion } from 'framer-motion';
import { Photo, SceneShell, imagePath } from './shotKit';

export function Scene08Sweep() {
  return (
    <SceneShell background="#fff8e9" color="#143c3b" className="scene-sweep">
      <Photo
        src="christmas-ribbon-step-slow-sweep.jpeg"
        alt="One broad spatula sweep through red, green, and ivory soap batter"
        position="center"
        style={{ inset: 0, border: 'none', borderRadius: 0, boxShadow: 'none' }}
        delay={0}
      />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(20,60,59,.55),transparent 34%,transparent 65%,rgba(20,60,59,.68))', zIndex: 2 }} />
      <motion.div style={{ position: 'absolute', top: '8%', left: '7%', zIndex: 7 }} initial={{ x: -22, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>
        <div className="micro-label" style={{ color: '#ffc83d', marginBottom: '1.4vmin' }}>The signature move</div>
        <h1 className="display" style={{ fontSize: '8.5vmin', lineHeight: 0.9, color: '#fff8e9', margin: 0 }}>ONE BROAD<br /><span style={{ color: '#ffc83d' }}>SWEEP.</span></h1>
      </motion.div>
      <svg viewBox="0 0 720 450" style={{ position: 'absolute', inset: '22% 3% 20%', width: '94%', height: '58%', zIndex: 8, overflow: 'visible', pointerEvents: 'none' }} aria-hidden="true">
        <motion.path d="M95 330 C165 220 265 260 300 165 C340 70 435 150 465 202 C520 290 570 190 660 118" fill="none" stroke="#ffc83d" strokeWidth="9" strokeLinecap="round" strokeDasharray="940" initial={{ strokeDashoffset: 940, opacity: 0 }} animate={{ strokeDashoffset: 0, opacity: 1 }} transition={{ delay: 0.75, duration: 1.55 }} />
        <motion.path d="M140 90 C240 180 330 95 470 125" fill="none" stroke="#f26b24" strokeWidth="6" strokeLinecap="round" strokeDasharray="430" initial={{ strokeDashoffset: 430, opacity: 0 }} animate={{ strokeDashoffset: [430, 0, 0], opacity: [0, 0.9, 0.9] }} transition={{ delay: 2.45, duration: 0.75 }} />
      </svg>
      <motion.div style={{ position: 'absolute', left: '7%', right: '7%', bottom: '9%', zIndex: 8, color: '#fff8e9', display: 'flex', justifyContent: 'space-between', alignItems: 'end' }} initial={{ y: 18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 1.9 }}>
        <span className="body-copy" style={{ fontSize: '4vmin', lineHeight: 1.05 }}>Then stop.<br /><span style={{ color: '#ffc83d' }}>Keep the ribbons.</span></span>
        <span className="mono" style={{ fontSize: '2.3vmin', textAlign: 'right' }}>RED<br />IVORY<br />EVERGREEN</span>
      </motion.div>
      <motion.div style={{ position: 'absolute', right: '7%', top: '50%', zIndex: 9, background: '#a82537', color: '#fff8e9', borderRadius: '50%', width: '15vmin', height: '15vmin', display: 'grid', placeItems: 'center', font: '700 2.1vmin/1.1 var(--font-mono)', textAlign: 'center', transform: 'rotate(9deg)' }} initial={{ scale: 0, rotate: -30 }} animate={{ scale: 1, rotate: 9 }} transition={{ delay: 3.1, type: 'spring', stiffness: 240 }}>NO<br />OVERMIX</motion.div>
      <motion.div style={{ position: 'absolute', inset: 0, zIndex: 20, pointerEvents: 'none', backgroundImage: `url(${imagePath('christmas-ribbon-step-slow-sweep.jpeg')})`, backgroundSize: 'cover', backgroundPosition: 'center', clipPath: 'circle(0% at 52% 53%)' }} animate={{ clipPath: ['circle(0% at 52% 53%)', 'circle(18% at 52% 53%)', 'circle(18% at 52% 53%)'] }} transition={{ duration: 0.65, delay: 5.25 }} />
    </SceneShell>
  );
}
