import { Header } from "@/components/Header";
import { BottomNav } from "@/components/BottomNav";
import { CommunityClient } from "@/components/CommunityClient";
import { getCommunityLists } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function CommunityPage() {
  const { data: lists, setupError } = await getCommunityLists();

  return (
    <div className="flex min-h-screen flex-col">
      <Header label="커뮤니티" />
      <main className="flex-1">
        <CommunityClient lists={lists} setupError={setupError} />
      </main>
      <BottomNav />
    </div>
  );
}
