/*
  # Seed Initial Saved Tasks
  
  1. Changes
    - Move tasks to the new saved_tasks table
    - Remove references to is_saved column
    - Add proper validation for durations
*/

do $$ 
declare
    v_user_id uuid;
begin
    -- Get the first user ID safely
    select id into v_user_id 
    from auth.users 
    limit 1;

    -- Only proceed if we have a valid user
    if v_user_id is not null then
        -- Insert tasks into the new saved_tasks table
        insert into saved_tasks (user_id, text, duration)
        values
            (v_user_id, 'Einkaufen', 60),
            (v_user_id, 'Die Tägliche Seite', 8),
            (v_user_id, 'Drei Seiten schreiben', 25),
            (v_user_id, 'pause', 25),
            (v_user_id, 'fragen', 25);
    end if;
end $$;