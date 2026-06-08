'use client'
import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Bot, Send, Plus, Loader2, User } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/hooks/use-auth'
import { cn, getInitials } from '@/lib/utils'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

const suggestedPrompts = [
  'How can I improve my breath support?',
  'Tips for singing high notes without strain',
  'What exercises help with pitch accuracy?',
  'How do I develop a vibrato?',
]

const mockSessions = [
  { id: 1, title: 'Breath support techniques', date: 'Today' },
  { id: 2, title: 'High note strategies', date: 'Today' },
  { id: 3, title: 'Vocal warm-up routines', date: 'Yesterday' },
  { id: 4, title: 'Stage anxiety tips', date: 'Yesterday' },
]

export default function AICoachPage() {
  const { user } = useAuth()
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const displayName = user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'Artist'

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const mockResponses: Record<string, string> = {
    'How can I improve my breath support?': 'Great question! Breath support is the foundation of great singing. Try this: lie on the floor and breathe deeply — notice how your belly rises first. That\'s diaphragmatic breathing. Practice the "hissing" exercise: inhale fully, then exhale on a steady "sss" sound for as long as possible. Aim for 20 seconds, then work up to 40. Do this daily for 4 weeks.',
    'Tips for singing high notes without strain': 'High notes should feel like releasing tension, not pushing. Key tips:\n\n1. **Think "up and over"** — imagine an arc over your head instead of pushing up\n2. **Lighten your vowels** — modify "ah" toward "uh" as you ascend\n3. **Stay relaxed in the jaw and tongue** — tension is the enemy\n4. **Use falsetto/head voice as a bridge** — it trains the muscles without strain',
    'What exercises help with pitch accuracy?': 'Pitch accuracy improves with ear training + muscle memory:\n\n• **Matching tones**: use a piano app and sing each note immediately after hearing it\n• **Solfège drills**: do-re-mi patterns slowly, checking each note\n• **Glissandos**: slide smoothly between intervals to feel the space between pitches\n• **Record yourself** — your ear adjusts when you hear the gap between target and actual pitch',
    'How do I develop a vibrato?': 'Vibrato is a natural result of a free, supported voice — not something you "do." Start with:\n\n1. Sing a sustained note with solid breath support\n2. Gently pulse your diaphragm 6x per second while holding the note\n3. Let the wobble gradually become automatic\n\nVibrato typically takes 3–6 months of consistent practice to develop naturally. Don\'t force it!',
  }

  const sendMessage = (content: string) => {
    if (!content.trim() || loading) return
    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: content.trim(),
      timestamp: new Date(),
    }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setLoading(true)

    const response = mockResponses[content.trim()] ||
      `That's a great topic! As your AI vocal coach, I'd focus on consistent daily practice and mindful technique. For "${content.trim()}", the key is patience and intentional repetition. Would you like me to break this down into a specific exercise plan?`

    let accumulated = ''
    const words = response.split(' ')
    let i = 0

    const aiMsg: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: '',
      timestamp: new Date(),
    }
    setMessages(prev => [...prev, aiMsg])

    const interval = setInterval(() => {
      if (i >= words.length) {
        clearInterval(interval)
        setLoading(false)
        return
      }
      accumulated += (i === 0 ? '' : ' ') + words[i]
      i++
      setMessages(prev => prev.map(m => m.id === aiMsg.id ? { ...m, content: accumulated } : m))
    }, 40)
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage(input)
    }
  }

  return (
    <div className="flex h-full gap-4 relative z-10" style={{ height: 'calc(100vh - 160px)' }}>
      {/* Session sidebar */}
      <div className="w-56 flex-shrink-0 hidden lg:flex flex-col gap-3">
        <Button variant="outline" className="w-full" onClick={() => setMessages([])}>
          <Plus className="w-4 h-4 mr-2" />
          New Chat
        </Button>
        <div className="glass rounded-2xl p-3 flex-1 overflow-y-auto">
          <p className="text-xs text-white/40 px-2 mb-2">Recent Sessions</p>
          {mockSessions.map((s) => (
            <button
              key={s.id}
              className="w-full text-left px-3 py-2 rounded-xl hover:bg-white/5 transition-colors"
            >
              <p className="text-xs font-medium text-white/70 truncate">{s.title}</p>
              <p className="text-[10px] text-white/30">{s.date}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Chat area */}
      <div className="flex-1 flex flex-col glass rounded-2xl overflow-hidden">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-6">
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 200 }}
                className="w-20 h-20 rounded-full bg-gradient-to-br from-neon-purple to-neon-cyan flex items-center justify-center glow-purple"
              >
                <Bot className="w-10 h-10 text-white" />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-center"
              >
                <h2 className="text-2xl font-display font-bold text-white mb-2">Hi, I&apos;m your AI Vocal Coach</h2>
                <p className="text-white/50 text-sm max-w-md">
                  Ask me anything about vocal technique, practice strategies, performance tips, or artist development.
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex flex-wrap gap-2 justify-center max-w-lg"
              >
                {suggestedPrompts.map((p) => (
                  <button
                    key={p}
                    onClick={() => sendMessage(p)}
                    className="px-4 py-2 glass rounded-full text-sm text-white/70 hover:text-white hover:border-neon-purple/40 border border-white/10 transition-all duration-200"
                  >
                    {p}
                  </button>
                ))}
              </motion.div>
            </div>
          ) : (
            <>
              <AnimatePresence>
                {messages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={cn('flex gap-3', msg.role === 'user' ? 'flex-row-reverse' : '')}
                  >
                    {/* Avatar */}
                    <div className={cn(
                      'w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold',
                      msg.role === 'assistant'
                        ? 'bg-gradient-to-br from-neon-purple to-neon-cyan'
                        : 'bg-gradient-to-br from-neon-blue to-neon-purple'
                    )}>
                      {msg.role === 'assistant' ? <Bot className="w-4 h-4 text-white" /> : getInitials(displayName)}
                    </div>

                    {/* Bubble */}
                    <div className={cn(
                      'max-w-[75%] px-4 py-3 rounded-2xl text-sm',
                      msg.role === 'assistant'
                        ? 'glass border border-white/10 text-white/90 rounded-tl-sm'
                        : 'bg-gradient-to-br from-neon-purple to-neon-blue text-white rounded-tr-sm'
                    )}>
                      {msg.content || (msg.role === 'assistant' && loading && (
                        <div className="flex gap-1 items-center h-4">
                          <span className="w-1.5 h-1.5 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                          <span className="w-1.5 h-1.5 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: '100ms' }} />
                          <span className="w-1.5 h-1.5 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: '200ms' }} />
                        </div>
                      ))}
                      {msg.content && (
                        <div className="whitespace-pre-wrap leading-relaxed">{msg.content}</div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
              <div ref={bottomRef} />
            </>
          )}
        </div>

        {/* Input */}
        <div className="border-t border-white/8 p-4">
          <div className="flex gap-3 items-end">
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask your vocal coach... (Enter to send, Shift+Enter for new line)"
              rows={2}
              className="flex-1 px-4 py-3 rounded-xl glass border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:ring-1 focus:ring-neon-purple/50 focus:border-neon-purple/40 transition-all resize-none text-sm"
            />
            <Button
              onClick={() => sendMessage(input)}
              disabled={!input.trim() || loading}
              size="icon"
              className="w-11 h-11 flex-shrink-0"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
            </Button>
          </div>
          <p className="text-[10px] text-white/20 mt-2 text-center">Powered by Claude AI — responses are for educational purposes</p>
        </div>
      </div>
    </div>
  )
}
