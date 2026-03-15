"use client";

import { ReactNode } from "react";

// Lenis removed - using native browser scroll for perfect mouse wheel performance.
export default function SmoothScroller({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
