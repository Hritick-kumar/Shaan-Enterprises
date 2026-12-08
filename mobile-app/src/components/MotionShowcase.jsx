import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Film } from 'lucide-react';

const SCENES = [
  {
    id: 'home-care',
    image: '/images/hero-care.jpg',
    eyebrow: 'DOORSTEP CARE',
    title: 'AC Wash ₹800 · Dry ₹550',
  },
  {
    id: 'tech-craft',
    image: '/images/technician-craft.jpg',
    eyebrow: 'DEHRADUN · DOIWALA · VIKASNAGAR',
    title: 'Trained Appliance Specialists',
  },
  {
    id: 'workshop',
    image: '/images/workshop-repair.jpg',
    eyebrow: 'HOME OR SHOP',
    title: '₹450 Visit or Repair at Shop',
  },
];

export default function MotionShowcase() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % SCENES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [playing]);

  const current = SCENES[index];

  return (
    <div className="relative h-44 rounded-md overflow-hidden border border-[#DFDBD0] bg-[#0F1F38] text-white select-none">
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="absolute inset-0"
        >
          <motion.img
            src={current.image}
            alt={current.title}
            initial={{ scale: 1.0, x: 0 }}
            animate={playing ? { scale: 1.12, x: index % 2 === 0 ? -8 : 8 } : { scale: 1.05 }}
            transition={{ duration: 4.8, ease: 'linear' }}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1526]/95 via-[#0B1526]/40 to-[#0B1526]/20" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 px-3 pt-2.5 flex items-center justify-between">
        <span className="inline-flex items-center gap-1 bg-[#0B1526]/75 px-2 py-0.5 rounded text-[9px] font-mono-tech uppercase tracking-wider text-[#E3A857] border border-white/15">
          <Film className="w-2.5 h-2.5" />
          Motion Reel
        </span>
        <button
          onClick={() => setPlaying(!playing)}
          aria-label={playing ? 'Pause reel' : 'Play reel'}
          className="w-6 h-6 bg-[#B85028] rounded flex items-center justify-center cursor-pointer"
        >
          {playing ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
        </button>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-10 p-3 space-y-1.5">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.35 }}
          >
            <div className="font-mono-tech text-[9px] uppercase tracking-wider text-[#E3A857]">
              {current.eyebrow}
            </div>
            <div className="font-display text-base leading-tight">{current.title}</div>
          </motion.div>
        </AnimatePresence>

        <div className="grid grid-cols-3 gap-1">
          {SCENES.map((s, i) => (
            <button
              key={s.id}
              onClick={() => setIndex(i)}
              aria-label={`Scene ${i + 1}`}
              className="h-1 bg-white/25 rounded overflow-hidden cursor-pointer"
            >
              {i === index ? (
                <motion.div
                  key={`${s.id}-${playing}`}
                  initial={{ width: '0%' }}
                  animate={{ width: playing ? '100%' : '45%' }}
                  transition={{ duration: playing ? 4.5 : 0.2, ease: 'linear' }}
                  className="h-full bg-[#E3A857]"
                />
              ) : (
                <div className={`h-full ${i < index ? 'bg-white/70 w-full' : 'w-0'}`} />
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
