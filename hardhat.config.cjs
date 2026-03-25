/** @type import('hardhat/config').HardhatUserConfig */
require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config();

module.exports = {
  solidity: {
    version: "0.8.24",
    settings: {
      optimizer: { enabled: true, runs: 200 },
    },
  },
  networks: {
    hardhat: {},
    /** Avalanche C-Chain mainnet — define PRIVATE_KEY en .env para desplegar */
    avalanche: {
      url: process.env.AVALANCHE_MAINNET_RPC || "https://api.avax.network/ext/bc/C/rpc",
      chainId: 43114,
      accounts: process.env.MNEMONIC 
        ? { mnemonic: process.env.MNEMONIC } 
        : process.env.PRIVATE_KEY ? [process.env.PRIVATE_KEY] : [],
    },
    /** Fuji testnet — AVAX de faucet para gas */
    fuji: {
      url: process.env.AVALANCHE_FUJI_RPC || "https://api.avax-test.network/ext/bc/C/rpc",
      chainId: 43113,
      accounts: process.env.MNEMONIC 
        ? { mnemonic: process.env.MNEMONIC } 
        : process.env.PRIVATE_KEY ? [process.env.PRIVATE_KEY] : [],
    },
  },
  paths: {
    sources: "./contracts",
    tests: "./contracts/test",
    cache: "./contracts/cache",
    artifacts: "./contracts/artifacts",
  },
};
