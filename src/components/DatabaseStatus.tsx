'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Database, CheckCircle2, AlertCircle, Copy, Check, X, ShieldAlert } from 'lucide-react';

interface DatabaseStatusProps {
  isMock: boolean;
  error: string | null;
}

export default function DatabaseStatus({ isMock, error }: DatabaseStatusProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const sqlSchema = `-- Create courses table
create table courses (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  progress integer not null default 0,
  icon_name text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Seed mock course data
insert into courses (title, progress, icon_name) values
  ('Advanced React Patterns', 78, 'Layers'),
  ('Next.js Core Architecture', 45, 'Cpu'),
  ('Framer Motion & Hardware Acceleration', 92, 'Zap'),
  ('Supabase Database Design', 60, 'Database');`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(sqlSchema);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      {/* Tiny Status Badge */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(true)}
        className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold backdrop-blur-md border cursor-pointer transition-all duration-300 ${
          isMock 
            ? 'bg-amber-500/10 border-amber-500/30 text-amber-400 shadow-amber-500/5 hover:bg-amber-500/20' 
            : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400 shadow-emerald-500/5 hover:bg-emerald-500/20'
        }`}
        aria-label="Database Status"
      >
        <span className={`relative flex h-2 w-2`}>
          <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
            isMock ? 'bg-amber-400' : 'bg-emerald-400'
          }`}></span>
          <span className={`relative inline-flex rounded-full h-2 w-2 ${
            isMock ? 'bg-amber-500' : 'bg-emerald-500'
          }`}></span>
        </span>
        <Database className="w-3.5 h-3.5" />
        <span>{isMock ? 'Sandbox Mode' : 'Supabase Live'}</span>
      </motion.button>

      {/* Modal Overlay */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />

            {/* Modal Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="relative w-full max-w-2xl bg-[#0b0c10] border border-white/10 rounded-2xl p-6 shadow-2xl z-10 overflow-hidden"
            >
              {/* Mesh Accent Grid */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-accent-purple/20 to-transparent rounded-full filter blur-2xl pointer-events-none" />

              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-xl ${isMock ? 'bg-amber-500/10 text-amber-400' : 'bg-emerald-500/10 text-emerald-400'}`}>
                    <Database className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-white">Database Environment Status</h3>
                    <p className="text-xs text-text-secondary mt-0.5">
                      {isMock ? 'Currently operating in offline demo mode.' : 'Connected successfully to active Supabase schema.'}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-lg border border-white/5 bg-white/5 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Status Message */}
              <div className="mb-6 p-4 rounded-xl bg-white/5 border border-white/5 space-y-3">
                {isMock ? (
                  <div className="flex gap-3 text-sm">
                    <ShieldAlert className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                    <div className="text-slate-300 leading-relaxed">
                      <p className="font-semibold text-amber-400 mb-1">Supabase variables missing or invalid</p>
                      <p className="text-xs">
                        The application is reading mock data because `NEXT_PUBLIC_SUPABASE_URL` or `NEXT_PUBLIC_SUPABASE_ANON_KEY` are not set in `.env.local`. 
                        Provide these credentials and restart the dev server to fetch live from Supabase.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="flex gap-3 text-sm">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <div className="text-slate-300 leading-relaxed">
                      <p className="font-semibold text-emerald-400 mb-1">Live Supabase Connection Active</p>
                      <p className="text-xs">
                        Connected to your Supabase project. Course tiles are loaded directly from the database table in real-time.
                      </p>
                    </div>
                  </div>
                )}

                {error && (
                  <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20 flex gap-2 text-xs text-red-400">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    <span className="truncate">{error}</span>
                  </div>
                )}
              </div>

              {/* SQL setup copy instructions */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">SQL Schema Script</span>
                  <button
                    onClick={copyToClipboard}
                    className="flex items-center gap-1.5 text-xs text-accent-cyan hover:text-white bg-accent-cyan/10 border border-accent-cyan/20 px-3 py-1.5 rounded-lg transition-all cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Script</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="relative">
                  <pre className="text-xs bg-[#050508] border border-white/5 rounded-xl p-4 overflow-x-auto text-emerald-400 font-mono h-48 select-all">
                    {sqlSchema}
                  </pre>
                </div>
              </div>

              {/* Bottom Instructions */}
              <div className="mt-6 pt-4 border-t border-white/5 flex justify-end">
                <button
                  onClick={() => setIsOpen(false)}
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-accent-purple to-accent-cyan text-white font-medium text-xs hover:opacity-90 shadow-md shadow-accent-purple/10 cursor-pointer"
                >
                  Dismiss Guide
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
