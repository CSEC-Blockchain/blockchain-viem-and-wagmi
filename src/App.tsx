import { useCallback } from 'react';
import { Blocks } from 'lucide-react';
import { ConnectWallet } from './components/ConnectWallet';
import { DonationForm } from './components/DonationForm';
import { DonationStats } from './components/DonationStats';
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
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:py-12">
        {/* Header */}
        <header className="flex flex-col justify-between gap-4 border-b border-slate-800 pb-6 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400 ring-1 ring-sky-500/30">
              <Blocks className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-sky-400">
                CSEC ASTU · Web3 Workshop
              </p>
              <h1 className="text-xl font-bold tracking-tight text-slate-50 sm:text-2xl">
                Sepolia Donation DApp
              </h1>
              <p className="text-xs text-slate-400">
                Built with React, TypeScript, Wagmi v3, Viem &amp; TanStack Query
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
        <footer className="mt-10 border-t border-slate-800/80 pt-5 text-center text-xs text-slate-500">
          Connecting Web Applications to Blockchain Using Wagmi and Viem ·
          Always verify transactions on{' '}
          <a
            href="https://sepolia.etherscan.io"
            target="_blank"
            rel="noreferrer"
            className="text-sky-400 hover:underline"
          >
            Sepolia Etherscan
          </a>
        </footer>
      </div>
    </div>
  );
}

export default App;
