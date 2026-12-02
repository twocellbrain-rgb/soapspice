import { motion } from 'framer-motion';
import { Photo, SceneShell, imagePath } from './shotKit';

export function Scene10Finale() {
  return (
    <SceneShell background="#143c3b" color="#fff8e9" className="scene-finale">
      <Photo
        src="christmas-ribbon-finale-bars-portrait.png"
        alt="Three complete cranberry, ivory, and evergreen Christmas ribbon soap bars centered on a warm stone surface"
        fullBleed
        camera="pull"
        delay={0}
      />
      <Photo
        src="christmas-ribbon-finale-hero-portrait.png"
        alt="Two complete Christmas ribbon swirl soap bars centered above open space for the final title and logo"
        fullBleed
        camera="push"
        position="center"
        style={{ zIndex: 1 }}
        delay={1.35}
      />
      <div style={{ position: 'absolute', inset: 0, zIndex: 3, background: 'linear-gradient(180deg,rgba(17,13,12,.18),rgba(17,13,12,0) 40%,rgba(17,13,12,.58) 60%,rgba(17,13,12,.68) 100%)' }} />
      <motion.div style={{ position: 'absolute', top: '52%', left: '7%', right: '7%', zIndex: 10, textAlign: 'center', color: '#fff8e9' }} initial={{ y: 18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 1.75, duration: 0.45 }}>
        <div className="micro-label" style={{ color: '#ffc83d', marginBottom: '1vmin' }}>A different swirl in every cut</div>
        <h1 className="display" style={{ fontSize: '7.8vmin', lineHeight: 0.94, margin: 0, color: '#fff8e9' }}>CHRISTMAS<br /><span style={{ color: '#ffc83d' }}>RIBBON SWIRL.</span></h1>
      </motion.div>
      <motion.div style={{ position: 'absolute', top: '67%', left: '12%', right: '12%', textAlign: 'center', zIndex: 10, font: '700 2.6vmin/1.4 var(--font-mono)', color: '#fff8e9' }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.6 }}>
        UNSCENTED · 500 G OILS · 4–6 WEEK CURE
      </motion.div>
      <motion.div style={{ position: 'absolute', left: '18%', width: '64%', top: '73%', height: '14vh', zIndex: 12, display: 'grid', placeItems: 'center' }} initial={{ opacity: 0, scale: 0.88, y: 14 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ delay: 3.25, duration: 0.55 }}>
        <img src={imagePath('soapspice-logo-transparent.png')} alt="SoapSpice" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
      </motion.div>
      <motion.div style={{ position: 'absolute', bottom: '2.5%', left: '7%', right: '7%', textAlign: 'center', zIndex: 12, font: '600 2.3vmin var(--font-body)', color: '#fff8e9' }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.8 }}>Illustrative design · actual pattern varies.</motion.div>
      <motion.div style={{ position: 'absolute', inset: 0, zIndex: 20, pointerEvents: 'none', backgroundImage: `url(${imagePath('christmas-ribbon-swirl-cover.jpeg')})`, backgroundSize: 'cover', backgroundPosition: 'center', clipPath: 'circle(0% at 50% 45%)' }} animate={{ clipPath: ['circle(0% at 50% 45%)', 'circle(7% at 50% 45%)'] }} transition={{ duration: 0.45, delay: 5.52 }} />
    </SceneShell>
  );
}
