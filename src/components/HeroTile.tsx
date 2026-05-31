'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Flame, Sparkles, Calendar } from 'lucide-react';

export default function HeroTile() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const date = new Date();
      setTime(
        date.toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        })
      );
    };

    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  const weekDays = [
    { day: 'M', checked: true },
    { day: 'T', checked: true },
    { day: 'W', checked: true },
    { day: 'T', checked: true },
    { day: 'F', checked: false },
    { day: 'S', checked: false },
    { day: 'S', checked: false },
  ];

  return (
    <article className="relative overflow-hidden rounded-2xl bg-card-dark border border-white/5 p-6 md:p-8 flex flex-col justify-between min-h-[220px] shadow-lg group">
      {/* Background Mesh Gradients */}
      <div className="absolute inset-0 bg-gradient-to-r from-accent-purple/10 via-transparent to-accent-cyan/10 opacity-30 group-hover:opacity-50 transition-opacity duration-500 pointer-events-none" />
      <div className="absolute -right-24 -bottom-24 w-64 h-64 bg-accent-purple/10 rounded-full filter blur-3xl pointer-events-none" />
      
      {/* Top Section: Welcome Info */}
      <div className="relative flex flex-col md:flex-row justify-between gap-4 items-start z-10">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="flex items-center gap-1 text-xs font-semibold text-accent-cyan tracking-wider uppercase bg-accent-cyan/10 px-2.5 py-1 rounded-full">
              <Sparkles className="w-3 h-3" />
              Next-Gen Learning
            </span>
            <span className="text-xs text-text-secondary font-mono">{time}</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-white">
            Welcome back, <span className="bg-gradient-to-r from-white via-slate-200 to-accent-cyan bg-clip-text text-transparent">Alex</span>
          </h2>
          <p className="text-text-secondary text-sm mt-1.5 max-w-md">
            Ready to level up your engineering skills today? You are outperforming 88% of your peers. Keep it up!
          </p>
        </div>

        {/* Streak Visualizer Badge */}
        <motion.div 
          className="flex items-center gap-3 bg-[#151720] border border-white/10 p-3 rounded-xl shadow-lg"
          whileHover={{ scale: 1.02 }}
        >
          {/* Flame Icon with Flickering & Pulsing motion */}
          <div className="relative">
            <motion.div
              animate={{ 
                scale: [1, 1.15, 1],
                opacity: [0.5, 0.8, 0.5]
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
              className="absolute inset-0 bg-accent-orange/40 rounded-full filter blur-md"
            />
            <motion.div
              animate={{ 
                y: [0, -3, 0],
                rotate: [0, 3, -3, 0]
              }}
              transition={{ 
                duration: 1.5, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
              className="relative p-2.5 bg-accent-orange/20 border border-accent-orange/40 text-accent-orange rounded-lg"
            >
              <Flame className="w-6 h-6 fill-accent-orange" />
            </motion.div>
          </div>

          <div>
            <div className="text-[10px] uppercase font-bold text-text-secondary tracking-wider">Current Streak</div>
            <div className="text-xl font-black text-white flex items-baseline gap-1">
              <span>12</span>
              <span className="text-xs font-semibold text-accent-orange">DAYS</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom Section: Week Progress Calendar */}
      <div className="relative mt-6 pt-4 border-t border-white/5 z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-xs font-medium text-text-secondary">
          <Calendar className="w-4 h-4 text-accent-purple" />
          <span>Weekly Learning Path Tracker</span>
        </div>

        {/* Calendar days checklist */}
        <div className="flex gap-2">
          {weekDays.map((day, i) => (
            <div key={i} className="flex flex-col items-center gap-1.5">
              <motion.div 
                className={`w-8 h-8 rounded-lg flex items-center justify-center border text-xs font-bold transition-all ${
                  day.checked 
                    ? 'bg-gradient-to-tr from-accent-purple to-accent-cyan border-transparent text-white shadow-md shadow-accent-purple/20' 
                    : 'bg-white/5 border-white/5 text-text-secondary hover:border-white/15'
                }`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                {day.day}
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}
