import { motion } from 'framer-motion';
import soapSpiceLogo from '@assets/soapspice-logo.webp';
import { Photo, SceneShell, imagePath } from './shotKit';

export function Scene10Finale() {
  return (
    <SceneShell background="#fff8e9" color="#143c3b" className="scene-finale">
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 48%,#fffdf7 0,#fff8e9 59%,#f2ddae 100%)' }} />
      <Photo
        src="christmas-ribbon-step-cure-rack.jpeg"
        alt="Different cut faces of cured red, green, and ivory soap bars"
        style={{ left: '6%', top: '8%', width: '88%', height: '44%', borderRadius: '2.5vmin' }}
        delay={0}
      />
      <Photo
        src="christmas-ribbon-swirl-cover.jpeg"
        alt="Close view of the red and green ribbon swirl on the finished soap bars"
        position="center"
        style={{ left: '9%', top: '15%', width: '82%', height: '38%', border: '.6vmin solid #fff8e9', borderRadius: '2vmin', zIndex: 4, boxShadow: '0 2vmin 5vmin rgba(20,60,59,.28)' }}
        delay={1.35}
      />
      <motion.div style={{ position: 'absolute', top: '56%', left: '7%', right: '7%', zIndex: 10, textAlign: 'center' }} initial={{ y: 18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 1.75, duration: 0.45 }}>
        <div className="micro-label" style={{ color: '#087d7d', marginBottom: '1vmin' }}>A different swirl in every cut</div>
        <h1 className="display" style={{ fontSize: '7.8vmin', lineHeight: 0.94, margin: 0, color: '#143c3b' }}>CHRISTMAS<br /><span style={{ color: '#a82537' }}>RIBBON SWIRL.</span></h1>
      </motion.div>
      <motion.div style={{ position: 'absolute', top: '70%', left: '12%', right: '12%', textAlign: 'center', zIndex: 10, font: '700 2.25vmin/1.4 var(--font-mono)', color: '#35605e' }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.6 }}>
        UNSCENTED · 500 G OILS · 4–6 WEEK CURE
      </motion.div>
      <motion.div style={{ position: 'absolute', left: '7%', width: '86%', top: '76%', height: '16vh', zIndex: 12, display: 'grid', placeItems: 'center' }} initial={{ opacity: 0, scale: 0.88, y: 14 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ delay: 3.25, duration: 0.55 }}>
        <img src={soapSpiceLogo} alt="SoapSpice" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
      </motion.div>
      <motion.div style={{ position: 'absolute', bottom: '5%', left: '7%', right: '7%', textAlign: 'center', zIndex: 12, font: '600 2.3vmin var(--font-body)', color: '#143c3b' }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.8 }}>Illustrative design · actual pattern varies.</motion.div>
      <motion.div
        aria-hidden="true"
        style={{ position: 'absolute', zIndex: 13, right: '-18%', bottom: '4%', width: '58vmin', height: '25vmin', border: '.9vmin solid #a82537', borderTopColor: 'transparent', borderRightColor: 'transparent', borderRadius: '50%', transform: 'rotate(19deg)', pointerEvents: 'none' }}
        initial={{ x: 110, rotate: 70, opacity: 0 }}
        animate={{ x: 0, rotate: 19, opacity: 0.9 }}
        transition={{ delay: 4.45, duration: 0.95 }}
      />
      <motion.div style={{ position: 'absolute', inset: 0, zIndex: 20, pointerEvents: 'none', backgroundImage: `url(${imagePath('christmas-ribbon-swirl-cover.jpeg')})`, backgroundSize: 'cover', backgroundPosition: 'center', clipPath: 'circle(0% at 50% 45%)' }} animate={{ clipPath: ['circle(0% at 50% 45%)', 'circle(7% at 50% 45%)'] }} transition={{ duration: 0.45, delay: 5.52 }} />
    </SceneShell>
  );
}
