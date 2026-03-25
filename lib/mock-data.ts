import type { Token, Post } from "./types";

export const trendingTokens: Token[] = [
  // Keeping this array empty or mocked just in case other components still import it before cleanup
];

export const feedPosts: Post[] = [
  {
    id: "1",
    author: {
      address: "0x1234...5678",
      walletAddress: "0x1111111111111111111111111111111111111111",
      displayName: "TechEnthusiast",
      avatar: "",
    },
    community: "technology",
    content:
      "Just saw the new AI models released today. The context window improvements are insane! What are you building with them?",
    likes: 234,
    comments: 56,
    reposts: 23,
    timestamp: "15m",
    isLiked: false,
  },
  {
    id: "2",
    author: {
      address: "0xabcd...efgh",
      displayName: "GamerPro",
      avatar: "",
    },
    community: "gaming",
    content:
      "Anyone else staying up all night playing the new RPG? The open world is beautiful but I keep getting distracted by side quests.",
    likes: 567,
    comments: 89,
    reposts: 78,
    timestamp: "45m",
    isLiked: true,
  },
  {
    id: "3",
    author: {
      address: "0x9876...5432",
      walletAddress: "0x3333333333333333333333333333333333333333",
      displayName: "CryptoWhale",
      avatar: "",
    },
    community: "crypto",
    content:
      "Avalanche's new upgrade looks solid. Subnets are scaling better than expected. Super bullish on the ecosystem.",
    likes: 892,
    comments: 145,
    reposts: 234,
    timestamp: "2h",
    isLiked: false,
  },
  {
    id: "4",
    author: {
      address: "0xfedc...ba98",
      walletAddress: "0x4444444444444444444444444444444444444444",
      displayName: "CodeSnipper",
      avatar: "",
    },
    community: "technology",
    content:
      "PSA: Always check your package-lock before deploying. Just spent 3 hours debugging a dependency mismatch.",
    likes: 1234,
    comments: 234,
    reposts: 456,
    timestamp: "5h",
    isLiked: false,
  },
  {
    id: "5",
    author: {
      address: "0x1111...2222",
      walletAddress: "0x5555555555555555555555555555555555555555",
      displayName: "EsportsFan",
      avatar: "",
    },
    community: "gaming",
    content:
      "That grand finals match was unbelievable. The comeback from 0-2 down to win the championship! History was made today.",
    likes: 456,
    comments: 67,
    reposts: 89,
    timestamp: "8h",
    isLiked: true,
  },
];
