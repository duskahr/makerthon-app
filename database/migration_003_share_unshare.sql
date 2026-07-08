-- ============================================================================
-- 챙겨 (Chaeng-gyeo) — migration_003_share_unshare.sql
--
-- "내가 작성한 체크리스트를 커뮤니티에 공유 → 다시 공유 취소" 기능을 위한 변경입니다.
-- 공유 시 만들어지는 community_lists 행이 어떤 my_lists 행에서 왔는지 추적할 컬럼이 없어서,
-- 공유 취소(=해당 커뮤니티 게시물 삭제) 대상을 찾을 방법이 없었습니다. 이 컬럼을 추가합니다.
--
-- Supabase SQL Editor에서 이 파일 전체를 실행해주세요. (anon/publishable key로는 스키마
-- 변경이 불가능해서 제가 직접 실행할 수 없습니다.)
-- ============================================================================

alter table community_lists
  add column if not exists source_my_list_id integer;

create index if not exists idx_community_lists_source_my_list_id
  on community_lists(source_my_list_id);
