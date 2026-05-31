'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Award, Zap, Compass, Star, Sparkles } from 'lucide-react';

export default function AchievementsTile() {
  const achievements = [
    { name: 'Fast Track', desc: '4 weeks streak', icon: Zap, color: 'text-accent-cyan bg-accent-cyan/10 border-accent-cyan/20' },
    { name: 'Architect', desc: 'Built 10+ projects', icon: Compass, color: 'text-accent-purple bg-accent-purple/10 border-accent-purple/20' },
    { name: 'Elite Member', desc: 'Ranked in top 5%', icon: Star, color: 'text-accent-emerald bg-accent-emerald/10 border-accent-emerald/20' },
  ];

  return (
    <section className="relative overflow-hidden rounded-2xl bg-card-dark border border-white/5 p-6 shadow-lg flex flex-col justify-between min-h-[220px] group">
      <div className="absolute inset-0 bg-gradient-to-tr from-accent-purple/5 via-transparent to-transparent pointer-events-none" />

      {/* Top Section */}
      <div className="z-10">
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-accent-purple/10 border border-accent-purple/20 text-accent-purple rounded-lg">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-white">Achievements & Badges</h3>
              <p className="text-xs text-text-secondary">Track milestones and rewards</p>
            </div>
          </div>
          <span className="flex items-center gap-1 text-[10px] font-bold text-accent-emerald tracking-wide bg-accent-emerald/10 px-2 py-1 rounded-md border border-accent-emerald/20">
            <Sparkles className="w-2.5 h-2.5" />
            LVL 24
          </span>
        </div>

        {/* XP Level Bar */}
        <div className="space-y-1.5 mb-5">
          <div className="flex justify-between text-[11px] font-semibold text-text-secondary">
            <span>XP progression to Lvl 25</span>
            <span className="font-mono">7,420 / 10,000 XP (74%)</span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-white/5 border border-white/5 overflow-hidden">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: '74%' }}
              transition={{ delay: 0.8, duration: 1.2, ease: "easeOut" }}
              className="h-full bg-gradient-to-r from-accent-purple to-accent-cyan rounded-full shadow-[0_0_8px_rgba(6,182,212,0.4)]"
            />
          </div>
        </div>
      </div>

      {/* Badges Grid */}
      <div className="grid grid-cols-3 gap-3 z-10">
        {achievements.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={index}
              whileHover={{ y: -3, scale: 1.03 }}
              transition={{ type: 'spring', stiffness: 400, damping: 15 }}
              className="flex flex-col items-center justify-center p-3 rounded-xl bg-white/[0.02] border border-white/5 hover:border-white/10 text-center transition-colors cursor-pointer group/badge"
            >
              <div className={`p-2 rounded-xl border ${item.color} group-hover/badge:scale-110 transition-transform duration-300`}>
                <Icon className="w-4 h-4" />
              </div>
              <span className="text-[10px] font-bold text-white mt-2 truncate w-full">{item.name}</span>
              <span className="text-[8px] text-text-secondary mt-0.5 truncate w-full">{item.desc}</span>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
