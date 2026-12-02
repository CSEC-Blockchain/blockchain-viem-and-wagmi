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
import { LogicTooltip } from './LogicTooltip';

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
      className="rounded-2xl border border-emerald-500/25 bg-slate-900/85 p-5 shadow-lg shadow-black/20"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          {stage === 'awaiting-signature' && (
            <Clock className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
          )}
          {stage === 'confirming' && (
            <Loader2 className="mt-0.5 h-5 w-5 shrink-0 animate-spin text-emerald-400" />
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
          <LogicTooltip
            sources={['wagmi', '@tanstack/react-query']}
            badge="useWriteContract().reset() // from 'wagmi'"
            explanation="Clears the local transaction hash, receipt, and error state in useDonate so you can start cleanly."
            align="right"
          >
            <button
              type="button"
              onClick={onReset}
              className="cursor-pointer rounded-lg border border-slate-700 px-2.5 py-1 text-xs font-medium text-slate-300 transition hover:border-emerald-500/40 hover:bg-slate-800"
            >
              Dismiss
            </button>
          </LogicTooltip>
        )}
      </div>

      {/* Transaction Hash & Receipt Details */}
      {txHash && (
        <div className="mt-4 space-y-2 rounded-xl border border-slate-800 bg-slate-950/75 p-3.5 text-xs">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-slate-400">Transaction Hash:</span>
            <LogicTooltip
              sources={['wagmi', 'Browser / Explorer']}
              badge="const { data: hash } = useWriteContract() // from 'wagmi'"
              explanation="Unique 0x hash created when MetaMask broadcasts the signed tx. Note: a hash only means 'submitted'—always wait for the block receipt!"
              align="right"
            >
              <a
                href={getSepoliaExplorerUrl('tx', txHash)}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-emerald-300 transition hover:text-emerald-200"
              >
                {shortenAddress(txHash, 10)}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </LogicTooltip>
          </div>

          {receipt && (
            <LogicTooltip
              sources={['wagmi', '@tanstack/react-query']}
              badge="import { useWaitForTransactionReceipt } from 'wagmi'"
              explanation="Polls Sepolia until the tx is mined into a block. Once receipt.status === 'success', TanStack Query invalidates cached reads so stats & balance refresh automatically."
              className="block"
            >
              <div className="flex cursor-help flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 pt-2 text-slate-400">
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
            </LogicTooltip>
          )}
        </div>
      )}
    </section>
  );
}
