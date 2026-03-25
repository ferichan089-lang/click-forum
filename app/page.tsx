import { Header } from "@/components/header";
import { Sidebar } from "@/components/sidebar";
import { Feed } from "@/components/feed";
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
            <div className="mx-auto max-w-5xl px-4 py-6 lg:px-8">
              <div className="mt-6">
                <Feed />
              </div>
            </div>
          </main>
        </div>
      </div>
    </WalletProvider>
  );
}
