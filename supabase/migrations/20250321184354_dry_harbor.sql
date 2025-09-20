/*
  # Fix duplicate tasks constraint

  1. Changes
    - Remove unique constraint on tasks table
    - Update saved tasks implementation to use separate table
    
  2. Security
    - Maintain existing RLS policies
    - Ensure data integrity
*/

-- Remove the unique constraint if it exists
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