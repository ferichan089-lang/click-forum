/**
 * Configuración Avalanche C-Chain (EVM compatible).
 * Mainnet: 43114 | Fuji testnet: 43113
 *
 * En .env.local: NEXT_PUBLIC_AVALANCHE_NETWORK=mainnet | fuji
 */

export type AvalancheNetwork = "mainnet" | "fuji" | "localhost";

export function getAvalancheNetwork(): AvalancheNetwork {
  const raw = process.env.NEXT_PUBLIC_AVALANCHE_NETWORK?.toLowerCase();
  if (raw === "fuji" || raw === "testnet") return "fuji";
  if (raw === "localhost") return "localhost";
  return "mainnet";
}

export type AvalancheChainConfig = {
  chainId: number;
  chainIdHex: string;
  chainName: string;
  nativeSymbol: string;
  rpcUrls: string[];
  blockExplorerUrls: string[];
  /** URL para ver una dirección en el explorador */
  addressExplorerUrl: (address: string) => string;
};

const MAINNET: AvalancheChainConfig = {
  chainId: 43114,
  chainIdHex: "0xa86a",
  chainName: "Avalanche C-Chain",
  nativeSymbol: "AVAX",
  rpcUrls: ["https://api.avax.network/ext/bc/C/rpc"],
  blockExplorerUrls: ["https://snowtrace.io"],
  addressExplorerUrl: (address) =>
    `https://snowtrace.io/address/${address}`,
};

const FUJI: AvalancheChainConfig = {
  chainId: 43113,
  chainIdHex: "0xa869",
  chainName: "Avalanche Fuji Testnet",
  nativeSymbol: "AVAX",
  rpcUrls: ["https://api.avax-test.network/ext/bc/C/rpc"],
  blockExplorerUrls: ["https://testnet.snowtrace.io"],
  addressExplorerUrl: (address) =>
    `https://testnet.snowtrace.io/address/${address}`,
};

const LOCALHOST: AvalancheChainConfig = {
  chainId: 31337,
  chainIdHex: "0x7a69",
  chainName: "Hardhat Localhost",
  nativeSymbol: "ETH",
  rpcUrls: ["http://127.0.0.1:8545"],
  blockExplorerUrls: [],
  addressExplorerUrl: (address) => `#`,
};

export function getAvalancheChainConfig(): AvalancheChainConfig {
  const net = getAvalancheNetwork();
  if (net === "fuji") return FUJI;
  if (net === "localhost") return LOCALHOST;
  return MAINNET;
}
