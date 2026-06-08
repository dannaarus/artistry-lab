import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-purple/50 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default:
          'bg-gradient-to-r from-neon-purple to-neon-blue text-white hover:brightness-110 hover:shadow-lg hover:shadow-neon-purple/25',
        outline:
          'border border-white/20 bg-transparent text-white hover:bg-white/5 hover:border-white/30',
        ghost:
          'bg-transparent text-white/80 hover:bg-white/5 hover:text-white',
        neon:
          'bg-neon-purple text-white shadow-lg shadow-neon-purple/40 hover:shadow-neon-purple/60 hover:brightness-110 animate-pulse-glow',
        destructive:
          'bg-gradient-to-r from-red-600 to-rose-600 text-white hover:brightness-110',
        secondary:
          'bg-white/8 text-white hover:bg-white/12 border border-white/10',
      },
      size: {
        sm: 'h-8 px-3 text-xs',
        default: 'h-10 px-5 text-sm',
        lg: 'h-12 px-7 text-base',
        icon: 'h-10 w-10',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button'
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = 'Button'

export { Button, buttonVariants }
