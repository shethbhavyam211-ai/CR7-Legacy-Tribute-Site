// Utility for playing authentic SIUUU audio across all buttons

// Authentic high quality SIUUU sound effect URLs with fallbacks
const SIUUU_AUDIO_SOURCES = [
  'https://www.myinstants.com/media/sounds/siuuu.mp3',
  'https://www.myinstants.com/media/sounds/cr7-siuu.mp3',
  'https://assets.mixkit.co/active_storage/sfx/2018/2018-preview.mp3'
];

let cachedAudio: HTMLAudioElement | null = null;

export const playExactSiuuuAudio = (): Promise<void> => {
  return new Promise((resolve) => {
    // Try primary authentic Audio object
    try {
      if (!cachedAudio) {
        cachedAudio = new Audio(SIUUU_AUDIO_SOURCES[0]);
        cachedAudio.volume = 0.95;
      } else {
        cachedAudio.currentTime = 0;
      }

      const playPromise = cachedAudio.play();

      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            resolve();
          })
          .catch((err) => {
            console.warn('Primary audio playback error, trying backup source...', err);
            // Try backup URL
            const backupAudio = new Audio(SIUUU_AUDIO_SOURCES[1]);
            backupAudio.volume = 0.95;
            backupAudio.play().then(() => resolve()).catch(() => {
              // Web Audio fallback if media autoplay blocked or offline
              playWebAudioSiuuuFallback();
              resolve();
            });
          });
      } else {
        resolve();
      }
    } catch (e) {
      console.warn('Audio play exception, triggering Web Audio fallback', e);
      playWebAudioSiuuuFallback();
      resolve();
    }
  });
};

// Pure Web Audio fallback if external audio files fail to load
export const playWebAudioSiuuuFallback = () => {
  try {
    const AudioContext = window.AudioContext || (window as unknown as { webkitAudioContext: typeof window.AudioContext }).webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    const now = ctx.currentTime;

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.9, now);
    masterGain.connect(ctx.destination);

    // Formant vocal chant generator
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    osc1.type = 'sawtooth';
    osc2.type = 'triangle';

    osc1.frequency.setValueAtTime(360, now);
    osc1.frequency.exponentialRampToValueAtTime(110, now + 0.8);

    osc2.frequency.setValueAtTime(180, now);
    osc2.frequency.exponentialRampToValueAtTime(55, now + 0.8);

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1800, now);
    filter.frequency.exponentialRampToValueAtTime(350, now + 0.8);

    const vocalGain = ctx.createGain();
    vocalGain.gain.setValueAtTime(0.01, now);
    vocalGain.gain.linearRampToValueAtTime(0.85, now + 0.05);
    vocalGain.gain.exponentialRampToValueAtTime(0.001, now + 1.1);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(vocalGain);
    vocalGain.connect(masterGain);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 1.1);
    osc2.stop(now + 1.1);
  } catch (err) {
    console.error('Web audio fallback failed', err);
  }
};
