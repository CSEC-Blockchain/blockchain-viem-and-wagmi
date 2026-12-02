import { useState, type FormEvent } from 'react';
import { Info, Send } from 'lucide-react';
import { useConnection } from 'wagmi';
import {
  TARGET_CHAIN,
  isContractConfigured,
} from '../contracts/contractConfig';
import { LogicTooltip } from './LogicTooltip';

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

  const submitTooltipExplanation = !isContractConfigured
    ? 'Disabled: set VITE_DONATION_CONTRACT_ADDRESS in .env first so Wagmi knows which contract address to call.'
    : !isConnected
      ? 'Disabled: connect MetaMask first so Wagmi has an account to sign this state-changing transaction.'
      : !isRightNetwork
        ? `Disabled: switch MetaMask to ${TARGET_CHAIN.name} (${TARGET_CHAIN.id}) before sending a transaction.`
        : 'Validates your ETH string -> converts to Wei with Viem parseEther() -> calls useWriteContract().mutate({ functionName: "donate", value }) -> opens MetaMask to sign & pay gas.';

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onDonate(amount);
  };

  return (
    <section className="rounded-2xl border border-emerald-500/20 bg-slate-900/75 p-6 shadow-lg shadow-black/20">
      <div className="flex items-center gap-2">
        <h2 className="text-base font-semibold text-slate-100">
          Send a Donation
        </h2>
        <LogicTooltip
          sources={['wagmi', 'viem']}
          badge="useWriteContract() from 'wagmi' + parseEther() from 'viem'"
          explanation="Unlike reads, contract writes modify blockchain state: Viem converts ETH to Wei, Wagmi prompts MetaMask to sign + pay gas, returns a tx hash, and waits for a block receipt."
          align="left"
        >
          <Info className="h-4 w-4 cursor-help text-emerald-400/70 hover:text-emerald-300" />
        </LogicTooltip>
      </div>
      <p className="mt-1 text-xs text-slate-400">
        Writing to <code className="font-mono text-emerald-300">donate()</code>{' '}
        converts your ETH string to Wei using Viem&apos;s{' '}
        <code className="font-mono text-emerald-300">parseEther</code> and asks
        MetaMask to sign the transaction.
      </p>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        {/* Preset quick-fill buttons */}
        <div className="flex flex-wrap gap-2">
          {PRESET_AMOUNTS.map((preset) => {
            const isSelected = amount === preset;
            return (
              <LogicTooltip
                key={preset}
                sources={['viem']}
                badge={`parseEther('${preset}') // from 'viem'`}
                explanation={`Quick-fills "${preset}" ETH. On submit, Viem's parseEther("${preset}") converts it to exact Wei (bigint) with zero floating-point math.`}
                align="left"
              >
                <button
                  type="button"
                  onClick={() => setAmount(preset)}
                  disabled={isBusy}
                  className={`cursor-pointer rounded-lg border px-3 py-1.5 font-mono text-xs font-medium transition ${isSelected
                    ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200 shadow-sm shadow-emerald-500/20'
                    : 'border-slate-700 bg-slate-800/70 text-slate-300 hover:border-emerald-500/40'
                    }`}
                >
                  {preset} ETH
                </button>
              </LogicTooltip>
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
          <LogicTooltip
            sources={['viem']}
            badge="import { parseEther } from 'viem'"
            explanation="Checks that the input is a positive decimal (up to 18 decimal places) and converts it to bigint Wei via Viem's parseEther() before MetaMask opens."
            align="left"
            className="block"
          >
            <div className="relative mt-1.5">
              <input
                id="donation-amount"
                type="text"
                inputMode="decimal"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.01"
                disabled={isBusy}
                className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 pr-14 font-mono text-sm text-slate-100 placeholder:text-slate-600 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/25 disabled:opacity-60"
              />
              <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-xs font-semibold text-emerald-400">
                ETH
              </span>
            </div>
          </LogicTooltip>
        </div>

        <LogicTooltip
          sources={['wagmi', 'viem']}
          badge="useWriteContract().mutate() from 'wagmi' + parseEther() from 'viem'"
          explanation={submitTooltipExplanation}
          className="block w-full"
        >
          <button
            type="submit"
            disabled={!canSubmit}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-emerald-500/25 transition hover:bg-emerald-400 disabled:cursor-not-allowed disabled:bg-slate-800 disabled:text-slate-500 disabled:shadow-none"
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
        </LogicTooltip>
      </form>
    </section>
  );
}
