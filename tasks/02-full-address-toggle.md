# Task 02 — Full Address Toggle

**Level:** Level 1 · Beginner  
**Goal:** Allow users to toggle between the shortened wallet address (`0x1234...abcd`) and the full 42-character Ethereum address in the Wallet Information card.

## Files to Inspect & Edit

- `src/components/WalletInfo.tsx`
- `src/utils/formatters.ts`

## Hints

- Add a boolean React state in `WalletInfo.tsx`, e.g. `showFullAddress`.
- Conditionally render `address` when `showFullAddress` is `true`, and `shortenAddress(address, 6)` when `false`.
- Make sure long addresses wrap or truncate cleanly on narrow mobile viewports (`break-all` or `text-xs`).

## Acceptance Criteria

- [ ] A visible toggle button switches between shortened and full address display.
- [ ] Copy-to-clipboard and the Sepolia Etherscan link continue to work as expected.
- [ ] `npm run typecheck` passes with zero errors.
