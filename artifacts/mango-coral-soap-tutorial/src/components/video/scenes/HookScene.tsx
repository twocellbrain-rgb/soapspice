import { motion } from 'framer-motion';
import logoNoBg from '@assets/soapspice-video-logo-no-bg.png';
import { Annotation, Chip, IMG, ImageWindow, Kicker, Words, sceneMotion, EASE } from '../ui';

export function HookScene() {
  return (
    <motion.div {...sceneMotion} style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '3vh', padding: '0 4vh' }}>
      <motion.img src={logoNoBg} alt="SoapSpice" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: EASE }} style={{ height: '7vh' }} />
      <ImageWindow src={IMG('mango-coral-swirl-cover.jpeg')} size="44vh" delay={0.3}>
        <Annotation x={42} y={54} label="Coral ribbon" side="left" color="var(--coral)" delay={0.9} />
        <Annotation x={56} y={58} label="Mango ribbon" side="right" color="var(--mango)" delay={3.55} />
      </ImageWindow>
      <div style={{ textAlign: 'center' }}>
        <Kicker delay={0.9}>Cold-process recipe</Kicker>
        <div style={{ height: '1vh' }} />
        <Words text="Mango & Coral" size="6.2vh" delay={1.1} />
        <Words text="Swirl Soap" size="6.2vh" italic color="var(--orange)" delay={1.4} />
      </div>
      <div style={{ display: 'flex', gap: '1vh' }}>
        <Chip delay={3.6} tone="teal">500 g oils</Chip>
        <Chip delay={3.8} tone="coral">Unscented</Chip>
        <Chip delay={4.0} tone="mango">6–8 bars</Chip>
      </div>
    </motion.div>
  );
}
