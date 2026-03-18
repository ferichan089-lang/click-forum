"use client";

import { Users, TrendingUp, DollarSign, Activity } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const stats = [
  {
    label: "Active Users",
    value: "24.5K",
    change: "+12.5%",
    icon: Users,
    positive: true,
  },
  {
    label: "24h Volume",
    value: "$892M",
    change: "+8.2%",
    icon: DollarSign,
    positive: true,
  },
  {
    label: "Tokens Tracked",
    value: "15,234",
    change: "+156",
    icon: Activity,
    positive: true,
  },
  {
    label: "Market Cap",
    value: "$42.8B",
    change: "-2.1%",
    icon: TrendingUp,
    positive: false,
  },
];

export function StatsPanel() {
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.label} className="border-border bg-card">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary">
                <stat.icon className="h-5 w-5 text-primary" />
              </div>
              <span
                className={`text-xs font-medium ${
                  stat.positive ? "text-primary" : "text-destructive"
                }`}
              >
                {stat.change}
              </span>
            </div>
            <div className="mt-3">
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
