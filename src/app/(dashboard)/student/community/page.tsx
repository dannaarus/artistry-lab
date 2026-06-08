'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { MessageSquare, Heart, HelpCircle, Zap, Users, Plus, ArrowUp } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { formatDate } from '@/lib/utils'

type PostType = 'post' | 'question' | 'challenge' | 'collab_request'

const mockPosts = [
  {
    id: 1,
    type: 'question' as PostType,
    author: 'Sofia Martinez',
    avatar: 'SM',
    title: 'How do I stop my voice from breaking on high notes?',
    content: 'I keep cracking around E5. My teacher says it\'s a passaggio issue but I\'m not sure how to practice through it. Any tips?',
    likes: 12,
    comments: 8,
    date: new Date(Date.now() - 3600000 * 2),
    tags: ['technique', 'passaggio', 'high notes'],
  },
  {
    id: 2,
    type: 'challenge' as PostType,
    author: 'Mr. Chen',
    avatar: 'MC',
    title: '7-Day Breath Challenge',
    content: 'I\'m starting a community challenge: 10 minutes of breath exercises every day for 7 days. Who\'s in? Share your recordings in the comments!',
    likes: 34,
    comments: 21,
    date: new Date(Date.now() - 3600000 * 8),
    tags: ['challenge', 'breath support', 'community'],
  },
  {
    id: 3,
    type: 'collab_request' as PostType,
    author: 'Aisha Patel',
    avatar: 'AP',
    title: 'Looking for a pianist for virtual duet project',
    content: 'I\'m a mezzo-soprano working on a virtual album of jazz standards. Looking for an accompanist to record remotely. Message me if interested!',
    likes: 7,
    comments: 4,
    date: new Date(Date.now() - 86400000),
    tags: ['collaboration', 'jazz', 'recording'],
  },
  {
    id: 4,
    type: 'post' as PostType,
    author: 'Emma Thompson',
    avatar: 'ET',
    title: 'My one-year progress story',
    content: 'A year ago I could barely sustain a phrase without running out of breath. Today I performed a full concert. Sharing my journey in case it helps anyone else who feels stuck...',
    likes: 89,
    comments: 32,
    date: new Date(Date.now() - 86400000 * 2),
    tags: ['progress', 'motivation', 'story'],
  },
]

const typeConfig: Record<PostType, { icon: React.ElementType; label: string; color: string; badge: 'default' | 'blue' | 'warning' | 'completed' }> = {
  post: { icon: MessageSquare, label: 'Post', color: 'text-neon-purple', badge: 'default' },
  question: { icon: HelpCircle, label: 'Question', color: 'text-neon-blue', badge: 'blue' },
  challenge: { icon: Zap, label: 'Challenge', color: 'text-neon-pink', badge: 'warning' },
  collab_request: { icon: Users, label: 'Collab', color: 'text-neon-cyan', badge: 'completed' },
}

export default function CommunityPage() {
  const [filter, setFilter] = useState<'all' | PostType>('all')
  const [likedPosts, setLikedPosts] = useState<Set<number>>(new Set())

  const filtered = filter === 'all' ? mockPosts : mockPosts.filter(p => p.type === filter)

  const toggleLike = (id: number) => {
    setLikedPosts(prev => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  return (
    <div className="space-y-6 relative z-10">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="flex items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold gradient-text">Community</h1>
          <p className="text-white/50 mt-1">Connect, learn, and grow together.</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          New Post
        </Button>
      </motion.div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {[{ id: 'all', label: 'All' }, { id: 'post', label: 'Posts' }, { id: 'question', label: 'Questions' }, { id: 'challenge', label: 'Challenges' }, { id: 'collab_request', label: 'Collabs' }].map((f) => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id as 'all' | PostType)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
              filter === f.id ? 'bg-neon-purple text-white shadow-lg shadow-neon-purple/30' : 'glass border border-white/10 text-white/60 hover:text-white hover:border-white/20'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Posts */}
      <div className="space-y-4">
        {filtered.map((post, i) => {
          const tc = typeConfig[post.type]
          const TypeIcon = tc.icon
          const isLiked = likedPosts.has(post.id)
          return (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.06 }}
            >
              <Card className="hover:border-white/15 transition-all duration-200">
                <CardContent>
                  <div className="flex gap-4">
                    {/* Author avatar */}
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-neon-purple to-neon-blue flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
                      {post.avatar}
                    </div>

                    <div className="flex-1 min-w-0">
                      {/* Header */}
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className="text-sm font-semibold text-white">{post.author}</span>
                        <Badge variant={tc.badge} className="text-[10px] flex items-center gap-1">
                          <TypeIcon className="w-3 h-3" />
                          {tc.label}
                        </Badge>
                        <span className="text-xs text-white/30">{formatDate(post.date)}</span>
                      </div>

                      <h3 className="text-base font-semibold text-white mb-2">{post.title}</h3>
                      <p className="text-sm text-white/60 leading-relaxed mb-3">{post.content}</p>

                      {/* Tags */}
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {post.tags.map(tag => (
                          <span key={tag} className="text-[11px] px-2 py-0.5 rounded-full bg-white/5 text-white/40">#{tag}</span>
                        ))}
                      </div>

                      {/* Actions */}
                      <div className="flex items-center gap-4">
                        <button
                          onClick={() => toggleLike(post.id)}
                          className={`flex items-center gap-1.5 text-xs transition-colors ${isLiked ? 'text-neon-pink' : 'text-white/40 hover:text-neon-pink'}`}
                        >
                          <ArrowUp className={`w-4 h-4 ${isLiked ? 'fill-neon-pink' : ''}`} />
                          {post.likes + (isLiked ? 1 : 0)}
                        </button>
                        <button className="flex items-center gap-1.5 text-xs text-white/40 hover:text-white/70 transition-colors">
                          <MessageSquare className="w-4 h-4" />
                          {post.comments} comments
                        </button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
