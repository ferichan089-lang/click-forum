"use client";

import { useState } from "react";
import {
  Heart,
  MessageCircle,
  Repeat2,
  Share,
  TrendingUp,
  TrendingDown,
  MoreHorizontal,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import type { Post } from "@/lib/types";
import { cn } from "@/lib/utils";

function formatTimeAgo(date: Date): string {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
  if (seconds < 60) return `${seconds}s`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h`;
  const days = Math.floor(hours / 24);
  return `${days}d`;
}

function formatNumber(num: number): string {
  if (num >= 1e6) return `${(num / 1e6).toFixed(1)}M`;
  if (num >= 1e3) return `${(num / 1e3).toFixed(1)}K`;
  return num.toString();
}

export function PostCard({ post }: { post: Post }) {
  const [isLiked, setIsLiked] = useState(post.isLiked);
  const [likes, setLikes] = useState(post.likes);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikes(isLiked ? likes - 1 : likes + 1);
  };

  return (
    <Card className="border-border bg-card transition-colors hover:bg-card/80">
      <CardContent className="p-4">
        <div className="flex gap-3">
          <Avatar className="h-10 w-10 shrink-0">
            <AvatarFallback className="bg-secondary text-secondary-foreground">
              {post.author.displayName.slice(0, 2).toUpperCase()}
            </AvatarFallback>
          </Avatar>

          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="font-semibold">{post.author.displayName}</span>
                <span className="text-sm text-muted-foreground">
                  {post.author.address}
                </span>
                <span className="text-muted-foreground">·</span>
                <span className="text-sm text-muted-foreground">
                  {formatTimeAgo(post.timestamp)}
                </span>
              </div>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </div>

            <p className="mt-2 text-foreground whitespace-pre-wrap">{post.content}</p>

            {post.token && (
              <div className="mt-3 flex items-center gap-3 rounded-lg border border-border bg-secondary/50 p-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-background">
                  <span className="text-sm font-bold">
                    {post.token.symbol.slice(0, 2)}
                  </span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">${post.token.symbol}</span>
                    <Badge
                      variant="secondary"
                      className={cn(
                        "text-xs",
                        post.token.priceChange24h >= 0
                          ? "bg-primary/20 text-primary"
                          : "bg-destructive/20 text-destructive"
                      )}
                    >
                      {post.token.priceChange24h >= 0 ? (
                        <TrendingUp className="mr-1 h-3 w-3" />
                      ) : (
                        <TrendingDown className="mr-1 h-3 w-3" />
                      )}
                      {Math.abs(post.token.priceChange24h).toFixed(2)}%
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    MC: {formatNumber(post.token.marketCap)} · Vol:{" "}
                    {formatNumber(post.token.volume24h)}
                  </p>
                </div>
              </div>
            )}

            <div className="mt-3 flex items-center justify-between">
              <Button
                variant="ghost"
                size="sm"
                className="gap-2 text-muted-foreground hover:text-foreground"
              >
                <MessageCircle className="h-4 w-4" />
                <span className="text-sm">{formatNumber(post.comments)}</span>
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="gap-2 text-muted-foreground hover:text-primary"
              >
                <Repeat2 className="h-4 w-4" />
                <span className="text-sm">{formatNumber(post.reposts)}</span>
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLike}
                className={cn(
                  "gap-2",
                  isLiked
                    ? "text-destructive hover:text-destructive"
                    : "text-muted-foreground hover:text-destructive"
                )}
              >
                <Heart
                  className={cn("h-4 w-4", isLiked && "fill-current")}
                />
                <span className="text-sm">{formatNumber(likes)}</span>
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-muted-foreground hover:text-foreground"
              >
                <Share className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
