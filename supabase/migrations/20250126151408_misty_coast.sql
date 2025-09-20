/*
  # Final Fix for Saved Tasks Table

  1. Table Structure
    - Drop and recreate saved_tasks table with proper structure
    - Add appropriate constraints and indexes
  
  2. Security
    - Enable RLS
    - Create comprehensive policies for all operations
    - Set up proper permissions for authenticated users
  
  3. Changes
    - Ensure proper sequence permissions
    - Add proper error checks for all operations
*/

-- Drop existing table and related objects
drop table if exists public.saved_tasks cascade;

-- Create the saved_tasks table with proper structure
create table if not exists public.saved_tasks (
    id bigint primary key generated always as identity,
    user_id uuid references auth.users not null,
    text text not null,
    duration integer not null check (duration > 0 and duration <= 999),
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table public.saved_tasks enable row level security;

-- Create comprehensive RLS policies
do $$ 
begin
    -- Drop existing policies if they exist
    drop policy if exists "Users can view their own saved tasks" on public.saved_tasks;
    drop policy if exists "Users can create their own saved tasks" on public.saved_tasks;
    drop policy if exists "Users can update their own saved tasks" on public.saved_tasks;
    drop policy if exists "Users can delete their own saved tasks" on public.saved_tasks;

    -- Create new policies with both using and with check clauses
    create policy "Users can view their own saved tasks"
        on public.saved_tasks for select
        using (auth.uid() = user_id);

    create policy "Users can create their own saved tasks"
        on public.saved_tasks for insert
        with check (
            auth.uid() = user_id and
            length(text) > 0 and
            duration > 0 and
            duration <= 999
        );

    create policy "Users can update their own saved tasks"
        on public.saved_tasks for update
        using (auth.uid() = user_id)
        with check (
            auth.uid() = user_id and
            length(text) > 0 and
            duration > 0 and
            duration <= 999
        );

    create policy "Users can delete their own saved tasks"
        on public.saved_tasks for delete
        using (auth.uid() = user_id);
end $$;

-- Create indexes for better performance
create index if not exists saved_tasks_user_id_idx on public.saved_tasks(user_id);
create index if not exists saved_tasks_created_at_idx on public.saved_tasks(created_at);

-- Set up proper permissions
do $$ 
begin
    -- Revoke all existing permissions
    revoke all on public.saved_tasks from public, anon, authenticated;
    revoke all on sequence public.saved_tasks_id_seq from public, anon, authenticated;
    
    -- Grant proper permissions
    grant usage on schema public to authenticated;
    grant all privileges on public.saved_tasks to authenticated;
    grant usage, select on sequence public.saved_tasks_id_seq to authenticated;
end $$;

-- Create a function to handle task updates with validation
create or replace function update_saved_task(
    p_task_id bigint,
    p_text text,
    p_duration integer
) returns boolean as $$
begin
    if p_duration <= 0 or p_duration > 999 then
        raise exception 'Duration must be between 1 and 999 minutes';
    end if;
    
    if length(p_text) = 0 then
        raise exception 'Task text cannot be empty';
    end if;
    
    update public.saved_tasks
    set 
        text = p_text,
        duration = p_duration
    where id = p_task_id
    and user_id = auth.uid();
    
    return found;
end;
$$ language plpgsql security definer;