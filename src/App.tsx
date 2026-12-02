import { useCallback } from 'react';
import { Blocks } from 'lucide-react';
import { ConnectWallet } from './components/ConnectWallet';
import { DonationForm } from './components/DonationForm';
import { DonationStats } from './components/DonationStats';
import { LogicTooltip } from './components/LogicTooltip';
import { NetworkSwitcher } from './components/NetworkSwitcher';
import { TransactionStatus } from './components/TransactionStatus';
import { WalletInfo } from './components/WalletInfo';
import { useDonate } from './hooks/useDonate';
import { useDonationStats } from './hooks/useDonationStats';

export function App() {
  const stats = useDonationStats();

  // Refresh contract totals once a donation receipt confirms on-chain.
  // Wallet ETH balance also refreshes automatically via TanStack Query invalidation.
  const handleDonationConfirmed = useCallback(() => {
    void stats.refetchStats();
  }, [stats]);

  const donation = useDonate(handleDonationConfirmed);

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top,_rgba(16,185,129,0.14),_transparent_55%)] bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:py-12">
        {/* Header */}
        <header className="flex flex-col justify-between gap-4 border-b border-emerald-500/20 pb-6 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <LogicTooltip
              sources={['wagmi', '@tanstack/react-query', 'viem']}
              badge="WagmiProvider + QueryClientProvider + createConfig()"
              explanation="src/main.tsx wraps React in WagmiProvider (from 'wagmi') and QueryClientProvider (from '@tanstack/react-query'). src/config/wagmi.ts uses createConfig/http (from 'wagmi') + Viem transports."
              align="left"
              position="bottom"
            >
              <div className="flex h-11 w-11 shrink-0 cursor-help items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/35 shadow-md shadow-emerald-950/50">
                <Blocks className="h-6 w-6" />
              </div>
            </LogicTooltip>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                CSEC ASTU · Web3 Workshop
              </p>
              <h1 className="text-xl font-bold tracking-tight text-slate-50 sm:text-2xl">
                Sepolia Donation DApp
              </h1>
              <p className="text-xs text-slate-400">
                Built with React, TypeScript, Wagmi v3, Viem &amp; TanStack Query ·
                Hover any control to inspect its Web3 logic
              </p>
            </div>
          </div>

          <ConnectWallet />
        </header>

        {/* Main Workspace */}
        <main className="mt-6 space-y-5">
          <NetworkSwitcher />

          <WalletInfo />

          <DonationStats
            totalDonationsWei={stats.totalDonationsWei}
            donationCount={stats.donationCount}
            isLoading={stats.isLoading}
            isFetching={stats.isFetching}
            isError={stats.isError}
            error={stats.error}
            onRefresh={stats.refetchStats}
          />

          <DonationForm onDonate={donation.donate} isBusy={donation.isBusy} />

          <TransactionStatus
            stage={donation.stage}
            txHash={donation.txHash}
            receipt={donation.receipt}
            errorMessage={donation.errorMessage}
            onReset={donation.reset}
          />
        </main>

        {/* Footer */}
        <footer className="mt-10 border-t border-emerald-500/15 pt-5 text-center text-xs text-slate-500">
          Connecting Web Applications to Blockchain Using Wagmi and Viem ·
          Always verify transactions on{' '}
          <a
            href="https://sepolia.etherscan.io"
            target="_blank"
            rel="noreferrer"
            className="text-emerald-400 hover:underline"
          >
            Sepolia Etherscan
          </a>
        </footer>
      </div>
    </div>
  );
}

export default App;
