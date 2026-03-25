"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from "react";
import { BrowserProvider, formatEther } from "ethers";
import type { WalletState } from "./types";
import { getAvalancheChainConfig } from "./avalanche-chain";

interface WalletContextType extends WalletState {
  connect: () => Promise<void>;
  disconnect: () => void;
  isConnecting: boolean;
}

const WalletContext = createContext<WalletContextType | null>(null);

type Eip6963ProviderDetail = {
  info: { name: string; rdns?: string };
  provider: any;
};

/** Expuesto para otras features (p. ej. transacciones `like` on-chain). */
export async function getInjectedEthereumProvider(): Promise<any | null> {
  const w = window as any;

  // 1) Newer standard: EIP-6963 provider discovery (best for multiple wallets).
  if (typeof w?.dispatchEvent === "function" && typeof w?.addEventListener === "function") {
    const discovered: Eip6963ProviderDetail[] = [];

    const handler = (event: any) => {
      const detail = event?.detail as Eip6963ProviderDetail | undefined;
      if (detail?.provider && detail?.info?.name) discovered.push(detail);
    };

    try {
      w.addEventListener("eip6963:announceProvider", handler);
      w.dispatchEvent(new Event("eip6963:requestProvider"));

      await new Promise((r) => setTimeout(r, 200));
    } finally {
      w.removeEventListener("eip6963:announceProvider", handler);
    }

    if (discovered.length) {
      const metamask =
        discovered.find((d) => /metamask/i.test(d.info.name)) ??
        discovered[0];
      return metamask?.provider ?? null;
    }
  }

  // 2) Legacy multiple providers array (MetaMask, Core, etc.)
  if (Array.isArray(w?.ethereum?.providers) && w.ethereum.providers.length) {
    const providers = w.ethereum.providers;
    const metamask =
      providers.find((p: any) => /metamask/i.test(p?.name ?? "")) ??
      providers[0];
    return metamask ?? null;
  }

  // 3) Single injected provider.
  return w?.ethereum ?? null;
}

export function WalletProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<WalletState>({
    isConnected: false,
    address: null,
    balance: null,
    chainId: null,
  });
  const [isConnecting, setIsConnecting] = useState(false);

  const connect = useCallback(async () => {
    setIsConnecting(true);

    const avax = getAvalancheChainConfig();
    const TARGET_CHAIN_ID = avax.chainId;
    const TARGET_CHAIN_ID_HEX = avax.chainIdHex;

    try {
      const eth = await getInjectedEthereumProvider();
      if (!eth?.request) {
        throw new Error(
          "No se detectó una wallet compatible. Instala MetaMask u otra wallet con window.ethereum.",
        );
      }

      // Prompt to connect accounts (MetaMask, etc.)
      await eth.request({ method: "eth_requestAccounts" });

      const provider = new BrowserProvider(eth);
      let network = await provider.getNetwork();

      // Si no está en Avalanche C-Chain (mainnet o Fuji), pedir cambio / añadir red.
      if (network.chainId !== BigInt(TARGET_CHAIN_ID)) {
        try {
          await eth.request({
            method: "wallet_switchEthereumChain",
            params: [{ chainId: TARGET_CHAIN_ID_HEX }],
          });
        } catch (switchError: any) {
          if (switchError?.code === 4902) {
            await eth.request({
              method: "wallet_addEthereumChain",
              params: [
                {
                  chainId: TARGET_CHAIN_ID_HEX,
                  chainName: avax.chainName,
                  nativeCurrency: {
                    name: "Avalanche",
                    symbol: avax.nativeSymbol,
                    decimals: 18,
                  },
                  rpcUrls: avax.rpcUrls,
                  blockExplorerUrls: avax.blockExplorerUrls,
                },
              ],
            });
          } else {
            throw switchError;
          }
        }

        network = await provider.getNetwork();
      }

      const signer = await provider.getSigner();
      const address = await signer.getAddress();
      const balanceWei = await provider.getBalance(address);
      const balanceEth = Number(formatEther(balanceWei)).toFixed(4);

      setState({
        isConnected: true,
        address,
        balance: balanceEth,
        chainId: Number(network.chainId),
      });
    } catch (err) {
      console.error("Wallet connection failed:", err);
      setState({
        isConnected: false,
        address: null,
        balance: null,
        chainId: null,
      });
    } finally {
      setIsConnecting(false);
    }
  }, []);

  const disconnect = useCallback(() => {
    setState({
      isConnected: false,
      address: null,
      balance: null,
      chainId: null,
    });
  }, []);

  return (
    <WalletContext.Provider
      value={{
        ...state,
        connect,
        disconnect,
        isConnecting,
      }}
    >
      {children}
    </WalletContext.Provider>
  );
}

export function useWallet() {
  const context = useContext(WalletContext);
  if (!context) {
    throw new Error("useWallet must be used within a WalletProvider");
  }
  return context;
}
