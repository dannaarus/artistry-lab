'use client'
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Mic, Play, Pause, SkipBack, Volume2, Zap, Star, TrendingUp, Users, BookOpen, Award, ChevronRight, Radio } from 'lucide-react'
import { useAuth } from '@/hooks/use-auth'
import { cn } from '@/lib/utils'

// ─── Tabs ────────────────────────────────────────────────────────────────────
const TABS = ['Universidad', 'Escenario', 'Negocio', 'Consultoría'] as const
type Tab = typeof TABS[number]

// ─── Vocal Galaxy nodes ──────────────────────────────────────────────────────
const galaxyNodes = [
  { id: 1, label: 'Respiración', x: 50, y: 50, size: 18, color: '#8B5CF6', glow: '#8B5CF6', level: 5, active: true },
  { id: 2, label: 'Resonancia', x: 72, y: 28, size: 14, color: '#06B6D4', glow: '#06B6D4', level: 4, active: true },
  { id: 3, label: 'Registro', x: 78, y: 62, size: 12, color: '#EC4899', glow: '#EC4899', level: 3, active: true },
  { id: 4, label: 'Vibrato', x: 30, y: 22, size: 10, color: '#3B82F6', glow: '#3B82F6', level: 2, active: false },
  { id: 5, label: 'Melisma', x: 22, y: 65, size: 10, color: '#F59E0B', glow: '#F59E0B', level: 2, active: false },
  { id: 6, label: 'Belting', x: 60, y: 80, size: 8, color: '#10B981', glow: '#10B981', level: 1, active: false },
  { id: 7, label: 'Pasaje', x: 88, y: 44, size: 8, color: '#A78BFA', glow: '#A78BFA', level: 1, active: false },
]

const galaxyEdges = [
  [1, 2], [1, 3], [1, 4], [1, 5], [2, 7], [3, 6],
]

// ─── Waveform ─────────────────────────────────────────────────────────────────
function Waveform({ color = '#8B5CF6', bars = 32, animated = false }: { color?: string; bars?: number; animated?: boolean }) {
  const [heights, setHeights] = useState(() => Array.from({ length: bars }, () => Math.random() * 60 + 10))
  useEffect(() => {
    if (!animated) return
    const id = setInterval(() => {
      setHeights(Array.from({ length: bars }, () => Math.random() * 60 + 10))
    }, 150)
    return () => clearInterval(id)
  }, [animated, bars])
  return (
    <div className="flex items-end gap-px h-12">
      {heights.map((h, i) => (
        <div
          key={i}
          className="flex-1 rounded-sm transition-all duration-150"
          style={{ height: `${h}%`, backgroundColor: color, opacity: 0.7 + (h / 100) * 0.3 }}
        />
      ))}
    </div>
  )
}

// ─── Biometric Ring ───────────────────────────────────────────────────────────
function BiometricRing({ value, label, color }: { value: number; label: string; color: string }) {
  const r = 28
  const circ = 2 * Math.PI * r
  const dash = (value / 100) * circ
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative w-16 h-16">
        <svg className="w-16 h-16 -rotate-90" viewBox="0 0 64 64">
          <circle cx="32" cy="32" r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="4" />
          <circle cx="32" cy="32" r={r} fill="none" stroke={color} strokeWidth="4"
            strokeDasharray={`${dash} ${circ}`} strokeLinecap="round"
            style={{ filter: `drop-shadow(0 0 6px ${color})` }} />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-white">{value}%</span>
      </div>
      <span className="text-[10px] text-white/50">{label}</span>
    </div>
  )
}

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function StudentDashboard() {
  const { user } = useAuth()
  const [activeTab, setActiveTab] = useState<Tab>('Universidad')
  const [playing, setPlaying] = useState(false)
  const [playbackSpeed, setPlaybackSpeed] = useState(45)
  const [hoveredNode, setHoveredNode] = useState<number | null>(null)
  const displayName = user?.user_metadata?.full_name?.split(' ')[0] || 'Artista'

  return (
    <div className="flex flex-col gap-0 relative z-10 -m-6">
      {/* ── Top Bar ── */}
      <div className="flex items-center justify-between px-6 py-3 border-b border-white/6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-neon-purple to-neon-cyan flex items-center justify-center glow-purple">
            <Radio className="w-4 h-4 text-white" />
          </div>
          <div>
            <p className="text-xs text-white/40">Bienvenida de vuelta</p>
            <p className="text-sm font-display font-bold text-white">{displayName}</p>
          </div>
        </div>

        {/* Mode tabs */}
        <div className="flex items-center gap-1 glass rounded-full px-1 py-1">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                'px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200',
                activeTab === tab
                  ? 'bg-gradient-to-r from-neon-purple to-neon-blue text-white shadow-lg'
                  : 'text-white/50 hover:text-white/80'
              )}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Live indicator */}
        <div className="flex items-center gap-2 glass rounded-full px-3 py-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs text-white/60">Sesión activa</span>
        </div>
      </div>

      {/* ── Grid ── */}
      <div className="p-4 grid grid-cols-12 gap-3">

        {/* ── 1. Melisma Lab ── col 1-4, row 1 */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="col-span-4 glass rounded-2xl p-4 flex flex-col gap-3 border border-white/8 hover:border-neon-purple/30 transition-colors"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] text-neon-purple/80 font-medium uppercase tracking-widest">Melisma Lab</p>
              <p className="text-sm font-display font-semibold text-white mt-0.5">R&B Riff · Aaliyah-inspired Run</p>
            </div>
            <div className="w-8 h-8 rounded-xl bg-neon-purple/10 border border-neon-purple/20 flex items-center justify-center">
              <Mic className="w-4 h-4 text-neon-purple" />
            </div>
          </div>

          <Waveform color="#8B5CF6" bars={40} animated={playing} />

          <div className="glass rounded-xl p-2.5 flex items-center gap-2">
            <Waveform color="#06B6D4" bars={20} />
            <div className="w-px h-8 bg-white/10" />
            <div className="flex-1">
              <p className="text-[9px] text-white/40 uppercase tracking-wider">Tu grabación</p>
              <p className="text-xs text-white/70 font-medium">R&B Riff · Aaliyah-inspired Run</p>
            </div>
          </div>

          {/* Transport */}
          <div className="flex items-center gap-2">
            <button className="p-1.5 rounded-lg text-white/40 hover:text-white hover:bg-white/5 transition-all">
              <SkipBack className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setPlaying(!playing)}
              className="flex-1 py-2 rounded-xl bg-gradient-to-r from-neon-purple to-neon-blue text-white text-xs font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
            >
              {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {playing ? 'Pausar' : 'Reproducir'}
            </button>
            <button className="p-1.5 rounded-lg text-white/40 hover:text-white hover:bg-white/5 transition-all">
              <Volume2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </motion.div>

        {/* ── 2. Vocal Galaxy ── col 5-8, row 1-2 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="col-span-4 glass rounded-2xl p-4 flex flex-col gap-3 border border-white/8 hover:border-neon-cyan/30 transition-colors relative overflow-hidden"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] text-neon-cyan/80 font-medium uppercase tracking-widest">Vocal Galaxy</p>
              <p className="text-sm font-display font-semibold text-white mt-0.5">Tu mapa de habilidades</p>
            </div>
            <div className="text-xs text-white/40">Nivel 3 · Intermedio</div>
          </div>

          {/* Galaxy SVG */}
          <div className="relative" style={{ minHeight: 260 }}>
            <svg className="w-full" style={{ height: 260 }} viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet">
              {/* Orbital rings */}
              <circle cx="50" cy="50" r="30" fill="none" stroke="rgba(139,92,246,0.08)" strokeWidth="0.5" />
              <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(6,182,212,0.06)" strokeWidth="0.5" />

              {/* Edges */}
              {galaxyEdges.map(([a, b], i) => {
                const na = galaxyNodes.find(n => n.id === a)!
                const nb = galaxyNodes.find(n => n.id === b)!
                return (
                  <line key={i}
                    x1={na.x} y1={na.y} x2={nb.x} y2={nb.y}
                    stroke="rgba(255,255,255,0.08)" strokeWidth="0.5"
                  />
                )
              })}

              {/* Nodes */}
              {galaxyNodes.map((node) => (
                <g key={node.id}
                  onMouseEnter={() => setHoveredNode(node.id)}
                  onMouseLeave={() => setHoveredNode(null)}
                  style={{ cursor: 'pointer' }}
                >
                  {/* Glow ring */}
                  {node.active && (
                    <circle cx={node.x} cy={node.y} r={node.size * 0.9}
                      fill="none" stroke={node.glow} strokeWidth="0.8" opacity="0.4"
                    />
                  )}
                  {/* Node */}
                  <circle cx={node.x} cy={node.y} r={node.size * 0.6}
                    fill={node.active ? node.color : 'rgba(255,255,255,0.06)'}
                    stroke={node.active ? node.color : 'rgba(255,255,255,0.15)'}
                    strokeWidth="0.5"
                    opacity={hoveredNode === node.id ? 1 : node.active ? 0.85 : 0.4}
                    style={{ filter: node.active ? `drop-shadow(0 0 ${node.size * 0.3}px ${node.glow})` : 'none' }}
                  />
                  {/* Label */}
                  <text x={node.x} y={node.y + node.size * 0.9 + 3}
                    textAnchor="middle" fontSize="3.5" fill="rgba(255,255,255,0.6)"
                  >
                    {node.label}
                  </text>
                </g>
              ))}

              {/* Center figure silhouette */}
              <ellipse cx="50" cy="50" rx="4" ry="6" fill="rgba(139,92,246,0.3)"
                style={{ filter: 'drop-shadow(0 0 8px #8B5CF6)' }} />
            </svg>
          </div>

          {/* Node tooltip */}
          {hoveredNode && (() => {
            const node = galaxyNodes.find(n => n.id === hoveredNode)!
            return (
              <div className="absolute bottom-4 left-4 right-4 glass rounded-xl p-3 border border-white/10">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-white">{node.label}</p>
                    <p className="text-[10px] text-white/40 mt-0.5">Nivel {node.level} · {node.active ? 'Desbloqueado' : 'Bloqueado'}</p>
                  </div>
                  <div className="w-6 h-6 rounded-full" style={{ backgroundColor: node.color, boxShadow: `0 0 12px ${node.glow}` }} />
                </div>
              </div>
            )
          })()}
        </motion.div>

        {/* ── 3. Creative Direction ── col 9-12, row 1 */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="col-span-4 glass rounded-2xl p-4 flex flex-col gap-3 border border-white/8 hover:border-neon-pink/30 transition-colors"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] text-neon-pink/80 font-medium uppercase tracking-widest">Creative Direction</p>
              <p className="text-sm font-display font-semibold text-white mt-0.5">Arquetipo: La Innovadora</p>
            </div>
            <div className="w-8 h-8 rounded-xl bg-neon-pink/10 border border-neon-pink/20 flex items-center justify-center">
              <Star className="w-4 h-4 text-neon-pink" />
            </div>
          </div>

          {/* Archetype card */}
          <div className="relative rounded-xl overflow-hidden bg-gradient-to-br from-neon-pink/20 to-neon-purple/20 border border-white/8 p-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-neon-pink to-neon-purple flex items-center justify-center text-xl">
                🎤
              </div>
              <div>
                <p className="text-xs font-bold text-white">Moodboard activo</p>
                <p className="text-[10px] text-white/50 mt-0.5">Aesthetic: Neo-soul · Futurista · Íntimo</p>
                <div className="flex gap-1 mt-1.5">
                  {['#C084FC', '#60A5FA', '#34D399'].map(c => (
                    <div key={c} className="w-4 h-4 rounded-full border border-white/20" style={{ backgroundColor: c }} />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Launch checklist */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <p className="text-[10px] text-white/40 uppercase tracking-wider">Launch Checklist</p>
              <p className="text-[10px] text-neon-purple">2 semanas restantes</p>
            </div>
            {[
              { label: 'Bio artística', done: true },
              { label: 'Press photo', done: true },
              { label: 'Single cover art', done: false },
              { label: 'Playlist pitching', done: false },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-2 py-1.5 border-b border-white/5 last:border-0">
                <div className={cn(
                  'w-4 h-4 rounded flex items-center justify-center flex-shrink-0',
                  item.done ? 'bg-emerald-500/20 border border-emerald-500/40' : 'border border-white/15'
                )}>
                  {item.done && <span className="text-[8px] text-emerald-400">✓</span>}
                </div>
                <p className={cn('text-xs', item.done ? 'text-white/40 line-through' : 'text-white/70')}>{item.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ── 4. Playback Speed ── col 1-4, row 2 */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="col-span-4 glass rounded-2xl p-4 flex flex-col gap-3 border border-white/8 hover:border-neon-blue/30 transition-colors"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] text-neon-blue/80 font-medium uppercase tracking-widest">Playback Speed</p>
              <p className="text-sm font-display font-semibold text-white mt-0.5">{playbackSpeed}% · Slow Motion</p>
            </div>
            <div className="w-8 h-8 rounded-xl bg-neon-blue/10 border border-neon-blue/20 flex items-center justify-center">
              <Zap className="w-4 h-4 text-neon-blue" />
            </div>
          </div>

          {/* Speed slider */}
          <div className="space-y-2">
            <input
              type="range" min={25} max={150} value={playbackSpeed}
              onChange={(e) => setPlaybackSpeed(Number(e.target.value))}
              className="w-full accent-neon-blue cursor-pointer h-1.5"
            />
            <div className="flex justify-between text-[10px] text-white/30">
              <span>25%</span><span>75%</span><span>100%</span><span>150%</span>
            </div>
          </div>

          {/* Trace waveform */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-[9px] text-white/30 uppercase tracking-wider">
              <span>Real-time trace</span>
              <span className="text-emerald-400">● Live</span>
            </div>
            <Waveform color="#3B82F6" bars={36} animated />
            <div className="relative">
              <Waveform color="#06B6D4" bars={36} />
              <div className="absolute inset-0 flex items-end pb-1">
                <div className="w-full h-px bg-white/10" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* ── 5. Biometric Reading ── col 9-12, row 2 */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.22 }}
          className="col-span-4 glass rounded-2xl p-4 flex flex-col gap-3 border border-white/8 hover:border-emerald-500/30 transition-colors"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] text-emerald-400/80 font-medium uppercase tracking-widest">Biometric Reading</p>
              <p className="text-sm font-display font-semibold text-white mt-0.5">Análisis vocal en vivo</p>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[10px] text-emerald-400">Grabando</span>
            </div>
          </div>

          <div className="flex justify-around">
            <BiometricRing value={87} label="Afinación" color="#8B5CF6" />
            <BiometricRing value={73} label="Soporte" color="#06B6D4" />
            <BiometricRing value={91} label="Dinámicas" color="#EC4899" />
          </div>

          <div className="grid grid-cols-2 gap-2">
            {[
              { label: 'Frecuencia dominante', value: '329 Hz · E4' },
              { label: 'Rango detectado', value: 'G3 → C5' },
              { label: 'Vibrato rate', value: '5.8 Hz' },
              { label: 'Presión subglótica', value: 'Óptima' },
            ].map((stat) => (
              <div key={stat.label} className="glass rounded-xl p-2.5">
                <p className="text-[9px] text-white/40 uppercase tracking-wider">{stat.label}</p>
                <p className="text-xs font-semibold text-white mt-0.5">{stat.value}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ── 6. Auditorio Virtual ── col 1-6, row 3 */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="col-span-6 glass rounded-2xl p-4 flex flex-col gap-3 border border-white/8 hover:border-neon-cyan/30 transition-colors"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] text-neon-cyan/80 font-medium uppercase tracking-widest">Auditorio Virtual</p>
              <p className="text-sm font-display font-semibold text-white mt-0.5">Simulación · desde la cámara del smartphone</p>
            </div>
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-neon-cyan/10 border border-neon-cyan/20 text-neon-cyan text-xs font-medium hover:bg-neon-cyan/20 transition-colors">
              <Play className="w-3 h-3" />
              Entrar
            </button>
          </div>

          {/* Stage preview */}
          <div className="relative rounded-xl overflow-hidden bg-gradient-to-b from-space-dark to-[#0d0820] border border-white/6 h-32">
            {/* Audience dots */}
            <div className="absolute inset-0 overflow-hidden opacity-30">
              {Array.from({ length: 60 }).map((_, i) => (
                <div key={i}
                  className="absolute w-1.5 h-1.5 rounded-full bg-white/60"
                  style={{
                    left: `${(i % 12) * 8 + Math.random() * 4 + 2}%`,
                    top: `${Math.floor(i / 12) * 18 + 15}%`,
                    opacity: Math.random() * 0.5 + 0.3,
                  }}
                />
              ))}
            </div>
            {/* Stage light */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-24 h-24 bg-neon-purple/20 rounded-full blur-2xl" />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1">
              <div className="w-6 h-8 rounded-t-full bg-gradient-to-b from-neon-purple/60 to-neon-pink/40 border border-white/10" />
              <div className="text-[9px] text-white/50">Tú en escena</div>
            </div>
            {/* Spotlights */}
            <div className="absolute top-0 left-1/4 w-16 h-full bg-gradient-to-b from-yellow-400/10 to-transparent" style={{ clipPath: 'polygon(30% 0, 70% 0, 100% 100%, 0 100%)' }} />
            <div className="absolute top-0 right-1/4 w-16 h-full bg-gradient-to-b from-neon-purple/10 to-transparent" style={{ clipPath: 'polygon(30% 0, 70% 0, 100% 100%, 0 100%)' }} />
          </div>

          <div className="grid grid-cols-3 gap-2">
            {[
              { label: 'Aforo', value: '250 personas', icon: Users },
              { label: 'Reverb', value: 'Concert Hall', icon: Volume2 },
              { label: 'Feedback', value: 'En tiempo real', icon: TrendingUp },
            ].map(({ label, value, icon: Icon }) => (
              <div key={label} className="flex items-center gap-2 glass rounded-xl p-2.5">
                <Icon className="w-3.5 h-3.5 text-neon-cyan flex-shrink-0" />
                <div>
                  <p className="text-[9px] text-white/40 uppercase tracking-wider">{label}</p>
                  <p className="text-xs text-white font-medium">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ── 7. Próximas clases / Quick stats ── col 7-12, row 3 */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.28 }}
          className="col-span-6 glass rounded-2xl p-4 flex flex-col gap-3 border border-white/8"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] text-neon-purple/80 font-medium uppercase tracking-widest">Ruta de aprendizaje</p>
              <p className="text-sm font-display font-semibold text-white mt-0.5">Esta semana</p>
            </div>
            <button className="flex items-center gap-1 text-[10px] text-white/40 hover:text-white/70 transition-colors">
              Ver todo <ChevronRight className="w-3 h-3" />
            </button>
          </div>

          <div className="flex-1 space-y-2">
            {[
              { title: 'Técnica de Belting', module: 'Módulo 4 · Registro mixto', progress: 68, color: '#8B5CF6', icon: '🎵' },
              { title: 'Interpretación emocional', module: 'Módulo 2 · Performance', progress: 42, color: '#EC4899', icon: '🎭' },
              { title: 'Teoría musical aplicada', module: 'Módulo 1 · Fundamentos', progress: 91, color: '#06B6D4', icon: '🎼' },
              { title: 'Marca artística personal', module: 'Módulo 3 · Negocio', progress: 25, color: '#F59E0B', icon: '⭐' },
            ].map((course) => (
              <div key={course.title} className="flex items-center gap-3 group cursor-pointer">
                <div className="w-8 h-8 rounded-xl glass border border-white/8 flex items-center justify-center text-sm flex-shrink-0 group-hover:border-white/20 transition-colors">
                  {course.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-xs font-medium text-white/80 truncate">{course.title}</p>
                    <p className="text-[10px] text-white/40 flex-shrink-0 ml-2">{course.progress}%</p>
                  </div>
                  <div className="h-1 bg-white/6 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${course.progress}%`, backgroundColor: course.color, boxShadow: `0 0 8px ${course.color}60` }}
                    />
                  </div>
                  <p className="text-[9px] text-white/30 mt-0.5">{course.module}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Quick stats row */}
          <div className="grid grid-cols-4 gap-2 pt-1 border-t border-white/6">
            {[
              { label: 'Racha', value: '12 días', icon: '🔥' },
              { label: 'Horas', value: '47 h', icon: '⏱' },
              { label: 'Logros', value: '8', icon: '🏆' },
              { label: 'Nivel', value: 'Pro', icon: '⚡' },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <p className="text-base">{s.icon}</p>
                <p className="text-sm font-bold text-white">{s.value}</p>
                <p className="text-[9px] text-white/30">{s.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </div>
  )
}
