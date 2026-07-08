"use client";

import { useEffect } from "react";
import Link from "next/link";
import { removeFromMyListIndex } from "@/lib/my-list-index";

interface ChecklistNotFoundProps {
  listId: number;
}

/** DB에서 이미 지워진 체크리스트로 들어왔을 때: 로컬 색인의 죽은 링크를 정리하고 홈으로 안내한다. */
export function ChecklistNotFound({ listId }: ChecklistNotFoundProps) {
  useEffect(() => {
    removeFromMyListIndex(listId);
  }, [listId]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-5 text-center">
      <p className="text-sm text-gray-500">
        이 체크리스트는 삭제되었거나 더 이상 존재하지 않아요.
        <br />
        Supabase 테이블이 아직 없다면 database/schema.sql과 seed.sql을 먼저 실행해주세요.
      </p>
      <Link
        href="/"
        className="rounded-2xl bg-[#0dabf2] px-5 py-2.5 text-sm font-bold text-white transition-transform duration-300 hover:scale-105"
      >
        홈으로 가기
      </Link>
    </div>
  );
}
