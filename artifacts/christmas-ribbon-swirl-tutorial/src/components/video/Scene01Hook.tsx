import { motion } from 'framer-motion';
import { Photo, SceneShell, Eyebrow } from './shotKit';

export function Scene01Hook() {
  return (
    <SceneShell background="#143c3b" color="#fff8e9" className="scene-hook">
      <Photo
        src="christmas-ribbon-swirl-cover.jpeg"
        alt="Finished cranberry, evergreen and ivory Christmas ribbon swirl soap bars"
        fullBleed
        camera="pan-left"
        delay={0}
      />
      <div style={{ position: 'absolute', inset: 0, zIndex: 2, background: 'linear-gradient(180deg,rgba(20,60,59,.86) 0%,rgba(20,60,59,.42) 34%,transparent 57%,rgba(20,60,59,.64) 100%)' }} />
      <motion.div
        className="safe-copy"
        style={{ top: '7%', zIndex: 12, color: '#fff8e9' }}
        initial={{ y: 28, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45 }}
      >
        <Eyebrow style={{ color: '#ffc83d', marginBottom: '2vmin' }}>SoapSpice · Holiday make</Eyebrow>
        <h1 className="display" style={{ fontSize: '8.3vmin', lineHeight: 0.9, margin: 0, maxWidth: '91%' }}>
          HOLIDAY SOAP,<br />BUT MAKE IT<br /><span style={{ color: '#ffc83d', fontStyle: 'italic' }}>A RIBBON.</span>
        </h1>
      </motion.div>
      <motion.div
        className="pill"
        style={{ position: 'absolute', top: '82%', left: '7%', color: '#fff8e9', background: '#143c3b', zIndex: 12 }}
        initial={{ y: 24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.55, duration: 0.45 }}
      >
        WAIT FOR THE CUT…
      </motion.div>
      <motion.div
        style={{ position: 'absolute', right: '7%', top: '84%', font: '700 2.4vmin var(--font-mono)', color: '#fff8e9', zIndex: 12 }}
        initial={{ opacity: 0, x: 18 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.9, duration: 0.4 }}
      >
        RED · GREEN · IVORY
      </motion.div>
    </SceneShell>
  );
}
