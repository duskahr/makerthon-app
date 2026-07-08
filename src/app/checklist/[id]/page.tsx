import { ChecklistClient } from "@/components/ChecklistClient";
import { ChecklistNotFound } from "@/components/ChecklistNotFound";
import { getMyListWithItems } from "@/lib/queries";

export const dynamic = "force-dynamic";

interface ChecklistPageProps {
  params: Promise<{ id: string }>;
}

export default async function ChecklistPage({ params }: ChecklistPageProps) {
  const { id } = await params;
  const { list, items } = await getMyListWithItems(Number(id));

  if (!list) {
    return <ChecklistNotFound listId={Number(id)} />;
  }

  return <ChecklistClient list={list} initialItems={items} />;
}

export async function generateMetadata({ params }: ChecklistPageProps) {
  const { id } = await params;
  const { list } = await getMyListWithItems(Number(id));
  return { title: list ? `${list.title} | 챙겨` : "체크리스트를 찾을 수 없어요 | 챙겨" };
}
