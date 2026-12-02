import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Loader2,
  XCircle,
} from 'lucide-react';
import type { TransactionReceipt } from 'viem';
import type { DonationStage } from '../hooks/useDonate';
import { getSepoliaExplorerUrl, shortenAddress } from '../utils/formatters';

interface TransactionStatusProps {
  stage: DonationStage;
  txHash?: `0x${string}`;
  receipt?: TransactionReceipt;
  errorMessage: string | null;
  onReset: () => void;
}

/**
 * Visualizes the full Ethereum transaction lifecycle:
 * awaiting signature -> transaction hash received -> waiting for receipt ->
 * confirmed (success) OR failed/reverted.
 */
export function TransactionStatus({
  stage,
  txHash,
  receipt,
  errorMessage,
  onReset,
}: TransactionStatusProps) {
  if (stage === 'idle') {
    return null;
  }

  return (
    <section
      aria-live="polite"
      className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          {stage === 'awaiting-signature' && (
            <Clock className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
          )}
          {stage === 'confirming' && (
            <Loader2 className="mt-0.5 h-5 w-5 shrink-0 animate-spin text-sky-400" />
          )}
          {stage === 'confirmed' && (
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
          )}
          {stage === 'failed' && (
            <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
          )}

          <div className="space-y-1">
            <h3 className="text-sm font-semibold text-slate-100">
              {stage === 'awaiting-signature' &&
                'Step 1/3: Waiting for MetaMask Approval'}
              {stage === 'confirming' &&
                'Step 2/3: Transaction Submitted — Confirming On-Chain'}
              {stage === 'confirmed' &&
                'Step 3/3: Donation Confirmed on Sepolia!'}
              {stage === 'failed' && 'Transaction Did Not Succeed'}
            </h3>

            <p className="text-xs text-slate-400">
              {stage === 'awaiting-signature' &&
                'Review the amount and estimated gas fee in MetaMask, then confirm.'}
              {stage === 'confirming' &&
                'We received a transaction hash, but we are waiting for a block receipt to verify execution succeeded.'}
              {stage === 'confirmed' &&
                'Receipt status is "success". On-chain donation totals and your wallet balance have been refreshed.'}
              {stage === 'failed' && errorMessage}
            </p>
          </div>
        </div>

        {(stage === 'confirmed' || stage === 'failed') && (
          <button
            type="button"
            onClick={onReset}
            className="cursor-pointer rounded-lg border border-slate-700 px-2.5 py-1 text-xs font-medium text-slate-300 transition hover:bg-slate-800"
          >
            Dismiss
          </button>
        )}
      </div>

      {/* Transaction Hash & Receipt Details */}
      {txHash && (
        <div className="mt-4 space-y-2 rounded-xl border border-slate-800 bg-slate-950/70 p-3.5 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-slate-400">Transaction Hash:</span>
            <a
              href={getSepoliaExplorerUrl('tx', txHash)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-sky-300 transition hover:text-sky-200"
            >
              {shortenAddress(txHash, 10)}
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          {receipt && (
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 pt-2 text-slate-400">
              <span>
                Block:{' '}
                <strong className="font-mono text-slate-200">
                  #{receipt.blockNumber.toString()}
                </strong>
              </span>
              <span>
                Gas Used:{' '}
                <strong className="font-mono text-slate-200">
                  {receipt.gasUsed.toString()}
                </strong>
              </span>
              <span>
                Receipt Status:{' '}
                <strong
                  className={
                    receipt.status === 'success'
                      ? 'text-emerald-400'
                      : 'text-rose-400'
                  }
                >
                  {receipt.status}
                </strong>
              </span>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
