"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Users } from "lucide-react";

const suggestedUsers = [
  {
    id: "1",
    name: "CryptoWhale.eth",
    address: "0x1234...5678",
    followers: "125K",
    avatar: "CW",
  },
  {
    id: "2",
    name: "DegenAlpha",
    address: "0xabcd...efgh",
    followers: "89K",
    avatar: "DA",
  },
  {
    id: "3",
    name: "MemeTrader",
    address: "0x9876...5432",
    followers: "67K",
    avatar: "MT",
  },
];

export function WhoToFollow() {
  return (
    <Card className="border-border bg-card">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Users className="h-5 w-5 text-primary" />
          Who to Follow
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {suggestedUsers.map((user) => (
          <div key={user.id} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Avatar className="h-10 w-10">
                <AvatarFallback className="bg-secondary text-secondary-foreground">
                  {user.avatar}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium">{user.name}</p>
                <p className="text-xs text-muted-foreground">
                  {user.followers} followers
                </p>
              </div>
            </div>
            <Button variant="outline" size="sm">
              Follow
            </Button>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
