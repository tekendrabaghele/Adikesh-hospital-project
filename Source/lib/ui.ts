/**
 * UI Design Tokens — @/lib/ui
 * Single source of truth for all reusable Tailwind class combinations.
 *
 * All tokens use CSS variable-based classes so they automatically respond
 * to the active theme (light / dark).
 */

// Layouts
export const pageWrapper = "min-h-[80vh] flex items-center justify-center py-24 px-4 bg-background";
export const section = "py-24 bg-background";
export const sectionAlt = "py-24 bg-muted/30 border-t border-border";
export const sectionHero = "relative overflow-hidden bg-background pt-20 pb-32";

// Cards
/** Hoverable action card */
export const cardHover = "group hover:-translate-y-1 transition-transform duration-300";
/** Centered auth / form card */
export const cardForm = "w-full max-w-md border-primary/20 shadow-xl";
export const cardDept = "h-full border-border/50 hover:border-primary/50 transition-colors bg-card";

// Icons
export const iconBox = "p-3 bg-primary/10 rounded-lg text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors";
export const iconBoxSm = "p-2 bg-primary/10 rounded-lg text-primary shrink-0";

// Tabs
export const tabActive = "flex-1 flex items-center justify-center gap-2 rounded-md py-2 text-sm font-medium transition-all bg-background shadow text-foreground";
export const tabInactive = "flex-1 flex items-center justify-center gap-2 rounded-md py-2 text-sm font-medium transition-all text-muted-foreground hover:text-foreground";

// Overlays — intentionally non-themed, always dark (used on top of photos)
export const imageOverlayCard = "glass border-white/10 bg-black/50 text-white backdrop-blur-xl";
export const imageGradient = "absolute inset-0 bg-gradient-to-t from-black/60 to-transparent";

// Text
export const heading2 = "text-3xl md:text-4xl font-bold mb-4";
export const subtext = "text-muted-foreground max-w-2xl mx-auto";

// Forms
export const textarea = "w-full rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring";
export const oauthButton = "w-full h-12 text-lg bg-secondary hover:bg-secondary/80 text-secondary-foreground border border-border shadow-sm flex items-center justify-center gap-3 transition-all rounded-md";

// Status Badges
export const badge: Record<string, string> = {
  REQUESTED: "text-xs font-medium px-2.5 py-0.5 rounded-full border text-yellow-700 dark:text-yellow-400 bg-yellow-50 dark:bg-yellow-900/20 border-yellow-300 dark:border-yellow-700",
  CONFIRMED: "text-xs font-medium px-2.5 py-0.5 rounded-full border text-primary bg-primary/10 border-primary/40",
  COMPLETED: "text-xs font-medium px-2.5 py-0.5 rounded-full border text-green-700 dark:text-green-400 bg-green-50 dark:bg-green-900/20 border-green-300 dark:border-green-700",
  CANCELLED: "text-xs font-medium px-2.5 py-0.5 rounded-full border text-destructive bg-destructive/10 border-destructive/40",
};
