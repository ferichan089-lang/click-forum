import { Header } from "@/components/header";
import { Sidebar } from "@/components/sidebar";
import { Feed } from "@/components/feed";
import { TrendingTokens } from "@/components/trending-tokens";
import { StatsPanel } from "@/components/stats-panel";
import { WhoToFollow } from "@/components/who-to-follow";
import { WalletProvider } from "@/lib/wallet-context";

export default function Home() {
  return (
    <WalletProvider>
      <div className="min-h-screen bg-background">
        <Header />
        
        <div className="flex">
          {/* Left Sidebar - Hidden on mobile */}
          <aside className="hidden w-64 shrink-0 lg:block">
            <div className="sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto border-r border-border">
              <Sidebar />
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            <div className="mx-auto max-w-7xl px-4 py-6 lg:px-8">
              {/* Stats Panel */}
              <StatsPanel />

              <div className="mt-6 grid gap-6 lg:grid-cols-3">
                {/* Feed - Takes 2 columns on large screens */}
                <div className="lg:col-span-2">
                  <Feed />
                </div>

                {/* Right Sidebar - Sticky on large screens */}
                <div className="space-y-6 lg:sticky lg:top-[5.5rem] lg:h-fit">
                  <TrendingTokens />
                  <WhoToFollow />
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </WalletProvider>
  );
}
