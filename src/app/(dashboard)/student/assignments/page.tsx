'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mic, Video, FileText, ClipboardList, Star, Calendar, User, Upload } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { formatDate } from '@/lib/utils'

type Status = 'pending' | 'submitted' | 'graded'
type AssignmentType = 'audio_recording' | 'video_recording' | 'written_reflection' | 'practice_log'

interface Assignment {
  id: number
  title: string
  teacher: string
  due: Date
  type: AssignmentType
  status: Status
  grade?: number
  maxGrade: number
  description: string
}

const mockAssignments: Assignment[] = [
  { id: 1, title: 'Breath Support Exercise Recording', teacher: 'Ms. Rivera', due: new Date(Date.now() + 86400000 * 2), type: 'audio_recording', status: 'pending', maxGrade: 100, description: 'Record a 2-minute audio demonstrating the hissing exercise and long-tone sustains.' },
  { id: 2, title: 'Weekly Practice Log', teacher: 'Mr. Chen', due: new Date(Date.now() + 86400000 * 5), type: 'practice_log', status: 'pending', maxGrade: 50, description: 'Document your daily practice sessions including techniques and observations.' },
  { id: 3, title: 'Resonance Study Video', teacher: 'Ms. Rivera', due: new Date(Date.now() + 86400000 * 7), type: 'video_recording', status: 'submitted', maxGrade: 100, description: 'Record yourself demonstrating chest, mixed, and head voice resonance.' },
  { id: 4, title: 'Vocal Reflection Essay', teacher: 'Mr. Chen', due: new Date(Date.now() - 86400000 * 3), type: 'written_reflection', status: 'graded', grade: 92, maxGrade: 100, description: 'Write a 500-word reflection on your progress over the last month.' },
  { id: 5, title: 'Interval Training Recording', teacher: 'Ms. Torres', due: new Date(Date.now() - 86400000 * 7), type: 'audio_recording', status: 'graded', grade: 85, maxGrade: 100, description: 'Record yourself singing the major and minor intervals from memory.' },
  { id: 6, title: 'Performance Prep Video', teacher: 'Ms. Rivera', due: new Date(Date.now() + 86400000 * 14), type: 'video_recording', status: 'pending', maxGrade: 100, description: 'Record a 3-minute performance piece showing your technique improvements.' },
]

const typeConfig: Record<AssignmentType, { icon: React.ElementType; label: string; color: string }> = {
  audio_recording: { icon: Mic, label: 'Audio', color: 'text-neon-purple' },
  video_recording: { icon: Video, label: 'Video', color: 'text-neon-blue' },
  written_reflection: { icon: FileText, label: 'Written', color: 'text-neon-cyan' },
  practice_log: { icon: ClipboardList, label: 'Practice Log', color: 'text-neon-pink' },
}

const statusConfig: Record<Status, { variant: 'warning' | 'blue' | 'completed'; label: string }> = {
  pending: { variant: 'warning', label: 'Pending' },
  submitted: { variant: 'blue', label: 'Submitted' },
  graded: { variant: 'completed', label: 'Graded' },
}

const tabs: { id: string; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'pending', label: 'Pending' },
  { id: 'submitted', label: 'Submitted' },
  { id: 'graded', label: 'Graded' },
]

export default function AssignmentsPage() {
  const [activeFilter, setActiveFilter] = useState('all')

  const filtered = activeFilter === 'all' ? mockAssignments : mockAssignments.filter(a => a.status === activeFilter)

  return (
    <div className="space-y-6 relative z-10">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-display font-bold gradient-text">Assignments</h1>
        <p className="text-white/50 mt-1">Complete and submit your assignments from teachers.</p>
      </motion.div>

      {/* Filter tabs */}
      <div className="flex gap-2 flex-wrap">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setActiveFilter(t.id)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
              activeFilter === t.id
                ? 'bg-neon-purple text-white shadow-lg shadow-neon-purple/30'
                : 'glass border border-white/10 text-white/60 hover:text-white hover:border-white/20'
            }`}
          >
            {t.label}
            {t.id !== 'all' && (
              <span className="ml-2 text-xs opacity-60">
                {mockAssignments.filter(a => a.status === t.id).length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Assignments list */}
      <motion.div layout className="grid gap-4">
        {filtered.map((a, i) => {
          const TypeIcon = typeConfig[a.type].icon
          const isOverdue = a.status === 'pending' && a.due < new Date()

          return (
            <motion.div
              key={a.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Card className="hover:border-white/15 transition-all duration-200">
                <CardContent>
                  <div className="flex flex-col md:flex-row md:items-center gap-4">
                    {/* Type icon */}
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                      a.type === 'audio_recording' ? 'bg-neon-purple/10' :
                      a.type === 'video_recording' ? 'bg-neon-blue/10' :
                      a.type === 'written_reflection' ? 'bg-neon-cyan/10' : 'bg-neon-pink/10'
                    }`}>
                      <TypeIcon className={`w-5 h-5 ${typeConfig[a.type].color}`} />
                    </div>

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h3 className="text-base font-semibold text-white">{a.title}</h3>
                        <Badge variant={statusConfig[a.status].variant} className="text-[10px]">
                          {statusConfig[a.status].label}
                        </Badge>
                        {isOverdue && <Badge variant="danger" className="text-[10px]">Overdue</Badge>}
                      </div>
                      <p className="text-xs text-white/50 mb-2">{a.description}</p>
                      <div className="flex flex-wrap items-center gap-3 text-xs text-white/40">
                        <span className="flex items-center gap-1">
                          <User className="w-3 h-3" />
                          {a.teacher}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          Due {formatDate(a.due)}
                        </span>
                        <span className="flex items-center gap-1 capitalize">
                          <TypeIcon className="w-3 h-3" />
                          {typeConfig[a.type].label}
                        </span>
                      </div>
                    </div>

                    {/* Grade or action */}
                    <div className="flex items-center gap-3 flex-shrink-0">
                      {a.status === 'graded' && a.grade !== undefined && (
                        <div className="text-right">
                          <div className="flex items-center gap-1 justify-end">
                            <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                            <span className="text-lg font-display font-bold text-white">{a.grade}</span>
                            <span className="text-xs text-white/40">/ {a.maxGrade}</span>
                          </div>
                          <p className="text-xs text-white/40">{Math.round((a.grade / a.maxGrade) * 100)}%</p>
                        </div>
                      )}
                      {a.status === 'pending' && (
                        <Button size="sm">
                          <Upload className="w-3 h-3 mr-1" />
                          Submit
                        </Button>
                      )}
                      {a.status === 'submitted' && (
                        <Button size="sm" variant="outline">
                          View Submission
                        </Button>
                      )}
                      {a.status === 'graded' && (
                        <Button size="sm" variant="outline">
                          View Feedback
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </motion.div>

      {filtered.length === 0 && (
        <div className="text-center py-16">
          <ClipboardList className="w-12 h-12 text-white/20 mx-auto mb-3" />
          <p className="text-white/40">No {activeFilter === 'all' ? '' : activeFilter} assignments.</p>
        </div>
      )}
    </div>
  )
}
