'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { Course } from '@/lib/courses-service';
import Sidebar from './Sidebar';
import DatabaseStatus from './DatabaseStatus';
import BentoGrid from './BentoGrid';
import { 
  GraduationCap, 
  BarChart3, 
  Award, 
  Settings as SettingsIcon, 
  Calendar, 
  CheckCircle,
  FileSpreadsheet,
  Terminal,
  Server
} from 'lucide-react';

interface DashboardContainerProps {
  courses: Course[];
  isMock: boolean;
  error: string | null;
}

export default function DashboardContainer({ courses, isMock, error }: DashboardContainerProps) {
  const [activeTab, setActiveTab] = useState('dashboard');

  // Animation variants for tab switches
  const tabVariants: Variants = {
    initial: { opacity: 0, y: 15 },
    animate: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 300, damping: 25 } },
    exit: { opacity: 0, y: -15, transition: { duration: 0.15 } }
  };

  return (
    <div className="flex-1 flex flex-col md:flex-row min-h-screen relative bg-bg-dark select-none">
      {/* Sidebar (Adapts to desktop/tablet/mobile) */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col pb-20 md:pb-6 overflow-x-hidden">
        {/* Top Header */}
        <header className="flex justify-between items-center h-20 px-6 md:px-10 border-b border-white/5 bg-bg-dark/40 backdrop-blur-md sticky top-0 z-20">
          <div>
            <h1 className="font-black text-xl text-white tracking-tight uppercase">
              {activeTab === 'dashboard' ? 'Learning Hub' : activeTab}
            </h1>
            <p className="text-xs text-text-secondary hidden sm:block">
              {activeTab === 'dashboard' && 'Welcome back, student. Here is your overview.'}
              {activeTab === 'courses' && 'Explore all enrolled courses and certifications.'}
              {activeTab === 'analytics' && 'Detailed insights into your weekly studying progress.'}
              {activeTab === 'achievements' && 'Your earned awards, milestones, and experience levels.'}
              {activeTab === 'settings' && 'Configure database integrations and personal profiles.'}
            </p>
          </div>

          {/* Database Live/Sandbox Status Indicator */}
          <div className="flex items-center gap-3">
            <DatabaseStatus isMock={isMock} error={error} />
          </div>
        </header>

        {/* Tab Switching Content Container */}
        <main className="flex-1 p-6 md:p-10">
          <AnimatePresence mode="wait">
            {activeTab === 'dashboard' && (
              <motion.div
                key="dashboard"
                variants={tabVariants}
                initial="initial"
                animate="animate"
                exit="exit"
              >
                <BentoGrid courses={courses} />
              </motion.div>
            )}

            {activeTab === 'courses' && (
              <motion.div
                key="courses"
                variants={tabVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="space-y-6"
              >
                <div className="bg-card-dark border border-white/5 rounded-2xl p-6 md:p-8 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-accent-purple/5 rounded-full filter blur-3xl pointer-events-none" />
                  <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-accent-purple" />
                    Enrolled Syllabus ({courses.length})
                  </h2>
                  <p className="text-sm text-text-secondary max-w-xl">
                    Here you can view deep analytics of individual subjects. Select a course to view details, notes, and quiz metrics.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {courses.map((course) => (
                    <div 
                      key={course.id} 
                      className="bg-card-dark border border-white/5 hover:border-white/10 rounded-2xl p-6 flex flex-col justify-between h-48 transition-all"
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex gap-4">
                          <div className="p-3 bg-white/5 border border-white/5 rounded-xl text-accent-cyan">
                            <GraduationCap className="w-6 h-6" />
                          </div>
                          <div>
                            <h3 className="font-bold text-white text-base">{course.title}</h3>
                            <span className="text-[10px] text-accent-purple bg-accent-purple/10 px-2 py-0.5 rounded-full font-bold">ACTIVE</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs font-semibold text-text-secondary">
                          <span>Syllabus Completion</span>
                          <span className="text-accent-cyan font-mono">{course.progress}%</span>
                        </div>
                        <div className="w-full h-2 bg-white/5 border border-white/5 rounded-full overflow-hidden">
                          <div 
                            style={{ width: `${course.progress}%` }} 
                            className="h-full bg-gradient-to-r from-accent-purple to-accent-cyan rounded-full shadow-[0_0_8px_rgba(6,182,212,0.4)]"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'analytics' && (
              <motion.div
                key="analytics"
                variants={tabVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="space-y-6"
              >
                <div className="bg-card-dark border border-white/5 rounded-2xl p-6 md:p-8">
                  <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-accent-cyan" />
                    Performance Breakdown
                  </h2>
                  <p className="text-sm text-text-secondary max-w-xl">
                    Interactive charts and activity reviews illustrating daily progress, study milestones, and code challenges.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    { title: 'Total Study Time', value: '154.2 hrs', change: '+12% this week', icon: Calendar },
                    { title: 'Average Daily Focus', value: '2.4 hrs', change: '+3.1% compared to target', icon: CheckCircle },
                    { title: 'Completed Assignments', value: '18 / 20', change: '90% grade rate', icon: FileSpreadsheet },
                  ].map((stat, idx) => (
                    <div key={idx} className="bg-card-dark border border-white/5 rounded-2xl p-6 flex flex-col justify-between h-36">
                      <div className="flex justify-between items-center text-text-secondary">
                        <span className="text-xs font-semibold">{stat.title}</span>
                        <stat.icon className="w-4 h-4 text-accent-purple" />
                      </div>
                      <div>
                        <div className="text-2xl font-black text-white">{stat.value}</div>
                        <div className="text-[10px] text-accent-emerald font-semibold mt-1">{stat.change}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'achievements' && (
              <motion.div
                key="achievements"
                variants={tabVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="space-y-6"
              >
                <div className="bg-card-dark border border-white/5 rounded-2xl p-6 md:p-8">
                  <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                    <Award className="w-5 h-5 text-accent-purple" />
                    Trophy Room
                  </h2>
                  <p className="text-sm text-text-secondary max-w-xl">
                    View achievements and claims certificates. You earn certifications by scoring &gt;= 85% in course assignments.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[
                    { title: 'React Pioneer', desc: 'Finished Advanced React Patterns course', date: 'May 12, 2026', unlocked: true },
                    { title: 'Next.js Wizard', desc: 'Achieved 100% in Core Architecture quiz', date: 'May 18, 2026', unlocked: true },
                    { title: 'Hardware Accelerator', desc: 'Completed Framer Motion course', date: 'May 28, 2026', unlocked: true },
                    { title: 'SQL Commander', desc: 'Design a relational model in Supabase', date: 'Locked', unlocked: false },
                  ].map((t, idx) => (
                    <div 
                      key={idx} 
                      className={`border rounded-2xl p-5 flex flex-col justify-between h-44 transition-all ${
                        t.unlocked 
                          ? 'bg-card-dark border-white/5 hover:border-accent-purple/40 hover:bg-accent-purple/[0.02]' 
                          : 'bg-white/[0.01] border-white/5 opacity-55'
                      }`}
                    >
                      <div>
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center border text-xs mb-3 ${
                          t.unlocked ? 'bg-accent-purple/20 border-accent-purple/30 text-accent-purple' : 'bg-white/5 border-white/5 text-text-secondary'
                        }`}>
                          <Award className="w-4 h-4" />
                        </div>
                        <h3 className="font-bold text-sm text-white">{t.title}</h3>
                        <p className="text-[10px] text-text-secondary mt-1 leading-snug">{t.desc}</p>
                      </div>
                      <span className="text-[9px] font-mono text-text-secondary mt-3">{t.date}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === 'settings' && (
              <motion.div
                key="settings"
                variants={tabVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="space-y-6"
              >
                <div className="bg-card-dark border border-white/5 rounded-2xl p-6 md:p-8">
                  <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                    <SettingsIcon className="w-5 h-5 text-text-secondary" />
                    Dashboard Configuration
                  </h2>
                  <p className="text-sm text-text-secondary max-w-xl">
                    Configure your environment files, database triggers, and UI layout settings.
                  </p>
                </div>

                <div className="bg-card-dark border border-white/5 rounded-2xl p-6 space-y-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/5">
                    <div>
                      <h3 className="font-bold text-white text-sm">Supabase Integration</h3>
                      <p className="text-xs text-text-secondary mt-0.5">Toggle live database data sync options.</p>
                    </div>
                    <div className="flex gap-2">
                      <span className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono font-bold ${
                        isMock ? 'bg-amber-500/10 text-amber-400' : 'bg-emerald-500/10 text-emerald-400'
                      }`}>
                        {isMock ? <Terminal className="w-3.5 h-3.5" /> : <Server className="w-3.5 h-3.5" />}
                        {isMock ? 'Sandbox Fallback Client' : 'Connected to Supabase Node'}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h3 className="font-bold text-white text-sm">Developer Configuration Guide</h3>
                    <p className="text-xs text-text-secondary leading-relaxed">
                      To hook up this dashboard to your own database, simply edit the file <code className="text-accent-cyan font-mono bg-white/5 px-1.5 py-0.5 rounded">.env.local</code> in the project root directory and add:
                    </p>
                    <pre className="text-xs bg-[#050508] border border-white/5 rounded-xl p-4 text-emerald-400 font-mono">
                      NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co{"\n"}
                      NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.your-key-here
                    </pre>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
