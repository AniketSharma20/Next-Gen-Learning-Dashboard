'use client';

import React from 'react';

export default function Loading() {
  // Skeleton representations of each Bento Grid card
  return (
    <div className="flex-1 flex flex-col lg:flex-row h-screen overflow-hidden bg-bg-dark">
      {/* Sidebar Skeleton (Collapsible placeholder) */}
      <div className="hidden md:flex flex-col w-64 border-r border-white/5 bg-[#0a0b10] h-screen p-6 justify-between">
        <div className="space-y-8">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg skeleton-shimmer" />
            <div className="w-24 h-5 rounded-md skeleton-shimmer" />
          </div>
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="w-full h-11 rounded-xl skeleton-shimmer" />
            ))}
          </div>
        </div>
        <div className="w-12 h-6 rounded-full skeleton-shimmer self-end" />
      </div>

      {/* Main Content Area Skeleton */}
      <div className="flex-1 overflow-y-auto p-6 md:p-8 lg:p-10 space-y-8">
        {/* Top Header Row Skeleton */}
        <div className="flex justify-between items-center">
          <div className="space-y-2">
            <div className="w-48 h-7 rounded-lg skeleton-shimmer" />
            <div className="w-32 h-4 rounded-md skeleton-shimmer" />
          </div>
          <div className="w-28 h-7 rounded-full skeleton-shimmer" />
        </div>

        {/* Bento Grid Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-auto">
          {/* Hero Card Skeleton */}
          <div className="md:col-span-2 h-[220px] rounded-2xl border border-white/5 bg-card-dark p-6 md:p-8 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-28 h-5 rounded-full skeleton-shimmer" />
              <div className="w-72 h-8 rounded-lg skeleton-shimmer" />
              <div className="w-96 h-4 rounded-md skeleton-shimmer" />
            </div>
            <div className="flex justify-between items-center">
              <div className="w-40 h-4 rounded-md skeleton-shimmer" />
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5, 6, 7].map((i) => (
                  <div key={i} className="w-8 h-8 rounded-lg skeleton-shimmer" />
                ))}
              </div>
            </div>
          </div>

          {/* Achievements Card Skeleton */}
          <div className="md:col-span-2 lg:col-span-1 h-[220px] rounded-2xl border border-white/5 bg-card-dark p-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <div className="flex gap-3 items-center">
                  <div className="w-9 h-9 rounded-lg skeleton-shimmer" />
                  <div className="w-32 h-5 rounded-md skeleton-shimmer" />
                </div>
                <div className="w-12 h-5 rounded-md skeleton-shimmer" />
              </div>
              <div className="space-y-2">
                <div className="w-full h-3 rounded-md skeleton-shimmer" />
                <div className="w-full h-2 rounded-full bg-white/5" />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-16 rounded-xl skeleton-shimmer" />
              ))}
            </div>
          </div>

          {/* 4 Course Cards Skeletons */}
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-[180px] rounded-2xl border border-white/5 bg-card-dark p-6 flex flex-col justify-between">
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 rounded-xl skeleton-shimmer" />
                <div className="space-y-2 flex-1">
                  <div className="w-full h-5 rounded-md skeleton-shimmer" />
                  <div className="w-24 h-4 rounded-md skeleton-shimmer" />
                </div>
              </div>
              <div className="space-y-2">
                <div className="w-full h-2 rounded-full bg-white/5" />
              </div>
            </div>
          ))}

          {/* Activity Graph Card Skeleton */}
          <div className="md:col-span-2 h-[220px] rounded-2xl border border-white/5 bg-card-dark p-6 flex flex-col justify-between">
            <div className="flex justify-between items-center">
              <div className="flex gap-3 items-center">
                <div className="w-9 h-9 rounded-lg skeleton-shimmer" />
                <div className="w-40 h-5 rounded-md skeleton-shimmer" />
              </div>
              <div className="w-28 h-6 rounded-md skeleton-shimmer" />
            </div>
            <div className="h-20 w-full rounded-xl skeleton-shimmer" />
            <div className="flex justify-between items-center">
              <div className="w-32 h-4 rounded-md skeleton-shimmer" />
              <div className="w-48 h-4 rounded-md skeleton-shimmer" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
