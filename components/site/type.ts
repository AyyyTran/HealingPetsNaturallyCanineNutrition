/**
 * Shared type scale — keep section / subhead / body roles consistent.
 * Mid-blue (secondary) is for fills & accents, not small text on light panels.
 */
export const type = {
  /** Section titles (Plans, About, Reviews, …) */
  section: "text-3xl font-semibold text-darkblue sm:text-4xl",
  /** Large in-section titles (My Story) — one step under section */
  subsection: "text-2xl font-semibold text-darkblue sm:text-3xl",
  /** Card / block titles (Experience, plan names, Why Consult) */
  subhead: "text-xl font-semibold text-darkblue",
  /** Small labels above a story block — navy + light tracking for contrast */
  eyebrow:
    "text-sm font-semibold tracking-[0.08em] text-darkblue uppercase",
  /** Short line under a section/subsection title */
  lede: "text-base leading-relaxed text-darkblue/80 sm:text-lg",
  /** Default body copy on light backgrounds */
  body: "text-base leading-relaxed text-darkblue/90 sm:text-lg",
  /** Body on secondary / darkblue panels */
  bodyOnDark: "text-base leading-relaxed text-white/95 sm:text-lg",
  /** Price / accent number only */
  accent: "text-2xl font-bold text-secondary",
} as const;
