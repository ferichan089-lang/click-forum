"use client";

import {
  Home,
  TrendingUp,
  Users,
  Star,
  Wallet,
  Settings,
  ExternalLink,
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const navigation = [
  { name: "Home", href: "/", icon: Home },
  { name: "Trending", href: "/trending", icon: TrendingUp },
  { name: "Communities", href: "/communities", icon: Users },
  { name: "Watchlist", href: "/watchlist", icon: Star },
  { name: "Portfolio", href: "/portfolio", icon: Wallet },
];

const resources = [
  { name: "Documentation", href: "#", icon: ExternalLink },
  { name: "Settings", href: "/settings", icon: Settings },
];

export function Sidebar({ className }: { className?: string }) {
  return (
    <aside
      className={cn(
        "flex h-full w-full flex-col bg-sidebar px-3 py-6",
        className
      )}
    >
      <div className="mb-6 flex items-center gap-2 px-3 lg:hidden">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
          <span className="text-lg font-bold text-primary-foreground">M</span>
        </div>
        <span className="text-xl font-bold tracking-tight">MemeHub</span>
      </div>

      <nav className="flex flex-1 flex-col gap-1">
        <div className="space-y-1">
          {navigation.map((item) => (
            <Link key={item.name} href={item.href}>
              <Button
                variant="ghost"
                className={cn(
                  "w-full justify-start gap-3 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                  item.name === "Home" && "bg-sidebar-accent text-sidebar-accent-foreground"
                )}
              >
                <item.icon className="h-5 w-5" />
                {item.name}
              </Button>
            </Link>
          ))}
        </div>

        <div className="mt-8">
          <p className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Resources
          </p>
          <div className="space-y-1">
            {resources.map((item) => (
              <Link key={item.name} href={item.href}>
                <Button
                  variant="ghost"
                  className="w-full justify-start gap-3 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                >
                  <item.icon className="h-5 w-5" />
                  {item.name}
                </Button>
              </Link>
            ))}
          </div>
        </div>
      </nav>

      <div className="mt-auto rounded-lg border border-sidebar-border bg-sidebar-accent p-4">
        <p className="text-sm font-medium text-sidebar-foreground">
          Join the community
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Connect with other memecoin enthusiasts
        </p>
        <div className="mt-3 flex gap-2">
          <Button size="sm" className="flex-1">
            Discord
          </Button>
          <Button size="sm" variant="outline" className="flex-1">
            Twitter
          </Button>
        </div>
      </div>
    </aside>
  );
}
