"use client";

import { useState, useEffect } from "react";
import { Wallet, ChevronDown, Copy, LogOut, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useWallet } from "@/lib/wallet-context";
import { getAvalancheChainConfig } from "@/lib/avalanche-chain";
import { Spinner } from "@/components/ui/spinner";

export function WalletButton() {
  const [mounted, setMounted] = useState(false);
  const { isConnected, isConnecting, address, balance, connect, disconnect } =
    useWallet();

  useEffect(() => {
    setMounted(true);
  }, []);

  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  // Always render the same initial state on server and client
  if (!mounted) {
    return (
      <Button className="gap-2">
        <Wallet className="h-4 w-4" />
        <span className="hidden sm:inline">Connect Wallet</span>
        <span className="sm:hidden">Connect</span>
      </Button>
    );
  }

  if (isConnecting) {
    return (
      <Button disabled className="gap-2">
        <Spinner className="h-4 w-4" />
        Connecting...
      </Button>
    );
  }

  const avaxChain = getAvalancheChainConfig();

  if (!isConnected) {
    return (
      <Button onClick={connect} className="gap-2">
        <Wallet className="h-4 w-4" />
        <span className="hidden sm:inline">Connect Wallet</span>
        <span className="sm:hidden">Connect</span>
      </Button>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="gap-2">
          <div className="flex h-5 w-5 items-center justify-center rounded-full bg-primary">
            <Wallet className="h-3 w-3 text-primary-foreground" />
          </div>
          <span className="hidden sm:inline">{formatAddress(address!)}</span>
          <span className="sm:hidden">
            {address!.slice(0, 4)}...
          </span>
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        <div className="px-2 py-2">
          <p className="text-sm font-medium">Connected to {avaxChain.chainName}</p>
          <p className="text-xs text-muted-foreground">
            {formatAddress(address!)}
          </p>
        </div>
        <DropdownMenuSeparator />
        <div className="px-2 py-2">
          <p className="text-xs text-muted-foreground">Balance</p>
          <p className="text-lg font-semibold">
            {balance} {avaxChain.nativeSymbol}
          </p>
        </div>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={() => navigator.clipboard.writeText(address!)}
        >
          <Copy className="mr-2 h-4 w-4" />
          Copy Address
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() =>
            window.open(
              avaxChain.addressExplorerUrl(address!),
              "_blank",
              "noopener,noreferrer",
            )
          }
        >
          <ExternalLink className="mr-2 h-4 w-4" />
          View on Snowtrace
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={disconnect}
          className="text-destructive focus:text-destructive"
        >
          <LogOut className="mr-2 h-4 w-4" />
          Disconnect
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
