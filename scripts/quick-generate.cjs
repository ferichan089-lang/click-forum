const { ethers } = require("ethers");
const fs = require("fs");

// Limpiar terminal
console.clear();

// Generar nueva wallet al azar (BIP-39 valid, English by default)
const wallet = ethers.Wallet.createRandom();

// Escribir en .env
const envContent = `# Configuraciones de Despliegue - Fuji C-Chain\nMNEMONIC="${wallet.mnemonic.phrase}"\n`;
fs.writeFileSync(".env", envContent);

console.log("=== NUEVA BILLETERA DE PRUEBA CREADA ===");
console.log("Tu frase mnemónica anterior era inválida, así que he generado una nueva válida por ti automáticamente.");
console.log("");
console.log("🔹 NUEVA DIRECCIÓN PÚBLICA (Address):");
console.log(wallet.address);
console.log("");
console.log("La frase mnemónica ha sido guardada automáticamente en tu archivo .env.");
console.log("Por favor, envía tokens AVAX (Testnet Fuji) a esta nueva cuenta para poder hacer el despliegue.");
