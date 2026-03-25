# Contratos — token dinámico con techo de capitalización (propia)

## Qué hace

- **`DynamicCapToken.sol`**: ERC20 con `maxSupply` fijado al desplegar. Ese valor actúa como **techo de “capitalización” en unidades del propio token** (cantidad máxima que puede existir). El `owner` puede `mint` hasta ese límite.
- **`DynamicCapTokenFactory.sol`**: despliega tokens nuevos con nombre, símbolo, suministro inicial y máximo en cada llamada.

> La capitalización en **dinero** (USD) depende del **precio** en el mercado; el contrato solo fija el **tope de tokens** en circulación.

## Dependencias (OpenZeppelin)

Instala en la carpeta del proyecto (o en una carpeta `hardhat/` aparte):

```bash
npm.cmd install --save-dev hardhat @nomicfoundation/hardhat-toolbox
npm.cmd install @openzeppelin/contracts
```

Compila con Hardhat apuntando a `contracts/` y `node_modules/@openzeppelin/contracts`.

## Ejemplo de despliegue (conceptual)

- `name`: "Mi Meme"
- `symbol`: "MEME"
- `initialSupply`: `1_000_000 * 1e18` (1M tokens con 18 decimales)
- `maxSupply`: `10_000_000 * 1e18` (techo 10M tokens)

El dueño puede acuñar hasta completar el techo; los usuarios pueden quemar con `burn`.

## Red Avalanche (C-Chain)

Los contratos son **EVM estándar**: despliégalos en **Avalanche C-Chain** igual que en Ethereum.

| Red | Chain ID | RPC público (ejemplo) | Explorador |
|-----|----------|------------------------|------------|
| **Mainnet** | `43114` | `https://api.avax.network/ext/bc/C/rpc` | [Snowtrace](https://snowtrace.io) |
| **Fuji (testnet)** | `43113` | `https://api.avax-test.network/ext/bc/C/rpc` | [Snowtrace Fuji](https://testnet.snowtrace.io) |

### Despliegue con Hardhat (ejemplo)

En `hardhat.config.cjs` añade una red `fuji` o `avalanche` con URL de RPC y una cuenta con AVAX de esa red. Luego:

```bash
npx hardhat run scripts/deploy.js --network fuji
```

La app Next.js usa por defecto **mainnet**; para probar en Fuji crea `.env.local`:

```env
NEXT_PUBLIC_AVALANCHE_NETWORK=fuji
```

## Like + tokens LIKE (Fuji)

Contrato **`LikeRewardToken.sol`**:

- Acuña **1000 tokens** `LIKE` (18 decimales) en la tesorería del contrato.
- `like(recipient)`: el `msg.sender` da **un** like al `recipient` (solo una vez por par).
- Al acumular likes **L** en el recipient, los tokens entregados en total siguen  
  `L >= 1 ? 1 + L/100` **tokens enteros** (primer like: 1 token; en likes 100, 200, 300… se entrega 1 token más cada vez).

Despliegue en Fuji:

```bash
# .env con PRIVATE_KEY=0x... (cuenta con AVAX Fuji)
npx hardhat run scripts/deploy-like-reward.cjs --network fuji
```

Copia la dirección del contrato a `.env.local`:

```env
NEXT_PUBLIC_AVALANCHE_NETWORK=fuji
NEXT_PUBLIC_LIKE_REWARD_TOKEN=0x...
```

El botón **Like** en la app llama a `like(walletAddressDelAutor)`.
