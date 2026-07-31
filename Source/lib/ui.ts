/**
 * UI Design Tokens — @/lib/ui
 * Single source of truth for all reusable Tailwind class combinations.
 *
 * All tokens use CSS variable-based classes so they automatically respond
 * to the active theme (light / dark).
 */

// Layouts
export const pageWrapper = "min-h-[80vh] flex items-center justify-center py-24 px-4 bg-background";
export const sectionAlt = "py-24 bg-muted/30 border-t border-border";

// Cards
/** Centered auth / form card */
export const cardForm = "w-full max-w-md border-primary/20 shadow-xl";

// Icons
export const iconBoxSm = "p-2 bg-primary/10 rounded-lg text-primary shrink-0";

// Removed unused tabs, gradient, and text styles

// Forms
export const textarea = "w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring";

// Status Badges
export const badge: Record<string, string> = {
  REQUESTED: "text-xs font-medium px-2.5 py-0.5 rounded-full border text-yellow-700 dark:text-yellow-400 bg-yellow-50 dark:bg-yellow-900/20 border-yellow-300 dark:border-yellow-700",
  CONFIRMED: "text-xs font-medium px-2.5 py-0.5 rounded-full border text-primary bg-primary/10 border-primary/40",
  COMPLETED: "text-xs font-medium px-2.5 py-0.5 rounded-full border text-green-700 dark:text-green-400 bg-green-50 dark:bg-green-900/20 border-green-300 dark:border-green-700",
  CANCELLED: "text-xs font-medium px-2.5 py-0.5 rounded-full border text-destructive bg-destructive/10 border-destructive/40",
};
