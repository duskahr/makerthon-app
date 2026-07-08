import { Header } from "@/components/Header";
import { HomeClient } from "@/components/HomeClient";
import { BottomNav } from "@/components/BottomNav";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header brand />
      <main className="flex-1 pt-2">
        <HomeClient />
      </main>
      <BottomNav />
    </div>
  );
}
