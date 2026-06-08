'use client'
import { motion } from 'framer-motion'
import { Users, DollarSign, BookOpen, TrendingUp, Star } from 'lucide-react'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { StatsCard } from '@/components/student/stats-card'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const revenueData = [
  { month: 'Jan', revenue: 4200 },
  { month: 'Feb', revenue: 5100 },
  { month: 'Mar', revenue: 4800 },
  { month: 'Apr', revenue: 6300 },
  { month: 'May', revenue: 7200 },
  { month: 'Jun', revenue: 8900 },
]

const teachers = [
  { name: 'Ms. Rivera', students: 18, rating: 4.9, courses: 3 },
  { name: 'Mr. Chen', students: 14, rating: 4.8, courses: 2 },
  { name: 'Ms. Torres', students: 11, rating: 4.7, courses: 2 },
  { name: 'Mr. Johnson', students: 8, rating: 4.6, courses: 1 },
]

const recentEnrollments = [
  { name: 'Sofia Martinez', course: 'Vocal Foundations', date: '2 hours ago' },
  { name: 'James Walker', course: 'Breath Control Masterclass', date: '5 hours ago' },
  { name: 'Aisha Patel', course: 'R&B Vocal Techniques', date: '1 day ago' },
  { name: 'Carlos Rivera', course: 'Vocal Foundations', date: '2 days ago' },
]

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: { value: number }[]; label?: string }) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass rounded-xl p-3 border border-white/10">
        <p className="text-xs text-white/50">{label}</p>
        <p className="text-sm font-bold text-white">${payload[0].value.toLocaleString()}</p>
      </div>
    )
  }
  return null
}

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
}
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }

export default function AdminDashboard() {
  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6 relative z-10">
      <motion.div variants={item}>
        <h1 className="text-3xl font-display font-bold gradient-text">Academy Overview</h1>
        <p className="text-white/50 mt-1">Your academy performance at a glance.</p>
      </motion.div>

      {/* Stats */}
      <motion.div variants={item} className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard icon={Users} value={51} label="Total Students" trend="+8 this month" color="purple" />
        <StatsCard icon={DollarSign} value={8900} label="MRR (USD)" trend="+23%" color="cyan" />
        <StatsCard icon={BookOpen} value={12} label="Active Courses" trend="2 new" color="blue" />
        <StatsCard icon={TrendingUp} value={'78%'} label="Completion Rate" trend="+5%" color="pink" />
      </motion.div>

      {/* Revenue Chart */}
      <motion.div variants={item}>
        <Card>
          <CardHeader>
            <CardTitle>Monthly Revenue</CardTitle>
            <p className="text-xs text-white/40">Last 6 months</p>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={240}>
              <AreaChart data={revenueData} margin={{ top: 10, right: 0, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="month" tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: 'rgba(255,255,255,0.4)', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v/1000}k`} />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#8B5CF6"
                  strokeWidth={2}
                  fill="url(#revenueGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Top Teachers */}
        <motion.div variants={item}>
          <Card>
            <CardHeader>
              <CardTitle>Top Teachers</CardTitle>
            </CardHeader>
            <CardContent>
              <table className="w-full">
                <thead>
                  <tr className="text-xs text-white/40 border-b border-white/8">
                    <th className="text-left pb-3">Teacher</th>
                    <th className="text-center pb-3">Students</th>
                    <th className="text-center pb-3">Rating</th>
                    <th className="text-right pb-3">Courses</th>
                  </tr>
                </thead>
                <tbody>
                  {teachers.map((t, i) => (
                    <tr key={t.name} className="border-b border-white/5 last:border-0">
                      <td className="py-3">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-neon-purple to-neon-pink flex items-center justify-center text-[10px] font-bold text-white">
                            {t.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <span className="text-sm font-medium text-white">{t.name}</span>
                          {i === 0 && <Badge variant="completed" className="text-[9px]">Top</Badge>}
                        </div>
                      </td>
                      <td className="py-3 text-center text-sm text-white/60">{t.students}</td>
                      <td className="py-3 text-center">
                        <span className="flex items-center justify-center gap-1 text-sm text-amber-400">
                          <Star className="w-3 h-3 fill-amber-400" />
                          {t.rating}
                        </span>
                      </td>
                      <td className="py-3 text-right text-sm text-white/60">{t.courses}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Enrollments */}
        <motion.div variants={item}>
          <Card>
            <CardHeader>
              <CardTitle>Recent Enrollments</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {recentEnrollments.map((e, i) => (
                  <div key={i} className="flex items-center justify-between gap-3 py-2 border-b border-white/5 last:border-0">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-neon-blue to-neon-cyan flex items-center justify-center text-[10px] font-bold text-white">
                        {e.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white">{e.name}</p>
                        <p className="text-xs text-white/40">{e.course}</p>
                      </div>
                    </div>
                    <span className="text-xs text-white/30 flex-shrink-0">{e.date}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  )
}
