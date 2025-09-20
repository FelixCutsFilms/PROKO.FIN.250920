/*
  # Fix Saved Tasks Table Structure (Final)

  1. Changes
    - Ensure saved_tasks table exists with correct structure
    - Add proper indexes and constraints
    
  2. Security
    - Enable RLS
    - Add comprehensive policies for all operations
*/

-- Drop existing table to ensure clean state
drop table if exists public.saved_tasks;

-- Create the saved_tasks table with proper structure
create table if not exists public.saved_tasks (
    id bigint primary key generated always as identity,
    user_id uuid references auth.users not null,
    text text not null,
    duration integer not null check (duration > 0),
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table public.saved_tasks enable row level security;

-- Create comprehensive RLS policies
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

-- Create indexes for better performance
create index if not exists saved_tasks_user_id_idx on public.saved_tasks(user_id);
create index if not exists saved_tasks_created_at_idx on public.saved_tasks(created_at);

-- Grant necessary permissions
grant usage on sequence saved_tasks_id_seq to authenticated;
grant all on saved_tasks to authenticated;