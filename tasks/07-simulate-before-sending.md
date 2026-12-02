# Task 07 — Simulate Contract Calls Before Broadcasting

**Level:** Level 2 · Intermediate  
**Goal:** Use Wagmi's `useSimulateContract` (or Viem's `simulateContract`) to dry-run `donate()` before sending a live transaction to MetaMask.

## Files to Inspect & Edit

- `src/hooks/useDonate.ts`
- `src/components/DonationForm.tsx`

## Hints

- Review the [Wagmi `useSimulateContract` documentation](https://wagmi.sh/react/api/hooks/useSimulateContract).
- Pass the candidate donation parameters (`address`, `abi`, `functionName: 'donate'`, `value`, `chainId: TARGET_CHAIN.id`) and enable the query only when `isContractConfigured && isConnected && chainId === TARGET_CHAIN.id && validation.isValid`.
- If simulation returns `simulateQuery.error`, display a pre-flight warning formatted with `getFriendlyWeb3Error(simulateQuery.error)` before the user clicks **Donate**.
- Notice how `simulateQuery.data?.request` can also be passed into `writeMutation.mutate(simulateQuery.data.request)`.

## Acceptance Criteria

- [ ] Valid amounts pass simulation cleanly before MetaMask opens.
- [ ] Simulated reverts or insufficient-balance errors surface in the UI before requesting a wallet signature.
- [ ] `npm run typecheck` passes with zero errors.
