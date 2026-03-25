import { Contract, type Signer } from "ethers";

/** ABI mínimo para el frontend */
export const LIKE_REWARD_TOKEN_ABI = [
  "function like(address recipient) external",
  "function likesReceived(address) view returns (uint256)",
  "function hasLiked(address liker, address recipient) view returns (bool)",
  "function owedTokens(uint256 likeCount) pure returns (uint256)",
  "function balanceOf(address) view returns (uint256)",
] as const;

export function getLikeRewardTokenAddress(): string | null {
  const a = process.env.NEXT_PUBLIC_LIKE_REWARD_TOKEN;
  if (!a || !/^0x[a-fA-F0-9]{40}$/.test(a)) return null;
  return a;
}

export async function sendLikeTransaction(
  signer: Signer,
  recipientAddress: string,
): Promise<{ hash: string }> {
  const addr = getLikeRewardTokenAddress();
  if (!addr) {
    throw new Error(
      "Falta NEXT_PUBLIC_LIKE_REWARD_TOKEN en .env.local (dirección del contrato desplegado en Fuji).",
    );
  }
  const c = new Contract(addr, LIKE_REWARD_TOKEN_ABI, signer);
  const tx = await c.like(recipientAddress);
  return { hash: tx.hash };
}

export async function waitLikeTransaction(
  signer: Signer,
  recipientAddress: string,
): Promise<void> {
  const addr = getLikeRewardTokenAddress();
  if (!addr) {
    throw new Error(
      "Falta NEXT_PUBLIC_LIKE_REWARD_TOKEN en .env.local (dirección del contrato desplegado en Fuji).",
    );
  }
  const c = new Contract(addr, LIKE_REWARD_TOKEN_ABI, signer);
  const tx = await c.like(recipientAddress);
  await tx.wait();
}
