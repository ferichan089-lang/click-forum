export interface Token {
  id: string;
  symbol: string;
  name: string;
  price: number;
  priceChange24h: number;
  marketCap: number;
  volume24h: number;
  holders: number;
  image: string;
}

export interface Post {
  id: string;
  author: {
    address: string;
    /** Dirección 0x completa del autor (Fuji) para `like()` on-chain */
    walletAddress?: string;
    displayName: string;
    avatar: string;
  };
  community: string;
  content: string;
  token?: Token;
  likes: number;
  comments: number;
  reposts: number;
  timestamp: string;
  isLiked: boolean;
}

export interface WalletState {
  isConnected: boolean;
  address: string | null;
  balance: string | null;
  chainId: number | null;
}
