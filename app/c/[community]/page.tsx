import { Header } from "@/components/header";
import { Sidebar } from "@/components/sidebar";
import { Feed } from "@/components/feed";
import { WalletProvider } from "@/lib/wallet-context";

// We use dynamic params to get exactly what community we are in
export default async function CommunityPage(props: { params: Promise<{ community: string }> }) {
  const params = await props.params;
  const communityName = params.community;

  return (
    <WalletProvider>
      <div className="min-h-screen bg-background">
        <Header />
        
        <div className="flex">
          <aside className="hidden w-64 shrink-0 lg:block">
            <div className="sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto border-r border-border">
              <Sidebar />
            </div>
          </aside>

          <main className="flex-1">
            {/* Community Header Banner */}
            <div className="w-full h-32 bg-primary/20 border-b border-border"></div>
            
            <div className="mx-auto max-w-5xl px-4 py-6 lg:px-8">
              <div className="flex items-center gap-4 mb-8 -mt-12">
                <div className="h-20 w-20 rounded-full border-4 border-background bg-secondary flex items-center justify-center">
                  <span className="text-3xl font-bold uppercase">{communityName[0]}</span>
                </div>
                <div className="mt-4">
                  <h1 className="text-3xl font-bold tracking-tight">c/{communityName}</h1>
                  <p className="text-muted-foreground">Welcome to the {communityName} community on Click.</p>
                </div>
              </div>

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
