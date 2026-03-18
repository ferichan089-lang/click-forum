"use client";

import { TrendingUp, TrendingDown } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { trendingTokens } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

function formatNumber(num: number): string {
  if (num >= 1e9) return `$${(num / 1e9).toFixed(2)}B`;
  if (num >= 1e6) return `$${(num / 1e6).toFixed(2)}M`;
  if (num >= 1e3) return `$${(num / 1e3).toFixed(2)}K`;
  return `$${num.toFixed(2)}`;
}

function formatPrice(price: number): string {
  if (price < 0.0001) return `$${price.toFixed(8)}`;
  if (price < 1) return `$${price.toFixed(6)}`;
  return `$${price.toFixed(2)}`;
}

export function TrendingTokens() {
  return (
    <Card className="border-border bg-card">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-lg">
          <TrendingUp className="h-5 w-5 text-primary" />
          Trending Tokens
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {trendingTokens.slice(0, 5).map((token, index) => (
          <div
            key={token.id}
            className="flex items-center justify-between rounded-lg p-2 transition-colors hover:bg-secondary/50 cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <span className="w-5 text-center text-sm text-muted-foreground">
                {index + 1}
              </span>
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary">
                <span className="text-sm font-bold">
                  {token.symbol.slice(0, 2)}
                </span>
              </div>
              <div>
                <p className="font-medium">{token.symbol}</p>
                <p className="text-xs text-muted-foreground">
                  {formatNumber(token.marketCap)}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-medium">{formatPrice(token.price)}</p>
              <p
                className={cn(
                  "flex items-center justify-end gap-1 text-xs",
                  token.priceChange24h >= 0 ? "text-primary" : "text-destructive"
                )}
              >
                {token.priceChange24h >= 0 ? (
                  <TrendingUp className="h-3 w-3" />
                ) : (
                  <TrendingDown className="h-3 w-3" />
                )}
                {Math.abs(token.priceChange24h).toFixed(2)}%
              </p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
