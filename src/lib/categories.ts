/**
 * Product category constants for filtering
 */

export const CATEGORIES = [
  "All",
  "Smart Feeders",
  "AI Health Trackers",
  "Interactive Play",
  "Smart Wearables",
  "Automated Care",
] as const;

export type Category = (typeof CATEGORIES)[number];
