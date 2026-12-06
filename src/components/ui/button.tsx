import type { ButtonHTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'outline' | 'ghost'
  size?: 'default' | 'sm' | 'lg' | 'icon'
}

export function Button({ className, variant = 'default', size = 'default', ...props }: ButtonProps) {
  return <button className={cn(
    'inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--bronze)] disabled:pointer-events-none disabled:opacity-50',
    variant === 'default' && 'bg-[var(--green)] text-[var(--ivory)] hover:bg-[var(--wine)]',
    variant === 'outline' && 'border border-[var(--bronze)] bg-transparent text-[var(--ink)] hover:bg-[var(--green)] hover:text-[var(--ivory)]',
    variant === 'ghost' && 'bg-transparent text-current hover:bg-black/5',
    size === 'default' && 'min-h-11 px-5 py-3 text-[11px]',
    size === 'sm' && 'min-h-9 px-3 py-2 text-xs',
    size === 'lg' && 'min-h-13 px-6 py-4 text-sm',
    size === 'icon' && 'size-10',
    className
  )} {...props} />
}
