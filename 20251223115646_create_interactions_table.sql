/*
  # Create interactions table for LIVING BOOK

  1. New Tables
    - `interactions`
      - `id` (uuid, primary key)
      - `user_id` (uuid, references auth.users)
      - `selected_text` (text, the original passage from textbook)
      - `interaction_type` (text, one of: explain, clinical, quiz, summary)
      - `ai_response` (jsonb, structured response from AI)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)
  
  2. Security
    - Enable RLS on interactions table
    - Users can only read/write their own interactions
    - Students cannot access other students' data
*/

CREATE TABLE IF NOT EXISTS interactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  selected_text text NOT NULL,
  interaction_type text NOT NULL CHECK (interaction_type IN ('explain', 'clinical', 'quiz', 'summary')),
  ai_response jsonb,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE interactions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own interactions"
  ON interactions
  FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create interactions"
  ON interactions
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own interactions"
  ON interactions
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own interactions"
  ON interactions
  FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

CREATE INDEX idx_interactions_user_id ON interactions(user_id);
CREATE INDEX idx_interactions_created_at ON interactions(created_at DESC);