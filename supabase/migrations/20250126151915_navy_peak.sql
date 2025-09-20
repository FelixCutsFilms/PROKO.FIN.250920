/*
  # Initial schema setup for OttoDistract

  1. New Tables
    - `tasks`
      - `id` (bigint, primary key)
      - `user_id` (uuid, references auth.users)
      - `text` (text)
      - `timer_duration` (integer)
      - `is_saved` (boolean)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)
    
    - `tomorrow_tasks`
      - `id` (bigint, primary key)
      - `user_id` (uuid, references auth.users)
      - `text` (text)
      - `planned_time` (integer)
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on both tables
    - Add policies for CRUD operations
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

-- Create policies for tasks
do $$ 
begin
  if not exists (
    select from pg_policies where schemaname = 'public' and tablename = 'tasks' and policyname = 'Users can view their own tasks'
  ) then
    create policy "Users can view their own tasks"
      on public.tasks for select
      using (auth.uid() = user_id);
  end if;

  if not exists (
    select from pg_policies where schemaname = 'public' and tablename = 'tasks' and policyname = 'Users can insert their own tasks'
  ) then
    create policy "Users can insert their own tasks"
      on public.tasks for insert
      with check (auth.uid() = user_id);
  end if;

  if not exists (
    select from pg_policies where schemaname = 'public' and tablename = 'tasks' and policyname = 'Users can update their own tasks'
  ) then
    create policy "Users can update their own tasks"
      on public.tasks for update
      using (auth.uid() = user_id);
  end if;

  if not exists (
    select from pg_policies where schemaname = 'public' and tablename = 'tasks' and policyname = 'Users can delete their own tasks'
  ) then
    create policy "Users can delete their own tasks"
      on public.tasks for delete
      using (auth.uid() = user_id);
  end if;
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

-- Create policies for tomorrow_tasks
do $$ 
begin
  if not exists (
    select from pg_policies where schemaname = 'public' and tablename = 'tomorrow_tasks' and policyname = 'Users can view their own tomorrow tasks'
  ) then
    create policy "Users can view their own tomorrow tasks"
      on public.tomorrow_tasks for select
      using (auth.uid() = user_id);
  end if;

  if not exists (
    select from pg_policies where schemaname = 'public' and tablename = 'tomorrow_tasks' and policyname = 'Users can insert their own tomorrow tasks'
  ) then
    create policy "Users can insert their own tomorrow tasks"
      on public.tomorrow_tasks for insert
      with check (auth.uid() = user_id);
  end if;

  if not exists (
    select from pg_policies where schemaname = 'public' and tablename = 'tomorrow_tasks' and policyname = 'Users can update their own tomorrow tasks'
  ) then
    create policy "Users can update their own tomorrow tasks"
      on public.tomorrow_tasks for update
      using (auth.uid() = user_id);
  end if;

  if not exists (
    select from pg_policies where schemaname = 'public' and tablename = 'tomorrow_tasks' and policyname = 'Users can delete their own tomorrow tasks'
  ) then
    create policy "Users can delete their own tomorrow tasks"
      on public.tomorrow_tasks for delete
      using (auth.uid() = user_id);
  end if;
end $$;