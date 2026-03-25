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
import { BrowserProvider } from "ethers";
import { toast } from "sonner";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import type { Post } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useWallet, getInjectedEthereumProvider } from "@/lib/wallet-context";
import { getAvalancheChainConfig } from "@/lib/avalanche-chain";
import { waitLikeTransaction, getLikeRewardTokenAddress } from "@/lib/like-reward-token";

function formatNumber(num: number): string {
  if (num >= 1e6) return `${(num / 1e6).toFixed(1)}M`;
  if (num >= 1e3) return `${(num / 1e3).toFixed(1)}K`;
  return num.toString();
}

export function PostCard({ post }: { post: Post }) {
  const [isLiked, setIsLiked] = useState(post.isLiked);
  const [likes, setLikes] = useState(post.likes);
  const [likePending, setLikePending] = useState(false);
  const { isConnected, address, chainId } = useWallet();

  const handleLike = async () => {
    if (isLiked) {
      toast.info("Ya diste like a este autor on-chain.");
      return;
    }

    if (!getLikeRewardTokenAddress()) {
      toast.error(
        "Configura NEXT_PUBLIC_LIKE_REWARD_TOKEN en .env.local (contrato desplegado en Fuji).",
      );
      return;
    }

    if (!isConnected || !address) {
      toast.error("Conecta tu wallet para dar like y distribuir LIKE.");
      return;
    }

    const recipient = post.author.walletAddress;
    if (!recipient) {
      toast.error("Este post no tiene wallet de autor para recibir tokens.");
      return;
    }

    if (recipient.toLowerCase() === address.toLowerCase()) {
      toast.error("No puedes dar like a tu propia dirección.");
      return;
    }

    const expectedChain = getAvalancheChainConfig().chainId;
    if (chainId !== null && chainId !== expectedChain) {
      toast.error(
        `Cambia la wallet a ${getAvalancheChainConfig().chainName} (chain ${expectedChain}).`,
      );
      return;
    }

    setLikePending(true);
    const t = toast.loading("Enviando transacción like…");

    try {
      const eth = await getInjectedEthereumProvider();
      if (!eth) throw new Error("No hay proveedor de wallet.");

      const provider = new BrowserProvider(eth);
      const net = await provider.getNetwork();
      if (Number(net.chainId) !== expectedChain) {
        throw new Error(
          `Red incorrecta. Usa ${getAvalancheChainConfig().chainName}.`,
        );
      }

      const signer = await provider.getSigner();
      await waitLikeTransaction(signer, recipient);

      setIsLiked(true);
      setLikes((n) => n + 1);
      toast.success("Like registrado: tokens LIKE enviados al autor.", {
        id: t,
      });
    } catch (e: unknown) {
      const msg =
        e instanceof Error ? e.message : "Error al enviar la transacción.";
      toast.error(msg, { id: t });
    } finally {
      setLikePending(false);
    }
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
                <span className="font-semibold text-primary">c/{post.community}</span>
                <span className="text-muted-foreground">·</span>
                <span className="font-medium">{post.author.displayName}</span>
                <span className="text-xs text-muted-foreground hidden sm:inline-block">
                  {post.author.address}
                </span>
                <span className="text-muted-foreground">·</span>
                <span className="text-sm text-muted-foreground">
                  {post.timestamp}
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
                disabled={likePending}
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
