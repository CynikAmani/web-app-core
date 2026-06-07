"use client";

import { TopBar } from "@/shared/components/layout/top-bar/TopBar";
import { Sidebar } from "@/shared/components/layout/sidebar/Sidebar";
import { Footer } from "@/shared/components/layout/footer/Footer";
import { MobileBottomNav } from "@/shared/components/layout/navigation/MobileBottomNav";

export function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <Sidebar />

      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <TopBar />

        <main className="flex-1 overflow-y-auto pb-[calc(4.75rem+env(safe-area-inset-bottom))] lg:pb-0">
          <div className="flex min-h-full flex-col">
            <div className="flex-1 p-0 sm:p-4 md:p-6">{children}</div>
            <Footer />
          </div>
        </main>
      </div>

      <MobileBottomNav />
    </div>
  );
}
