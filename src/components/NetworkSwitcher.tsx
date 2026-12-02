import { AlertTriangle, ArrowRightLeft, CheckCircle2 } from 'lucide-react';
import { useChains, useConnection, useSwitchChain } from 'wagmi';
import { TARGET_CHAIN } from '../contracts/contractConfig';
import { getFriendlyWeb3Error } from '../utils/formatters';
import { LogicTooltip } from './LogicTooltip';

/**
 * Checks whether the connected wallet is on Ethereum Sepolia and provides
 * one-click network switching via `useSwitchChain`.
 */
export function NetworkSwitcher() {
  const { isConnected, chain, chainId } = useConnection();
  const chains = useChains();
  const switchChainMutation = useSwitchChain();

  if (!isConnected) {
    return null;
  }

  const isTargetChain = chainId === TARGET_CHAIN.id;
  const isTargetConfigured = chains.some((c) => c.id === TARGET_CHAIN.id);

  if (isTargetChain) {
    return (
      <LogicTooltip
        sources={['wagmi']}
        badge="useConnection().chainId === sepolia.id (from 'wagmi/chains')"
        explanation="Compares your MetaMask network ID from useConnection() against sepolia.id (11155111) configured in src/config/wagmi.ts."
        align="left"
        className="block"
      >
        <div className="flex cursor-help items-center justify-between gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
            <span>
              Ready on <strong>{TARGET_CHAIN.name}</strong> (Chain ID{' '}
              <code className="font-mono text-xs">{TARGET_CHAIN.id}</code>)
            </span>
          </div>
        </div>
      </LogicTooltip>
    );
  }

  return (
    <div className="space-y-3 rounded-xl border border-amber-500/35 bg-amber-500/10 p-4">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="flex items-start gap-2.5 text-sm text-amber-200">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
          <div>
            <p className="font-semibold">Wrong Network Detected</p>
            <p className="text-xs text-amber-200/80">
              You are connected to{' '}
              <strong>{chain?.name ?? `Chain ID ${chainId}`}</strong>. Switch to{' '}
              <strong>{TARGET_CHAIN.name}</strong> to interact with the Donation
              contract.
            </p>
          </div>
        </div>

        <LogicTooltip
          sources={['wagmi', 'viem']}
          badge="import { useSwitchChain } from 'wagmi'"
          explanation="Calls switchChain.mutate({ chainId: 11155111 }) to ask MetaMask to switch to Sepolia. Viem's BaseError helps parse rejection or unsupported-chain errors."
          align="right"
        >
          <button
            type="button"
            disabled={!isTargetConfigured || switchChainMutation.isPending}
            onClick={() =>
              switchChainMutation.mutate({ chainId: TARGET_CHAIN.id })
            }
            className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg bg-amber-400 px-3.5 py-2 text-xs font-semibold text-slate-950 transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <ArrowRightLeft className="h-3.5 w-3.5" />
            {switchChainMutation.isPending
              ? 'Switching...'
              : `Switch to ${TARGET_CHAIN.name}`}
          </button>
        </LogicTooltip>
      </div>

      {switchChainMutation.isError && (
        <p className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-200">
          {getFriendlyWeb3Error(switchChainMutation.error)}
        </p>
      )}
    </div>
  );
}
