"use client";

import {
  Home,
  TrendingUp,
  MessageSquare,
  Hash,
  Compass,
  Settings,
  PlusCircle,
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const navigation = [
  { name: "Home", href: "/", icon: Home },
  { name: "Popular", href: "/popular", icon: TrendingUp },
  { name: "Explore", href: "/explore", icon: Compass },
];

const mockCommunities = [
  { name: "c/technology", href: "/c/technology", icon: Hash },
  { name: "c/crypto", href: "/c/crypto", icon: Hash },
  { name: "c/gaming", href: "/c/gaming", icon: Hash },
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
        <div className="flex h-8 w-8 items-center justify-center rounded-lg overflow-hidden bg-primary/10">
          <img src="/logo.png" alt="Click Logo" className="h-full w-full object-cover" />
        </div>
        <span className="text-xl font-bold tracking-tight">Click</span>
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
          <div className="mb-2 px-3 flex items-center justify-between">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              My Communities
            </p>
            <Button variant="ghost" size="icon" className="h-5 w-5 hover:bg-transparent text-muted-foreground hover:text-primary">
              <PlusCircle className="h-4 w-4" />
            </Button>
          </div>
          <div className="space-y-1">
            {mockCommunities.map((item) => (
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
          Create a Community
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          Start a new hub for your favorite topic and invite friends.
        </p>
        <div className="mt-3 flex gap-2">
          <Button size="sm" className="flex-1 bg-primary text-primary-foreground">
            Create
          </Button>
        </div>
      </div>
    </aside>
  );
}
