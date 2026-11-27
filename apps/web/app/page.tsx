import { Sidebar } from "@/components/dashboard/sidebar";
import { Topbar } from "@/components/dashboard/topbar";
import { Overview } from "@/components/dashboard/overview";

export default function Home() {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />

      <main className="min-w-0 flex-1">
        <Topbar />
        <Overview />
      </main>
    </div>
  );
}