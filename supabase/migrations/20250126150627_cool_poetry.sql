/*
  # Fix Saved Tasks Table Structure

  1. Changes
    - Drop existing saved_tasks table if it exists
    - Create new saved_tasks table with proper structure
    - Enable RLS and create policies
    
  2. Security
    - Enable RLS on saved_tasks table
    - Add policies for authenticated users to manage their own tasks
*/

-- Drop the existing table if it exists
drop table if exists public.saved_tasks;

-- Create the saved_tasks table
create table if not exists public.saved_tasks (
    id bigint primary key generated always as identity,
    user_id uuid references auth.users not null,
    text text not null,
    duration integer not null,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table public.saved_tasks enable row level security;

-- Create RLS policies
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

-- Create index for better performance
create index if not exists saved_tasks_user_id_idx on public.saved_tasks(user_id);