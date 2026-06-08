'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Camera, Save, Plus, X } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { useAuth } from '@/hooks/use-auth'
import { getInitials } from '@/lib/utils'
import toast from 'react-hot-toast'

const voiceTypes = ['Soprano', 'Mezzo-Soprano', 'Alto', 'Tenor', 'Baritone', 'Bass']

const genreOptions = ['Pop', 'R&B', 'Jazz', 'Classical', 'Rock', 'Gospel', 'Soul', 'Electronic', 'Folk', 'Musical Theatre']

export default function ProfilePage() {
  const { user } = useAuth()
  const displayName = user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'Student'

  const [fullName, setFullName] = useState(displayName)
  const [voiceType, setVoiceType] = useState('Soprano')
  const [rangeLow, setRangeLow] = useState('E3')
  const [rangeHigh, setRangeHigh] = useState('G5')
  const [genres, setGenres] = useState(['Pop', 'R&B'])
  const [genreInput, setGenreInput] = useState('')
  const [goals, setGoals] = useState('Expand my upper register, improve breath control, and develop consistent vibrato for live performances.')

  const addGenre = () => {
    if (genreInput.trim() && !genres.includes(genreInput.trim())) {
      setGenres([...genres, genreInput.trim()])
      setGenreInput('')
    }
  }

  const handleSave = () => {
    toast.success('Profile updated successfully!')
  }

  return (
    <div className="space-y-6 relative z-10 max-w-2xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-display font-bold gradient-text">Your Profile</h1>
        <p className="text-white/50 mt-1">Manage your personal details and vocal specifications.</p>
      </motion.div>

      {/* Profile header */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
        <Card>
          <CardContent>
            <div className="flex items-center gap-5">
              {/* Avatar */}
              <div className="relative group cursor-pointer">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-neon-purple to-neon-pink flex items-center justify-center text-2xl font-display font-bold text-white">
                  {getInitials(fullName)}
                </div>
                <div className="absolute inset-0 bg-black/60 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center" onClick={() => toast.success('Avatar upload coming soon!')}>
                  <Camera className="w-5 h-5 text-white" />
                </div>
              </div>
              <div className="flex-1">
                <input
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="text-xl font-display font-bold text-white bg-transparent border-b border-transparent hover:border-white/20 focus:border-neon-purple/50 focus:outline-none transition-colors w-full"
                />
                <p className="text-sm text-white/50 mt-0.5">{user?.email}</p>
                <div className="flex gap-2 mt-2">
                  <Badge variant="default" className="text-[10px]">Student</Badge>
                  <Badge variant="success" className="text-[10px]">Level 3</Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Voice Type */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
        <Card>
          <CardHeader>
            <CardTitle>Voice Type</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-2">
              {voiceTypes.map((vt) => (
                <button
                  key={vt}
                  onClick={() => setVoiceType(vt)}
                  className={`px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    voiceType === vt
                      ? 'bg-neon-purple text-white shadow-lg shadow-neon-purple/30'
                      : 'glass border border-white/10 text-white/60 hover:text-white hover:border-white/20'
                  }`}
                >
                  {vt}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Vocal Range */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 }}>
        <Card>
          <CardHeader>
            <CardTitle>Vocal Range</CardTitle>
            <p className="text-xs text-white/40">Enter your lowest and highest comfortable notes (e.g., C3, A5)</p>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-4">
              <div className="flex-1">
                <label className="text-xs text-white/50 block mb-1.5">Lowest Note</label>
                <Input value={rangeLow} onChange={(e) => setRangeLow(e.target.value)} placeholder="E3" />
              </div>
              <div className="text-white/30 mt-5">to</div>
              <div className="flex-1">
                <label className="text-xs text-white/50 block mb-1.5">Highest Note</label>
                <Input value={rangeHigh} onChange={(e) => setRangeHigh(e.target.value)} placeholder="G5" />
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Musical Genres */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.14 }}>
        <Card>
          <CardHeader>
            <CardTitle>Musical Genres</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2 mb-4">
              {genres.map((g) => (
                <div key={g} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-neon-blue/10 border border-neon-blue/30 text-xs text-neon-blue">
                  {g}
                  <button onClick={() => setGenres(genres.filter(gr => gr !== g))} className="hover:text-white transition-colors">
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                value={genreInput}
                onChange={(e) => setGenreInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && addGenre()}
                list="genre-options"
                placeholder="Add a genre..."
                className="flex-1 px-3 py-2 text-sm rounded-xl glass border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-neon-blue/50"
              />
              <datalist id="genre-options">
                {genreOptions.map(g => <option key={g} value={g} />)}
              </datalist>
              <Button size="sm" variant="outline" onClick={addGenre}>
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Goals */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16 }}>
        <Card>
          <CardHeader>
            <CardTitle>Vocal Goals</CardTitle>
          </CardHeader>
          <CardContent>
            <textarea
              value={goals}
              onChange={(e) => setGoals(e.target.value)}
              rows={4}
              placeholder="What are your vocal goals and aspirations?"
              className="w-full px-4 py-3 rounded-xl glass border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-neon-purple/50 focus:border-neon-purple/50 transition-all duration-200 resize-none text-sm"
            />
          </CardContent>
        </Card>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18 }}>
        <Button className="w-full" size="lg" onClick={handleSave}>
          <Save className="w-4 h-4 mr-2" />
          Save Changes
        </Button>
      </motion.div>
    </div>
  )
}
