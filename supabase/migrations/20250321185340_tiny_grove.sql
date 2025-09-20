/*
  # Fix saved tasks table and permissions

  1. Changes
    - Drop and recreate saved_tasks table with proper structure
    - Set up correct permissions and grants
    - Enable RLS with proper policies
    
  2. Security
    - Grant proper permissions to authenticated users
    - Set up RLS policies for all operations
*/

-- Drop existing table to ensure clean state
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

    -- Create new policies
    create policy "Users can view their own saved tasks"
        on public.saved_tasks for select
        using (auth.uid() = user_id);

    create policy "Users can create their own saved tasks"
        on public.saved_tasks for insert
        with check (auth.uid() = user_id);

    create policy "Users can update their own saved tasks"
        on public.saved_tasks for update
        using (auth.uid() = user_id);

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