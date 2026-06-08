'use client'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Map,
  FlaskConical,
  ClipboardList,
  Bot,
  Palette,
  Users,
  User,
  ChevronLeft,
  LogOut,
  Music2,
} from 'lucide-react'
import { useSidebar } from '@/store/use-sidebar'
import { useAuth } from '@/hooks/use-auth'
import { cn, getInitials } from '@/lib/utils'

const navItems = [
  { href: '/student', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/student/journey', icon: Map, label: 'Vocal Journey' },
  { href: '/student/technique-lab', icon: FlaskConical, label: 'Technique Lab' },
  { href: '/student/assignments', icon: ClipboardList, label: 'Assignments' },
  { href: '/student/ai-coach', icon: Bot, label: 'AI Coach' },
  { href: '/student/artist-development', icon: Palette, label: 'Artist Dev' },
  { href: '/student/community', icon: Users, label: 'Community' },
  { href: '/student/profile', icon: User, label: 'Profile' },
]

export function Sidebar() {
  const { collapsed, toggle } = useSidebar()
  const { user, signOut } = useAuth()
  const pathname = usePathname()

  const displayName = user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'Student'

  return (
    <motion.aside
      animate={{ width: collapsed ? 72 : 240 }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      className="relative flex flex-col h-full glass border-r border-white/8 overflow-hidden flex-shrink-0 z-20"
    >
      {/* Logo */}
      <div className="flex items-center h-16 px-4 border-b border-white/8">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-neon-purple to-neon-blue flex items-center justify-center flex-shrink-0 glow-purple">
            <Music2 className="w-4 h-4 text-white" />
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2 }}
                className="text-sm font-display font-bold text-white tracking-wider whitespace-nowrap overflow-hidden"
              >
                ARTISTRY LAB
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Nav items */}
      <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== '/student' && pathname.startsWith(item.href))
          return (
            <Link key={item.href} href={item.href}>
              <motion.div
                whileHover={{ x: 2 }}
                className={cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group relative cursor-pointer',
                  isActive
                    ? 'bg-neon-purple/15 text-white border-l-2 border-neon-purple'
                    : 'text-white/50 hover:text-white/80 hover:bg-white/5'
                )}
              >
                <item.icon
                  className={cn(
                    'w-5 h-5 flex-shrink-0 transition-colors',
                    isActive ? 'text-neon-purple' : 'text-current'
                  )}
                />
                <AnimatePresence>
                  {!collapsed && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.15 }}
                      className="text-sm font-medium whitespace-nowrap overflow-hidden"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
                {collapsed && (
                  <div className="absolute left-full ml-2 px-2 py-1 bg-space-light border border-white/10 rounded-lg text-xs text-white whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity z-50">
                    {item.label}
                  </div>
                )}
              </motion.div>
            </Link>
          )
        })}
      </nav>

      {/* User + signout */}
      <div className="px-2 py-3 border-t border-white/8">
        <div className={cn('flex items-center gap-3 px-3 py-2 rounded-xl', collapsed ? 'justify-center' : '')}>
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-neon-purple to-neon-pink flex items-center justify-center flex-shrink-0 text-xs font-bold text-white">
            {getInitials(displayName)}
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 min-w-0"
              >
                <p className="text-sm font-medium text-white truncate">{displayName}</p>
                <p className="text-xs text-white/40 truncate">{user?.email}</p>
              </motion.div>
            )}
          </AnimatePresence>
          <AnimatePresence>
            {!collapsed && (
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={signOut}
                className="p-1.5 rounded-lg text-white/40 hover:text-white hover:bg-white/5 transition-colors flex-shrink-0"
                title="Sign out"
              >
                <LogOut className="w-4 h-4" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Toggle button */}
      <button
        onClick={toggle}
        className="absolute -right-3 top-20 w-6 h-6 bg-space-light border border-white/20 rounded-full flex items-center justify-center text-white/60 hover:text-white transition-colors z-30"
      >
        <motion.div animate={{ rotate: collapsed ? 180 : 0 }} transition={{ duration: 0.3 }}>
          <ChevronLeft className="w-3 h-3" />
        </motion.div>
      </button>
    </motion.aside>
  )
}
