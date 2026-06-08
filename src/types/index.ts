export type UserRole = 'student' | 'teacher' | 'academy_admin' | 'super_admin'

export interface Profile {
  id: string
  email: string
  full_name: string | null
  avatar_url: string | null
  role: UserRole
  created_at: string
}

export interface Student {
  id: string
  profile_id: string
  voice_type: 'soprano' | 'mezzo_soprano' | 'alto' | 'tenor' | 'baritone' | 'bass' | null
  musical_genres: string[]
  goals: string | null
  strengths: string | null
  weaknesses: string | null
  vocal_range_low: string | null
  vocal_range_high: string | null
  current_level: number
  practice_streak: number
  total_hours: number
  academy_id: string | null
}

export interface Teacher {
  id: string
  profile_id: string
  bio: string | null
  specialties: string[]
  academy_id: string | null
}

export interface Academy {
  id: string
  name: string
  slug: string
  logo_url: string | null
  plan: 'starter' | 'academy' | 'enterprise'
  owner_id: string
}

export interface Course {
  id: string
  title: string
  description: string | null
  teacher_id: string
  academy_id: string | null
  thumbnail_url: string | null
  status: 'draft' | 'published' | 'archived'
  level: 'beginner' | 'intermediate' | 'advanced' | 'all_levels' | null
  genre: string | null
  total_lessons: number
  enrolled_count: number
  published_at: string | null
}

export interface Module {
  id: string
  course_id: string
  title: string
  order_index: number
  lesson_count: number
}

export interface Lesson {
  id: string
  module_id: string
  title: string
  content_type: 'video' | 'audio' | 'pdf' | 'text' | 'exercise'
  content_url: string | null
  duration_seconds: number | null
  order_index: number
}

export interface Assignment {
  id: string
  title: string
  description: string | null
  teacher_id: string
  due_date: string | null
  type: 'audio_recording' | 'video_recording' | 'written_reflection' | 'practice_log'
  status: 'pending' | 'submitted' | 'graded'
  max_grade: number
}

export interface Submission {
  id: string
  assignment_id: string
  student_id: string
  content_url: string | null
  text_content: string | null
  submitted_at: string
  grade: number | null
  feedback: string | null
  status: 'submitted' | 'under_review' | 'graded' | 'returned'
}

export interface Recording {
  id: string
  student_id: string
  title: string
  file_url: string
  duration: number | null
  technique: string | null
  created_at: string
  ai_feedback_status: 'pending' | 'processing' | 'ready' | 'failed'
}

export interface AIFeedback {
  id: string
  recording_id: string
  feedback_text: string
  strengths: string[]
  areas_to_improve: string[]
  score: number
  created_at: string
}

export interface VocalJourneyNode {
  id: number
  level: number
  name: string
  description: string
  icon: string
  x_position: number
  y_position: number
  required_hours: number
  lessons: string[]
}

export interface StudentProgress {
  id: string
  student_id: string
  node_id: number
  status: 'locked' | 'active' | 'completed'
  completion_percentage: number
  started_at: string | null
  completed_at: string | null
}

export interface AIChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: string
}

export interface Notification {
  id: string
  user_id: string
  title: string
  message: string | null
  type: 'assignment' | 'feedback' | 'achievement' | 'system' | 'community'
  read: boolean
  created_at: string
}
