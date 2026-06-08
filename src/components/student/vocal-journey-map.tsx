'use client'
import { motion } from 'framer-motion'
import { Mic, Wind, Target, Waves, Heart, Star, Palette, Crown } from 'lucide-react'

type NodeStatus = 'completed' | 'active' | 'locked'

interface JourneyNode {
  id: number
  level: number
  name: string
  icon: React.ElementType
  x: number
  y: number
  status: NodeStatus
}

const nodes: JourneyNode[] = [
  { id: 1, level: 1, name: 'Voice Foundations', icon: Mic, x: 10, y: 70, status: 'completed' },
  { id: 2, level: 2, name: 'Breath Control', icon: Wind, x: 25, y: 45, status: 'completed' },
  { id: 3, level: 3, name: 'Pitch Accuracy', icon: Target, x: 40, y: 65, status: 'active' },
  { id: 4, level: 4, name: 'Resonance', icon: Waves, x: 55, y: 35, status: 'locked' },
  { id: 5, level: 5, name: 'Expression', icon: Heart, x: 65, y: 60, status: 'locked' },
  { id: 6, level: 6, name: 'Performance', icon: Star, x: 75, y: 30, status: 'locked' },
  { id: 7, level: 7, name: 'Artist Dev', icon: Palette, x: 85, y: 55, status: 'locked' },
  { id: 8, level: 8, name: 'Pro Artist', icon: Crown, x: 95, y: 25, status: 'locked' },
]

interface Props {
  onNodeClick?: (nodeId: number) => void
}

export function VocalJourneyMap({ onNodeClick }: Props) {
  return (
    <div className="relative w-full" style={{ paddingBottom: '40%' }}>
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.8" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="0.5" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Connection lines */}
        {nodes.slice(0, -1).map((node, i) => {
          const next = nodes[i + 1]
          const isCompleted = node.status === 'completed' && (next.status === 'completed' || next.status === 'active')
          const cx = (node.x + next.x) / 2
          const cy = (node.y + next.y) / 2 - 8

          return (
            <path
              key={`line-${node.id}`}
              d={`M ${node.x} ${node.y} Q ${cx} ${cy} ${next.x} ${next.y}`}
              fill="none"
              stroke={isCompleted ? 'url(#lineGradient)' : 'rgba(255,255,255,0.12)'}
              strokeWidth="0.5"
              strokeDasharray={isCompleted ? 'none' : '2 1'}
              filter={isCompleted ? 'url(#glow)' : undefined}
            />
          )
        })}
      </svg>

      {/* Nodes */}
      {nodes.map((node, i) => {
        const Icon = node.icon
        const isCompleted = node.status === 'completed'
        const isActive = node.status === 'active'
        const isLocked = node.status === 'locked'

        return (
          <motion.div
            key={node.id}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.08, type: 'spring', stiffness: 200 }}
            className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
            style={{ left: `${node.x}%`, top: `${node.y}%` }}
            onClick={() => onNodeClick?.(node.id)}
          >
            {/* Active ring */}
            {isActive && (
              <motion.div
                animate={{ scale: [1, 1.3, 1], opacity: [0.7, 0, 0.7] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 -m-2 rounded-full border-2 border-neon-cyan"
              />
            )}

            {/* Node circle */}
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 group-hover:scale-110 ${
                isCompleted
                  ? 'bg-gradient-to-br from-neon-purple to-neon-blue border-neon-purple shadow-lg shadow-neon-purple/40'
                  : isActive
                  ? 'bg-neon-cyan/20 border-neon-cyan shadow-lg shadow-neon-cyan/30'
                  : 'bg-white/5 border-white/20 opacity-50'
              }`}
            >
              <Icon className={`w-4 h-4 ${isCompleted ? 'text-white' : isActive ? 'text-neon-cyan' : 'text-white/30'}`} />
            </div>

            {/* Level badge */}
            <div className={`absolute -top-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold ${
              isCompleted ? 'bg-neon-purple text-white' : isActive ? 'bg-neon-cyan text-space' : 'bg-white/10 text-white/30'
            }`}>
              {node.level}
            </div>

            {/* Name tooltip */}
            <div className="absolute top-12 left-1/2 -translate-x-1/2 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
              <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${
                isCompleted ? 'text-neon-purple bg-neon-purple/10' : isActive ? 'text-neon-cyan bg-neon-cyan/10' : 'text-white/40 bg-white/5'
              }`}>
                {node.name}
              </span>
            </div>
          </motion.div>
        )
      })}
    </div>
  )
}
