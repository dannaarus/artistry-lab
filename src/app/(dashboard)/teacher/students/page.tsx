'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Filter, ExternalLink } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

const allStudents = [
  { id: 1, name: 'Sofia Martinez', voiceType: 'Soprano', level: 4, progress: 72, lastActive: '1 hour ago', genres: ['Pop', 'R&B'], streak: 12 },
  { id: 2, name: 'James Walker', voiceType: 'Baritone', level: 2, progress: 45, lastActive: '3 hours ago', genres: ['Jazz', 'Soul'], streak: 5 },
  { id: 3, name: 'Aisha Patel', voiceType: 'Mezzo-Soprano', level: 3, progress: 58, lastActive: 'Yesterday', genres: ['Classical', 'Pop'], streak: 8 },
  { id: 4, name: 'Carlos Rivera', voiceType: 'Tenor', level: 1, progress: 25, lastActive: '2 days ago', genres: ['Rock', 'Pop'], streak: 2 },
  { id: 5, name: 'Emma Thompson', voiceType: 'Alto', level: 5, progress: 88, lastActive: '30 min ago', genres: ['Gospel', 'R&B'], streak: 21 },
  { id: 6, name: 'Leo Kim', voiceType: 'Bass', level: 2, progress: 38, lastActive: '1 day ago', genres: ['Jazz'], streak: 4 },
  { id: 7, name: 'Priya Nair', voiceType: 'Soprano', level: 3, progress: 62, lastActive: '5 hours ago', genres: ['Classical', 'Musical Theatre'], streak: 9 },
  { id: 8, name: 'Marcus Allen', voiceType: 'Tenor', level: 4, progress: 76, lastActive: '2 hours ago', genres: ['Soul', 'R&B'], streak: 15 },
]

const levelColors = ['', 'text-white/60', 'text-neon-blue', 'text-neon-purple', 'text-neon-cyan', 'text-neon-pink']

export default function TeacherStudentsPage() {
  const [search, setSearch] = useState('')
  const [levelFilter, setLevelFilter] = useState<number | null>(null)

  const filtered = allStudents.filter(s => {
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase()) || s.voiceType.toLowerCase().includes(search.toLowerCase())
    const matchLevel = levelFilter === null || s.level === levelFilter
    return matchSearch && matchLevel
  })

  return (
    <div className="space-y-6 relative z-10">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-display font-bold gradient-text">My Students</h1>
        <p className="text-white/50 mt-1">{allStudents.length} students enrolled</p>
      </motion.div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-48">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search students..."
            className="w-full pl-9 pr-4 py-2.5 rounded-xl glass border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-neon-purple/40 text-sm"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          <button
            onClick={() => setLevelFilter(null)}
            className={`px-3 py-2 rounded-xl text-sm transition-all ${levelFilter === null ? 'bg-neon-purple text-white' : 'glass border border-white/10 text-white/60 hover:text-white'}`}
          >
            All Levels
          </button>
          {[1, 2, 3, 4, 5].map(l => (
            <button
              key={l}
              onClick={() => setLevelFilter(levelFilter === l ? null : l)}
              className={`px-3 py-2 rounded-xl text-sm transition-all ${levelFilter === l ? 'bg-neon-purple text-white' : 'glass border border-white/10 text-white/60 hover:text-white'}`}
            >
              Level {l}
            </button>
          ))}
        </div>
      </div>

      {/* Students grid */}
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((s, i) => (
          <motion.div
            key={s.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className="hover:border-white/20 transition-all duration-200">
              <CardContent>
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-neon-purple to-neon-blue flex items-center justify-center text-sm font-bold text-white flex-shrink-0">
                    {s.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-white truncate">{s.name}</p>
                    <p className="text-xs text-white/50">{s.voiceType}</p>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {s.genres.map(g => (
                        <span key={g} className="text-[10px] px-1.5 py-0.5 rounded-full bg-white/5 text-white/40">{g}</span>
                      ))}
                    </div>
                  </div>
                  <Badge variant="default" className={`text-[10px] flex-shrink-0 ${levelColors[s.level]}`}>
                    Lv.{s.level}
                  </Badge>
                </div>

                {/* Progress */}
                <div className="mb-1 flex justify-between text-xs text-white/40">
                  <span>Progress</span>
                  <span>{s.progress}%</span>
                </div>
                <div className="h-1.5 bg-white/10 rounded-full overflow-hidden mb-3">
                  <div
                    className="h-full bg-gradient-to-r from-neon-purple to-neon-cyan rounded-full"
                    style={{ width: `${s.progress}%` }}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <p className="text-xs text-white/40">Active {s.lastActive}</p>
                  <Button size="sm" variant="outline" className="text-xs">
                    <ExternalLink className="w-3 h-3 mr-1" />
                    View Profile
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
