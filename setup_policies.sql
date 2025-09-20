-- Lösche existierende Policies
drop policy if exists "Users can view their own tasks" on public.tasks;
drop policy if exists "Users can insert their own tasks" on public.tasks;
drop policy if exists "Users can update their own tasks" on public.tasks;
drop policy if exists "Users can delete their own tasks" on public.tasks;

drop policy if exists "Users can view their own tomorrow tasks" on public.tomorrow_tasks;
drop policy if exists "Users can insert their own tomorrow tasks" on public.tomorrow_tasks;
drop policy if exists "Users can update their own tomorrow tasks" on public.tomorrow_tasks;
drop policy if exists "Users can delete their own tomorrow tasks" on public.tomorrow_tasks;

-- Erstelle neue Policies für tasks
create policy "Users can view their own tasks"
on public.tasks
for select
using (auth.uid() = user_id);

create policy "Users can insert their own tasks"
on public.tasks
for insert
with check (auth.uid() = user_id);

create policy "Users can update their own tasks"
on public.tasks
for update
using (auth.uid() = user_id);

create policy "Users can delete their own tasks"
on public.tasks
for delete
using (auth.uid() = user_id);

-- Erstelle neue Policies für tomorrow_tasks
create policy "Users can view their own tomorrow tasks"
on public.tomorrow_tasks
for select
using (auth.uid() = user_id);

create policy "Users can insert their own tomorrow tasks"
on public.tomorrow_tasks
for insert
with check (auth.uid() = user_id);

create policy "Users can update their own tomorrow tasks"
on public.tomorrow_tasks
for update
using (auth.uid() = user_id);

create policy "Users can delete their own tomorrow tasks"
on public.tomorrow_tasks
for delete
using (auth.uid() = user_id);

-- Stelle sicher, dass RLS aktiviert ist
alter table public.tasks enable row level security;
alter table public.tomorrow_tasks enable row level security;