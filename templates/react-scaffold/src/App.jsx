/*
 * ============================================
 * AGENT: This is the root component.
 *
 * After Phase 3 (DESIGN.md) + Checkpoint 1
 * (layout + style selected), replace this
 * file with the prototype's main layout.
 *
 * Reference:
 *   - layout-gallery.html for layout structure
 *   - interaction-patterns.html for components
 *   - style-gallery.html for visual tokens
 *   - DESIGN.md for exact Tailwind token values
 * ============================================
 */

export default function App() {
  return (
    <div className="min-h-screen bg-background text-text-primary font-sans text-base">
      {/* 
        AGENT: Replace this placeholder with the 
        selected layout from Checkpoint 1 item 3.
        Import components from src/components/.
      */}
      <header className="bg-primary text-white p-lg font-bold text-lg">
        Prototype Harness — React Scaffold
      </header>
      <main className="p-lg">
        <p className="text-text-secondary text-sm">
          Tailwind tokens mapped from DESIGN.md.
          Run <code className="font-mono bg-surface px-xs py-0.5 rounded-sm">npm run dev</code> to start.
        </p>
      </main>
    </div>
  )
}
