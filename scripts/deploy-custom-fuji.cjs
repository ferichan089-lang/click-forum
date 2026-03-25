require("dotenv").config();
const hre = require("hardhat");

async function main() {
  const mnemonic = process.env.MNEMONIC;
  if (!mnemonic) {
    throw new Error("ERROR: Falta definir MNEMONIC en el archivo .env");
  }

  // En ethers v6 usamos ethers.Wallet.fromPhrase
  const provider = hre.ethers.provider;
  const wallet = hre.ethers.Wallet.fromPhrase(mnemonic).connect(provider);

  console.log("Deploying contracts with account derivable from mnemonic:");
  console.log(" -> Account address:", wallet.address);

  // Revisar balance de la cuenta derivadada
  const balance = await provider.getBalance(wallet.address);
  console.log(" -> Account balance:", hre.ethers.formatEther(balance), "AVAX");

  if (balance === 0n) {
      console.warn("ADVERTENCIA: La cuenta no tiene fondos (AVAX) en la red Fuji.");
      console.warn("Por favor, fondea la cuenta usando el faucet de Avalanche: https://core.app/faucet/");
  }

  // Configuramos el gas a 550 nAVAX (gwei) según lo solicitado
  const gasPriceOptions = {
      maxFeePerGas: hre.ethers.parseUnits("550", "gwei"),
      maxPriorityFeePerGas: hre.ethers.parseUnits("1.5", "gwei") 
  };

  const DynamicCapToken = await hre.ethers.getContractFactory("DynamicCapToken", wallet);
  
  // Parámetros del token a desplegar
  const tokenName = "Fuji Custom Token";
  const tokenSymbol = "FCT";
  const targetOwner = "0xF2a8Cc35c3bcbdaA442eA061eDb7797E3849e6D3";
  // Asignamos 1,000 unidades iniciales directamente al targetOwner
  const initialSupply = hre.ethers.parseUnits("1000", 18); 
  // Configuramos un límite máximo de 1 millón de unidades
  const maxSupply = hre.ethers.parseUnits("1000000", 18);

  console.log("==========================================");
  console.log("Desplegando DynamicCapToken...");
  console.log("Owner y Receptor Inicial:", targetOwner);
  console.log("Gas Limit / Tarifas: 550 gwei (nAVAX)");

  const token = await DynamicCapToken.deploy(
    tokenName,
    tokenSymbol,
    initialSupply,
    maxSupply,
    targetOwner,
    gasPriceOptions
  );

  console.log("Esperando confirmación...");
  await token.waitForDeployment();
  
  const address = await token.getAddress();

  console.log("==========================================");
  console.log("✅ DynamicCapToken deployed to:", address);
  console.log("Puedes verificar el contrato en Snowtrace (Testnet).");
}

main().catch((error) => {
  console.error("Error en el despliegue:", error);
  process.exitCode = 1;
});
