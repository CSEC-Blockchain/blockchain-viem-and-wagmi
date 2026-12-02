# Task 04 — Network Status Color Indicator

**Level:** Level 1 · Beginner  
**Goal:** Highlight the Active Network card in `WalletInfo.tsx` in green when connected to Sepolia and amber when connected to any other network.

## Files to Inspect & Edit

- `src/components/WalletInfo.tsx`
- `src/contracts/contractConfig.ts`

## Hints

- Import `TARGET_CHAIN` from `../contracts/contractConfig`.
- Compute `const isTargetNetwork = chainId === TARGET_CHAIN.id`.
- Apply conditional Tailwind classes (such as `border-emerald-500/30` vs `border-amber-500/40` and a status dot) to the Active Network card.

## Acceptance Criteria

- [ ] Active Network shows a green status indicator when MetaMask is on Sepolia (`11155111`).
- [ ] Switching MetaMask to another network turns the indicator amber immediately.
- [ ] `npm run typecheck` passes with zero errors.
