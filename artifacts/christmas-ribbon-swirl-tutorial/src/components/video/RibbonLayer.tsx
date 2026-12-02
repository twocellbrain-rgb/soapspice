import { motion } from 'framer-motion';

const POSITIONS: Array<[number, number, number]> = [
  [0, 0, 1], [-16, 12, 1.04], [15, -10, .98], [-8, -14, 1.02], [12, 5, 1.06],
  [-14, -6, .96], [10, 14, 1.03], [0, -12, 1.08], [16, 6, .98], [-8, 8, 1],
];

export function RibbonLayer({ sceneIndex }: { sceneIndex: number }) {
  const [x, y, scale] = POSITIONS[Math.max(0, Math.min(POSITIONS.length - 1, sceneIndex))];
  return (
    <motion.svg
      aria-hidden="true"
      viewBox="0 0 720 1280"
      preserveAspectRatio="none"
      style={{
        position: 'absolute', inset: 0, width: '100%', height: '100%',
        zIndex: 24, pointerEvents: 'none', overflow: 'hidden',
      }}
      animate={{ x: `${x}%`, y: `${y}%`, scale }}
      transition={{ duration: .9, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.path
        d="M-90 330 C115 160 240 440 376 298 S570 120 810 270"
        fill="none" stroke="#a82537" strokeWidth="18" strokeLinecap="round"
        strokeDasharray="1120"
        initial={{ strokeDashoffset: 1120, opacity: 0 }}
        animate={{ strokeDashoffset: 0, opacity: .17 }}
        transition={{ strokeDashoffset: { duration: 1.35, ease: [0.22, 1, 0.36, 1] }, opacity: { duration: .6 } }}
      />
      <motion.path
        d="M-120 370 C90 205 255 485 396 340 S590 165 840 312"
        fill="none" stroke="#ffc83d" strokeWidth="5" strokeLinecap="round"
        strokeDasharray="8 20" opacity=".7"
        animate={{ strokeDashoffset: [0, -112] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
      />
      <motion.path
        d="M640 1010 C520 850 410 1110 310 970 S150 840 60 960"
        fill="none" stroke="#23583e" strokeWidth="11" strokeLinecap="round"
        strokeDasharray="720"
        initial={{ strokeDashoffset: 720, opacity: 0 }}
        animate={{ strokeDashoffset: 0, opacity: .11 }}
        transition={{ strokeDashoffset: { duration: 1.25, delay: .18, ease: [0.22, 1, 0.36, 1] }, opacity: { duration: .7, delay: .18 } }}
      />
    </motion.svg>
  );
}
