-- Kinbridge demo CBT seed (run after schema.sql + your school row exists)
-- Replace the school id with your Kinbridge Demo School uuid, or set NEXT_PUBLIC_DEMO_SCHOOL_ID to match.

-- Example school id used by the web app's demo sync:
-- 11111111-1111-4111-8111-111111111111

insert into cbt_papers (
  legacy_id, school_id, title, subject, class_name,
  duration_minutes, opens_on, pass_mark, release_mode, status,
  instructions, shuffle_questions, shuffle_options, max_attempts
) values (
  'cbt-math-8-demo',
  '11111111-1111-4111-8111-111111111111',
  'Grade 8 Mathematics check',
  'Mathematics',
  'Grade 8',
  30,
  current_date,
  50,
  'immediate',
  'published',
  'Answer every question. You may flag a question and return later.',
  true,
  true,
  1
) on conflict (legacy_id) do nothing;

-- Add questions in a second pass once you know the generated paper uuid:
-- insert into cbt_questions (paper_id, prompt, options, correct_answer, order_index) values (...);

insert into question_bank (school_id, subject, topic, difficulty, prompt, options, correct_answer, marks)
values
  (
    '11111111-1111-4111-8111-111111111111',
    'Mathematics',
  'Fractions',
    'easy',
    'Which fraction is equal to 1/2?',
    '["2/4","1/3","3/4","2/3"]'::jsonb,
    0,
    1
  ),
  (
    '11111111-1111-4111-8111-111111111111',
    'Science',
    'Matter',
    'medium',
    'Water boils at 100 °C at sea level. True or false?',
    '["True","False","Only in winter","Only in a lab"]'::jsonb,
    0,
    1
  );
