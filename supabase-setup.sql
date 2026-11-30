-- Rode isso no SQL Editor do SEU projeto Supabase do DRF Quest
-- (painel do Supabase > SQL Editor > New query > cola isso > Run)

create table if not exists progresso_drf_quest (
  usuario text primary key,
  pin text not null,
  dados jsonb not null,
  atualizado_em timestamptz not null default now()
);

-- RLS ligado por padrão em projetos novos do Supabase.
alter table progresso_drf_quest enable row level security;

-- Sem autenticação real (só usuário+PIN validados no próprio app), então liberamos
-- leitura/escrita geral pra chave anônima — é a mesma lógica usada no PostgreSQL Quest.
create policy "permitir leitura" on progresso_drf_quest
  for select using (true);

create policy "permitir insercao" on progresso_drf_quest
  for insert with check (true);

create policy "permitir atualizacao" on progresso_drf_quest
  for update using (true);
