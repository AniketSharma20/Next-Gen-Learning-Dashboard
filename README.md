# AetherLabs — Next-Gen Learning Dashboard

A high-fidelity, hardware-accelerated student learning dashboard prototype built with **Next.js 16 App Router**, **Framer Motion**, and **Tailwind CSS v4**, securely connected to a **Supabase** backend. 

---

## 🎨 Architectural & Design Choices

1. **Bento Grid System:** Organize user progress, metrics, and details into structured tiles. This avoids visual congestion and allows information to scale beautifully across desktop, tablet, and mobile layouts.
2. **Glassmorphism & Ambient Glow Mesh:** Uses deep background tones (`#050508`) with custom ambient meshes and SVG grain filters (`globals.css`) to create a gaming/ed-tech aesthetic.
3. **Preventing Cumulative Layout Shift (CLS):** Every tile operates with predefined sizes and hardware-accelerated GPU transitions (relying strictly on `transform` and `opacity` properties via Framer Motion spring physics) rather than shifting layout variables (such as margins or padding).
4. **Dynamic Lucide Mapping:** Created an explicit `iconMap` utility in `CourseTile.tsx` to safely resolve database icon strings into React component classes without loading unused SVG packages into the client bundle.

---

## ⚙️ Server vs. Client Component Split

To maximize speed, SEO efficiency, and interactive response times, we split components along strict boundaries:

* **React Server Components (RSC):**
  * `src/app/page.tsx` fetches the courses directly from Supabase (or triggers the safe mock sandbox fallback) on the server. This hides sensitive backend connections from the client and speeds up initial page paint.
* **Client Components (`'use client'`):**
  * `src/components/DashboardContainer.tsx` manages active navigation states and handles switching tabs (Dashboard grid, Course details list, Performance charts, settings portal).
  * `Sidebar.tsx` manages collapsibility and active sliding pill indicators using Framer Motion `layoutId` sharing.
  * Individual Bento tiles (`HeroTile.tsx`, `CourseTile.tsx`, `ActivityTile.tsx`, `AchievementsTile.tsx`) handle local micro-interactions like mouse-move spotlight tracking gradients, level progress sliders, dynamic time ticks, and heat map tooltips.
* **Loading Skeleton (`src/app/loading.tsx`):**
  * Next.js automatically mounts this pulsing, shimmery skeleton layout matching the Bento Grid geometry while the Server Component performs async database queries.

---

## ⚠️ Challenges Faced & Resolutions

### 1. React Hydration Mismatch
* **Challenge:** Using `Math.random()` and `Date.toLocaleDateString()` inside the contribution matrix generated different markup on the Server (SSR) and Client, causing React hydration mismatches.
* **Resolution:** Replaced `Math.random` with a deterministic, math-based sine wave pseudo-random number generator (PRNG) and manually formatted dates. This ensures both server and client generate the exact same visual grids.

### 2. Windows PowerShell Script Execution Block
* **Challenge:** System execution policies restricted running node scripts (like `npm` or `npx` wrappers) in PowerShell.
* **Resolution:** Solved by running commands inside CMD shells (e.g. `npm.cmd` or wrapping script commands using `cmd /c "npm run dev"`).

### 3. Blocked HMR Network Cross-Origin Requests
* **Challenge:** When accessing the dashboard from other local devices (like a mobile phone to test layouts), Next.js blocked Hot Module Replacement connection requests.
* **Resolution:** Added `allowedDevOrigins: ['10.251.251.119']` inside `next.config.ts` to explicitly trust local dev origins.

### 4. Framer Motion Animation Types in TypeScript
* **Challenge:** Inline animation configurations inferred spring transition `type` parameters as generic strings, triggering compiler type checks.
* **Resolution:** Imported and explicitly annotated the configurations with Framer Motion's `Variants` type.

---

## 🚀 Getting Started

### Prerequisites
Add a `.env.local` file to the project root with your credentials:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```
*(If left empty, the project automatically switches to a full-featured Sandbox Mock dataset.)*

### Run Dev Server
```bash
# If on PowerShell with execution restrictions:
npm.cmd run dev

# Or using CMD wrapper:
cmd /c "npm run dev"
```

Open [http://localhost:3000](http://localhost:3000) to view.

