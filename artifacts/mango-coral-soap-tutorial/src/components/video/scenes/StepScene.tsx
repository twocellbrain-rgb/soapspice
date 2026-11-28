import { motion } from 'framer-motion';
import { Annotation, Chip, IMG, ImageWindow, Kicker, Words, sceneMotion, type Note } from '../ui';

export interface StepData { n: number; title: string; accent: string; img: string; notes: Note[]; chips: Array<{ t: string; tone: 'teal' | 'coral' | 'mango' | 'orange' }>; tip: string }

export function StepScene({ data }: { data: StepData }) {
  return (
    <motion.div {...sceneMotion} style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '2.4vh', padding: '0 4vh' }}>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: '2vh' }}>
        <motion.div className="fd" initial={{ opacity: 0, scale: 0.5, rotate: -10 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 180, damping: 14 }}
          style={{ fontSize: '11vh', lineHeight: 0.8, fontWeight: 900, color: 'var(--orange)', fontStyle: 'italic' }}>{data.n}</motion.div>
        <div style={{ paddingBottom: '0.6vh' }}>
          <Kicker delay={0.15}>Step {data.n} of 8</Kicker>
          <div style={{ height: '0.6vh' }} />
          <Words text={data.title} size="4.4vh" delay={0.25} />
        </div>
      </div>
      <div style={{ alignSelf: 'center' }}>
        <ImageWindow src={IMG(data.img)} size="46vh" delay={0.3}>
          {data.notes.map((n, i) => <Annotation key={i} {...n} />)}
        </ImageWindow>
      </div>
      <div style={{ display: 'flex', gap: '1vh', flexWrap: 'wrap', justifyContent: 'center' }}>
        {data.chips.map((c, i) => <Chip key={c.t} delay={3.4 + i * 0.25} tone={c.tone}>{c.t}</Chip>)}
      </div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 4.3, duration: 0.6 }}
        style={{ textAlign: 'center', fontSize: '2vh', fontWeight: 600, color: 'var(--link)' }}>{data.tip}</motion.div>
    </motion.div>
  );
}

const S = (d: StepData) => function Step() { return <StepScene data={d} />; };

export const Step1 = S({ n: 1, title: 'Prep colors & mold', accent: '', img: 'mango-coral-step-prepare-colors.jpeg',
  notes: [{ x: 28, y: 42, label: 'Coral mica + 5 g oil', side: 'right', color: 'var(--coral)', delay: 0.7 }, { x: 62, y: 66, label: 'Mango mica + 5 g oil', side: 'left', color: 'var(--mango)', delay: 3.45 }],
  chips: [{ t: 'Oil from the 225 g olive', tone: 'teal' }, { t: 'Label both cups', tone: 'orange' }], tip: 'Ready the colors before you blend.' });
export const Step2 = S({ n: 2, title: 'Mix the lye solution', accent: '', img: 'mango-coral-step-mix-lye.jpeg',
  notes: [{ x: 42, y: 34, label: '69.52 g NaOH', side: 'right', color: 'var(--teal)', delay: 0.7 }, { x: 56, y: 70, label: 'into 160.63 g water', side: 'left', color: 'var(--link)', delay: 3.45 }],
  chips: [{ t: 'Add slowly, stir', tone: 'teal' }, { t: 'Face away from vapor', tone: 'orange' }], tip: 'Let it cool somewhere secure and ventilated.' });
export const Step3 = S({ n: 3, title: 'Melt & combine oils', accent: '', img: 'mango-coral-step-combine-oils.jpeg',
  notes: [{ x: 38, y: 40, label: 'Palm mixed before weighing', side: 'right', color: 'var(--orange)', delay: 0.7 }, { x: 56, y: 72, label: 'Hard fats fully liquid', side: 'left', color: 'var(--mango)', delay: 3.45 }],
  chips: [{ t: '38–43 °C', tone: 'orange' }, { t: '100–110 °F', tone: 'mango' }], tip: 'Oils and lye at about the same temperature.' });
export const Step4 = S({ n: 4, title: 'Blend to light trace', accent: '', img: 'mango-coral-step-light-trace.jpeg',
  notes: [{ x: 50, y: 34, label: 'Blender head submerged', side: 'right', color: 'var(--teal)', delay: 0.7 }, { x: 44, y: 72, label: 'Faint trail = stop', side: 'left', color: 'var(--orange)', delay: 3.45 }],
  chips: [{ t: 'Short pulses', tone: 'teal' }, { t: 'Hand-stir between', tone: 'coral' }], tip: 'Keep it fluid — thick batter won’t swirl.' });
export const Step5 = S({ n: 5, title: 'Divide & color', accent: '', img: 'mango-coral-step-divide-colors.jpeg',
  notes: [{ x: 30, y: 46, label: '25% coral', side: 'right', color: 'var(--coral)', delay: 0.45, duration: 2.1 }, { x: 68, y: 46, label: '25% mango', side: 'left', color: 'var(--mango)', delay: 2.65, duration: 2.1 }, { x: 50, y: 78, label: '50% ivory base', side: 'right', color: 'var(--teal)', delay: 4.85, duration: 2.1 }],
  chips: [{ t: 'Stir mica in by hand', tone: 'teal' }], tip: 'One portion per dispersion.' });
export const Step6 = S({ n: 6, title: 'Pour, then one sweep', accent: '', img: 'mango-coral-step-sweep-swirl.jpeg',
  notes: [{ x: 28, y: 50, label: 'Coral on one side', side: 'right', color: 'var(--coral)', delay: 0.45, duration: 2.1 }, { x: 70, y: 56, label: 'Mango opposite', side: 'left', color: 'var(--mango)', delay: 2.65, duration: 2.1 }, { x: 50, y: 30, label: 'One slow spatula pass', side: 'right', color: 'var(--orange)', delay: 4.85, duration: 2.1 }],
  chips: [{ t: 'Pour close to surface', tone: 'teal' }, { t: 'Don’t re-stir', tone: 'orange' }], tip: 'Fewer moves = crisper ribbons.' });
export const Step7 = S({ n: 7, title: 'Pour into the mold', accent: '', img: 'mango-coral-step-pour-mold.jpeg',
  notes: [{ x: 46, y: 36, label: 'One continuous stream', side: 'right', color: 'var(--coral)', delay: 0.7 }, { x: 52, y: 74, label: 'Tap out air pockets', side: 'left', color: 'var(--teal)', delay: 3.45 }],
  chips: [{ t: 'Cover from dust', tone: 'teal' }, { t: 'No forced heat', tone: 'orange' }], tip: 'Rest it on a secure, heat-safe surface.' });
export const Step8 = S({ n: 8, title: 'Unmold & cut', accent: '', img: 'mango-coral-step-cut-loaf.jpeg',
  notes: [{ x: 40, y: 40, label: 'Firm, releases cleanly', side: 'right', color: 'var(--teal)', delay: 0.7 }, { x: 58, y: 72, label: '2.5 cm (1 in) bars', side: 'left', color: 'var(--orange)', delay: 3.45 }],
  chips: [{ t: 'Check at 24–48 h', tone: 'mango' }, { t: 'Gloves on', tone: 'teal' }], tip: 'Dents or sticks? Wait another day.' });
