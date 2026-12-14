'use client'

import { MotionConfig } from 'framer-motion'
import type { ReactNode } from 'react'

// Framer Motion animations follow the visitor's "reduce motion" setting (CSS ones already do, in globals.css).
export function ReducedMotion({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}
