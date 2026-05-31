'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  BookOpen, 
  BarChart3, 
  Award, 
  Settings, 
  ChevronLeft, 
  ChevronRight,
  Sparkles
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const navItems = [
    { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
    { id: 'courses', name: 'Courses', icon: BookOpen },
    { id: 'analytics', name: 'Analytics', icon: BarChart3 },
    { id: 'achievements', name: 'Achievements', icon: Award },
    { id: 'settings', name: 'Settings', icon: Settings },
  ];

  return (
    <>
      {/* Desktop & Tablet Sidebar */}
      <nav 
        className={`hidden md:flex flex-col relative border-r border-white/5 bg-brand-bg/50 backdrop-blur-xl h-screen transition-all duration-300 ease-in-out ${
          isCollapsed ? 'w-20' : 'w-64'
        } z-30`}
      >
        {/* Logo / Header */}
        <div className="flex items-center h-20 px-6 border-b border-white/5 gap-3">
          <motion.div 
            className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-tr from-accent-purple to-accent-cyan shadow-lg shadow-accent-purple/20"
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          >
            <Sparkles className="w-4 h-4 text-white" />
          </motion.div>
          
          <AnimatePresence>
            {!isCollapsed && (
              <motion.span 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="font-bold text-lg bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent truncate"
              >
                Aether<span className="text-accent-purple text-glow-purple font-medium">Labs</span>
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        {/* Navigation Items */}
        <ul className="flex-1 px-4 py-6 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <li key={item.id} className="relative">
                <button
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center w-full px-4 py-3.5 rounded-xl transition-colors duration-200 group text-left ${
                    isActive 
                      ? 'text-white' 
                      : 'text-text-secondary hover:text-white'
                  }`}
                  aria-label={item.name}
                >
                  {/* Sliding active pill background */}
                  {isActive && (
                    <motion.div
                      layoutId="active-indicator"
                      className="absolute inset-0 bg-gradient-to-r from-accent-purple/20 to-accent-cyan/10 border-l-2 border-accent-purple rounded-xl -z-10"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}

                  <Icon className={`w-5 h-5 flex-shrink-0 transition-transform duration-200 group-hover:scale-110 ${
                    isActive ? 'text-accent-purple' : ''
                  }`} />
                  
                  <AnimatePresence>
                    {!isCollapsed && (
                      <motion.span 
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        className="ml-4 text-sm font-medium tracking-wide truncate"
                      >
                        {item.name}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              </li>
            );
          })}
        </ul>

        {/* Collapse Toggle Button */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="absolute bottom-6 -right-3.5 flex items-center justify-center w-7 h-7 rounded-full bg-card-dark border border-white/10 hover:border-accent-purple/50 text-text-secondary hover:text-white transition-all cursor-pointer shadow-lg shadow-black/50"
          aria-label="Toggle Sidebar"
        >
          {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </nav>

      {/* Mobile Navigation Drawer (Bottom Bar) */}
      <nav 
        className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-card-dark/80 backdrop-blur-lg border-t border-white/5 z-40 px-4 py-2"
      >
        <ul className="flex justify-around items-center h-full">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <li key={item.id} className="relative flex-1 max-w-[80px]">
                <button
                  onClick={() => setActiveTab(item.id)}
                  className="flex flex-col items-center justify-center w-full h-full py-1 text-xs font-medium"
                  aria-label={item.name}
                >
                  {/* Sliding active pill indicator (small top line or glow dot) */}
                  {isActive && (
                    <motion.div
                      layoutId="active-indicator-mobile"
                      className="absolute top-[-8px] left-1/2 -translate-x-1/2 w-8 h-1 bg-gradient-to-r from-accent-purple to-accent-cyan rounded-full"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}

                  <Icon className={`w-5 h-5 transition-transform duration-200 ${
                    isActive ? 'text-accent-purple scale-110' : 'text-text-secondary'
                  }`} />
                  
                  <span className={`text-[10px] mt-1 truncate ${
                    isActive ? 'text-white font-medium' : 'text-text-secondary'
                  }`}>
                    {item.name}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
