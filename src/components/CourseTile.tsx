'use client';

import React, { useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import * as Icons from 'lucide-react';
import { Course } from '@/lib/courses-service';

interface CourseTileProps {
  course: Course;
}

// Map database string representations to Lucide React component objects
const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Layers: Icons.Layers,
  Cpu: Icons.Cpu,
  Zap: Icons.Zap,
  Database: Icons.Database,
  BookOpen: Icons.BookOpen,
  Code: Icons.Code,
  GraduationCap: Icons.GraduationCap,
};

export default function CourseTile({ course }: CourseTileProps) {
  // Resolve icon, fallback to BookOpen if not found
  const IconComponent = iconMap[course.icon_name] || Icons.BookOpen;

  // Set up custom mouse-move card gradients for advanced "3D glow grid" effects
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = ({ currentTarget, clientX, clientY }: React.MouseEvent) => {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  };

  // Animate the progress bar width on load (from 0 to progress)
  const progressSpring = useSpring(0, { stiffness: 60, damping: 15 });

  useEffect(() => {
    // Small timeout to allow staggered parent animations to load first
    const timer = setTimeout(() => {
      progressSpring.set(course.progress);
    }, 500);
    return () => clearTimeout(timer);
  }, [course.progress, progressSpring]);

  // Transform coordinates into radial gradient positions
  const radialGlowBg = useTransform(
    [mouseX, mouseY],
    ([x, y]) => `radial-gradient(180px circle at ${x}px ${y}px, rgba(139, 92, 246, 0.15) 0%, transparent 80%)`
  );

  return (
    <motion.article
      onMouseMove={handleMouseMove}
      whileHover={{ y: -4, scale: 1.015 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="hardware-accelerated relative overflow-hidden rounded-2xl bg-card-dark border border-white/5 p-6 flex flex-col justify-between h-[180px] shadow-lg group hover:border-white/10"
    >
      {/* Background grain texture */}
      <div className="absolute inset-0 grain-overlay opacity-30 pointer-events-none" />

      {/* Dynamic Hover Spotlight Gradient */}
      <motion.div 
        className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: radialGlowBg }}
      />

      {/* Content Top: Icon + Title */}
      <div className="relative z-10 flex gap-4 items-start">
        <div className="p-3 rounded-xl bg-white/5 border border-white/5 group-hover:border-accent-purple/30 group-hover:bg-accent-purple/10 text-text-secondary group-hover:text-accent-purple transition-all duration-300">
          <IconComponent className="w-6 h-6" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-base text-white tracking-tight leading-snug group-hover:text-glow-purple truncate">
            {course.title}
          </h3>
          <p className="text-xs text-text-secondary mt-1">Active Syllabus</p>
        </div>
      </div>

      {/* Content Bottom: Progress Bar */}
      <div className="relative z-10 space-y-2.5">
        <div className="flex justify-between items-end text-xs font-semibold">
          <span className="text-text-secondary">Progress</span>
          <span className="text-accent-cyan font-mono">{course.progress}%</span>
        </div>
        
        {/* Track bar */}
        <div className="w-full h-2 rounded-full bg-white/5 border border-white/5 overflow-hidden">
          <motion.div
            style={{ width: useTransform(progressSpring, (val) => `${val}%`) }}
            className="h-full bg-gradient-to-r from-accent-purple to-accent-cyan rounded-full shadow-[0_0_8px_rgba(139,92,246,0.5)]"
          />
        </div>
      </div>
    </motion.article>
  );
}
