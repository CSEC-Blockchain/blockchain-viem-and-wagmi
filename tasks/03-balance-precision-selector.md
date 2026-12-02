# Task 03 — ETH Balance Decimal Precision Selector

**Level:** Level 1 · Beginner  
**Goal:** Let users choose how many decimal places (`2`, `4`, or `6`) to display for their Sepolia ETH balance.

## Files to Inspect & Edit

- `src/components/WalletInfo.tsx`
- `src/utils/formatters.ts`

## Hints

- Inspect `formatEth(wei, maxDecimals)` in `src/utils/formatters.ts`. Notice it already accepts a `maxDecimals` parameter and uses Viem's `formatEther` without floating-point math.
- Add state for `decimals` (`2 | 4 | 6`, defaulting to `4`) and render small selector buttons inside the Wallet Balance card.

## Acceptance Criteria

- [ ] Clicking `2`, `4`, or `6` updates the displayed ETH balance immediately without triggering a new RPC call.
- [ ] No `Number(...)` or `.toFixed(...)` floating-point conversion is introduced.
- [ ] `npm run typecheck` passes with zero errors.
