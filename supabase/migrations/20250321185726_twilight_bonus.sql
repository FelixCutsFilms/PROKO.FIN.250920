/*
  # Initial Schema Setup

  1. New Tables
    - `tasks`
      - `id` (bigint, primary key)
      - `user_id` (uuid, references auth.users)
      - `text` (text)
      - `timer_duration` (integer)
      - `is_saved` (boolean)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)
    
    - `tomorrow_tasks`
      - `id` (bigint, primary key)
      - `user_id` (uuid, references auth.users)
      - `text` (text)
      - `planned_time` (integer)
      - `created_at` (timestamp)
  2. Security
    - Enable RLS on both tables
    - Add policies for authenticated users
*/

-- Create the tasks table
create table if not exists public.tasks (
    id bigint primary key generated always as identity,
    user_id uuid references auth.users not null,
    text text not null,
    timer_duration integer not null,
    is_saved boolean default false,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null,
    updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS for tasks
alter table public.tasks enable row level security;

-- Create policies for tasks with safety checks
do $$ 
begin
    -- Drop existing policies if they exist
    drop policy if exists "Users can view their own tasks" on public.tasks;
    drop policy if exists "Users can insert their own tasks" on public.tasks;
    drop policy if exists "Users can update their own tasks" on public.tasks;
    drop policy if exists "Users can delete their own tasks" on public.tasks;

    -- Create new policies
    create policy "Users can view their own tasks"
        on public.tasks for select
        using (auth.uid() = user_id);

    create policy "Users can insert their own tasks"
        on public.tasks for insert
        with check (auth.uid() = user_id);

    create policy "Users can update their own tasks"
        on public.tasks for update
        using (auth.uid() = user_id);

    create policy "Users can delete their own tasks"
        on public.tasks for delete
        using (auth.uid() = user_id);
end $$;

-- Create the tomorrow_tasks table
create table if not exists public.tomorrow_tasks (
    id bigint primary key generated always as identity,
    user_id uuid references auth.users not null,
    text text not null,
    planned_time integer not null,
    created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS for tomorrow_tasks
alter table public.tomorrow_tasks enable row level security;

-- Create policies for tomorrow_tasks with safety checks
do $$ 
begin
    -- Drop existing policies if they exist
    drop policy if exists "Users can view their own tomorrow tasks" on public.tomorrow_tasks;
    drop policy if exists "Users can insert their own tomorrow tasks" on public.tomorrow_tasks;
    drop policy if exists "Users can update their own tomorrow tasks" on public.tomorrow_tasks;
    drop policy if exists "Users can delete their own tomorrow tasks" on public.tomorrow_tasks;

    -- Create new policies
    create policy "Users can view their own tomorrow tasks"
        on public.tomorrow_tasks for select
        using (auth.uid() = user_id);

    create policy "Users can insert their own tomorrow tasks"
        on public.tomorrow_tasks for insert
        with check (auth.uid() = user_id);

    create policy "Users can update their own tomorrow tasks"
        on public.tomorrow_tasks for update
        using (auth.uid() = user_id);

    create policy "Users can delete their own tomorrow tasks"
        on public.tomorrow_tasks for delete
        using (auth.uid() = user_id);
end $$;