require("dotenv").config();
const { ethers } = require("ethers");

async function main() {
  const mnemonic = process.env.MNEMONIC;
  if (!mnemonic) {
    console.log("Falta MNEMONIC");
    process.exit(1);
  }
  try {
    const wallet = ethers.Wallet.fromPhrase(mnemonic);
    console.log("Mnemonic Válido! Address:", wallet.address);
  } catch (err) {
    console.log("Error al validar mnemonic:", err.message);
    process.exit(1);
  }
}

main();
