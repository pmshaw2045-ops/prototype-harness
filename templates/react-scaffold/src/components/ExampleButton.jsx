/*
 * ============================================
 * AGENT: Create one .jsx file per interactive
 * component here. Reference interaction-patterns.html
 * for the full catalog of 27 component types.
 *
 * Each component must cover states:
 *   default / hover / active / disabled
 *   + loading / empty / error (data components)
 * ============================================
 */

// Example placeholder — AGENT: delete and replace with real components.
export function ExampleButton({ children, variant = 'primary', ...props }) {
  const base = "px-md py-sm rounded-lg font-semibold text-sm transition-all duration-150"
  const variants = {
    primary: "bg-accent text-white hover:bg-accent-hover active:scale-[0.97] disabled:opacity-40",
    secondary: "bg-surface text-text-primary hover:bg-border disabled:opacity-40",
    ghost: "text-text-secondary hover:bg-surface disabled:opacity-40",
  }
  return (
    <button className={`${base} ${variants[variant] || variants.primary}`} {...props}>
      {children}
    </button>
  )
}
