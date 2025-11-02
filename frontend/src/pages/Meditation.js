import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../App';
import { Play, Pause, RotateCcw, Clock } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import axios from 'axios';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const Meditation = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('guided');
  const [isPlaying, setIsPlaying] = useState(false);
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes default
  const [duration, setDuration] = useState(600);
  const timerRef = useRef(null);

  useEffect(() => {
    if (isPlaying && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      handleComplete();
    }
    return () => clearInterval(timerRef.current);
  }, [isPlaying, timeLeft]);

  const handleComplete = async () => {
    setIsPlaying(false);
    
    try {
      await axios.post(`${API}/meditation/sessions`, {
        id: `session_${Date.now()}`,
        user_id: user.uid,
        type: activeTab,
        duration: duration - timeLeft,
        timestamp: new Date().toISOString()
      });
      alert('Session complete! Well done.');
    } catch (error) {
      console.error('Error saving session:', error);
    }
  };

  const toggleTimer = () => {
    setIsPlaying(!isPlaying);
  };

  const resetTimer = () => {
    setIsPlaying(false);
    setTimeLeft(duration);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = ((duration - timeLeft) / duration) * 283;

  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h1
            className="text-4xl sm:text-5xl font-bold mb-4 gradient-text"
            style={{ fontFamily: 'Cinzel Display' }}
            data-testid="meditation-title"
          >
            Meditation
          </h1>
          <p className="text-lg text-white/70">Find your center through ancient practices</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-12 glass rounded-full p-1" data-testid="meditation-tabs">
            <TabsTrigger
              value="mudra"
              data-testid="mudra-tab"
              className="rounded-full data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#00FFC6] data-[state=active]:to-[#1ED5A6] data-[state=active]:text-[#0A0F0F]"
            >
              Mudra
            </TabsTrigger>
            <TabsTrigger
              value="guided"
              data-testid="guided-tab"
              className="rounded-full data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#00FFC6] data-[state=active]:to-[#1ED5A6] data-[state=active]:text-[#0A0F0F]"
            >
              Guided
            </TabsTrigger>
            <TabsTrigger
              value="sound"
              data-testid="sound-tab"
              className="rounded-full data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#00FFC6] data-[state=active]:to-[#1ED5A6] data-[state=active]:text-[#0A0F0F]"
            >
              Sound
            </TabsTrigger>
          </TabsList>

          <TabsContent value="mudra" className="space-y-8">
            <div className="glass p-8 rounded-2xl">
              <h3 className="text-2xl font-semibold mb-4" style={{ fontFamily: 'Cinzel Display' }}>
                Mudra Meditation
              </h3>
              <p className="text-white/70 mb-6">
                Practice sacred hand gestures to channel energy and enhance consciousness.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white/5 p-4 rounded-xl">
                  <h4 className="font-semibold mb-2 text-[#00FFC6]">Gyan Mudra</h4>
                  <p className="text-sm text-white/60">Enhances knowledge and concentration</p>
                </div>
                <div className="bg-white/5 p-4 rounded-xl">
                  <h4 className="font-semibold mb-2 text-[#00FFC6]">Prana Mudra</h4>
                  <p className="text-sm text-white/60">Activates dormant energy</p>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="guided" className="space-y-8">
            <div className="glass p-8 rounded-2xl">
              <h3 className="text-2xl font-semibold mb-4" style={{ fontFamily: 'Cinzel Display' }}>
                Guided Meditation
              </h3>
              <p className="text-white/70 mb-6">
                Follow voice-guided sessions for deep relaxation and mindfulness.
              </p>
            </div>
          </TabsContent>

          <TabsContent value="sound" className="space-y-8">
            <div className="glass p-8 rounded-2xl">
              <h3 className="text-2xl font-semibold mb-4" style={{ fontFamily: 'Cinzel Display' }}>
                Sound Meditation
              </h3>
              <p className="text-white/70 mb-6">
                Immerse in healing frequencies and ambient soundscapes.
              </p>
            </div>
          </TabsContent>
        </Tabs>

        <div className="glass p-12 rounded-3xl mt-12 text-center" data-testid="meditation-timer">
          <h3 className="text-2xl font-semibold mb-8" style={{ fontFamily: 'Cinzel Display' }}>
            Meditation Timer
          </h3>

          <div className="flex items-center justify-center gap-4 mb-8">
            {[5, 10, 15, 20].map((mins) => (
              <button
                key={mins}
                onClick={() => {
                  setDuration(mins * 60);
                  setTimeLeft(mins * 60);
                  setIsPlaying(false);
                }}
                className={`px-4 py-2 rounded-full transition-all ${
                  duration === mins * 60
                    ? 'bg-gradient-to-r from-[#00FFC6] to-[#1ED5A6] text-[#0A0F0F]'
                    : 'bg-white/5 hover:bg-white/10'
                }`}
                data-testid={`duration-${mins}min`}
              >
                {mins} min
              </button>
            ))}
          </div>

          <div className="relative inline-block mb-8">
            <svg className="w-64 h-64 transform -rotate-90">
              <defs>
                <linearGradient id="timer-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#00FFC6" />
                  <stop offset="100%" stopColor="#1ED5A6" />
                </linearGradient>
              </defs>
              <circle
                cx="128"
                cy="128"
                r="45"
                stroke="rgba(255,255,255,0.1)"
                strokeWidth="8"
                fill="none"
              />
              <circle
                cx="128"
                cy="128"
                r="45"
                stroke="url(#timer-gradient)"
                strokeWidth="8"
                fill="none"
                strokeDasharray="283"
                strokeDashoffset={283 - progress}
                strokeLinecap="round"
                className="transition-all duration-1000"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-4xl font-bold gradient-text" data-testid="timer-display">
                  {formatTime(timeLeft)}
                </div>
                <div className="text-sm text-white/50 mt-2">
                  <Clock className="w-4 h-4 inline mr-1" />
                  {formatTime(duration)}
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-4">
            <button
              onClick={toggleTimer}
              data-testid="timer-play-pause"
              className="btn-primary flex items-center gap-2"
            >
              {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
              {isPlaying ? 'Pause' : 'Start'}
            </button>
            <button
              onClick={resetTimer}
              data-testid="timer-reset"
              className="btn-secondary flex items-center gap-2"
            >
              <RotateCcw className="w-5 h-5" />
              Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Meditation;
