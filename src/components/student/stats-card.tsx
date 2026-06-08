'use client'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface StatsCardProps {
  icon: LucideIcon
  value: number | string
  label: string
  trend?: string
  color?: 'purple' | 'blue' | 'cyan' | 'pink'
}

const colorMap = {
  purple: {
    icon: 'bg-neon-purple/20 text-neon-purple',
    glow: 'hover:shadow-neon-purple/20',
    trend: 'text-neon-purple',
  },
  blue: {
    icon: 'bg-neon-blue/20 text-neon-blue',
    glow: 'hover:shadow-neon-blue/20',
    trend: 'text-neon-blue',
  },
  cyan: {
    icon: 'bg-neon-cyan/20 text-neon-cyan',
    glow: 'hover:shadow-neon-cyan/20',
    trend: 'text-neon-cyan',
  },
  pink: {
    icon: 'bg-neon-pink/20 text-neon-pink',
    glow: 'hover:shadow-neon-pink/20',
    trend: 'text-neon-pink',
  },
}

export function StatsCard({ icon: Icon, value, label, trend, color = 'purple' }: StatsCardProps) {
  const [displayValue, setDisplayValue] = useState(typeof value === 'number' ? 0 : value)
  const colors = colorMap[color]

  useEffect(() => {
    if (typeof value !== 'number') {
      setDisplayValue(value)
      return
    }
    let start = 0
    const end = value
    const duration = 1200
    const step = Math.ceil(end / (duration / 16))
    const timer = setInterval(() => {
      start = Math.min(start + step, end)
      setDisplayValue(start)
      if (start >= end) clearInterval(timer)
    }, 16)
    return () => clearInterval(timer)
  }, [value])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2, boxShadow: '0 8px 30px rgba(139,92,246,0.15)' }}
      transition={{ duration: 0.3 }}
      className={cn('glass rounded-2xl p-5 cursor-default hover:shadow-lg transition-all duration-300', colors.glow)}
    >
      <div className="flex items-start justify-between mb-4">
        <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center', colors.icon)}>
          <Icon className="w-5 h-5" />
        </div>
        {trend && (
          <span className={cn('text-xs font-medium', colors.trend)}>
            {trend}
          </span>
        )}
      </div>
      <p className="text-2xl font-display font-bold text-white">
        {displayValue}
      </p>
      <p className="text-sm text-white/50 mt-1">{label}</p>
    </motion.div>
  )
}
