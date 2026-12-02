import { useState } from 'react';
import { Check, Copy, ExternalLink, Info, RefreshCw } from 'lucide-react';
import { useBalance, useConnection } from 'wagmi';
import { TARGET_CHAIN } from '../contracts/contractConfig';
import {
  formatEth,
  getSepoliaExplorerUrl,
  shortenAddress,
} from '../utils/formatters';
import { LogicTooltip } from './LogicTooltip';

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
      <section className="rounded-2xl border border-emerald-500/15 bg-slate-900/75 p-6 shadow-lg shadow-black/20">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h2 className="text-base font-semibold text-slate-100">
              Wallet Information
            </h2>
            <LogicTooltip
              sources={['wagmi', 'viem']}
              badge="useConnection() & useBalance() from 'wagmi' + formatEther() from 'viem'"
              explanation="Wagmi exposes your public address and queries your Sepolia ETH balance in Wei via RPC, then Viem's formatEther() converts that bigint to a readable ETH string."
              align="left"
            >
              <Info className="h-4 w-4 cursor-help text-emerald-400/70 hover:text-emerald-300" />
            </LogicTooltip>
          </div>
          <LogicTooltip
            sources={['wagmi']}
            badge="const { status } = useConnection() // from 'wagmi'"
            explanation="Tracks the connection lifecycle state: disconnected, connecting, reconnecting, or connected."
            align="right"
          >
            <span className="cursor-help rounded-full border border-slate-700 bg-slate-800 px-2.5 py-0.5 text-xs capitalize text-slate-400">
              {status}
            </span>
          </LogicTooltip>
        </div>
        <p className="mt-3 text-sm text-slate-400">
          Connect your MetaMask wallet to inspect your public address, active
          network, and ETH balance.
        </p>
      </section>
    );
  }

  return (
    <section className="rounded-2xl border border-emerald-500/20 bg-slate-900/75 p-6 shadow-lg shadow-black/20">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <h2 className="text-base font-semibold text-slate-100">
            Wallet Information
          </h2>
          <LogicTooltip
            sources={['wagmi', 'viem']}
            badge="useConnection() & useBalance() from 'wagmi' + formatEther() from 'viem'"
            explanation="Combines wallet session metadata from MetaMask with an RPC balance query cached by TanStack Query and formatted using Viem."
            align="left"
          >
            <Info className="h-4 w-4 cursor-help text-emerald-400/70 hover:text-emerald-300" />
          </LogicTooltip>
        </div>
        <LogicTooltip
          sources={['wagmi']}
          badge="const { status } = useConnection() // from 'wagmi'"
          explanation="Live connection state managed by Wagmi. When 'connected', address and chainId are guaranteed available."
          align="right"
        >
          <span className="cursor-help rounded-full border border-emerald-500/35 bg-emerald-500/15 px-2.5 py-0.5 text-xs font-medium capitalize text-emerald-300">
            {status}
          </span>
        </LogicTooltip>
      </div>

      <dl className="mt-4 grid gap-4 sm:grid-cols-3">
        {/* Wallet Address */}
        <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4 transition hover:border-emerald-500/30">
          <dt className="text-xs font-medium uppercase tracking-wider text-slate-400">
            Address
          </dt>
          <dd className="mt-1.5 flex items-center justify-between gap-2">
            <LogicTooltip
              sources={['wagmi']}
              badge="const { address } = useConnection() // from 'wagmi'"
              explanation="Your public Ethereum account identifier (0x...) shared by MetaMask. Safe to read and display publicly—never reveals your private key."
              align="left"
            >
              <span
                title={address}
                className="cursor-help font-mono text-sm font-medium text-slate-100"
              >
                {shortenAddress(address, 6)}
              </span>
            </LogicTooltip>
            <div className="flex items-center gap-1.5">
              <LogicTooltip
                badge="navigator.clipboard.writeText"
                explanation="Copies the full 42-character 0x wallet address to your clipboard."
                align="right"
              >
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  aria-label="Copy full address"
                  className="cursor-pointer rounded-md p-1 text-slate-400 transition hover:bg-emerald-500/10 hover:text-emerald-300"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </LogicTooltip>
              <LogicTooltip
                badge="Sepolia Block Explorer"
                explanation="Opens this public address on Sepolia Etherscan to inspect on-chain transactions and ETH balance."
                align="right"
              >
                <a
                  href={getSepoliaExplorerUrl('address', address)}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="View on Sepolia Etherscan"
                  className="inline-flex rounded-md p-1 text-slate-400 transition hover:bg-emerald-500/10 hover:text-emerald-300"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </LogicTooltip>
            </div>
          </dd>
        </div>

        {/* Network & Chain ID */}
        <LogicTooltip
          sources={['wagmi']}
          badge="const { chain, chainId } = useConnection() // from 'wagmi'"
          explanation="Reads which EVM blockchain MetaMask is currently pointing at. Our Donation contract only lives on Sepolia (Chain ID 11155111)."
          className="block"
        >
          <div className="h-full cursor-help rounded-xl border border-slate-800 bg-slate-950/70 p-4 transition hover:border-emerald-500/30">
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
        </LogicTooltip>

        {/* ETH Balance formatted via Viem */}
        <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4 transition hover:border-emerald-500/30">
          <div className="flex items-center justify-between">
            <dt className="text-xs font-medium uppercase tracking-wider text-slate-400">
              Wallet Balance
            </dt>
            <LogicTooltip
              sources={['wagmi', '@tanstack/react-query']}
              badge="useBalance().refetch() // from 'wagmi'"
              explanation="Manually invalidates and re-runs the TanStack Query balance fetch against the Sepolia RPC endpoint."
              align="right"
            >
              <button
                type="button"
                onClick={() => void balanceQuery.refetch()}
                disabled={balanceQuery.isFetching}
                aria-label="Refresh balance"
                className="cursor-pointer rounded-md p-1 text-slate-400 transition hover:bg-emerald-500/10 hover:text-emerald-300 disabled:opacity-50"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${balanceQuery.isFetching ? 'animate-spin text-emerald-400' : ''}`}
                />
              </button>
            </LogicTooltip>
          </div>
          <LogicTooltip
            sources={['wagmi', 'viem']}
            badge="useBalance() from 'wagmi' + formatEther() from 'viem'"
            explanation="Fetches your balance in Wei (bigint: 1 ETH = 10¹⁸ Wei) via Wagmi's useBalance, then formats it into a clean ETH string using Viem's formatEther."
            align="right"
            className="block"
          >
            <dd className="mt-1.5 cursor-help text-sm font-semibold text-emerald-300">
              {balanceQuery.isPending
                ? 'Loading...'
                : balanceQuery.isError
                  ? 'Unavailable'
                  : `${formatEth(balanceQuery.data?.value, 5)} ${balanceQuery.data?.symbol ?? 'ETH'}`}
            </dd>
          </LogicTooltip>
        </div>
      </dl>
    </section>
  );
}
