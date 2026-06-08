'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, Lock, CheckCircle, BookOpen, Clock, X } from 'lucide-react'
import { VocalJourneyMap } from '@/components/student/vocal-journey-map'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

const nodeDetails: Record<number, {
  description: string
  status: 'completed' | 'active' | 'locked'
  progress: number
  lessons: { title: string; duration: string; type: string; completed: boolean }[]
}> = {
  1: {
    description: 'Build the foundation of your vocal instrument: posture, breathing basics, and understanding your voice.',
    status: 'completed',
    progress: 100,
    lessons: [
      { title: 'Introduction to Vocal Anatomy', duration: '12:00', type: 'video', completed: true },
      { title: 'Posture & Body Alignment', duration: '8:30', type: 'video', completed: true },
      { title: 'Understanding Your Voice Type', duration: '15:00', type: 'video', completed: true },
      { title: 'First Sound Exercises', duration: '10:00', type: 'exercise', completed: true },
      { title: 'Foundation Assessment', duration: '5:00', type: 'exercise', completed: true },
    ],
  },
  2: {
    description: 'Master diaphragmatic breathing, breath management, and support for sustained singing.',
    status: 'completed',
    progress: 100,
    lessons: [
      { title: 'Diaphragmatic Breathing', duration: '14:00', type: 'video', completed: true },
      { title: 'Breath Capacity Exercises', duration: '10:00', type: 'exercise', completed: true },
      { title: 'Breath Support for Long Phrases', duration: '12:00', type: 'video', completed: true },
      { title: 'Advanced Breath Techniques', duration: '18:00', type: 'video', completed: true },
      { title: 'Breath Control Assessment', duration: '8:00', type: 'exercise', completed: true },
    ],
  },
  3: {
    description: 'Develop accurate pitch matching, interval recognition, and melodic precision.',
    status: 'active',
    progress: 45,
    lessons: [
      { title: 'Understanding Pitch & Tone', duration: '11:00', type: 'video', completed: true },
      { title: 'Interval Training Basics', duration: '20:00', type: 'exercise', completed: true },
      { title: 'Pitch Matching Exercises', duration: '15:00', type: 'exercise', completed: false },
      { title: 'Chromatic Scale Mastery', duration: '12:00', type: 'video', completed: false },
      { title: 'Melodic Accuracy Assessment', duration: '10:00', type: 'exercise', completed: false },
    ],
  },
  4: {
    description: 'Explore chest, mixed, and head voice resonance for a rich, full sound.',
    status: 'locked',
    progress: 0,
    lessons: [
      { title: 'The Resonance System', duration: '16:00', type: 'video', completed: false },
      { title: 'Chest Voice Exercises', duration: '12:00', type: 'exercise', completed: false },
      { title: 'Head Voice & Falsetto', duration: '14:00', type: 'video', completed: false },
      { title: 'Mixed Voice Blending', duration: '18:00', type: 'video', completed: false },
      { title: 'Resonance Placement', duration: '10:00', type: 'exercise', completed: false },
    ],
  },
}

export default function JourneyPage() {
  const [selectedNode, setSelectedNode] = useState<number | null>(null)
  const detail = selectedNode ? nodeDetails[selectedNode] : null

  return (
    <div className="space-y-6 relative z-10">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-display font-bold gradient-text">Your Vocal Journey</h1>
        <p className="text-white/50 mt-1">Level 3 of 8 — 37% complete. Click any node to explore.</p>
      </motion.div>

      {/* Progress bar */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="glass rounded-2xl p-5">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium text-white">Overall Progress</span>
          <span className="text-sm font-bold text-neon-purple">37%</span>
        </div>
        <div className="h-2 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: '37%' }}
            transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
            className="h-full bg-gradient-to-r from-neon-purple to-neon-cyan rounded-full"
          />
        </div>
        <div className="flex justify-between mt-2 text-xs text-white/40">
          <span>2 levels completed</span>
          <span>6 levels remaining</span>
        </div>
      </motion.div>

      {/* Map + detail panel */}
      <div className="grid lg:grid-cols-3 gap-6">
        <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.15 }} className="lg:col-span-2">
          <Card className="p-6" style={{ minHeight: '380px' }}>
            <CardHeader>
              <CardTitle>Journey Map</CardTitle>
            </CardHeader>
            <CardContent>
              <VocalJourneyMap onNodeClick={setSelectedNode} />
            </CardContent>
          </Card>
        </motion.div>

        {/* Node detail panel */}
        <AnimatePresence mode="wait">
          {detail && selectedNode ? (
            <motion.div
              key={selectedNode}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.25 }}
            >
              <Card className="h-full">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Badge variant={detail.status === 'completed' ? 'completed' : detail.status === 'active' ? 'active' : 'locked'}>
                        {detail.status === 'completed' ? 'Completed' : detail.status === 'active' ? 'In Progress' : 'Locked'}
                      </Badge>
                    </div>
                    <button onClick={() => setSelectedNode(null)} className="text-white/40 hover:text-white">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <CardTitle>{nodeDetails[selectedNode] ? `Level ${selectedNode}` : ''}</CardTitle>
                  <p className="text-xs text-white/50">{detail.description}</p>
                </CardHeader>
                <CardContent>
                  {/* Progress */}
                  <div className="mb-4">
                    <div className="flex justify-between text-xs text-white/50 mb-1">
                      <span>Progress</span>
                      <span>{detail.progress}%</span>
                    </div>
                    <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-neon-purple to-neon-cyan rounded-full transition-all"
                        style={{ width: `${detail.progress}%` }}
                      />
                    </div>
                  </div>

                  {/* Lessons */}
                  <div className="space-y-2">
                    {detail.lessons.map((lesson, i) => (
                      <div key={i} className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 transition-colors">
                        <div className={`w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 ${
                          lesson.completed ? 'bg-neon-purple/20 text-neon-purple' : detail.status === 'locked' ? 'bg-white/5 text-white/20' : 'bg-white/5 text-white/40'
                        }`}>
                          {lesson.completed ? <CheckCircle className="w-3.5 h-3.5" /> : detail.status === 'locked' ? <Lock className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className={`text-xs font-medium truncate ${lesson.completed ? 'text-white/60' : detail.status === 'locked' ? 'text-white/30' : 'text-white'}`}>
                            {lesson.title}
                          </p>
                          <div className="flex items-center gap-2 mt-0.5">
                            <Clock className="w-3 h-3 text-white/30" />
                            <span className="text-[10px] text-white/30">{lesson.duration}</span>
                            <BookOpen className="w-3 h-3 text-white/30" />
                            <span className="text-[10px] text-white/30 capitalize">{lesson.type}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {detail.status !== 'locked' && (
                    <Button className="w-full mt-4" size="sm">
                      {detail.status === 'active' ? 'Continue Learning' : 'Review Level'}
                    </Button>
                  )}
                  {detail.status === 'locked' && (
                    <div className="mt-4 p-3 rounded-xl bg-white/3 border border-white/10 text-center">
                      <Lock className="w-5 h-5 text-white/30 mx-auto mb-1" />
                      <p className="text-xs text-white/40">Complete the previous level to unlock</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ) : (
            <motion.div
              key="placeholder"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center justify-center"
            >
              <div className="glass rounded-2xl p-8 text-center h-full flex flex-col items-center justify-center gap-3">
                <div className="w-12 h-12 rounded-full bg-neon-purple/10 flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-neon-purple/60" />
                </div>
                <p className="text-white/50 text-sm">Click a node on the map to see lesson details</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
