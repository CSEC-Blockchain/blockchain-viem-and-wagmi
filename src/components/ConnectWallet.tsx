import { LogOut, Wallet } from 'lucide-react';
import { useConnect, useConnection, useConnectors, useDisconnect } from 'wagmi';
import { getFriendlyWeb3Error } from '../utils/formatters';
import { LogicTooltip } from './LogicTooltip';

/**
 * Handles wallet connection and disconnection using Wagmi v3 hooks:
 * - `useConnectors()`: lists configured + EIP-6963 discovered wallets
 * - `useConnect()`: triggers the wallet connection request (`mutate`)
 * - `useConnection()`: reads current connection status (`useAccount` in Wagmi v2)
 * - `useDisconnect()`: disconnects the active wallet session
 */
export function ConnectWallet() {
  const { isConnected, connector: activeConnector } = useConnection();
  const connectors = useConnectors();
  const connectMutation = useConnect();
  const disconnectMutation = useDisconnect();

  // Wagmi discovers EIP-6963 wallets (e.g. MetaMask with id `io.metamask`)
  // alongside the generic `injected()` fallback. Hide the generic fallback
  // whenever a named browser wallet is already detected to avoid duplicate buttons.
  const specificConnectors = connectors.filter((c) => c.id !== 'injected');
  const displayConnectors =
    specificConnectors.length > 0 ? specificConnectors : connectors;

  if (isConnected) {
    return (
      <div className="flex flex-wrap items-center gap-3">
        <LogicTooltip
          sources={['wagmi']}
          badge="import { useConnection } from 'wagmi'"
          explanation="Reads live reactive wallet state (address, chainId, connector, status) from Wagmi's store. Replaced useAccount() in Wagmi v3."
          position="bottom"
          align="right"
        >
          <span className="inline-flex cursor-help items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/15 px-3 py-1.5 text-xs font-medium text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
            Connected via {activeConnector?.name ?? 'Browser Wallet'}
          </span>
        </LogicTooltip>

        <LogicTooltip
          sources={['wagmi', '@tanstack/react-query']}
          badge="import { useDisconnect } from 'wagmi'"
          explanation="Calls disconnect.mutate() to clear the DApp's active wallet session in Wagmi without touching your MetaMask extension or spending gas."
          position="bottom"
          align="right"
        >
          <button
            type="button"
            onClick={() => disconnectMutation.mutate()}
            disabled={disconnectMutation.isPending}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-emerald-500/25 bg-slate-900/90 px-3.5 py-2 text-sm font-medium text-slate-200 transition hover:border-emerald-400/50 hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <LogOut className="h-4 w-4 text-emerald-400" />
            {disconnectMutation.isPending ? 'Disconnecting...' : 'Disconnect'}
          </button>
        </LogicTooltip>
      </div>
    );
  }

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center gap-2">
        {displayConnectors.map((connector) => {
          const label =
            connector.name === 'Injected' ? 'MetaMask' : connector.name;

          return (
            <LogicTooltip
              key={connector.uid}
              sources={['wagmi']}
              badge="import { useConnectors, useConnect } from 'wagmi'"
              explanation="Discovers EIP-6963 browser wallets and calls connect.mutate({ connector }), prompting MetaMask to share your public 0x address (no private key exposed, no gas)."
              position="bottom"
              align="right"
            >
              <button
                type="button"
                onClick={() => connectMutation.mutate({ connector })}
                disabled={connectMutation.isPending}
                className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/25 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Wallet className="h-4 w-4" />
                {connectMutation.isPending
                  ? `Waiting for ${label}...`
                  : `Connect ${label}`}
              </button>
            </LogicTooltip>
          );
        })}
      </div>

      {connectMutation.isError && (
        <p className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-300">
          {getFriendlyWeb3Error(connectMutation.error)}
        </p>
      )}
    </div>
  );
}
