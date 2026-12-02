# Task 01 — Guided Code & Blockchain Exploration (Warm-Up)

**Level:** Warm-Up (10–15 mins)  
**Goal:** Understand how the starter DApp connects React, Wagmi, Viem, TanStack Query, MetaMask, and Sepolia before writing new code.

## Files to Inspect

- `src/config/wagmi.ts`
- `src/main.tsx`
- `src/hooks/useDonationStats.ts`
- `src/hooks/useDonate.ts`
- `src/components/TransactionStatus.tsx`

## Experiments to Run

- [ ] **Trace the Wagmi Setup:** Open `src/config/wagmi.ts` and `src/main.tsx`. Identify where `chains`, `connectors`, `transports`, `WagmiProvider`, and `QueryClientProvider` are configured.
- [ ] **Read Without Connecting a Wallet:** Disconnect MetaMask (or open a fresh Incognito tab) and reload the app. Observe that `Contract Donation Stats` still loads `totalDonations` and `donationCount`. Explain to a teammate *why* reading `view` functions works without MetaMask or gas.
- [ ] **Observe the Full Transaction Lifecycle:** Send a `0.001 ETH` test donation on Sepolia. Watch `TransactionStatus.tsx` move through:
  1. Waiting for MetaMask approval
  2. Transaction submitted (transaction hash received)
  3. Confirmed on-chain (`receipt.status === 'success'`)
  Click the transaction hash link to inspect the block number, gas used, and logs on **Sepolia Etherscan**.
- [ ] **Trigger Controlled Error States:**
  1. Switch MetaMask to Ethereum Mainnet and observe `NetworkSwitcher.tsx`.
  2. Start a donation and click **Reject** in MetaMask—confirm no funds leave your wallet and the UI shows a clean, recoverable message.

## Reflection Question

Why is receiving a `txHash` from `useWriteContract` **not** enough to tell the user *"Donation succeeded"*?
