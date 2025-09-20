/*
  # Create saved tasks table

  1. New Tables
    - `saved_tasks`
      - `id` (bigint, primary key)
      - `user_id` (uuid, references auth.users)
      - `text` (text)
      - `duration` (integer, minutes)
      - `created_at` (timestamp with timezone)

  2. Security
    - Enable RLS on `saved_tasks` table
    - Add policies for authenticated users to manage their own tasks
*/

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