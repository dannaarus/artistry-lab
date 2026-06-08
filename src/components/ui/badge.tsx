import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const badgeVariants = cva(
  'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors',
  {
    variants: {
      variant: {
        default: 'bg-neon-purple/20 text-neon-purple-bright border border-neon-purple/30',
        success: 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30',
        warning: 'bg-amber-500/20 text-amber-400 border border-amber-500/30',
        danger: 'bg-red-500/20 text-red-400 border border-red-500/30',
        outline: 'border border-white/20 text-white/70 bg-transparent',
        completed: 'bg-neon-cyan/20 text-neon-cyan border border-neon-cyan/30',
        locked: 'bg-white/5 text-white/40 border border-white/10',
        active: 'bg-neon-purple/30 text-neon-purple-bright border border-neon-purple/50 animate-pulse',
        blue: 'bg-neon-blue/20 text-neon-blue border border-neon-blue/30',
        pink: 'bg-neon-pink/20 text-neon-pink border border-neon-pink/30',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
