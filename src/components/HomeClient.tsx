"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { hasOnboarded } from "@/lib/auth";
import { addToMyListIndex, readMyListIndex, removeFromMyListIndex } from "@/lib/my-list-index";
import { createBlankMyList, deleteMyList, getMyListsByIds } from "@/lib/queries";
import { QuickActionButtons } from "@/components/QuickActionButtons";
import { MyListCard } from "@/components/MyListCard";
import { CreateListModal } from "@/components/CreateListModal";
import { SetupBanner } from "@/components/SetupBanner";
import { MY_LIST_SORT_LABEL, type Category, type MyListSortMode, type MyListWithProgress } from "@/lib/types";

const SORT_MODES: MyListSortMode[] = ["created", "updated", "oldest"];

export function HomeClient() {
  const router = useRouter();
  const [lists, setLists] = useState<MyListWithProgress[]>([]);
  const [setupError, setSetupError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sortMode, setSortMode] = useState<MyListSortMode>("created");

  useEffect(() => {
    if (!hasOnboarded()) {
      router.replace("/login");
      return;
    }

    const index = readMyListIndex();
    getMyListsByIds(index.map((entry) => entry.id)).then((result) => {
      const withProgress: MyListWithProgress[] = index
        .map((entry) => {
          const row = result.data.find((l) => l.id === entry.id);
          return row ? { ...entry, progress: row.progress, updated_at: row.updated_at } : null;
        })
        .filter((v): v is MyListWithProgress => v !== null);

      // DB 조회 자체는 성공했는데 색인에 있는 id가 안 보이면 실제로 삭제된 것이니
      // 죽은 링크가 로컬에 계속 쌓이지 않도록 정리한다.
      if (!result.setupError) {
        for (const entry of index) {
          if (!result.data.some((row) => row.id === entry.id)) removeFromMyListIndex(entry.id);
        }
      }

      setLists(withProgress);
      setSetupError(result.setupError);
      setIsLoading(false);
    });
  }, [router]);

  async function handleCreate(title: string, listCategory: Category) {
    setIsSubmitting(true);
    const listId = await createBlankMyList(title);
    setIsSubmitting(false);
    if (listId) {
      addToMyListIndex({ id: listId, title, category: listCategory, source: "custom" });
      router.push(`/checklist/${listId}`);
    }
  }

  async function handleDelete(list: MyListWithProgress) {
    if (!window.confirm(`"${list.title}" 체크리스트를 삭제할까요?`)) return;
    setLists((prev) => prev.filter((l) => l.id !== list.id));
    removeFromMyListIndex(list.id);
    await deleteMyList(list.id);
  }

  const sortedLists = useMemo(() => {
    const copy = [...lists];
    switch (sortMode) {
      case "created":
        return copy.sort((a, b) => b.id - a.id);
      case "oldest":
        return copy.sort((a, b) => a.id - b.id);
      case "updated":
        return copy.sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime());
    }
  }, [lists, sortMode]);

  return (
    <>
      <QuickActionButtons onCreateClick={() => setIsCreateOpen(true)} />

      {setupError && <SetupBanner message={setupError} />}

      <section className="pb-6">
        <div className="mb-3 flex items-center justify-between px-5">
          <h2 className="text-sm font-bold text-gray-700">나의 체크리스트</h2>
          {lists.length > 0 && (
            <div className="flex gap-1 rounded-xl bg-brand-light/50 p-0.5">
              {SORT_MODES.map((mode) => (
                <button
                  key={mode}
                  onClick={() => setSortMode(mode)}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                    sortMode === mode ? "bg-white text-brand-deep shadow-sm" : "text-brand-dark/70"
                  }`}
                >
                  {MY_LIST_SORT_LABEL[mode]}
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="flex flex-col gap-2.5 px-5">
          {sortedLists.map((list) => (
            <MyListCard key={list.id} list={list} onDelete={handleDelete} />
          ))}
          {!isLoading && lists.length === 0 && !setupError && (
            <p className="rounded-2xl bg-white p-8 text-center text-sm text-gray-400 shadow-sm">
              아직 만든 체크리스트가 없어요. 템플릿이나 커뮤니티에서 담아보세요!
            </p>
          )}
        </div>
      </section>

      {isCreateOpen && (
        <CreateListModal
          isSubmitting={isSubmitting}
          onClose={() => setIsCreateOpen(false)}
          onSubmit={handleCreate}
        />
      )}
    </>
  );
}
