"use client";

import { motion, useReducedMotion } from "motion/react";

/** Subtle page-transition on route change. */
export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  // Same `initial` on server and client (avoids a hydration mismatch); reduced motion just makes it instant.
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={reduce ? { duration: 0 } : { duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
