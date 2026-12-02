import { useState } from 'react';
import { Check, Copy, ExternalLink, RefreshCw } from 'lucide-react';
import { useBalance, useConnection } from 'wagmi';
import { TARGET_CHAIN } from '../contracts/contractConfig';
import {
  formatEth,
  getSepoliaExplorerUrl,
  shortenAddress,
} from '../utils/formatters';

/**
 * Displays the connected wallet's address, connection status, current network,
 * and native Sepolia ETH balance using `useConnection` + `useBalance` + Viem formatting.
 */
export function WalletInfo() {
  const { address, chain, chainId, isConnected, status } = useConnection();
  const [copied, setCopied] = useState(false);

  const balanceQuery = useBalance({
    address,
    chainId: TARGET_CHAIN.id,
    query: {
      enabled: isConnected && Boolean(address),
    },
  });

  const handleCopyAddress = async () => {
    if (!address) return;
    await navigator.clipboard.writeText(address);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  if (!isConnected || !address) {
    return (
      <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-slate-100">
            Wallet Information
          </h2>
          <span className="rounded-full border border-slate-700 bg-slate-800 px-2.5 py-0.5 text-xs capitalize text-slate-400">
            {status}
          </span>
        </div>
        <p className="mt-3 text-sm text-slate-400">
          Connect your MetaMask wallet to inspect your public address, active
          network, and ETH balance.
        </p>
      </section>
    );
  }

  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-base font-semibold text-slate-100">
          Wallet Information
        </h2>
        <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium capitalize text-emerald-300">
          {status}
        </span>
      </div>

      <dl className="mt-4 grid gap-4 sm:grid-cols-3">
        {/* Wallet Address */}
        <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
          <dt className="text-xs font-medium uppercase tracking-wider text-slate-400">
            Address
          </dt>
          <dd className="mt-1.5 flex items-center justify-between gap-2">
            <span
              title={address}
              className="font-mono text-sm font-medium text-slate-100"
            >
              {shortenAddress(address, 6)}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleCopyAddress}
                title="Copy full address"
                className="cursor-pointer rounded-md p-1 text-slate-400 transition hover:bg-slate-800 hover:text-slate-200"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
              </button>
              <a
                href={getSepoliaExplorerUrl('address', address)}
                target="_blank"
                rel="noreferrer"
                title="View on Sepolia Etherscan"
                className="rounded-md p-1 text-slate-400 transition hover:bg-slate-800 hover:text-sky-300"
              >
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </dd>
        </div>

        {/* Network & Chain ID */}
        <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
          <dt className="text-xs font-medium uppercase tracking-wider text-slate-400">
            Active Network
          </dt>
          <dd className="mt-1.5 flex flex-col">
            <span className="text-sm font-medium text-slate-100">
              {chain?.name ?? 'Unknown / Unsupported Network'}
            </span>
            <span className="font-mono text-xs text-slate-400">
              Chain ID: {chainId ?? '—'}
            </span>
          </dd>
        </div>

        {/* ETH Balance formatted via Viem */}
        <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
          <div className="flex items-center justify-between">
            <dt className="text-xs font-medium uppercase tracking-wider text-slate-400">
              Wallet Balance
            </dt>
            <button
              type="button"
              onClick={() => void balanceQuery.refetch()}
              disabled={balanceQuery.isFetching}
              title="Refresh balance"
              className="cursor-pointer rounded-md p-1 text-slate-400 transition hover:bg-slate-800 hover:text-slate-200 disabled:opacity-50"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${balanceQuery.isFetching ? 'animate-spin' : ''}`}
              />
            </button>
          </div>
          <dd className="mt-1.5 text-sm font-semibold text-sky-300">
            {balanceQuery.isPending
              ? 'Loading...'
              : balanceQuery.isError
                ? 'Unavailable'
                : `${formatEth(balanceQuery.data?.value, 5)} ${balanceQuery.data?.symbol ?? 'ETH'}`}
          </dd>
        </div>
      </dl>
    </section>
  );
}
