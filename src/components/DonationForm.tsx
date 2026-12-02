import { useState, type FormEvent } from 'react';
import { Send } from 'lucide-react';
import { useConnection } from 'wagmi';
import {
  TARGET_CHAIN,
  isContractConfigured,
} from '../contracts/contractConfig';

const PRESET_AMOUNTS = ['0.001', '0.005', '0.01', '0.05'] as const;

interface DonationFormProps {
  onDonate: (amountEth: string) => void;
  isBusy: boolean;
}

/**
 * Collects a donation amount in ETH and triggers the `donate()` contract write.
 */
export function DonationForm({ onDonate, isBusy }: DonationFormProps) {
  const { isConnected, chainId } = useConnection();
  const [amount, setAmount] = useState('0.001');

  const isRightNetwork = isConnected && chainId === TARGET_CHAIN.id;
  const canSubmit = isContractConfigured && isRightNetwork && !isBusy;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onDonate(amount);
  };

  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
      <h2 className="text-base font-semibold text-slate-100">
        Send a Donation
      </h2>
      <p className="mt-1 text-xs text-slate-400">
        Writing to <code className="font-mono text-slate-300">donate()</code>{' '}
        converts your ETH string to Wei using Viem&apos;s{' '}
        <code className="font-mono text-slate-300">parseEther</code> and asks
        MetaMask to sign the transaction.
      </p>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        {/* Preset quick-fill buttons */}
        <div className="flex flex-wrap gap-2">
          {PRESET_AMOUNTS.map((preset) => {
            const isSelected = amount === preset;
            return (
              <button
                key={preset}
                type="button"
                onClick={() => setAmount(preset)}
                disabled={isBusy}
                className={`cursor-pointer rounded-lg border px-3 py-1.5 font-mono text-xs font-medium transition ${
                  isSelected
                    ? 'border-sky-400 bg-sky-500/20 text-sky-200'
                    : 'border-slate-700 bg-slate-800/70 text-slate-300 hover:border-slate-600'
                }`}
              >
                {preset} ETH
              </button>
            );
          })}
        </div>

        {/* Custom ETH amount input */}
        <div>
          <label
            htmlFor="donation-amount"
            className="block text-xs font-medium text-slate-300"
          >
            Donation Amount (Sepolia ETH)
          </label>
          <div className="relative mt-1.5">
            <input
              id="donation-amount"
              type="text"
              inputMode="decimal"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.01"
              disabled={isBusy}
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 pr-14 font-mono text-sm text-slate-100 placeholder:text-slate-600 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/25 disabled:opacity-60"
            />
            <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-xs font-semibold text-slate-400">
              ETH
            </span>
          </div>
        </div>

        <button
          type="submit"
          disabled={!canSubmit}
          className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-sky-500 px-4 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-sky-500/20 transition hover:bg-sky-400 disabled:cursor-not-allowed disabled:bg-slate-800 disabled:text-slate-500 disabled:shadow-none"
        >
          <Send className="h-4 w-4" />
          {!isContractConfigured
            ? 'Configure Contract Address First'
            : !isConnected
              ? 'Connect Wallet to Donate'
              : !isRightNetwork
                ? `Switch to ${TARGET_CHAIN.name} to Donate`
                : isBusy
                  ? 'Transaction in Progress...'
                  : `Donate ${amount || '0'} ETH`}
        </button>
      </form>
    </section>
  );
}
