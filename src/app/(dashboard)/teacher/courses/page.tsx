'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Plus, BookOpen, Users, Layers, MoreHorizontal } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

const mockCourses = [
  { id: 1, title: 'Foundations of Vocal Technique', modules: 6, students: 18, status: 'published', level: 'Beginner', genre: 'All Styles', gradient: 'from-neon-purple/30 to-neon-blue/20' },
  { id: 2, title: 'Advanced Breath Control Masterclass', modules: 4, students: 12, status: 'published', level: 'Advanced', genre: 'Classical', gradient: 'from-neon-blue/30 to-neon-cyan/20' },
  { id: 3, title: 'R&B Vocal Techniques', modules: 5, students: 9, status: 'published', level: 'Intermediate', genre: 'R&B', gradient: 'from-neon-pink/30 to-neon-purple/20' },
  { id: 4, title: 'Performance Anxiety & Stage Presence', modules: 3, students: 0, status: 'draft', level: 'All Levels', genre: 'Performance', gradient: 'from-neon-cyan/30 to-neon-blue/20' },
  { id: 5, title: 'Ear Training for Singers', modules: 8, students: 14, status: 'published', level: 'Beginner', genre: 'Music Theory', gradient: 'from-amber-500/20 to-neon-pink/20' },
]

export default function TeacherCoursesPage() {
  const [courses, setCourses] = useState(mockCourses)

  const toggleStatus = (id: number) => {
    setCourses(prev => prev.map(c => c.id === id ? { ...c, status: c.status === 'published' ? 'draft' : 'published' } : c))
  }

  return (
    <div className="space-y-6 relative z-10">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold gradient-text">My Courses</h1>
          <p className="text-white/50 mt-1">{courses.length} courses total</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          New Course
        </Button>
      </motion.div>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
        {courses.map((c, i) => (
          <motion.div
            key={c.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
          >
            <Card className="hover:border-white/20 transition-all duration-200 overflow-hidden">
              {/* Thumbnail */}
              <div className={`h-32 -m-6 mb-4 bg-gradient-to-br ${c.gradient} flex items-center justify-center`}>
                <BookOpen className="w-10 h-10 text-white/30" />
              </div>
              <CardContent>
                <div className="flex items-start justify-between gap-2 mb-3">
                  <h3 className="font-semibold text-white text-sm leading-snug">{c.title}</h3>
                  <button className="text-white/40 hover:text-white flex-shrink-0">
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  <Badge variant="outline" className="text-[10px]">{c.level}</Badge>
                  <Badge variant="outline" className="text-[10px]">{c.genre}</Badge>
                </div>

                <div className="flex items-center gap-4 text-xs text-white/50 mb-4">
                  <span className="flex items-center gap-1">
                    <Layers className="w-3 h-3" />
                    {c.modules} modules
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="w-3 h-3" />
                    {c.students} students
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => toggleStatus(c.id)}
                      className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                        c.status === 'published' ? 'bg-neon-purple' : 'bg-white/10'
                      }`}
                    >
                      <span className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                        c.status === 'published' ? 'translate-x-5' : 'translate-x-1'
                      }`} />
                    </button>
                    <span className="text-xs text-white/50 capitalize">{c.status}</span>
                  </div>
                  <Button size="sm" variant="outline" className="text-xs">
                    Edit
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}

        {/* Add course card */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: courses.length * 0.06 }}>
          <div className="glass rounded-2xl p-6 border-2 border-dashed border-white/10 hover:border-neon-purple/40 transition-colors cursor-pointer group h-full flex flex-col items-center justify-center gap-3 min-h-[240px]">
            <div className="w-12 h-12 rounded-2xl bg-neon-purple/10 group-hover:bg-neon-purple/20 flex items-center justify-center transition-colors">
              <Plus className="w-6 h-6 text-neon-purple" />
            </div>
            <p className="text-sm font-medium text-white/50 group-hover:text-white/70 transition-colors">Create a new course</p>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
