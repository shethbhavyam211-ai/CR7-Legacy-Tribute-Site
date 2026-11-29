import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Heart, Send, Users, MapPin, Shield } from 'lucide-react';
import { FanTribute } from '../types';

const INITIAL_CELEBRITIES: FanTribute[] = [
  {
    id: 'cel_sir_alex',
    name: 'Sir Alex Ferguson',
    message: 'A young boy who arrived at Old Trafford with dreams, and left as a world-beater. He is the most dedicated athlete I have ever managed. Pure professional, champion, and a wonderful human being.',
    country: 'Scotland',
    clubSupported: 'Manchester United',
    timestamp: Date.now() - 3600000 * 24 * 5, // 5 days ago
    likes: 842
  },
  {
    id: 'cel_marcelo',
    name: 'Marcelo Vieira',
    message: 'My brother, what we achieved together on that left flank at Real Madrid will live forever in the history of football. Always matching your unmatched energy, always celebrating the SIIIUUU together! G.O.A.T.',
    country: 'Brazil',
    clubSupported: 'Real Madrid',
    timestamp: Date.now() - 3600000 * 24 * 3, // 3 days ago
    likes: 651
  },
  {
    id: 'cel_bernardo',
    name: 'Bernardo Silva',
    message: 'Watching you lead our national team as children inspired a whole generation. Now sharing the pitch with you, you are still the first to enter the gym and the last to leave. Unparalleled legacy.',
    country: 'Portugal',
    clubSupported: 'Portugal National Team',
    timestamp: Date.now() - 3600000 * 24, // 1 day ago
    likes: 429
  }
];

export default function TributeWall() {
  const [tributes, setTributes] = useState<FanTribute[]>([]);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [country, setCountry] = useState('');
  const [club, setClub] = useState('Real Madrid');
  const [formError, setFormError] = useState('');

  // Load tributes from local storage or pre-populate
  useEffect(() => {
    const stored = localStorage.getItem('cr7_tributes');
    if (stored) {
      try {
        setTributes(JSON.parse(stored));
      } catch (e) {
        setTributes(INITIAL_CELEBRITIES);
      }
    } else {
      setTributes(INITIAL_CELEBRITIES);
      localStorage.setItem('cr7_tributes', JSON.stringify(INITIAL_CELEBRITIES));
    }
  }, []);

  const handleLike = (id: string) => {
    const updated = tributes.map(t => {
      if (t.id === id) {
        return { ...t, likes: t.likes + 1 };
      }
      return t;
    });
    setTributes(updated);
    localStorage.setItem('cr7_tributes', JSON.stringify(updated));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!name.trim() || !message.trim()) {
      setFormError('Name and Message are required.');
      return;
    }

    const newTribute: FanTribute = {
      id: 'tribute_' + Date.now() + Math.random().toString(36).substr(2, 5),
      name: name.trim(),
      message: message.trim(),
      country: country.trim() || 'Global Citizen',
      clubSupported: club,
      timestamp: Date.now(),
      likes: 0
    };

    const updated = [newTribute, ...tributes];
    setTributes(updated);
    localStorage.setItem('cr7_tributes', JSON.stringify(updated));

    // Reset Form
    setName('');
    setMessage('');
    setCountry('');
  };

  return (
    <section id="guestbook" className="py-20 px-4 md:px-8 bg-zinc-950 border-t border-zinc-900">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-xs text-amber-500 uppercase tracking-widest font-mono font-bold mb-3 flex items-center justify-center gap-1.5">
            <MessageSquare className="w-4 h-4" /> REVERBERATIONS OF RESPECT
          </h2>
          <h3 className="text-3xl md:text-5xl font-black font-display text-white">
            LEGACY GUESTBOOK
          </h3>
          <p className="text-gray-400 max-w-lg mx-auto text-sm mt-3 font-light">
            Read inspiring testimonials from legendary peers and write your own personalized tribute to celebrate the legacy of CR7.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Write a Tribute Form */}
          <div className="lg:col-span-5 bg-cr7-card p-6 md:p-8 rounded-3xl border border-zinc-800/80 shadow-2xl relative sticky top-6">
            <h4 className="text-xl font-bold font-display text-white mb-6">
              LEAVE YOUR TRIBUTE
            </h4>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-mono font-bold text-gray-400 uppercase tracking-wide">
                  Your Name / Alias *
                </label>
                <input
                  id="fan-name-input"
                  type="text"
                  placeholder="e.g. Football Fanatic"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={50}
                  className="bg-zinc-950 text-white text-sm border border-zinc-800 rounded-xl px-4 py-3 focus:outline-none focus:border-amber-500 placeholder-gray-600 transition-colors"
                />
              </div>

              {/* Message */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-mono font-bold text-gray-400 uppercase tracking-wide">
                  Your Message / Testimony *
                </label>
                <textarea
                  id="fan-message-input"
                  rows={4}
                  placeholder="What does Cristiano Ronaldo mean to you? Write your tribute here..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  maxLength={400}
                  className="bg-zinc-950 text-white text-sm border border-zinc-800 rounded-xl px-4 py-3 focus:outline-none focus:border-amber-500 placeholder-gray-600 transition-colors resize-none"
                />
              </div>

              {/* Grid: Country & Club */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-mono font-bold text-gray-400 uppercase tracking-wide">
                    Home Country
                  </label>
                  <input
                    id="fan-country-input"
                    type="text"
                    placeholder="e.g. Portugal"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    maxLength={30}
                    className="bg-zinc-950 text-white text-sm border border-zinc-800 rounded-xl px-4 py-3 focus:outline-none focus:border-amber-500 placeholder-gray-600 transition-colors"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-mono font-bold text-gray-400 uppercase tracking-wide">
                    Favorite Era / Club
                  </label>
                  <select
                    id="fan-club-select"
                    value={club}
                    onChange={(e) => setClub(e.target.value)}
                    className="bg-zinc-950 text-white text-sm border border-zinc-800 rounded-xl px-3 py-3 focus:outline-none focus:border-amber-500 transition-colors"
                  >
                    <option value="Real Madrid">Real Madrid</option>
                    <option value="Manchester United">Manchester United</option>
                    <option value="Portugal">Portugal</option>
                    <option value="Juventus">Juventus</option>
                    <option value="Al Nassr">Al Nassr</option>
                    <option value="Sporting CP">Sporting CP</option>
                  </select>
                </div>
              </div>

              {formError && (
                <p className="text-xs text-red-500 font-semibold mt-1">{formError}</p>
              )}

              <button
                id="submit-tribute-btn"
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-3 bg-amber-500 hover:bg-amber-400 text-black font-display font-black text-sm rounded-xl transition-all shadow-lg shadow-amber-500/10 cursor-pointer"
              >
                <Send className="w-4 h-4" /> SUBMIT TRIBUTE
              </button>
            </form>
          </div>

          {/* Testimonial Feed */}
          <div className="lg:col-span-7 space-y-4 max-h-[600px] overflow-y-auto pr-2 no-scrollbar">
            <AnimatePresence initial={false}>
              {tributes.map((t) => (
                <motion.div
                  layout
                  key={t.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className={`p-5 rounded-2xl border transition-all ${
                    t.id.startsWith('cel_')
                      ? 'bg-gradient-to-r from-amber-950/10 to-cr7-card border-amber-500/30'
                      : 'bg-cr7-card border-zinc-900 hover:border-zinc-800'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div>
                      {/* Name & Title */}
                      <h5 className="font-bold text-base text-white flex items-center gap-2">
                        {t.name}
                        {t.id.startsWith('cel_') && (
                          <span className="text-[9px] uppercase font-bold px-2 py-0.5 rounded bg-amber-500 text-black font-mono">
                            PEER STATEMENT
                          </span>
                        )}
                      </h5>

                      {/* Location Tags */}
                      <div className="flex items-center gap-2 mt-1 text-[11px] text-gray-500">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" /> {t.country}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1 font-semibold text-gray-400">
                          <Shield className="w-3 h-3 text-amber-500/70" /> {t.clubSupported}
                        </span>
                      </div>
                    </div>

                    {/* Timestamp */}
                    <span className="text-[10px] text-gray-600 font-mono">
                      {new Date(t.timestamp).toLocaleDateString()}
                    </span>
                  </div>

                  <p className="text-gray-300 font-light text-sm leading-relaxed italic mb-4">
                    "{t.message}"
                  </p>

                  {/* Likes counter */}
                  <div className="flex items-center justify-between border-t border-zinc-900/60 pt-3">
                    <button
                      id={`like-tribute-btn-${t.id}`}
                      onClick={() => handleLike(t.id)}
                      className="flex items-center gap-1.5 text-xs font-mono font-bold text-gray-500 hover:text-red-500 transition-colors cursor-pointer"
                    >
                      <Heart className="w-4 h-4 fill-transparent hover:fill-red-500 text-current" />
                      LIKE TRIBUTE
                    </button>
                    <span className="text-xs font-mono text-gray-600">
                      <span className="text-amber-500 font-bold">{t.likes}</span> likes
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
