import { motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/utils'

interface InteractiveHoverButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  icon?: boolean
  asChild?: boolean
}

export function InteractiveHoverButton({ children, className, icon = true, ...props }: InteractiveHoverButtonProps) {
  const reduceMotion = useReducedMotion()
  return (
    <motion.button
      type="button"
      whileHover={reduceMotion ? undefined : { y: -2 }}
      whileTap={reduceMotion ? undefined : { scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 380, damping: 24 }}
      className={cn('interactive-hover-button group inline-flex min-h-12 items-center justify-center gap-4 border border-[var(--bronze)] bg-transparent px-5 py-3 text-[11px] tracking-wide text-[var(--ink)] transition-colors duration-300 hover:border-[var(--green)] hover:bg-[var(--green)] hover:text-[var(--ivory)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--bronze)] disabled:pointer-events-none disabled:opacity-50', className)}
      {...props}
    >
      <span>{children}</span>
      {icon && <motion.span className="inline-flex" initial={false} whileHover={reduceMotion ? undefined : { x: 3, y: -3 }}><ArrowUpRight size={15} strokeWidth={1.5} /></motion.span>}
    </motion.button>
  )
}
