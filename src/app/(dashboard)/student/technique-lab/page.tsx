'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mic, Video, Play, Upload, Star, Clock, CheckCircle, AlertCircle, Loader2 } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { RecordingUploader } from '@/components/shared/recording-uploader'

const tabs = ['Melisma', 'Breath Support', 'Resonance', 'Vibrato', 'Dynamics', 'Ear Training']

const exercises: Record<string, { name: string; description: string; difficulty: 'Beginner' | 'Intermediate' | 'Advanced'; duration: string }[]> = {
  Melisma: [
    { name: 'Five-Note Run', description: 'Rapid five-note ascending and descending runs to build agility and articulation.', difficulty: 'Beginner', duration: '5 min' },
    { name: 'Chromatic Melisma', description: 'Half-step runs across an octave to improve pitch precision in fast passages.', difficulty: 'Intermediate', duration: '8 min' },
    { name: 'Gospel-Style Runs', description: 'Expressive runs drawn from gospel tradition to develop soulful ornamentation.', difficulty: 'Advanced', duration: '10 min' },
    { name: 'Scale Sequences', description: 'Ascending scale patterns with varying rhythmic groupings for technical fluency.', difficulty: 'Intermediate', duration: '7 min' },
  ],
  'Breath Support': [
    { name: 'Hissing Exercise', description: 'Sustained hiss on a single breath to build diaphragmatic endurance.', difficulty: 'Beginner', duration: '5 min' },
    { name: 'Staccato Breathing', description: 'Short, sharp bursts of air on "ha" sounds to strengthen the diaphragm.', difficulty: 'Beginner', duration: '6 min' },
    { name: 'Long-Tone Sustains', description: 'Hold a single note for maximum duration, maintaining even support.', difficulty: 'Intermediate', duration: '10 min' },
    { name: 'Messa di Voce', description: 'Swell from piano to forte and back on a single tone — the classic breath control test.', difficulty: 'Advanced', duration: '12 min' },
  ],
  Resonance: [
    { name: 'Nasal Resonance Hum', description: 'Forward-placed hum to find nasal resonance and reduce throat tension.', difficulty: 'Beginner', duration: '5 min' },
    { name: 'Chest Voice Octave', description: 'Descend an octave in full chest voice to maximize lower resonance.', difficulty: 'Intermediate', duration: '8 min' },
    { name: 'Mixed Voice Blend', description: 'Smooth transition between chest and head voice through the passaggio.', difficulty: 'Advanced', duration: '12 min' },
    { name: 'Vowel Resonance Shaping', description: 'Modify vowels to optimize resonance space in different registers.', difficulty: 'Intermediate', duration: '10 min' },
  ],
  Vibrato: [
    { name: 'Pulse Exercise', description: 'Controlled pulsing on a pitch to establish the feel of vibrato oscillation.', difficulty: 'Intermediate', duration: '6 min' },
    { name: 'Natural Release', description: 'Tension-release technique to allow vibrato to emerge organically.', difficulty: 'Beginner', duration: '8 min' },
    { name: 'Rate Control', description: 'Practice speeding up and slowing down vibrato for expressive control.', difficulty: 'Advanced', duration: '10 min' },
    { name: 'Vibrato Sustained Notes', description: 'Sustain pitches while maintaining consistent vibrato rate and width.', difficulty: 'Intermediate', duration: '8 min' },
  ],
  Dynamics: [
    { name: 'Piano to Forte Scales', description: 'Sing scales with gradual dynamic increase and decrease for full-range control.', difficulty: 'Beginner', duration: '7 min' },
    { name: 'Subito Piano', description: 'Sudden soft drops within a phrase to develop dynamic precision and control.', difficulty: 'Intermediate', duration: '8 min' },
    { name: 'Echo Phrases', description: 'Repeat phrases at drastically different volumes for expressive contrast.', difficulty: 'Beginner', duration: '6 min' },
    { name: 'Dynamic Contouring', description: 'Shape complete musical phrases with intentional dynamic arcs.', difficulty: 'Advanced', duration: '12 min' },
  ],
  'Ear Training': [
    { name: 'Interval Recognition', description: 'Identify intervals from major 2nd to octave by ear.', difficulty: 'Beginner', duration: '10 min' },
    { name: 'Chord Quality ID', description: 'Distinguish major, minor, diminished, and augmented chords by ear.', difficulty: 'Intermediate', duration: '10 min' },
    { name: 'Sight-Singing Basics', description: 'Sing written melodies using solfege to develop score reading.', difficulty: 'Intermediate', duration: '15 min' },
    { name: 'Melodic Dictation', description: 'Transcribe short melodies heard once, building strong musical memory.', difficulty: 'Advanced', duration: '15 min' },
  ],
}

const mockRecordings = [
  { id: 1, title: 'Melisma Practice — Take 3', date: '2 days ago', status: 'ready' as const },
  { id: 2, title: 'Breath Support Exercise', date: '4 days ago', status: 'reviewed' as const },
  { id: 3, title: 'Resonance Warm-up', date: '1 week ago', status: 'pending' as const },
]

const difficultyVariant = {
  Beginner: 'success' as const,
  Intermediate: 'warning' as const,
  Advanced: 'danger' as const,
}

const feedbackStatusVariant = {
  pending: { badge: 'locked' as const, icon: Loader2, label: 'Pending' },
  ready: { badge: 'active' as const, icon: Star, label: 'Ready' },
  reviewed: { badge: 'completed' as const, icon: CheckCircle, label: 'Reviewed' },
}

export default function TechniqueLabPage() {
  const [activeTab, setActiveTab] = useState('Melisma')

  return (
    <div className="space-y-6 relative z-10">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-display font-bold gradient-text">Technique Lab</h1>
        <p className="text-white/50 mt-1">Practice targeted vocal exercises and get AI feedback.</p>
      </motion.div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
              activeTab === tab
                ? 'bg-neon-purple text-white shadow-lg shadow-neon-purple/30'
                : 'glass border border-white/10 text-white/60 hover:text-white hover:border-white/20'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Exercises */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="grid md:grid-cols-2 xl:grid-cols-3 gap-4"
      >
        {(exercises[activeTab] || []).map((ex, i) => (
          <motion.div
            key={ex.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className="hover:border-white/20 transition-colors h-full flex flex-col">
              <CardContent className="flex flex-col h-full">
                <div className="flex items-start justify-between gap-2 mb-3">
                  <h3 className="font-semibold text-white text-sm">{ex.name}</h3>
                  <Badge variant={difficultyVariant[ex.difficulty]} className="flex-shrink-0 text-[10px]">{ex.difficulty}</Badge>
                </div>
                <p className="text-xs text-white/50 flex-1 mb-4">{ex.description}</p>
                <div className="flex items-center gap-1 mb-3 text-white/40">
                  <Clock className="w-3 h-3" />
                  <span className="text-xs">{ex.duration}</span>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1">
                    <Play className="w-3 h-3 mr-1" />
                    Practice
                  </Button>
                  <Button size="sm" className="flex-1">
                    <Mic className="w-3 h-3 mr-1" />
                    Record
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Upload section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Upload className="w-5 h-5 text-neon-purple" />
            Upload a Recording
          </CardTitle>
          <p className="text-xs text-white/40">Upload audio or video for AI analysis and feedback.</p>
        </CardHeader>
        <CardContent>
          <RecordingUploader />
        </CardContent>
      </Card>

      {/* My Recordings */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Video className="w-5 h-5 text-neon-cyan" />
            My Recordings
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {mockRecordings.map((r) => {
              const statusConfig = feedbackStatusVariant[r.status]
              const StatusIcon = statusConfig.icon
              return (
                <div key={r.id} className="flex items-center justify-between p-3 rounded-xl bg-white/3 border border-white/5 hover:border-white/10 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-neon-purple/10 flex items-center justify-center">
                      <Mic className="w-4 h-4 text-neon-purple" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">{r.title}</p>
                      <p className="text-xs text-white/40">{r.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant={statusConfig.badge} className="flex items-center gap-1 text-[10px]">
                      <StatusIcon className={`w-3 h-3 ${r.status === 'pending' ? 'animate-spin' : ''}`} />
                      AI {statusConfig.label}
                    </Badge>
                    {r.status === 'ready' && (
                      <Button size="sm" variant="outline" className="text-xs">
                        View Feedback
                      </Button>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
