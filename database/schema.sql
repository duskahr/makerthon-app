-- ============================================================================
-- 챙겨 (Chaeng-gyeo) — schema.sql (v2)
-- Supabase SQL Editor에서 이 파일 전체를 실행한 뒤 seed.sql을 실행하세요.
--
-- v2 변경점: 로그인/온보딩(Mock 소셜 로그인)이 추가되었지만 실제 OAuth 연동은
-- 아니므로, 여전히 기기별 익명 ID(owner_id)로 "나의 체크리스트"를 구분합니다.
-- publishable(anon) key로 클라이언트에서 바로 읽고 쓸 수 있도록 RLS 정책을
-- 전체 허용으로 열어둡니다 (실 서비스 전환 시 Supabase Auth 도입 후 정책을
-- owner_id 기준으로 좁혀야 합니다).
--
-- 주의: 기존 v1 스키마(templates/template_items/lists/list_items)를 쓰던
-- 프로젝트라면 아래 DROP 문이 해당 테이블을 먼저 정리합니다. 새 Supabase
-- 프로젝트라면 DROP 문은 아무 효과가 없으니 그대로 실행해도 안전합니다.
-- ============================================================================

create extension if not exists "pgcrypto";

drop table if exists list_items cascade;
drop table if exists lists cascade;
drop table if exists template_items cascade;
drop table if exists my_list_items cascade;
drop table if exists my_lists cascade;
drop table if exists community_lists cascade;
drop table if exists templates cascade;

-- 1. 상황별 표준 템플릿 (템플릿 탭) ------------------------------------------------
create table templates (
  id uuid primary key default gen_random_uuid(),
  category text not null check (category in ('travel', 'exam', 'job', 'government', 'daily')),
  title text not null,
  items text[] not null default '{}',
  is_sponsor boolean not null default false,
  sponsor_name text,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- 2. 커뮤니티에 올라온 리스트 (커뮤니티 탭) ----------------------------------------
create table community_lists (
  id uuid primary key default gen_random_uuid(),
  category text not null check (category in ('travel', 'exam', 'job', 'government', 'daily')),
  title text not null,
  author_nickname text not null default '익명의 준비러',
  items text[] not null default '{}',
  heart_count int not null default 0,
  created_at timestamptz not null default now()
);

-- 3. 유저(익명 기기 ID)의 "나의 체크리스트" ----------------------------------------
create table my_lists (
  id uuid primary key default gen_random_uuid(),
  owner_id text not null,
  title text not null,
  category text check (category in ('travel', 'exam', 'job', 'government', 'daily')),
  source_type text not null default 'custom' check (source_type in ('template', 'community', 'custom')),
  source_template_id uuid references templates(id) on delete set null,
  source_community_id uuid references community_lists(id) on delete set null,
  created_at timestamptz not null default now()
);

-- 4. 체크리스트에 속한 개별 준비물 아이템 (체크 상태 보유) --------------------------
create table my_list_items (
  id uuid primary key default gen_random_uuid(),
  list_id uuid not null references my_lists(id) on delete cascade,
  name text not null,
  is_checked boolean not null default false,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create index idx_my_lists_owner_id on my_lists(owner_id);
create index idx_my_list_items_list_id on my_list_items(list_id);

-- 커뮤니티 리스트 하트(좋아요) 수를 원자적으로 증감시키기 위한 함수 -------------------
create or replace function adjust_heart_count(p_list_id uuid, p_delta int)
returns void
language sql
as $$
  update community_lists set heart_count = greatest(0, heart_count + p_delta) where id = p_list_id;
$$;

-- Row Level Security -----------------------------------------------------------
alter table templates enable row level security;
alter table community_lists enable row level security;
alter table my_lists enable row level security;
alter table my_list_items enable row level security;

create policy "templates are publicly readable" on templates for select using (true);

create policy "community_lists are publicly readable" on community_lists for select using (true);
create policy "anyone can adjust community_lists hearts" on community_lists for update using (true) with check (true);

create policy "my_lists are publicly readable" on my_lists for select using (true);
create policy "anyone can create my_lists" on my_lists for insert with check (true);
create policy "anyone can update my_lists" on my_lists for update using (true) with check (true);
create policy "anyone can delete my_lists" on my_lists for delete using (true);

create policy "my_list_items are publicly readable" on my_list_items for select using (true);
create policy "anyone can create my_list_items" on my_list_items for insert with check (true);
create policy "anyone can update my_list_items" on my_list_items for update using (true) with check (true);
create policy "anyone can delete my_list_items" on my_list_items for delete using (true);
