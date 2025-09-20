/*
  # Remove saved tasks

  1. Changes
    - Delete all saved tasks from the tasks table
    - Reset the saved tasks feature
*/

-- Delete all saved tasks
DELETE FROM tasks 
WHERE is_saved = true;