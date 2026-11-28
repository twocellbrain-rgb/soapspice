import { motion } from 'framer-motion';

const SHAPES = [
  'M60,-62C76,-44,84,-22,82,-1C80,20,68,40,51,56C34,72,12,84,-12,85C-36,86,-62,76,-75,57C-88,38,-88,10,-80,-14C-72,-38,-56,-58,-36,-74C-16,-90,8,-102,28,-94C48,-86,44,-80,60,-62Z',
  'M52,-70C66,-56,74,-36,80,-14C86,8,90,32,80,50C70,68,46,80,22,86C-2,92,-26,92,-46,80C-66,68,-82,44,-86,19C-90,-6,-82,-32,-66,-50C-50,-68,-26,-78,-2,-76C22,-74,38,-84,52,-70Z',
  'M66,-50C80,-32,82,-6,76,18C70,42,56,64,34,76C12,88,-18,90,-42,78C-66,66,-84,40,-86,13C-88,-14,-74,-42,-52,-60C-30,-78,0,-86,24,-80C48,-74,52,-68,66,-50Z',
];

// per-scene placements [x%, y%, scale] for coral and mango blobs
const POS: Array<[[number, number, number], [number, number, number]]> = [
  [[12, 14, 2.2], [88, 86, 2.4]],
  [[90, 10, 1.8], [8, 90, 2.0]],
  [[8, 8, 1.4], [94, 94, 1.5]],
  [[92, 16, 1.7], [6, 84, 1.9]],
  [[6, 18, 1.8], [94, 82, 1.7]],
  [[92, 10, 1.6], [10, 92, 2.0]],
  [[10, 12, 2.0], [92, 88, 1.8]],
  [[88, 18, 1.9], [8, 86, 1.7]],
  [[12, 8, 1.7], [90, 92, 2.1]],
  [[90, 14, 2.0], [10, 88, 1.8]],
  [[8, 16, 1.8], [92, 84, 2.0]],
  [[50, 22, 2.6], [50, 80, 2.8]],
];

function Blob({ color, pos, dur, opacity }: { color: string; pos: [number, number, number]; dur: number; opacity: number }) {
  return (
    <motion.div style={{ position: 'absolute', width: '20vh', height: '20vh', marginLeft: '-10vh', marginTop: '-10vh', opacity }}
      animate={{ left: pos[0] + '%', top: pos[1] + '%', scale: pos[2] }}
      transition={{ duration: 2.4, ease: [0.45, 0, 0.2, 1] }}>
      <motion.svg viewBox="-100 -100 200 200" width="100%" height="100%" animate={{ rotate: 360 }} transition={{ duration: dur * 4, repeat: Infinity, ease: 'linear' }}>
        <motion.path
          fill={color}
          initial={{ d: SHAPES[0] }}
          animate={{ d: [...SHAPES, SHAPES[0]] }}
          transition={{ duration: dur, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.svg>
    </motion.div>
  );
}

export function FluidLayer({ sceneIndex }: { sceneIndex: number }) {
  const p = POS[Math.max(0, Math.min(POS.length - 1, sceneIndex))];
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
      <Blob color="#EE6A5E" pos={p[0]} dur={9} opacity={0.2} />
      <Blob color="#F7B52B" pos={p[1]} dur={11} opacity={0.24} />
    </div>
  );
}
