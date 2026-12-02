# Task 13 — Upgrade `Donation.sol` with Donor Messages (+ Bonus Ideas)

**Level:** Level 3 · Advanced  
**Goal:** Extend the smart contract, ABI, and React UI so donors can attach an optional message with each ETH donation.

## Files to Inspect & Edit

- `contracts/Donation.sol`
- `src/contracts/donationAbi.ts`
- `src/components/DonationForm.tsx`
- `src/hooks/useDonate.ts`
- `.env`

## Step-by-Step Guide

1. **Update the Solidity Contract (`contracts/Donation.sol`):**
   - Update `DonationReceived` to include `string message`:
     `event DonationReceived(address indexed donor, uint256 amount, uint256 timestamp, string message);`
   - Update `donate(string calldata message) public payable` and pass `message` into `emit DonationReceived(...)`.
   - Keep `receive() external payable` calling `donate("")` (if `donate` is `public payable`).
2. **Redeploy to Sepolia via Remix:**
   - Compile and deploy the updated contract to Sepolia using **Injected Provider - MetaMask**.
   - Paste the new contract address into `.env` (`VITE_DONATION_CONTRACT_ADDRESS=0x...`) and restart `npm run dev`.
3. **Update the Typed ABI (`src/contracts/donationAbi.ts`):**
   - Add `{ name: 'message', type: 'string', internalType: 'string' }` to `donate`'s `inputs` and `DonationReceived`'s `inputs`.
4. **Update the Hook & Form:**
   - Add a message `<input>` (e.g., max 120 characters) in `DonationForm.tsx`.
   - Pass `args: [message.trim()]` inside `writeMutation.mutate(...)` in `src/hooks/useDonate.ts`.

## Acceptance Criteria

- [ ] TypeScript infers `args: [string]` automatically from the updated `as const` ABI.
- [ ] Donating with a note emits the message in the `DonationReceived` event on Sepolia Etherscan.
- [ ] Empty messages still work cleanly.
- [ ] `npm run typecheck` passes with zero errors.

---

## Bonus Capstone Ideas (After the Workshop)

Once you finish Tasks 01–13, try building a brand-new mini-DApp using the exact same Wagmi + Viem architecture:

- **On-Chain Guestbook:** Store and display short signed messages on Sepolia.
- **One-Vote-Per-Address Poll:** Let each wallet address vote once on-chain and chart live vote counts.
- **Multi-Token Portfolio Viewer:** Use Wagmi's `useReadContracts` (multicall) to fetch balances across multiple ERC-20 test tokens in one RPC request.
