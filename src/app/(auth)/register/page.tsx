'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { User, Mail, Lock, GraduationCap, BookOpen, Building2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

type Role = 'student' | 'teacher' | 'academy_admin'

const roles = [
  { id: 'student' as Role, icon: GraduationCap, title: 'Student', description: 'I want to improve my voice and develop as an artist' },
  { id: 'teacher' as Role, icon: BookOpen, title: 'Teacher', description: 'I teach vocal technique and want to manage my students' },
  { id: 'academy_admin' as Role, icon: Building2, title: 'Academy', description: 'I run a vocal academy or music school' },
]

export default function RegisterPage() {
  const router = useRouter()
  const [step, setStep] = useState(1)
  const [role, setRole] = useState<Role>('student')
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault()
    router.push('/student')
  }

  return (
    <div className="glass rounded-2xl p-8 overflow-hidden">
      <div className="flex items-center gap-2 mb-6">
        {[1, 2].map((s) => (
          <div key={s} className={cn('h-1.5 rounded-full transition-all duration-300 flex-1', s <= step ? 'bg-neon-purple' : 'bg-white/10')} />
        ))}
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <h2 className="text-2xl font-display font-bold text-white mb-1">Choose your path</h2>
            <p className="text-white/50 text-sm mb-6">How will you be using Artistry Lab?</p>
            <div className="space-y-3">
              {roles.map((r) => (
                <motion.button
                  key={r.id}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => setRole(r.id)}
                  className={cn(
                    'w-full flex items-center gap-4 p-4 rounded-xl border transition-all duration-200 text-left',
                    role === r.id ? 'border-neon-purple/60 bg-neon-purple/10' : 'border-white/10 bg-white/3 hover:border-white/20'
                  )}
                >
                  <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0', role === r.id ? 'bg-neon-purple/30' : 'bg-white/5')}>
                    <r.icon className={cn('w-5 h-5', role === r.id ? 'text-neon-purple' : 'text-white/50')} />
                  </div>
                  <div>
                    <p className={cn('font-semibold text-sm', role === r.id ? 'text-white' : 'text-white/70')}>{r.title}</p>
                    <p className="text-xs text-white/40 mt-0.5">{r.description}</p>
                  </div>
                </motion.button>
              ))}
            </div>
            <Button className="w-full mt-6" onClick={() => setStep(2)}>Continue</Button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.3 }}
          >
            <h2 className="text-2xl font-display font-bold text-white mb-1">Create account</h2>
            <p className="text-white/50 text-sm mb-6">Set up your Artistry Lab profile</p>
            <form onSubmit={handleRegister} className="space-y-4">
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                <Input type="text" placeholder="Full name" value={fullName} onChange={(e) => setFullName(e.target.value)} className="pl-11" />
              </div>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                <Input type="email" placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} className="pl-11" />
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                <Input type="password" placeholder="Password (min. 8 characters)" value={password} onChange={(e) => setPassword(e.target.value)} className="pl-11" />
              </div>
              <div className="flex gap-3">
                <Button type="button" variant="outline" className="flex-1" onClick={() => setStep(1)}>Back</Button>
                <Button type="submit" className="flex-1">Create Account</Button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <p className="text-center text-sm text-white/50 mt-6">
        Already have an account?{' '}
        <Link href="/login" className="text-neon-purple hover:text-neon-purple-bright transition-colors font-medium">Sign in</Link>
      </p>
    </div>
  )
}
