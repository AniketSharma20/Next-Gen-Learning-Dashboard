import React from 'react';
import { getCourses } from '@/lib/courses-service';
import DashboardContainer from '@/components/DashboardContainer';

// Force dynamic rendering to verify real-time data states on reload
export const dynamic = 'force-dynamic';

export default async function Page() {
  // Fetch courses from Supabase with safe sandbox mock fallback
  const { data: courses, isMock, error } = await getCourses();

  return (
    <DashboardContainer 
      courses={courses} 
      isMock={isMock} 
      error={error} 
    />
  );
}

