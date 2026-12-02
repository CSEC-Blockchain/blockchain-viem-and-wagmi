import { LogOut, Wallet } from 'lucide-react';
import { useConnect, useConnection, useConnectors, useDisconnect } from 'wagmi';
import { getFriendlyWeb3Error } from '../utils/formatters';

/**
 * Handles wallet connection and disconnection using Wagmi v3 hooks:
 * - `useConnectors()`: lists configured connectors (e.g., MetaMask / injected)
 * - `useConnect()`: triggers the wallet connection request (`mutate`)
 * - `useConnection()`: reads current connection status (`useAccount` in Wagmi v2)
 * - `useDisconnect()`: disconnects the active wallet session
 */
export function ConnectWallet() {
  const { isConnected, connector: activeConnector } = useConnection();
  const connectors = useConnectors();
  const connectMutation = useConnect();
  const disconnectMutation = useDisconnect();

  if (isConnected) {
    return (
      <div className="flex flex-wrap items-center gap-3">
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-300">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          Connected via {activeConnector?.name ?? 'Browser Wallet'}
        </span>

        <button
          type="button"
          onClick={() => disconnectMutation.mutate()}
          disabled={disconnectMutation.isPending}
          className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-700 bg-slate-800/80 px-3.5 py-2 text-sm font-medium text-slate-200 transition hover:border-slate-600 hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <LogOut className="h-4 w-4 text-slate-400" />
          {disconnectMutation.isPending ? 'Disconnecting...' : 'Disconnect'}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        {connectors.map((connector) => (
          <button
            key={connector.uid}
            type="button"
            onClick={() => connectMutation.mutate({ connector })}
            disabled={connectMutation.isPending}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-sky-500 px-4 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/20 transition hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Wallet className="h-4 w-4" />
            {connectMutation.isPending
              ? 'Waiting for MetaMask...'
              : `Connect ${connector.name === 'Injected' ? 'MetaMask' : connector.name}`}
          </button>
        ))}
      </div>

      {connectMutation.isError && (
        <p className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-300">
          {getFriendlyWeb3Error(connectMutation.error)}
        </p>
      )}
    </div>
  );
}
