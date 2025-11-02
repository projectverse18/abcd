import React, { useState } from 'react';
import { Play, Pause, Volume2 } from 'lucide-react';

const SoundHealing = () => {
  const [playing, setPlaying] = useState(null);

  const frequencies = [
    { hz: '432', name: 'Universal Harmony', description: 'Natural frequency of the universe', color: '#00FFC6' },
    { hz: '528', name: 'Love Frequency', description: 'DNA repair and transformation', color: '#1ED5A6' },
    { hz: '639', name: 'Connection', description: 'Harmonious relationships', color: '#A6FF00' },
    { hz: '741', name: 'Awakening', description: 'Intuition and expression', color: '#00FFC6' },
    { hz: '852', name: 'Spiritual Order', description: 'Returning to spiritual balance', color: '#1ED5A6' },
  ];

  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4 gradient-text" style={{ fontFamily: 'Cinzel Display' }} data-testid="sound-healing-title">
            Sound Healing
          </h1>
          <p className="text-lg text-white/70">Experience transformative healing frequencies</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {frequencies.map((freq, index) => (
            <div key={index} className="glass p-8 rounded-2xl card-hover relative overflow-hidden" data-testid={`frequency-${freq.hz}`}>
              <div className="absolute inset-0 opacity-0 hover:opacity-10 transition-opacity" style={{ background: `radial-gradient(circle, ${freq.color} 0%, transparent 70%)` }} />
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="text-3xl font-bold mb-2" style={{ color: freq.color }}>{freq.hz} Hz</div>
                    <h3 className="text-xl font-semibold mb-2" style={{ fontFamily: 'Cinzel Display' }}>{freq.name}</h3>
                    <p className="text-white/60 text-sm">{freq.description}</p>
                  </div>
                  <button onClick={() => setPlaying(playing === freq.hz ? null : freq.hz)} className="btn-primary p-3 rounded-full" data-testid={`play-${freq.hz}`}>
                    {playing === freq.hz ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                  </button>
                </div>
                {playing === freq.hz && (
                  <div className="mt-6 flex items-center gap-2">
                    <Volume2 className="w-5 h-5" style={{ color: freq.color }} />
                    <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full animate-pulse" style={{ background: `linear-gradient(90deg, ${freq.color}, transparent)`, width: '60%' }} />
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SoundHealing;
