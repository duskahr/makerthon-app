"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { SearchBar } from "@/components/SearchBar";
import { CategoryMenu } from "@/components/CategoryMenu";
import { BrowseCard } from "@/components/BrowseCard";
import { DetailModal } from "@/components/DetailModal";
import { SetupBanner } from "@/components/SetupBanner";
import { addToMyListIndex } from "@/lib/my-list-index";
import { addCommunityListToMyLists } from "@/lib/queries";
import type { Category, CommunityList } from "@/lib/types";

interface CommunityClientProps {
  lists: CommunityList[];
  setupError: string | null;
}

export function CommunityClient({ lists: initialLists, setupError }: CommunityClientProps) {
  const router = useRouter();
  const [lists, setLists] = useState(initialLists);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category | "all">("all");
  const [selected, setSelected] = useState<CommunityList | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [addedListId, setAddedListId] = useState<number | null>(null);

  const normalizedQuery = query.trim().toLowerCase();

  const filtered = useMemo(() => {
    return lists.filter((list) => {
      const matchesCategory = category === "all" || list.category === category;
      const matchesQuery = normalizedQuery.length === 0 || list.title.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });
  }, [lists, category, normalizedQuery]);

  async function handleAdd(deadline: string | null) {
    if (!selected) return;
    setIsAdding(true);
    const listId = await addCommunityListToMyLists(selected, deadline);
    setIsAdding(false);
    if (listId) {
      addToMyListIndex({ id: listId, title: selected.title, category: selected.category, source: "community" });
      setLists((prev) =>
        prev.map((item) => (item.id === selected.id ? { ...item, heart_count: item.heart_count + 1 } : item))
      );
      setAddedListId(listId);
    }
  }

  function handleClose() {
    setSelected(null);
    setAddedListId(null);
  }

  return (
    <>
      <SearchBar value={query} onChange={setQuery} placeholder="검색어를 입력하세요" />
      <CategoryMenu active={category} onChange={setCategory} />

      {setupError && <SetupBanner message={setupError} />}

      <div className="grid grid-cols-2 gap-3 px-5 pb-24">
        {filtered.map((list) => (
          <BrowseCard
            key={list.id}
            title={list.title}
            category={list.category}
            author={list.author}
            scrapCount={list.heart_count}
            onClick={() => setSelected(list)}
          />
        ))}
        {filtered.length === 0 && !setupError && (
          <p className="col-span-2 rounded-2xl bg-white p-8 text-center text-sm text-gray-400 shadow-sm">
            아직 공유된 리스트가 없어요.
          </p>
        )}
      </div>

      {selected && (
        <DetailModal
          title={selected.title}
          items={selected.items}
          isAdding={isAdding}
          isAdded={addedListId !== null}
          onAdd={handleAdd}
          onGoToChecklist={() => router.push(`/checklist/${addedListId}`)}
          onClose={handleClose}
        />
      )}
    </>
  );
}
