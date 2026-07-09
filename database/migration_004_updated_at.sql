-- ============================================================================
-- 챙겨 (Chaeng-gyeo) — migration_004_updated_at.sql
--
-- 홈 탭 "나의 체크리스트"에 "최근 수정순" 정렬을 추가하기 위해 my_lists에
-- updated_at 컬럼을 추가합니다. ("최근 등록순"/"오래된순"은 이미 있는 id로
-- 정렬할 수 있어서 별도 컬럼이 필요 없습니다.)
--
-- my_lists 행이 UPDATE될 때마다(체크 토글, 항목 추가/삭제/이름변경 시 진행률이
-- 갱신되면서 항상 my_lists도 함께 UPDATE됩니다) updated_at을 자동으로 지금
-- 시각으로 갱신하는 트리거를 함께 만듭니다. 애플리케이션 코드를 더 고칠 필요 없이
-- 자동으로 "마지막으로 손댄 시각"이 기록됩니다.
--
-- Supabase SQL Editor에서 이 파일 전체를 실행해주세요. (anon/publishable key로는
-- 스키마 변경이 불가능해서 제가 직접 실행할 수 없습니다.)
-- ============================================================================

alter table my_lists
  add column if not exists updated_at timestamptz not null default now();

create or replace function touch_my_lists_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists trg_touch_my_lists_updated_at on my_lists;
create trigger trg_touch_my_lists_updated_at
before update on my_lists
for each row
execute function touch_my_lists_updated_at();
