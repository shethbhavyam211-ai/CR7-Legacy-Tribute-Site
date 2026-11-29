import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Volume2, VolumeX, Sparkles, Flame, Info } from 'lucide-react';
import confetti from 'canvas-confetti';
import { playExactSiuuuAudio } from '../utils/sound';

interface SiuuuSandboxProps {
  onSiuuuTriggered: () => void;
  siuuuCount: number;
}

const COMMENTS = [
  'SIIIUUUUUU!',
  'CALMA! CALMA!',
  'THE GREATEST OF ALL TIME!',
  'EL BICHO!',
  'UNSTOPPABLE!',
  '900+ OFFICIAL GOALS!',
  'MR. CHAMPIONS LEAGUE!',
  'RECEBA!',
  'COMMANDER CRISTIANO!'
];

export default function SiuuuSandbox({ onSiuuuTriggered, siuuuCount }: SiuuuSandboxProps) {
  const [isMuted, setIsMuted] = useState(false);
  const [lastComment, setLastComment] = useState('SIIIUUUUUU!');
  const [scale, setScale] = useState(1);
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);

  const handleSiuuuClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    // Save ripple coordinates
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setRipples(prev => [...prev, { id: Date.now(), x, y }]);

    // Trigger exact audio
    if (!isMuted) {
      playExactSiuuuAudio();
    }

    // Trigger visual confetti
    confetti({
      particleCount: 100,
      angle: 60,
      spread: 55,
      origin: { x: 0.1, y: 0.8 },
      colors: ['#D4AF37', '#C8102E']
    });
    confetti({
      particleCount: 100,
      angle: 120,
      spread: 55,
      origin: { x: 0.9, y: 0.8 },
      colors: ['#D4AF37', '#006633']
    });

    // Pick random comment
    const randomComment = COMMENTS[Math.floor(Math.random() * COMMENTS.length)];
    setLastComment(randomComment);

    // Call state updater
    onSiuuuTriggered();

    // Button pop animation
    setScale(0.92);
    setTimeout(() => setScale(1), 100);
  };

  return (
    <section id="sandbox" className="py-20 px-4 md:px-8 bg-gradient-to-b from-black to-zinc-950 text-white text-center border-b border-zinc-900 overflow-hidden relative">
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-xs text-amber-500 uppercase tracking-widest font-mono font-bold mb-3 flex items-center justify-center gap-1.5">
            <Flame className="w-4 h-4 text-amber-500 animate-pulse" /> THE SIUUU EXPERIENCE
          </h2>
          <h3 className="text-3xl md:text-5xl font-black font-display text-white">
            CELEBRATION SANDBOX
          </h3>
          <p className="text-gray-400 max-w-lg mx-auto text-sm mt-3 font-light">
            Toggle sound, hit the massive button, and release the inner beast. Relive the iconic celebration with custom crowd acoustics.
          </p>
        </div>

        {/* Audio control switch */}
        <div className="flex justify-center mb-10">
          <button
            id="toggle-mute-btn"
            onClick={() => setIsMuted(!isMuted)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-xs font-mono hover:text-amber-400 transition-colors cursor-pointer"
          >
            {isMuted ? (
              <>
                <VolumeX className="w-4 h-4 text-red-500" /> SOUND DISABLED
              </>
            ) : (
              <>
                <Volume2 className="w-4 h-4 text-emerald-500" /> SOUND READY
              </>
            )}
          </button>
        </div>

        {/* Massive Button and Interactive Chamber */}
        <div className="relative flex flex-col items-center justify-center min-h-[300px]">
          
          {/* Audio Floating Commentary */}
          <AnimatePresence mode="wait">
            <motion.div
              key={lastComment}
              initial={{ opacity: 0, scale: 0.8, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 20 }}
              transition={{ type: 'spring', stiffness: 200 }}
              className="absolute top-0 text-amber-500 font-display font-black text-2xl md:text-4xl tracking-tighter"
            >
              {lastComment}
            </motion.div>
          </AnimatePresence>

          {/* Golden Button Sphere */}
          <motion.button
            id="main-siuuu-action"
            onClick={handleSiuuuClick}
            style={{ transform: `scale(${scale})` }}
            className="w-44 h-44 md:w-56 md:h-56 rounded-full bg-gradient-to-tr from-amber-600 via-amber-400 to-yellow-500 text-black font-display font-black text-3xl md:text-4xl shadow-2xl hover:brightness-110 active:brightness-95 hover:shadow-amber-500/30 border-8 border-black glow-gold flex flex-col items-center justify-center gap-2 relative overflow-hidden transition-shadow duration-300 cursor-pointer"
          >
            {/* Ripples animation mapping */}
            {ripples.map(ripple => (
              <span
                key={ripple.id}
                style={{ left: ripple.x, top: ripple.y }}
                className="absolute w-8 h-8 -ml-4 -mt-4 bg-white/40 rounded-full animate-ping pointer-events-none"
              />
            ))}
            
            <span className="leading-none tracking-tight">SIUUU!</span>
            <span className="text-[10px] uppercase font-bold tracking-widest font-mono text-amber-950">
              Press to Chant
            </span>
          </motion.button>

          {/* Under button status */}
          <div className="mt-8 flex flex-col items-center gap-1.5">
            <span className="text-gray-500 text-xs font-mono">YOUR TOTAL CHANTS</span>
            <span className="text-3xl font-black font-mono text-white tracking-wider">
              {siuuuCount.toLocaleString()}
            </span>
          </div>
        </div>

        {/* Stadium description snippet */}
        <div className="mt-12 p-4 bg-zinc-900/30 border border-zinc-800/60 rounded-2xl max-w-md mx-auto text-xs text-gray-500 flex items-center gap-3 text-left leading-relaxed">
          <Info className="w-6 h-6 text-amber-500/60 flex-shrink-0" />
          <span>
            <strong>Synthesizer Active:</strong> This sandbox programmatically crafts dual oscillators and low-pass noise envelopes to emulate the deep pitch-bend and stadium crowd echo.
          </span>
        </div>

      </div>
    </section>
  );
}
