import { createConfig, http } from 'wagmi';
import { sepolia } from 'wagmi/chains';
import { injected } from 'wagmi/connectors';

/**
 * Optional custom Sepolia RPC URL from `.env` (`VITE_SEPOLIA_RPC_URL`).
 *
 * Think of an RPC URL as the base URL of a blockchain node API (like an API
 * endpoint for Alchemy, Infura, or QuickNode). If left empty, `http()` falls
 * back to Viem's default public Sepolia RPC endpoint.
 */
const customSepoliaRpcUrl = import.meta.env.VITE_SEPOLIA_RPC_URL?.trim();

/**
 * Central Wagmi configuration.
 *
 * - `chains`: Which EVM networks this DApp supports (Sepolia testnet here).
 * - `connectors`: How users connect wallets (`injected()` supports browser
 *   extension wallets such as MetaMask).
 * - `transports`: How Viem sends JSON-RPC requests for each configured chain.
 */
export const config = createConfig({
  chains: [sepolia],
  connectors: [injected()],
  transports: {
    [sepolia.id]: http(customSepoliaRpcUrl || undefined),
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
