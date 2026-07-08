import { Header } from "@/components/Header";
import { BottomNav } from "@/components/BottomNav";
import { TemplatesClient } from "@/components/TemplatesClient";
import { getTemplates } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function TemplatesPage() {
  const { data: templates, setupError } = await getTemplates();

  return (
    <div className="flex min-h-screen flex-col">
      <Header label="템플릿" />
      <main className="flex-1">
        <TemplatesClient templates={templates} setupError={setupError} />
      </main>
      <BottomNav />
    </div>
  );
}
