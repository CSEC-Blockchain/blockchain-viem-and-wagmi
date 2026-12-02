import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { WagmiProvider } from 'wagmi';
import { config } from './config/wagmi';
import App from './App';
import './index.css';

/**
 * TanStack Query client used internally by Wagmi to cache RPC reads,
 * deduplicate requests, and track loading/error states.
 */
const queryClient = new QueryClient();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* WagmiProvider supplies blockchain config (chains, connectors, transports) */}
    <WagmiProvider config={config}>
      {/* QueryClientProvider supplies TanStack Query async state & caching */}
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    </WagmiProvider>
  </StrictMode>,
);
