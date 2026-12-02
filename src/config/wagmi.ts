import { createConfig, fallback, http } from 'wagmi';
import { sepolia } from 'wagmi/chains';
import { injected } from 'wagmi/connectors';

/**
 * Optional custom Sepolia RPC URL from `.env` (`VITE_SEPOLIA_RPC_URL`).
 *
 * Think of an RPC URL as the base URL of a blockchain node API (like an API
 * endpoint for Alchemy, Infura, or QuickNode). If left empty, Viem tries our
 * fallback list of public Sepolia RPC endpoints automatically.
 */
const customSepoliaRpcUrl = import.meta.env.VITE_SEPOLIA_RPC_URL?.trim();

const sepoliaTransports = [
  ...(customSepoliaRpcUrl ? [http(customSepoliaRpcUrl)] : []),
  http('https://ethereum-sepolia-rpc.publicnode.com'),
  http('https://1rpc.io/sepolia'),
  http(),
];

/**
 * Central Wagmi configuration.
 *
 * - `chains`: Which EVM networks this DApp supports (Sepolia testnet here).
 * - `connectors`: How users connect wallets (`injected()` supports browser
 *   extension wallets such as MetaMask, plus EIP-6963 auto-discovery).
 * - `transports`: Uses `fallback(...)` so if one public RPC drops or
 *   rate-limits (`ERR_CONNECTION_CLOSED`), Viem automatically fails over.
 */
export const config = createConfig({
  chains: [sepolia],
  connectors: [injected()],
  transports: {
    [sepolia.id]: fallback(sepoliaTransports),
  },
});

/**
 * TypeScript module augmentation so Wagmi hooks infer our `config` types
 * automatically across the entire React application.
 */
declare module 'wagmi' {
  interface Register {
    config: typeof config;
  }
}
