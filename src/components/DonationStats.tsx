import { Coins, ExternalLink, RefreshCw, Wrench } from 'lucide-react';
import {
  DONATION_CONTRACT_ADDRESS,
  RAW_CONTRACT_ADDRESS,
  hasInvalidContractAddress,
  isContractConfigured,
} from '../contracts/contractConfig';
import {
  formatEth,
  getFriendlyWeb3Error,
  getSepoliaExplorerUrl,
  shortenAddress,
} from '../utils/formatters';

interface DonationStatsProps {
  totalDonationsWei: bigint | undefined;
  donationCount: bigint | undefined;
  isLoading: boolean;
  isFetching: boolean;
  isError: boolean;
  error: unknown;
  onRefresh: () => Promise<void>;
}

/**
 * Displays live on-chain statistics read from the Donation smart contract.
 * Reading contract state happens via RPC (`useReadContract`), so it works even
 * before the user connects a wallet and costs zero gas.
 */
export function DonationStats({
  totalDonationsWei,
  donationCount,
  isLoading,
  isFetching,
  isError,
  error,
  onRefresh,
}: DonationStatsProps) {
  if (!isContractConfigured || !DONATION_CONTRACT_ADDRESS) {
    return (
      <section className="rounded-2xl border border-amber-500/35 bg-amber-500/10 p-6">
        <div className="flex items-start gap-3">
          <Wrench className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
          <div className="space-y-2 text-sm">
            <h2 className="font-semibold text-amber-200">
              Smart Contract Address Not Configured
            </h2>
            {hasInvalidContractAddress ? (
              <p className="text-amber-100/85">
                <code className="font-mono text-xs">{RAW_CONTRACT_ADDRESS}</code>{' '}
                is not a valid Ethereum address. Update{' '}
                <code className="font-mono text-xs">
                  VITE_DONATION_CONTRACT_ADDRESS
                </code>{' '}
                in your <code className="font-mono text-xs">.env</code> file.
              </p>
            ) : (
              <p className="text-amber-100/85">
                Deploy <code className="font-mono text-xs">contracts/Donation.sol</code>{' '}
                to Sepolia using Remix, copy <code className="font-mono text-xs">.env.example</code>{' '}
                to <code className="font-mono text-xs">.env</code>, and set{' '}
                <code className="font-mono text-xs">
                  VITE_DONATION_CONTRACT_ADDRESS
                </code>
                .
              </p>
            )}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400">
            <Coins className="h-5 w-5" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-slate-100">
              Contract Donation Stats
            </h2>
            <a
              href={getSepoliaExplorerUrl('address', DONATION_CONTRACT_ADDRESS)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-mono text-xs text-slate-400 transition hover:text-sky-300"
            >
              Contract: {shortenAddress(DONATION_CONTRACT_ADDRESS, 6)}
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>

        <button
          type="button"
          onClick={() => void onRefresh()}
          disabled={isFetching}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/80 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-slate-600 hover:bg-slate-800 disabled:opacity-50"
        >
          <RefreshCw
            className={`h-3.5 w-3.5 ${isFetching ? 'animate-spin' : ''}`}
          />
          {isFetching ? 'Refreshing...' : 'Refresh'}
        </button>
      </div>

      {isError ? (
        <p className="mt-4 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-300">
          Failed to read contract data: {getFriendlyWeb3Error(error)}
        </p>
      ) : (
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
            <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
              Total Donated (On-Chain)
            </p>
            <p className="mt-2 text-2xl font-bold tracking-tight text-sky-300">
              {isLoading ? 'Loading...' : `${formatEth(totalDonationsWei, 6)} ETH`}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Read via <code className="font-mono">useReadContract</code> (no gas)
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
            <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
              Donations Received
            </p>
            <p className="mt-2 text-2xl font-bold tracking-tight text-slate-100">
              {isLoading ? 'Loading...' : (donationCount?.toString() ?? '0')}
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Total confirmed <code className="font-mono">donate()</code> calls
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
