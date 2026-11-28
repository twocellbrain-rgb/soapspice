import { motion } from 'framer-motion';
import logoNoBg from '@assets/soapspice-video-logo-no-bg.png';
import { Chip, IMG, Kicker, Words, sceneMotion, EASE } from '../ui';

export function OutroScene() {
  return (
    <motion.div {...sceneMotion} style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1.5vh', padding: '2vh 4vh', textAlign: 'center' }}>
      <Kicker>Final step · Cure</Kicker>
      <Words text="Wait 4–6 weeks." size="5.2vh" delay={0.2} />
      <div style={{ display: 'flex', gap: '1vh', flexWrap: 'wrap', justifyContent: 'center' }}>
        <Chip delay={0.9} tone="teal">Ventilated rack</Chip>
        <Chip delay={1.1} tone="coral">Turn bars</Chip>
        <Chip delay={1.3} tone="mango">Log the dates</Chip>
      </div>
      <motion.div initial={{ opacity: 0, scale: 0.7, rotate: 4 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: 1.6, duration: 1.1, ease: EASE }}
        style={{ width: '28vh', height: '28vh', borderRadius: '50%', overflow: 'hidden', border: '0.7vh solid var(--paper)', boxShadow: '0 2.4vh 5vh rgba(20,60,59,.22)' }}>
        <motion.img src={IMG('mango-coral-swirl-cover.jpeg')} alt="" initial={{ scale: 1.3 }} animate={{ scale: 1.05 }} transition={{ duration: 6, ease: 'easeOut' }} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </motion.div>
      <motion.img src={logoNoBg} alt="SoapSpice" initial={{ opacity: 0, y: 30, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: 3.2, duration: 0.9, ease: EASE }} style={{ width: '34vh'}} />
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 4.2 }} className="fm" style={{ fontSize: '2vh', fontWeight: 700, color: 'var(--link)' }}>
        Full recipe → soapspice.com
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 12, scale: 0.92 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: 3, duration: 0.55, ease: EASE }}
        className="fm" style={{ fontSize: '2.7vh', fontWeight: 800, letterSpacing: '0.08em', color: 'var(--orange)', marginTop: '0.3vh' }}>
        LIKE <span style={{ color: 'var(--teal)', padding: '0 0.6em' }}>·</span> SUBSCRIBE
      </motion.div>
    </motion.div>
  );
}
