# Task 10 — Live Donation History from Contract Events

**Level:** Level 3 · Advanced  
**Goal:** Query historical `DonationReceived(address indexed donor, uint256 amount, uint256 timestamp)` events from the Sepolia blockchain and stream new events in real time.

## Files to Inspect & Edit

- `contracts/Donation.sol`
- `src/contracts/donationAbi.ts`
- `src/hooks/useDonationHistory.ts` *(new file)*
- `src/components/DonationHistory.tsx` *(new file)*
- `src/App.tsx`

## Hints

- Use `usePublicClient({ chainId: TARGET_CHAIN.id })` to access the underlying Viem Public Client.
- Fetch recent logs using `publicClient.getContractEvents({ address: DONATION_CONTRACT_ADDRESS, abi: donationAbi, eventName: 'DonationReceived', fromBlock })`.
  - **Important RPC tip:** Many free Sepolia RPC endpoints limit `eth_getLogs` to a block window (e.g., 10,000 blocks). Fetch `const latestBlock = await publicClient.getBlockNumber()` and pass `fromBlock: latestBlock > 10_000n ? latestBlock - 10_000n : 0n` (or allow configuring a deployment block in `.env`).
- Subscribe to live donations with Wagmi's `useWatchContractEvent({ address, abi: donationAbi, eventName: 'DonationReceived', onLogs: ... })`.
- Convert Solidity `timestamp` (`bigint` seconds) into a JavaScript `Date(Number(timestamp) * 1000)` for display, and format `amount` with `formatEth`.

## Acceptance Criteria

- [ ] Displays past on-chain donations (donor address, ETH amount, timestamp) even after reloading the page.
- [ ] Newly confirmed donations from any wallet appear automatically without a manual page refresh.
- [ ] Handles empty event lists and RPC errors gracefully.
- [ ] `npm run typecheck` passes with zero errors.
