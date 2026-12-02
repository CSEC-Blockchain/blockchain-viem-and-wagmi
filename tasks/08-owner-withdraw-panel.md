# Task 08 — Owner Withdraw Panel (`owner()` + `withdraw()`)

**Level:** Level 2 · Intermediate  
**Goal:** Build an `OwnerControls.tsx` component that only appears when the connected wallet is the contract deployer (`owner`), allowing them to withdraw Sepolia test ETH from the contract.

## Files to Inspect & Edit

- `contracts/Donation.sol` (already implements `owner` and `withdraw()`)
- `src/contracts/donationAbi.ts` (already includes `owner` and `withdraw` in the ABI)
- `src/components/OwnerControls.tsx` *(new file)*
- `src/App.tsx`

## Hints

- Use `useReadContract` to fetch `owner` from `DONATION_CONTRACT_ADDRESS`.
- Compare the connected `address` (`useConnection()`) against `ownerAddress` **case-insensitively** (e.g., `address?.toLowerCase() === ownerAddress?.toLowerCase()`, or normalize both with Viem's `getAddress()`).
- Use `useWriteContract` + `useWaitForTransactionReceipt` to call `withdraw()`, and refresh `useBalance` / `useDonationStats` once confirmed.

## Acceptance Criteria

- [ ] Non-owner wallets do **not** see the Owner Controls panel.
- [ ] The contract owner sees a **Withdraw Funds** button and can withdraw test ETH on Sepolia.
- [ ] Transaction hash and confirmation receipt are handled cleanly, including error states when the contract balance is `0`.
- [ ] `npm run typecheck` passes with zero errors.
