'use client';

import React from 'react';
import { motion, Variants } from 'framer-motion';
import { Course } from '@/lib/courses-service';
import HeroTile from './HeroTile';
import CourseTile from './CourseTile';
import ActivityTile from './ActivityTile';
import AchievementsTile from './AchievementsTile';

interface BentoGridProps {
  courses: Course[];
}

export default function BentoGrid({ courses }: BentoGridProps) {
  // Staggered entrance animation configurations
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 24 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 120,
        damping: 18,
      },
    },
  };

  return (
    <motion.main
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-auto"
    >
      {/* Row 1: Hero Tile + Achievements Tile */}
      <motion.div variants={itemVariants} className="md:col-span-2">
        <HeroTile />
      </motion.div>

      <motion.div variants={itemVariants} className="md:col-span-2 lg:col-span-1">
        <AchievementsTile />
      </motion.div>

      {/* Row 2: Dynamic Course Tiles fetched from Supabase */}
      {courses.map((course) => (
        <motion.div key={course.id} variants={itemVariants}>
          <CourseTile course={course} />
        </motion.div>
      ))}

      {/* Row 3: Activity Tile */}
      <motion.div variants={itemVariants} className="md:col-span-2">
        <ActivityTile />
      </motion.div>
    </motion.main>
  );
}
