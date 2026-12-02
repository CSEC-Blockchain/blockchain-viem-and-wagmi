# Student Practice Tasks (`tasks/`)

> **CSEC ASTU Hands-On Lab:** *Connecting Web Applications to Blockchain Using Wagmi and Viem*

Work through these numbered practice tasks during and after the workshop to explore the codebase, experiment safely on **Ethereum Sepolia**, and build new Web3 features.

---

## Setup Before Starting

1. Ensure the app runs locally (`npm run dev`) and `VITE_DONATION_CONTRACT_ADDRESS` is configured in `.env` (see [../README.md](../README.md)).
2. Create your own practice branch:

```bash
git checkout -b practice/my-experiments
```

3. Run TypeScript checks after completing each task:

```bash
npm run typecheck
```

---

## Task Index

| # | Task | Level | Core Concepts / Hooks | File |
|---|---|---|---|---|
| 01 | Guided Code & Blockchain Exploration | Warm-Up | `createConfig`, `useReadContract`, tx hash vs. receipt | [01-warmup-exploration.md](./01-warmup-exploration.md) |
| 02 | Full Address Toggle | Level 1 · Beginner | `useConnection`, React state, `shortenAddress` | [02-full-address-toggle.md](./02-full-address-toggle.md) |
| 03 | ETH Balance Decimal Precision Selector | Level 1 · Beginner | `useBalance`, Viem `formatEther` | [03-balance-precision-selector.md](./03-balance-precision-selector.md) |
| 04 | Network Status Color Indicator | Level 1 · Beginner | `chainId`, `TARGET_CHAIN`, conditional styling | [04-network-badge-indicator.md](./04-network-badge-indicator.md) |
| 05 | Disconnect Feedback Banner | Level 1 · Beginner | `useDisconnect`, mutation callbacks | [05-disconnect-feedback.md](./05-disconnect-feedback.md) |
| 06 | Balance-Aware Donation Validation | Level 2 · Intermediate | `BigInt`, `parseEther`, `useBalance` | [06-balance-aware-validation.md](./06-balance-aware-validation.md) |
| 07 | Simulate Contract Calls Before Sending | Level 2 · Intermediate | `useSimulateContract`, error handling | [07-simulate-before-sending.md](./07-simulate-before-sending.md) |
| 08 | Owner Withdraw Panel | Level 2 · Intermediate | `useReadContract` (`owner`), `useWriteContract` (`withdraw`) | [08-owner-withdraw-panel.md](./08-owner-withdraw-panel.md) |
| 09 | Session Transaction History List | Level 2 · Intermediate | `useWaitForTransactionReceipt`, `localStorage` | [09-session-tx-history.md](./09-session-tx-history.md) |
| 10 | Live Donation History from Contract Events | Level 3 · Advanced | `usePublicClient`, `getContractEvents`, `useWatchContractEvent` | [10-live-donation-events.md](./10-live-donation-events.md) |
| 11 | Top Donors Leaderboard | Level 3 · Advanced | Event aggregation, `BigInt` sorting | [11-donor-leaderboard.md](./11-donor-leaderboard.md) |
| 12 | Campaign Funding Goal & Progress Bar | Level 3 · Advanced | `BigInt` percentage math, reactive UI | [12-funding-goal-progress.md](./12-funding-goal-progress.md) |
| 13 | Upgrade `Donation.sol` with Donor Messages | Level 3 · Advanced | Solidity, ABI updates, Remix redeployment | [13-donor-messages-upgrade.md](./13-donor-messages-upgrade.md) |
