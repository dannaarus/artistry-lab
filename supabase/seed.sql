-- =============================================================================
-- Artistry Lab Seed Data
-- =============================================================================
-- How to add test users:
--  1. Go to your Supabase dashboard > Authentication > Users > "Add user"
--  2. Create a user with email/password
--  3. The `handle_new_user` trigger will auto-create their profile
--  4. Then manually insert a student or teacher record below, using their UUID
--
-- Example (replace the UUID with the actual user ID from the Auth tab):
--
--   insert into public.students (profile_id, voice_type, musical_genres, current_level)
--   values ('YOUR-USER-UUID-HERE', 'soprano', '{"Pop", "R&B"}', 3);
--
--   insert into public.teachers (profile_id, bio, specialties)
--   values ('YOUR-TEACHER-UUID-HERE', 'Classical soprano with 10 years teaching experience.', '{"Classical", "Opera", "Musical Theatre"}');
-- =============================================================================

-- Insert the 8 Vocal Journey Nodes
insert into public.vocal_journey_nodes (level, name, description, icon, x_position, y_position, required_hours, color) values
  (1, 'Voice Foundations',
   'Build the foundation of your vocal instrument. Learn about posture, basic anatomy, breathing fundamentals, and how to produce your first controlled sounds.',
   'Mic', 10.00, 70.00, 8, '#8B5CF6'),

  (2, 'Breath Control',
   'Master diaphragmatic breathing, breath management, and sustained support for long musical phrases. The cornerstone of all advanced technique.',
   'Wind', 25.00, 45.00, 12, '#7C3AED'),

  (3, 'Pitch Accuracy',
   'Develop reliable pitch matching, interval recognition, and melodic precision. Build the ear-voice connection essential for expressive singing.',
   'Target', 40.00, 65.00, 15, '#6D28D9'),

  (4, 'Resonance',
   'Explore chest voice, head voice, and mixed resonance. Learn placement techniques to achieve a rich, full, and balanced tone across your entire range.',
   'Waves', 55.00, 35.00, 18, '#3B82F6'),

  (5, 'Expression & Style',
   'Transform technique into artistry. Study dynamics, phrasing, emotional connection, genre stylization, and the art of storytelling through song.',
   'Heart', 65.00, 60.00, 20, '#06B6D4'),

  (6, 'Performance Presence',
   'Command any stage. Develop physical presence, mic technique, audience connection, and learn to manage performance anxiety with confidence.',
   'Star', 75.00, 30.00, 25, '#EC4899'),

  (7, 'Artist Development',
   'Define your unique artistic identity. Build your brand, visual identity, musical signature, and begin developing your original repertoire.',
   'Palette', 85.00, 55.00, 30, '#F472B6'),

  (8, 'Pro Artist',
   'The culmination of your journey. Release-ready technique, professional industry knowledge, and the mindset of a working professional artist.',
   'Crown', 95.00, 25.00, 40, '#A78BFA');
