'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CalendarRange, Activity, Flame } from 'lucide-react';

interface ActivityCell {
  date: string;
  hours: number;
  level: 0 | 1 | 2 | 3 | 4;
}

// Seed repeatable but realistic looking contribution data
const generateActivityData = (): ActivityCell[][] => {
  const data: ActivityCell[][] = [];
  const baseDate = new Date(2026, 2, 1); // Start from March 1st

  for (let day = 0; day < 7; day++) {
    const row: ActivityCell[] = [];
    for (let week = 0; week < 22; week++) {
      const cellDate = new Date(baseDate);
      cellDate.setDate(baseDate.getDate() + (week * 7 + day));
      
      // Generate deterministic pseudo-random hours weighted towards low values
      const noise = Math.sin(day * 0.5) * Math.cos(week * 0.3);
      const rand = Math.abs((Math.sin(day * 13.9898 + week * 78.233) * 43758.5453) % 1);
      let hours = 0;
      let level: 0 | 1 | 2 | 3 | 4 = 0;

      if (rand > 0.4) {
        hours = Math.max(0, Math.floor((rand * 5 + noise * 2) * 10) / 10);
        if (hours > 0 && hours <= 1.5) level = 1;
        else if (hours > 1.5 && hours <= 3) level = 2;
        else if (hours > 3 && hours <= 4.5) level = 3;
        else if (hours > 4.5) level = 4;
      }

      const monthStr = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][cellDate.getMonth()];

      row.push({
        date: `${monthStr} ${cellDate.getDate()}, ${cellDate.getFullYear()}`,
        hours,
        level,
      });
    }
    data.push(row);
  }
  return data;
};

const staticActivityData = generateActivityData();

export default function ActivityTile() {
  const [hoveredCell, setHoveredCell] = useState<{
    cell: ActivityCell;
    x: number;
    y: number;
  } | null>(null);

  // Generate 7 rows (days) x 20 columns (weeks) of mock learning activity
  const daysOfWeek = ['Mon', 'Wed', 'Fri'];
  const months = ['Mar', 'Apr', 'May'];

  const activityData = staticActivityData;

  // Map levels to neon purple/cyan glowing color grades
  const colorMap = {
    0: 'bg-white/5 border-transparent hover:bg-white/10',
    1: 'bg-accent-purple/20 border-accent-purple/10 hover:bg-accent-purple/30',
    2: 'bg-accent-purple/40 border-accent-purple/20 hover:bg-accent-purple/50',
    3: 'bg-accent-cyan/60 border-accent-cyan/20 hover:bg-accent-cyan/70',
    4: 'bg-accent-cyan/95 border-accent-cyan/40 hover:bg-accent-cyan/100 shadow-[0_0_8px_rgba(6,182,212,0.4)]',
  };

  const handleCellHover = (e: React.MouseEvent, cell: ActivityCell) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const parentRect = e.currentTarget.parentElement?.parentElement?.getBoundingClientRect();
    
    if (parentRect) {
      setHoveredCell({
        cell,
        x: rect.left - parentRect.left + rect.width / 2,
        y: rect.top - parentRect.top - 45,
      });
    }
  };

  return (
    <section className="relative overflow-hidden rounded-2xl bg-card-dark border border-white/5 p-6 shadow-lg flex flex-col justify-between min-h-[220px] group">
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.01] via-transparent to-transparent pointer-events-none" />

      {/* Header Info */}
      <div className="flex justify-between items-start mb-4 z-10">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-accent-cyan/10 border border-accent-cyan/20 text-accent-cyan rounded-lg">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-sm text-white">Daily Learning Activity</h3>
            <p className="text-xs text-text-secondary">Study hours logged over past 22 weeks</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-xs text-text-secondary bg-[#151720] border border-white/5 px-2.5 py-1.5 rounded-lg">
          <CalendarRange className="w-3.5 h-3.5 text-accent-purple" />
          <span className="font-mono">154.2 hrs total</span>
        </div>
      </div>

      {/* Grid Container */}
      <div className="relative flex-1 flex flex-col justify-center py-2 overflow-x-auto select-none">
        
        {/* Tooltip Overlay */}
        <AnimatePresence>
          {hoveredCell && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 5 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 5 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              style={{
                position: 'absolute',
                left: hoveredCell.x,
                top: hoveredCell.y,
                transform: 'translateX(-50%)',
              }}
              className="z-20 bg-[#151720] border border-white/10 px-3 py-2 rounded-xl text-center shadow-xl pointer-events-none w-36"
            >
              <div className="text-[10px] text-text-secondary font-medium">{hoveredCell.cell.date}</div>
              <div className="text-xs font-bold text-white mt-0.5">
                {hoveredCell.cell.hours > 0 ? `${hoveredCell.cell.hours} hours` : 'No hours logged'}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Calendar Matrix */}
        <div className="flex flex-col gap-1 min-w-[340px]">
          {/* Months header labels */}
          <div className="flex gap-4 pl-8 text-[10px] text-text-secondary font-medium mb-1">
            {months.map((m, idx) => (
              <span key={idx}>{m}</span>
            ))}
          </div>

          <div className="flex flex-col gap-1">
            {activityData.map((row, rowIndex) => (
              <div key={rowIndex} className="flex items-center gap-1">
                {/* Y-axis days of week labels */}
                <div className="w-8 text-[9px] text-text-secondary font-medium select-none">
                  {rowIndex % 2 === 0 && daysOfWeek[rowIndex / 2]}
                </div>

                {/* Contribution cells */}
                <div className="flex gap-1">
                  {row.map((cell, colIndex) => (
                    <motion.div
                      key={colIndex}
                      onMouseEnter={(e) => handleCellHover(e, cell)}
                      onMouseLeave={() => setHoveredCell(null)}
                      whileHover={{ scale: 1.25, zIndex: 10 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                      className={`w-3 h-3 rounded-[2.5px] border cursor-pointer transition-colors duration-200 ${colorMap[cell.level]}`}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Legend footer */}
      <div className="flex justify-between items-center mt-3 pt-3 border-t border-white/5 text-[10px] text-text-secondary">
        <span className="flex items-center gap-1">
          <Flame className="w-3.5 h-3.5 text-accent-orange" />
          <span>Keep pushing! Daily goal is 2 hours.</span>
        </span>
        <div className="flex items-center gap-1.5">
          <span>Less</span>
          <div className="w-2.5 h-2.5 rounded-[2px] bg-white/5" />
          <div className="w-2.5 h-2.5 rounded-[2px] bg-accent-purple/20" />
          <div className="w-2.5 h-2.5 rounded-[2px] bg-accent-purple/40" />
          <div className="w-2.5 h-2.5 rounded-[2px] bg-accent-cyan/60" />
          <div className="w-2.5 h-2.5 rounded-[2px] bg-accent-cyan/100 shadow-[0_0_4px_rgba(6,182,212,0.4)]" />
          <span>More</span>
        </div>
      </div>
    </section>
  );
}
