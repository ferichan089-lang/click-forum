/** Despliega LikeRewardToken en Fuji o Avalanche mainnet (según --network) */
const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();
  console.log("Deploying with:", deployer.address);

  const LikeRewardToken = await hre.ethers.getContractFactory("LikeRewardToken");
  const token = await LikeRewardToken.deploy();
  await token.waitForDeployment();

  const address = await token.getAddress();
  console.log("LikeRewardToken deployed to:", address);
  console.log("Add to .env.local:");
  console.log(`NEXT_PUBLIC_LIKE_REWARD_TOKEN=${address}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
