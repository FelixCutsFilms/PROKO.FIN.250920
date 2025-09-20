/*
  # Remove saved tasks functionality

  1. Changes
    - Delete all saved tasks
    - Remove is_saved column from tasks table
*/

-- Delete all saved tasks
DELETE FROM tasks WHERE is_saved = true;

-- Remove the is_saved column
ALTER TABLE tasks DROP COLUMN IF EXISTS is_saved;