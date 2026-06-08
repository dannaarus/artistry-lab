'use client'
import { useState } from 'react'
import { usePathname } from 'next/navigation'
import { Search, Bell, Settings, LogOut, User, ChevronDown } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '@/hooks/use-auth'
import { getInitials } from '@/lib/utils'

const pageTitles: Record<string, string> = {
  '/student': 'Dashboard',
  '/student/journey': 'Vocal Journey',
  '/student/technique-lab': 'Technique Lab',
  '/student/assignments': 'Assignments',
  '/student/ai-coach': 'AI Coach',
  '/student/artist-development': 'Artist Development',
  '/student/community': 'Community',
  '/student/profile': 'Profile',
  '/teacher': 'Teacher Dashboard',
  '/teacher/students': 'My Students',
  '/teacher/courses': 'Courses',
  '/admin': 'Academy Overview',
}

const mockNotifications = [
  { id: 1, title: 'Assignment Due', message: 'Breath Control exercise is due tomorrow', time: '1h ago' },
  { id: 2, title: 'AI Feedback Ready', message: 'Your recording has been analyzed', time: '3h ago' },
  { id: 3, title: 'New Achievement', message: 'You unlocked: 7-day streak!', time: '1d ago' },
]

export function Navbar() {
  const pathname = usePathname()
  const { user, signOut } = useAuth()
  const [showNotifications, setShowNotifications] = useState(false)
  const [showUserMenu, setShowUserMenu] = useState(false)

  const pageTitle = pageTitles[pathname] || 'Artistry Lab'
  const displayName = user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'User'

  return (
    <header className="h-16 glass border-b border-white/8 flex items-center px-6 gap-4 flex-shrink-0 relative z-10">
      {/* Page title */}
      <h1 className="text-lg font-display font-semibold text-white mr-auto">{pageTitle}</h1>

      {/* Search */}
      <div className="relative hidden md:block">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
        <input
          type="text"
          placeholder="Search..."
          className="pl-9 pr-4 py-2 text-sm rounded-xl glass border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:ring-1 focus:ring-neon-purple/50 focus:border-neon-purple/40 w-48 transition-all"
        />
      </div>

      {/* Notifications */}
      <div className="relative">
        <button
          onClick={() => { setShowNotifications(!showNotifications); setShowUserMenu(false) }}
          className="relative p-2 rounded-xl text-white/60 hover:text-white hover:bg-white/5 transition-colors"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-neon-pink rounded-full" />
        </button>
        <AnimatePresence>
          {showNotifications && (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.95 }}
              transition={{ duration: 0.15 }}
              className="absolute right-0 top-12 w-80 glass-strong rounded-2xl border border-white/10 shadow-2xl overflow-hidden"
            >
              <div className="px-4 py-3 border-b border-white/8">
                <p className="text-sm font-semibold text-white">Notifications</p>
              </div>
              {mockNotifications.map((n) => (
                <div key={n.id} className="px-4 py-3 hover:bg-white/5 transition-colors cursor-pointer">
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <p className="text-sm font-medium text-white">{n.title}</p>
                      <p className="text-xs text-white/50 mt-0.5">{n.message}</p>
                    </div>
                    <span className="text-xs text-white/30 flex-shrink-0">{n.time}</span>
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* User menu */}
      <div className="relative">
        <button
          onClick={() => { setShowUserMenu(!showUserMenu); setShowNotifications(false) }}
          className="flex items-center gap-2 px-2 py-1.5 rounded-xl hover:bg-white/5 transition-colors"
        >
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-neon-purple to-neon-pink flex items-center justify-center text-xs font-bold text-white">
            {getInitials(displayName)}
          </div>
          <span className="text-sm font-medium text-white/80 hidden md:block">{displayName}</span>
          <ChevronDown className="w-3.5 h-3.5 text-white/40 hidden md:block" />
        </button>
        <AnimatePresence>
          {showUserMenu && (
            <motion.div
              initial={{ opacity: 0, y: 8, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.95 }}
              transition={{ duration: 0.15 }}
              className="absolute right-0 top-12 w-48 glass-strong rounded-2xl border border-white/10 shadow-2xl overflow-hidden"
            >
              {[
                { icon: User, label: 'Profile', href: '/student/profile' },
                { icon: Settings, label: 'Settings', href: '/settings' },
              ].map((item) => (
                <a key={item.label} href={item.href} className="flex items-center gap-3 px-4 py-3 text-sm text-white/70 hover:text-white hover:bg-white/5 transition-colors">
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </a>
              ))}
              <div className="border-t border-white/8">
                <button onClick={signOut} className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-400 hover:bg-red-500/10 transition-colors">
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}
