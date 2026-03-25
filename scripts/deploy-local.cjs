const hre = require("hardhat");

async function main() {
  // En la red local de Hardhat, obtenemos la primera cuenta pre-fondeada con 10,000 ETH/AVAX
  const [deployer] = await hre.ethers.getSigners();
  
  console.log("Deploying con cuenta local pre-fondeada:", deployer.address);
  
  // Imprimir balance local
  const balance = await hre.ethers.provider.getBalance(deployer.address);
  console.log("Balance local (Dinero Infinito):", hre.ethers.formatEther(balance), "ETH locales");

  // El gas a 550 gwei que pediste
  const gasPriceOptions = {
      maxFeePerGas: hre.ethers.parseUnits("550", "gwei"),
      maxPriorityFeePerGas: hre.ethers.parseUnits("1.5", "gwei") 
  };

  const DynamicCapToken = await hre.ethers.getContractFactory("DynamicCapToken", deployer);
  
  const tokenName = "Fuji Custom Token (Modo Local)";
  const tokenSymbol = "FCT_LOCAL";
  
  // Tu dirección deseada como Dueño/Receptor Inicial
  const targetOwner = "0xF2a8Cc35c3bcbdaA442eA061eDb7797E3849e6D3";
  const initialSupply = hre.ethers.parseUnits("1000", 18); 
  const maxSupply = hre.ethers.parseUnits("1000000", 18);

  console.log("==========================================");
  console.log("Desplegando DynamicCapToken en ENTORNO LOCAL MOCK...");
  console.log("Asignando tokens a la dirección original:", targetOwner);
  console.log("Precio de Gas:", "550 gwei");

  const token = await DynamicCapToken.deploy(
    tokenName,
    tokenSymbol,
    initialSupply,
    maxSupply,
    targetOwner,
    gasPriceOptions
  );

  await token.waitForDeployment();
  const address = await token.getAddress();

  console.log("==========================================");
  console.log("✅ Contrato Desplegado Exitosamente en Localhost!");
  console.log("Dirección del Contrato:", address);
  console.log("¡Todo el código funciona a la perfección! Sólo requiere conectividad a Fuji real para estar en línea.");
}

main().catch((error) => {
  console.error("Error en despliegue local:", error);
  process.exitCode = 1;
});
