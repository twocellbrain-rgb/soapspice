import { motion } from 'framer-motion';
import { Annotation, IMG, ImageWindow, Kicker, Words, sceneMotion, EASE } from '../ui';

export function SafetyScene() {
  return (
    <motion.div {...sceneMotion} style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '2.6vh', padding: '0 4vh' }}>
      <div style={{ alignSelf: 'flex-start' }}>
        <Kicker color="var(--link)">Before anything · Lye safety</Kicker>
        <div style={{ height: '1vh' }} />
        <Words text="Lye into water." size="5.4vh" delay={0.2} />
        <Words text="Never the reverse." size="5.4vh" italic color="var(--orange)" delay={0.6} />
      </div>
      <ImageWindow src={IMG('mango-coral-step-mix-lye.jpeg')} size="44vh" delay={0.4}>
        <Annotation x={30} y={34} label="Splash goggles" side="right" color="var(--link)" delay={0.65} />
        <Annotation x={54} y={54} label="Chemical gloves" side="left" color="var(--link)" delay={3.25} />
        <Annotation x={46} y={63} label="Lye-rated pitcher" side="right" color="var(--orange)" delay={5.85} />
      </ImageWindow>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 6.85, duration: 0.6, ease: EASE }}
        style={{ background: 'var(--teal)', color: 'var(--paper)', borderRadius: '2vh', padding: '1.6vh 2.2vh', fontSize: '2vh', fontWeight: 600, lineHeight: 1.35 }}>
        Long sleeves · ventilation · no kids or pets. Splashed? Flush with running water — no vinegar.
      </motion.div>
    </motion.div>
  );
}
