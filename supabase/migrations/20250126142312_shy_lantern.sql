/*
  # Fix task constraints

  1. Changes
    - Remove the unique constraint on user_id, text, is_saved combination
    - Allow users to save multiple tasks with the same text
  
  2. Notes
    - This is a safe migration that preserves existing data
    - Allows for more flexible task management
*/

-- Drop the existing constraint if it exists
DO $$ 
BEGIN
  IF EXISTS (
    SELECT 1 
    FROM pg_constraint 
    WHERE conname = 'tasks_user_id_text_is_saved_key'
  ) THEN
    ALTER TABLE tasks 
    DROP CONSTRAINT tasks_user_id_text_is_saved_key;
  END IF;
END $$;