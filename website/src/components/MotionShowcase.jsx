import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, ChevronLeft, ChevronRight, Film } from 'lucide-react';

const SCENES = [
  {
    id: 'home-care',
    image: '/images/hero-care.jpg',
    eyebrow: 'DOORSTEP APPLIANCE CARE',
    title: 'Spotless AC & Home Cooling',
    subtitle: 'AC Wash Service ₹800 · AC Dry Service ₹550 · Dehradun, Doiwala & Vikasnagar',
  },
  {
    id: 'tech-craft',
    image: '/images/technician-craft.jpg',
    eyebrow: 'TRAINED TECHNICIANS',
    title: 'Precision On-Site Diagnostics',
    subtitle: '₹450 Home Visit Charge — Adjusted 100% in your final repair bill',
  },
  {
    id: 'workshop',
    image: '/images/workshop-repair.jpg',
    eyebrow: 'SHAAN ENTERPRISES WORKSHOP',
    title: 'Book Home Visit or Repair at Shop',
    subtitle: 'Open Sat–Thu, 8:00 AM – 6:00 PM · Genuine spares & upfront approval',
  },
];

export default function MotionShowcase({ compact = false }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % SCENES.length);
    }, 4800);
    return () => clearInterval(timer);
  }, [playing]);

  const current = SCENES[index];

  return (
    <div
      className={`relative overflow-hidden rounded-md border border-[#D4CFC2] bg-[#0F1F38] text-white select-none ${
        compact ? 'h-52' : 'h-[320px] sm:h-[380px]'
      }`}
    >
      {/* Motion Video Scene Layer with Ken Burns Pan & Zoom */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: 'easeInOut' }}
          className="absolute inset-0"
        >
          <motion.img
            src={current.image}
            alt={current.title}
            initial={{ scale: 1.0, x: 0, y: 0 }}
            animate={
              playing
                ? { scale: 1.12, x: index % 2 === 0 ? -12 : 12, y: -6 }
                : { scale: 1.05 }
            }
            transition={{ duration: 5.2, ease: 'linear' }}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1526]/95 via-[#0B1526]/45 to-[#0B1526]/25" />
        </motion.div>
      </AnimatePresence>

      {/* Top Motion Reel Header */}
      <div className="relative z-10 px-4 pt-3.5 flex items-center justify-between">
        <div className="inline-flex items-center gap-1.5 bg-[#0B1526]/75 backdrop-blur-xs border border-white/15 px-2.5 py-1 rounded text-[10px] font-mono-tech uppercase tracking-wider text-[#E3A857]">
          <Film className="w-3 h-3" />
          <span>Shaan Care Motion Reel</span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setIndex((prev) => (prev - 1 + SCENES.length) % SCENES.length)}
            aria-label="Previous scene"
            className="w-7 h-7 bg-[#0B1526]/75 hover:bg-[#0B1526] border border-white/15 rounded flex items-center justify-center cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setPlaying(!playing)}
            aria-label={playing ? 'Pause motion reel' : 'Play motion reel'}
            className="w-7 h-7 bg-[#B85028] hover:bg-[#9E421F] rounded flex items-center justify-center cursor-pointer"
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </button>
          <button
            onClick={() => setIndex((prev) => (prev + 1) % SCENES.length)}
            aria-label="Next scene"
            className="w-7 h-7 bg-[#0B1526]/75 hover:bg-[#0B1526] border border-white/15 rounded flex items-center justify-center cursor-pointer"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Bottom Animated Caption & Progress Bars */}
      <div className="absolute inset-x-0 bottom-0 z-10 p-4 sm:p-5 space-y-2.5">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.45 }}
            className="space-y-1"
          >
            <div className="font-mono-tech text-[10px] uppercase tracking-widest text-[#E3A857]">
              {current.eyebrow}
            </div>
            <div className={compact ? 'font-display text-lg leading-tight' : 'font-display text-2xl sm:text-3xl leading-tight'}>
              {current.title}
            </div>
            <p className="text-xs text-[#D4DCE8] max-w-lg">{current.subtitle}</p>
          </motion.div>
        </AnimatePresence>

        {/* Scene Progress Indicators */}
        <div className="grid grid-cols-3 gap-1.5 pt-1">
          {SCENES.map((s, i) => (
            <button
              key={s.id}
              onClick={() => setIndex(i)}
              aria-label={`Jump to ${s.title}`}
              className="h-1 bg-white/25 rounded overflow-hidden cursor-pointer"
            >
              {i === index ? (
                <motion.div
                  key={`${s.id}-${playing}`}
                  initial={{ width: '0%' }}
                  animate={{ width: playing ? '100%' : '45%' }}
                  transition={{ duration: playing ? 4.8 : 0.2, ease: 'linear' }}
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
