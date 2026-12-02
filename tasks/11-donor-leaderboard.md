# Task 11 — Top Donors Leaderboard

**Level:** Level 3 · Advanced  
**Goal:** Aggregate `DonationReceived` contract events by donor address to display a ranked **Top Donors Leaderboard**.

## Files to Inspect & Edit

- `src/hooks/useDonationHistory.ts` *(from Task 10)*
- `src/components/Leaderboard.tsx` *(new file)*
- `src/App.tsx`

## Hints

- Iterate over fetched `DonationReceived` events and accumulate totals in a `Map<Address, { totalWei: bigint; count: number }>`.
- Use `BigInt` addition (`prev.totalWei + amount`) to preserve exact Wei precision.
- Sort entries descending using `bigint` comparison:
  `b.totalWei > a.totalWei ? 1 : b.totalWei < a.totalWei ? -1 : 0`.
- Highlight the currently connected user's address (`useConnection().address`) if they appear in the leaderboard!

## Acceptance Criteria

- [ ] Multiple donations from the same address are summed into a single leaderboard entry.
- [ ] Leaderboard is sorted from highest ETH donated to lowest.
- [ ] Displays rank (`#1`, `#2`, ...), shortened address, donation count, and total ETH formatted via Viem.
- [ ] `npm run typecheck` passes with zero errors.
