'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Palette, Plus, X, Image, Save, Target } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import toast from 'react-hot-toast'

const genres = ['Pop', 'R&B', 'Jazz', 'Classical', 'Rock', 'Gospel', 'Soul', 'Electronic', 'Folk', 'Hip-Hop', 'Country', 'Musical Theatre']

const milestones = [
  { id: 1, title: 'Record first demo', date: 'Q1 2025', done: true },
  { id: 2, title: 'Build social media presence', date: 'Q2 2025', done: true },
  { id: 3, title: 'Submit to local venues', date: 'Q3 2025', done: false },
  { id: 4, title: 'Release debut single', date: 'Q4 2025', done: false },
]

export default function ArtistDevelopmentPage() {
  const [vision, setVision] = useState('I want to create emotionally powerful music that connects deeply with listeners. My sound blends soulful R&B with contemporary pop production.')
  const [brandMessage, setBrandMessage] = useState('Authentic vulnerability. Raw emotion. Refined artistry.')
  const [influences, setInfluences] = useState(['Whitney Houston', 'Adele', 'Beyoncé', 'Sam Smith'])
  const [influenceInput, setInfluenceInput] = useState('')
  const [targetAudience, setTargetAudience] = useState<string[]>(['18-35', 'R&B fans', 'Empowerment seekers'])
  const [audienceInput, setAudienceInput] = useState('')
  const [moodboard, setMoodboard] = useState<(string | null)[]>([null, null, null, null, null, null])
  const [ms, setMs] = useState(milestones)

  const addInfluence = () => {
    if (influenceInput.trim() && !influences.includes(influenceInput.trim())) {
      setInfluences([...influences, influenceInput.trim()])
      setInfluenceInput('')
    }
  }

  const addAudience = () => {
    if (audienceInput.trim() && !targetAudience.includes(audienceInput.trim())) {
      setTargetAudience([...targetAudience, audienceInput.trim()])
      setAudienceInput('')
    }
  }

  const handleSave = () => {
    toast.success('Artist profile saved!')
  }

  const completion = 45

  return (
    <div className="space-y-6 relative z-10">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold gradient-text">Artist Development</h1>
          <p className="text-white/50 mt-1">Define your artistic identity and build your career roadmap.</p>
        </div>
        <Button onClick={handleSave} className="flex-shrink-0">
          <Save className="w-4 h-4 mr-2" />
          Save Profile
        </Button>
      </motion.div>

      {/* Completion gauge */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
        <Card className="p-5">
          <div className="flex items-center gap-6">
            {/* Circular progress */}
            <div className="relative w-20 h-20 flex-shrink-0">
              <svg className="w-20 h-20 -rotate-90" viewBox="0 0 80 80">
                <circle cx="40" cy="40" r="32" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="6" />
                <circle
                  cx="40" cy="40" r="32" fill="none"
                  stroke="url(#progressGrad)"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 32}`}
                  strokeDashoffset={`${2 * Math.PI * 32 * (1 - completion / 100)}`}
                />
                <defs>
                  <linearGradient id="progressGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#8B5CF6" />
                    <stop offset="100%" stopColor="#06B6D4" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-sm font-bold text-white">{completion}%</span>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-display font-semibold text-white">Artist Profile</h3>
              <p className="text-sm text-white/50">{completion}% complete — keep building your identity</p>
              <div className="flex flex-wrap gap-1.5 mt-2">
                <Badge variant="completed" className="text-[10px]">Vision</Badge>
                <Badge variant="completed" className="text-[10px]">Influences</Badge>
                <Badge variant="warning" className="text-[10px]">Visual Identity</Badge>
                <Badge variant="locked" className="text-[10px]">Brand Message</Badge>
              </div>
            </div>
          </div>
        </Card>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Artistic Vision */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Palette className="w-5 h-5 text-neon-purple" />
                Artistic Vision
              </CardTitle>
              <p className="text-xs text-white/40">Describe your artistic direction, sound, and message.</p>
            </CardHeader>
            <CardContent>
              <textarea
                value={vision}
                onChange={(e) => setVision(e.target.value)}
                rows={5}
                className="w-full px-4 py-3 rounded-xl glass border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-neon-purple/50 focus:border-neon-purple/50 transition-all duration-200 resize-none text-sm"
                placeholder="Describe your artistic vision..."
              />
            </CardContent>
          </Card>
        </motion.div>

        {/* Musical Influences */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 }}>
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Musical Influences</CardTitle>
              <p className="text-xs text-white/40">Artists who inspire your sound and artistry.</p>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2 mb-4">
                {influences.map((inf) => (
                  <div key={inf} className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-neon-purple/15 border border-neon-purple/30 text-xs text-neon-purple-bright">
                    {inf}
                    <button onClick={() => setInfluences(influences.filter(i => i !== inf))} className="ml-1 hover:text-white transition-colors">
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  value={influenceInput}
                  onChange={(e) => setInfluenceInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && addInfluence()}
                  placeholder="Add an artist..."
                  className="flex-1 px-3 py-2 text-sm rounded-xl glass border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-neon-purple/50"
                />
                <Button size="sm" onClick={addInfluence}>
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Visual Identity Moodboard */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.14 }} className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Image className="w-5 h-5 text-neon-pink" />
                Visual Identity
              </CardTitle>
              <p className="text-xs text-white/40">Build your moodboard — click a cell to upload an image.</p>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-3 gap-3">
                {moodboard.map((img, idx) => (
                  <motion.div
                    key={idx}
                    whileHover={{ scale: 1.02 }}
                    onClick={() => toast.success('Image upload would open here (Supabase Storage)')}
                    className="aspect-video rounded-xl border border-dashed border-white/20 hover:border-neon-pink/50 cursor-pointer overflow-hidden transition-colors flex items-center justify-center group"
                    style={{
                      background: img ? `url(${img}) center/cover` : [
                        'linear-gradient(135deg, rgba(139,92,246,0.2), rgba(59,130,246,0.2))',
                        'linear-gradient(135deg, rgba(236,72,153,0.2), rgba(139,92,246,0.2))',
                        'linear-gradient(135deg, rgba(6,182,212,0.2), rgba(59,130,246,0.2))',
                        'linear-gradient(135deg, rgba(139,92,246,0.1), rgba(236,72,153,0.1))',
                        'linear-gradient(135deg, rgba(59,130,246,0.2), rgba(6,182,212,0.2))',
                        'linear-gradient(135deg, rgba(236,72,153,0.1), rgba(6,182,212,0.2))',
                      ][idx],
                    }}
                  >
                    {!img && (
                      <div className="text-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Plus className="w-6 h-6 text-white/60 mx-auto mb-1" />
                        <span className="text-xs text-white/40">Upload image</span>
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Brand Message */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16 }}>
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Brand Message</CardTitle>
              <p className="text-xs text-white/40">A short, powerful statement that captures your essence.</p>
            </CardHeader>
            <CardContent>
              <textarea
                value={brandMessage}
                onChange={(e) => setBrandMessage(e.target.value)}
                rows={4}
                className="w-full px-4 py-3 rounded-xl glass border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-neon-purple/50 focus:border-neon-purple/50 transition-all duration-200 resize-none text-sm"
                placeholder="Your brand message..."
              />
            </CardContent>
          </Card>
        </motion.div>

        {/* Target Audience */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18 }}>
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-5 h-5 text-neon-cyan" />
                Target Audience
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2 mb-4">
                {targetAudience.map((a) => (
                  <div key={a} className="flex items-center gap-1 px-3 py-1.5 rounded-full bg-neon-cyan/10 border border-neon-cyan/30 text-xs text-neon-cyan">
                    {a}
                    <button onClick={() => setTargetAudience(targetAudience.filter(t => t !== a))} className="ml-1 hover:text-white">
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  value={audienceInput}
                  onChange={(e) => setAudienceInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && addAudience()}
                  placeholder="Add a segment..."
                  className="flex-1 px-3 py-2 text-sm rounded-xl glass border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-neon-cyan/50"
                />
                <Button size="sm" onClick={addAudience}>
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Release Plan */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Release Plan</CardTitle>
                <Button size="sm" variant="outline" onClick={() => {
                  setMs([...ms, { id: ms.length + 1, title: 'New milestone', date: 'TBD', done: false }])
                }}>
                  <Plus className="w-3 h-3 mr-1" />
                  Add Milestone
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="relative">
                <div className="absolute left-4 top-0 bottom-0 w-px bg-white/10" />
                <div className="space-y-4">
                  {ms.map((m) => (
                    <div key={m.id} className="flex items-center gap-4 relative">
                      <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center flex-shrink-0 z-10 ${
                        m.done ? 'bg-neon-purple border-neon-purple' : 'bg-space-light border-white/20'
                      }`}>
                        {m.done ? <span className="text-[10px] text-white font-bold">✓</span> : <span className="w-2 h-2 rounded-full bg-white/20" />}
                      </div>
                      <div className="flex-1 p-3 rounded-xl bg-white/3 border border-white/5">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-sm font-medium text-white">{m.title}</p>
                          <span className="text-xs text-white/40">{m.date}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  )
}
