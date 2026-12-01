import { motion } from 'framer-motion';
import { Photo, SceneShell, Eyebrow, imagePath } from './shotKit';

export function Scene01Hook() {
  return (
    <SceneShell background="#fff8e9" color="#143c3b" className="scene-hook">
      <div style={{ position: 'absolute', inset: '0', background: 'radial-gradient(ellipse at 88% 15%, rgba(255,200,61,.45), transparent 34%)' }} />
      <motion.div
        className="safe-copy"
        style={{ top: '7%', zIndex: 12 }}
        initial={{ y: 28, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45 }}
      >
        <Eyebrow style={{ color: '#087d7d', marginBottom: '2vmin' }}>SoapSpice · Holiday make</Eyebrow>
        <h1 className="display" style={{ fontSize: '7.3vmin', lineHeight: 0.91, margin: 0, maxWidth: '91%' }}>
          HOLIDAY SOAP,<br />BUT MAKE IT<br /><span style={{ color: '#a82537', fontStyle: 'italic' }}>A RIBBON.</span>
        </h1>
      </motion.div>
      <Photo
        src="christmas-ribbon-swirl-cover.jpeg"
        alt="Finished cranberry, evergreen and ivory Christmas ribbon swirl soap bars"
        position="center"
        style={{ left: '5%', right: '5%', top: '35%', height: '43%', borderRadius: '3vmin', transformOrigin: '50% 50%' }}
        delay={0.12}
        className="soft-shadow"
      />
      <motion.div
        style={{ position: 'absolute', zIndex: 9, top: '38%', left: '5%', width: '90%', height: '40%', borderRadius: '3vmin', backgroundImage: `url(${imagePath('christmas-ribbon-swirl-cover.jpeg')})`, backgroundSize: 'cover', backgroundPosition: '50% 50%', mixBlendMode: 'soft-light', opacity: 0 }}
        animate={{ opacity: [0, 0.22, 0] }}
        transition={{ duration: 1.3, delay: 1.3 }}
      />
      <motion.div
        className="pill"
        style={{ position: 'absolute', top: '81%', left: '7%', color: '#fff8e9', background: '#143c3b', zIndex: 12 }}
        initial={{ y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.55, duration: 0.45 }}
      >
        WAIT FOR THE CUT…
      </motion.div>
      <motion.div
        style={{ position: 'absolute', right: '7%', top: '82%', font: '700 2vmin var(--font-mono)', color: '#23583e', zIndex: 12 }}
        initial={{ opacity: 0, x: 18 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.9, duration: 0.4 }}
      >
        RED · GREEN · IVORY
      </motion.div>
      <motion.div className="ribbon-loop" style={{ right: '-18%', bottom: '7%', zIndex: 11 }} initial={{ rotate: -80, scale: 0.5, opacity: 0 }} animate={{ rotate: -26, scale: 1, opacity: 0.78 }} transition={{ delay: 0.2, duration: 0.8 }} />
      <motion.div
        style={{ position: 'absolute', zIndex: 20, top: '33%', left: '5%', height: '47%', width: '90%', border: '.4vmin solid #f26b24', borderRadius: '3vmin', opacity: 0 }}
        animate={{ scale: [0.97, 1.015, 1], opacity: [0, 0.9, 0] }}
        transition={{ duration: 0.65, delay: 0.8 }}
      />
    </SceneShell>
  );
}
