-- Rode uma vez no SQL Editor do Supabase.
create table if not exists kv (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);
alter table kv enable row level security; -- sem políticas: só a chave service_role (usada no servidor) acessa
