# Task 06 — Balance-Aware Donation Validation

**Level:** Level 2 · Intermediate  
**Goal:** Enforce a minimum donation of `0.0001 ETH` and warn users before opening MetaMask if their entered donation exceeds their Sepolia ETH balance.

## Files to Inspect & Edit

- `src/utils/formatters.ts`
- `src/hooks/useDonate.ts`
- `src/components/DonationForm.tsx`

## Hints

- In `src/utils/formatters.ts`, look at `validateDonationAmount(rawValue)`. Add a `MIN_DONATION_WEI = parseEther('0.0001')` check using `BigInt` comparison (`parsedWei < MIN_DONATION_WEI`).
- In `src/hooks/useDonate.ts` (or `DonationForm.tsx`), read the user's balance via `useBalance({ address, chainId: TARGET_CHAIN.id })`.
- Compare `parsedWei > balanceQuery.data.value` using `bigint`—remember that even if `parsedWei === balance`, the user still needs extra ETH for gas fees!

## Acceptance Criteria

- [ ] Entering less than `0.0001` ETH shows a clear validation message without opening MetaMask.
- [ ] Entering an amount greater than the connected wallet's Sepolia ETH balance blocks or warns clearly before submission.
- [ ] All ETH comparisons use `bigint` (`parseEther`) with no floating-point arithmetic.
- [ ] `npm run typecheck` passes with zero errors.
