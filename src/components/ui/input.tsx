import { cn } from '@/lib/utils'
import { forwardRef } from 'react'

const Input = forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        'w-full px-4 py-3 rounded-xl glass border border-white/10',
        'text-white placeholder:text-white/40',
        'focus:outline-none focus:ring-2 focus:ring-neon-purple/50 focus:border-neon-purple/50',
        'transition-all duration-200',
        className
      )}
      {...props}
    />
  )
)
Input.displayName = 'Input'
export { Input }
