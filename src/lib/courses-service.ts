import { supabase, isSupabaseConfigured } from './supabase';

export interface Course {
  id: string;
  title: string;
  progress: number;
  icon_name: string;
  created_at: string;
}

export const MOCK_COURSES: Course[] = [
  {
    id: 'mock-1',
    title: 'Advanced React Patterns',
    progress: 78,
    icon_name: 'Layers',
    created_at: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'mock-2',
    title: 'Next.js Core Architecture',
    progress: 45,
    icon_name: 'Cpu',
    created_at: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'mock-3',
    title: 'Framer Motion & Hardware Acceleration',
    progress: 92,
    icon_name: 'Zap',
    created_at: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: 'mock-4',
    title: 'Supabase Database Design',
    progress: 60,
    icon_name: 'Database',
    created_at: new Date().toISOString()
  }
];

// Helper to delay response to demonstrate skeleton loading state
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getCourses(): Promise<{ data: Course[]; isMock: boolean; error: string | null }> {
  // Simulate network latency (1.2 seconds) to display the glowing skeleton animations
  await delay(1200);

  if (!isSupabaseConfigured || !supabase) {
    console.warn('Supabase not configured or credentials missing. Falling back to Mock Data.');
    return {
      data: MOCK_COURSES,
      isMock: true,
      error: 'Supabase credentials not found in env variables. Operating in local sandbox.'
    };
  }

  try {
    const { data, error } = await supabase
      .from('courses')
      .select('*')
      .order('created_at', { ascending: true });

    if (error) {
      console.warn('Supabase query failed (Operating in Sandbox):', error.message);
      return {
        data: MOCK_COURSES,
        isMock: true,
        error: `Supabase query failed: ${error.message}. Loaded mock data.`
      };
    }

    if (!data || data.length === 0) {
      return {
        data: MOCK_COURSES,
        isMock: true,
        error: 'No courses found in database. Loaded mock fallback data.'
      };
    }

    return {
      data: data as Course[],
      isMock: false,
      error: null
    };
  } catch (err: unknown) {
    console.warn('Supabase connection not available (Operating in Sandbox):', err);
    const errMsg = err instanceof Error ? err.message : String(err);
    return {
      data: MOCK_COURSES,
      isMock: true,
      error: `Network error connecting to Supabase: ${errMsg}. Loaded mock data.`
    };
  }
}
