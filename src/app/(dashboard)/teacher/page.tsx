'use client'
import { motion } from 'framer-motion'
import { Users, UserCheck, ClipboardCheck, BookOpen, ArrowRight, Plus } from 'lucide-react'
import Link from 'next/link'
import { StatsCard } from '@/components/student/stats-card'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

const mockSubmissions = [
  { id: 1, student: 'Sofia Martinez', assignment: 'Breath Support Recording', submitted: '2 hours ago', avatar: 'SM' },
  { id: 2, student: 'James Walker', assignment: 'Resonance Video', submitted: '5 hours ago', avatar: 'JW' },
  { id: 3, student: 'Aisha Patel', assignment: 'Weekly Practice Log', submitted: '1 day ago', avatar: 'AP' },
]

const mockStudents = [
  { id: 1, name: 'Sofia Martinez', voiceType: 'Soprano', level: 4, progress: 72, lastActive: '1 hour ago' },
  { id: 2, name: 'James Walker', voiceType: 'Baritone', level: 2, progress: 45, lastActive: '3 hours ago' },
  { id: 3, name: 'Aisha Patel', voiceType: 'Mezzo-Soprano', level: 3, progress: 58, lastActive: 'Yesterday' },
  { id: 4, name: 'Carlos Rivera', voiceType: 'Tenor', level: 1, progress: 25, lastActive: '2 days ago' },
]

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
}
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
}

export default function TeacherDashboard() {
  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6 relative z-10">
      <motion.div variants={item}>
        <h1 className="text-3xl font-display font-bold gradient-text">Teacher Dashboard</h1>
        <p className="text-white/50 mt-1">Manage your students and courses.</p>
      </motion.div>

      {/* Stats */}
      <motion.div variants={item} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard icon={Users} value={24} label="Total Students" color="purple" />
        <StatsCard icon={UserCheck} value={18} label="Active Students" trend="75%" color="cyan" />
        <StatsCard icon={ClipboardCheck} value={7} label="Pending Reviews" trend="Urgent" color="pink" />
        <StatsCard icon={BookOpen} value={5} label="Active Courses" color="blue" />
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Submissions to review */}
        <motion.div variants={item}>
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Submissions to Review</CardTitle>
                <Badge variant="warning" className="text-[10px]">7 pending</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockSubmissions.map((s) => (
                  <div key={s.id} className="flex items-center gap-3 p-3 rounded-xl bg-white/3 border border-white/5 hover:border-white/10 transition-colors">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-neon-purple to-neon-blue flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
                      {s.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-white">{s.student}</p>
                      <p className="text-xs text-white/50 truncate">{s.assignment} · {s.submitted}</p>
                    </div>
                    <Button size="sm" variant="outline" className="flex-shrink-0 text-xs">
                      Review
                    </Button>
                  </div>
                ))}
              </div>
              <Button variant="ghost" size="sm" className="w-full mt-3 text-white/50 hover:text-white text-xs">
                View all 7 pending
                <ArrowRight className="w-3 h-3 ml-1" />
              </Button>
            </CardContent>
          </Card>
        </motion.div>

        {/* My Students preview */}
        <motion.div variants={item}>
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>My Students</CardTitle>
                <Link href="/teacher/students">
                  <Button variant="ghost" size="sm" className="text-neon-purple text-xs">
                    View All <ArrowRight className="w-3 h-3 ml-1" />
                  </Button>
                </Link>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockStudents.map((s) => (
                  <div key={s.id} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-neon-cyan to-neon-blue flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
                      {s.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <p className="text-sm font-medium text-white truncate">{s.name}</p>
                        <Badge variant="default" className="text-[10px] flex-shrink-0">Lv.{s.level}</Badge>
                      </div>
                      <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-neon-purple to-neon-cyan" style={{ width: `${s.progress}%` }} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <motion.div variants={item}>
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-3">
              {[
                { label: 'Create Assignment', color: 'from-neon-purple to-neon-blue' },
                { label: 'New Course', color: 'from-neon-blue to-neon-cyan' },
                { label: 'Upload Resource', color: 'from-neon-cyan to-neon-pink' },
              ].map((a) => (
                <motion.button
                  key={a.label}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`flex items-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r ${a.color} text-white text-sm font-medium shadow-lg`}
                >
                  <Plus className="w-4 h-4" />
                  {a.label}
                </motion.button>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </motion.div>
  )
}
