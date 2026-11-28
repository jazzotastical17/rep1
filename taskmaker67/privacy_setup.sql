create table if not exists public.privacy_acknowledgements (
 user_id uuid not null references auth.users(id) on delete cascade,
 policy_version text not null,
 acknowledged_at timestamptz not null default now(),
 primary key (user_id, policy_version)
);
alter table public.privacy_acknowledgements enable row level security;
revoke all on public.privacy_acknowledgements from anon, authenticated;
grant select on public.privacy_acknowledgements to authenticated;
grant insert (user_id, policy_version) on public.privacy_acknowledgements to authenticated;
create policy "Read own acknowledgement" on public.privacy_acknowledgements for select to authenticated using (auth.uid() = user_id);
create policy "Insert own acknowledgement" on public.privacy_acknowledgements for insert to authenticated with check (auth.uid() = user_id);
