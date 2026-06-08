-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Profiles (extends auth.users)
create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  email text not null,
  full_name text,
  avatar_url text,
  role text not null default 'student' check (role in ('student', 'teacher', 'academy_admin', 'super_admin')),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Academies
create table public.academies (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  slug text unique not null,
  description text,
  logo_url text,
  owner_id uuid references public.profiles(id),
  plan text default 'starter' check (plan in ('starter', 'academy', 'enterprise')),
  student_limit integer default 50,
  created_at timestamptz default now()
);

-- Students
create table public.students (
  id uuid primary key default uuid_generate_v4(),
  profile_id uuid references public.profiles(id) on delete cascade unique,
  academy_id uuid references public.academies(id),
  voice_type text check (voice_type in ('soprano', 'mezzo_soprano', 'alto', 'tenor', 'baritone', 'bass')),
  musical_genres text[] default '{}',
  goals text,
  strengths text,
  weaknesses text,
  vocal_range_low text,
  vocal_range_high text,
  current_level integer default 1,
  practice_streak integer default 0,
  total_practice_hours numeric(8,2) default 0,
  created_at timestamptz default now()
);

-- Teachers
create table public.teachers (
  id uuid primary key default uuid_generate_v4(),
  profile_id uuid references public.profiles(id) on delete cascade unique,
  academy_id uuid references public.academies(id),
  bio text,
  specialties text[] default '{}',
  years_experience integer,
  created_at timestamptz default now()
);

-- Courses
create table public.courses (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  description text,
  teacher_id uuid references public.teachers(id),
  academy_id uuid references public.academies(id),
  thumbnail_url text,
  status text default 'draft' check (status in ('draft', 'published', 'archived')),
  level text check (level in ('beginner', 'intermediate', 'advanced', 'all_levels')),
  genre text,
  total_lessons integer default 0,
  enrolled_count integer default 0,
  created_at timestamptz default now(),
  published_at timestamptz
);

-- Modules
create table public.modules (
  id uuid primary key default uuid_generate_v4(),
  course_id uuid references public.courses(id) on delete cascade,
  title text not null,
  description text,
  order_index integer not null default 0,
  created_at timestamptz default now()
);

-- Lessons
create table public.lessons (
  id uuid primary key default uuid_generate_v4(),
  module_id uuid references public.modules(id) on delete cascade,
  title text not null,
  content_type text check (content_type in ('video', 'audio', 'pdf', 'text', 'exercise')),
  content_url text,
  content_body text,
  duration_seconds integer,
  order_index integer not null default 0,
  created_at timestamptz default now()
);

-- Vocal Journey Nodes
create table public.vocal_journey_nodes (
  id serial primary key,
  level integer unique not null,
  name text not null,
  description text,
  icon text,
  x_position numeric(5,2),
  y_position numeric(5,2),
  required_hours integer default 10,
  color text
);

-- Student Journey Progress
create table public.student_progress (
  id uuid primary key default uuid_generate_v4(),
  student_id uuid references public.students(id) on delete cascade,
  node_id integer references public.vocal_journey_nodes(id),
  status text default 'locked' check (status in ('locked', 'active', 'completed')),
  completion_percentage integer default 0,
  started_at timestamptz,
  completed_at timestamptz,
  unique(student_id, node_id)
);

-- Assignments
create table public.assignments (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  description text,
  teacher_id uuid references public.teachers(id),
  academy_id uuid references public.academies(id),
  due_date timestamptz,
  type text check (type in ('audio_recording', 'video_recording', 'written_reflection', 'practice_log')),
  max_grade numeric(5,2) default 100,
  created_at timestamptz default now()
);

-- Assignment Student Junction
create table public.assignment_students (
  assignment_id uuid references public.assignments(id) on delete cascade,
  student_id uuid references public.students(id) on delete cascade,
  primary key (assignment_id, student_id)
);

-- Submissions
create table public.submissions (
  id uuid primary key default uuid_generate_v4(),
  assignment_id uuid references public.assignments(id),
  student_id uuid references public.students(id),
  content_url text,
  text_content text,
  submitted_at timestamptz default now(),
  grade numeric(5,2),
  feedback text,
  status text default 'submitted' check (status in ('submitted', 'under_review', 'graded', 'returned')),
  reviewed_by uuid references public.teachers(id),
  reviewed_at timestamptz
);

-- Recordings
create table public.recordings (
  id uuid primary key default uuid_generate_v4(),
  student_id uuid references public.students(id) on delete cascade,
  title text not null,
  file_url text not null,
  file_type text,
  duration_seconds integer,
  technique text,
  notes text,
  ai_feedback_status text default 'pending' check (ai_feedback_status in ('pending', 'processing', 'ready', 'failed')),
  created_at timestamptz default now()
);

-- AI Feedback
create table public.ai_feedback (
  id uuid primary key default uuid_generate_v4(),
  recording_id uuid references public.recordings(id) on delete cascade unique,
  feedback_text text,
  strengths text[],
  areas_to_improve text[],
  score numeric(4,1),
  recommended_exercises text[],
  created_at timestamptz default now()
);

-- Resources
create table public.resources (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  description text,
  type text check (type in ('pdf', 'video', 'audio', 'link', 'workbook')),
  url text,
  academy_id uuid references public.academies(id),
  teacher_id uuid references public.teachers(id),
  tags text[] default '{}',
  created_at timestamptz default now()
);

-- Artist Development Profiles
create table public.artist_profiles (
  id uuid primary key default uuid_generate_v4(),
  student_id uuid references public.students(id) on delete cascade unique,
  artistic_vision text,
  musical_influences text[] default '{}',
  brand_message text,
  target_audience text[] default '{}',
  visual_identity_urls text[] default '{}',
  completion_percentage integer default 0,
  updated_at timestamptz default now()
);

-- Notifications
create table public.notifications (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references public.profiles(id) on delete cascade,
  title text not null,
  message text,
  type text check (type in ('assignment', 'feedback', 'achievement', 'system', 'community')),
  read boolean default false,
  created_at timestamptz default now()
);

-- Community Posts
create table public.community_posts (
  id uuid primary key default uuid_generate_v4(),
  author_id uuid references public.profiles(id),
  title text,
  content text not null,
  type text default 'post' check (type in ('post', 'question', 'challenge', 'collab_request')),
  likes_count integer default 0,
  comments_count integer default 0,
  created_at timestamptz default now()
);

-- Trigger: update profiles.updated_at
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger profiles_updated_at before update on public.profiles
  for each row execute function public.handle_updated_at();

-- Trigger: create profile on user signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, full_name, role)
  values (
    new.id,
    new.email,
    new.raw_user_meta_data->>'full_name',
    coalesce(new.raw_user_meta_data->>'role', 'student')
  );
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- RLS Policies
alter table public.profiles enable row level security;
alter table public.students enable row level security;
alter table public.teachers enable row level security;
alter table public.courses enable row level security;
alter table public.modules enable row level security;
alter table public.lessons enable row level security;
alter table public.assignments enable row level security;
alter table public.submissions enable row level security;
alter table public.recordings enable row level security;
alter table public.ai_feedback enable row level security;
alter table public.notifications enable row level security;
alter table public.artist_profiles enable row level security;

-- Profiles: users see their own
create policy "profiles_select_own" on public.profiles for select using (auth.uid() = id);
create policy "profiles_update_own" on public.profiles for update using (auth.uid() = id);

-- Students: own record + teacher of same academy
create policy "students_select_own" on public.students for select using (
  profile_id = auth.uid() or
  exists (select 1 from public.teachers t where t.profile_id = auth.uid() and t.academy_id = students.academy_id)
);
create policy "students_update_own" on public.students for update using (profile_id = auth.uid());

-- Recordings: students see own
create policy "recordings_select_own" on public.recordings for select using (
  exists (select 1 from public.students s where s.id = recordings.student_id and s.profile_id = auth.uid())
);
create policy "recordings_insert_own" on public.recordings for insert with check (
  exists (select 1 from public.students s where s.id = recordings.student_id and s.profile_id = auth.uid())
);

-- Courses: everyone can see published
create policy "courses_select_published" on public.courses for select using (status = 'published' or teacher_id in (
  select id from public.teachers where profile_id = auth.uid()
));

-- Assignments: teachers see their own, students see assigned
create policy "assignments_select" on public.assignments for select using (
  teacher_id in (select id from public.teachers where profile_id = auth.uid()) or
  id in (select assignment_id from public.assignment_students as2
    join public.students s on s.id = as2.student_id where s.profile_id = auth.uid())
);

-- Notifications: own
create policy "notifications_select_own" on public.notifications for select using (user_id = auth.uid());
create policy "notifications_update_own" on public.notifications for update using (user_id = auth.uid());
