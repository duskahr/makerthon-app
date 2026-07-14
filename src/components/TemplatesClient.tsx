"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { SearchBar } from "@/components/SearchBar";
import { CategoryMenu } from "@/components/CategoryMenu";
import { BrowseCard } from "@/components/BrowseCard";
import { DetailModal } from "@/components/DetailModal";
import { SetupBanner } from "@/components/SetupBanner";
import { addToMyListIndex } from "@/lib/my-list-index";
import { addTemplateToMyLists } from "@/lib/queries";
import type { Category, Template } from "@/lib/types";

interface TemplatesClientProps {
  templates: Template[];
  setupError: string | null;
}

export function TemplatesClient({ templates, setupError }: TemplatesClientProps) {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category | "all">("all");
  const [selected, setSelected] = useState<Template | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [addedListId, setAddedListId] = useState<number | null>(null);

  const normalizedQuery = query.trim().toLowerCase();

  const filtered = useMemo(() => {
    return templates.filter((template) => {
      const matchesCategory = category === "all" || template.category === category;
      const matchesQuery =
        normalizedQuery.length === 0 || template.title.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });
  }, [templates, category, normalizedQuery]);

  async function handleAdd(deadline: string | null) {
    if (!selected) return;
    setIsAdding(true);
    const listId = await addTemplateToMyLists(selected, deadline);
    setIsAdding(false);
    if (listId) {
      addToMyListIndex({ id: listId, title: selected.title, category: selected.category, source: "template" });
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
        {filtered.map((template) => (
          <BrowseCard
            key={template.id}
            title={template.title}
            category={template.category}
            onClick={() => setSelected(template)}
          />
        ))}
        {filtered.length === 0 && !setupError && (
          <p className="col-span-2 rounded-2xl bg-white p-8 text-center text-sm text-gray-400 shadow-sm">
            조건에 맞는 템플릿이 없어요.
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
