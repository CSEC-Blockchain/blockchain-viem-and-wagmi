# Task 09 — Session Transaction History List

**Level:** Level 2 · Intermediate  
**Goal:** Keep a list of recent donation transactions submitted from this browser, showing each transaction's amount, hash, Sepolia Etherscan link, and confirmation status (`pending`, `success`, or `reverted`).

## Files to Inspect & Edit

- `src/hooks/useDonate.ts`
- `src/components/RecentTransactions.tsx` *(new file)*
- `src/App.tsx`

## Hints

- Define a TypeScript interface for a tracked item, e.g.:
  `{ hash: \`0x${string}\`; amountEth: string; createdAt: number; status: 'pending' | 'success' | 'reverted' }`.
- Append a new entry as soon as `txHash` arrives from `useWriteContract`.
- Update the matching entry's `status` when `useWaitForTransactionReceipt` resolves.
- Optional challenge: persist the list in `localStorage` keyed by `DONATION_CONTRACT_ADDRESS` so refreshing the page keeps your history.

## Acceptance Criteria

- [ ] Sending multiple donations appends each transaction to a visible history list.
- [ ] Each entry links to `https://sepolia.etherscan.io/tx/<hash>` and updates from `pending` to `success` or `reverted`.
- [ ] `npm run typecheck` passes with zero errors.
