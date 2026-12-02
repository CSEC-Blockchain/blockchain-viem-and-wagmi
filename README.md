# Sepolia Donation DApp — Wagmi + Viem Hands-On Practice

> **CSEC ASTU Practical Training Session:** *Connecting Web Applications to Blockchain Using Wagmi and Viem*

A clean, beginner-friendly **Web3 Donation DApp** built with **React**, **TypeScript**, **Vite**, **Wagmi v3**, **Viem**, **TanStack Query**, and **Tailwind CSS**. Students can clone this repository, deploy the included Solidity smart contract to the **Ethereum Sepolia** testnet using Remix, and experiment with real wallet connections, contract reads, and on-chain transactions.

---

## Table of Contents

1. [Project Introduction & Learning Objectives](#1-project-introduction--learning-objectives)
2. [Technologies Used](#2-technologies-used)
3. [From Web2 to Web3 (Mental Model)](#3-from-web2-to-web3-mental-model)
4. [Core Web3 Concepts Explained](#4-core-web3-concepts-explained)
5. [Architecture Diagram & Data Flow](#5-architecture-diagram--data-flow)
6. [Project Folder Structure](#6-project-folder-structure)
7. [Prerequisites](#7-prerequisites)
8. [Installation Instructions](#8-installation-instructions)
9. [Environment Variable Setup](#9-environment-variable-setup)
10. [MetaMask & Sepolia Testnet Setup](#10-metamask--sepolia-testnet-setup)
11. [Getting Sepolia Test ETH](#11-getting-sepolia-test-eth)
12. [Deploying the Smart Contract with Remix](#12-deploying-the-smart-contract-with-remix)
13. [Running the React Application](#13-running-the-react-application)
14. [Testing Each Feature](#14-testing-each-feature)
15. [Common Errors & Troubleshooting](#15-common-errors--troubleshooting)
16. [Important Security Considerations](#16-important-security-considerations)
17. [Student Practice Challenges](#17-student-practice-challenges)

---

## 1. Project Introduction & Learning Objectives

If you already know React, JavaScript/TypeScript, and how frontend apps talk to REST APIs, you already have most of the skills needed to build Web3 frontends.

In this workshop, you will learn how a traditional React application connects to an Ethereum blockchain to:

- Connect and disconnect a browser wallet (**MetaMask**).
- Read the connected wallet address, network, and ETH balance.
- Switch networks safely to the **Sepolia testnet**.
- Read public state from a deployed smart contract without spending gas.
- Send ETH donations by signing transactions through MetaMask.
- Track the full transaction lifecycle (signature request -> transaction hash -> on-chain receipt -> UI refresh).
- Handle real-world blockchain errors gracefully.

> **Note on Wagmi v3:** This repository uses the latest **Wagmi v3** API (where `useConnection` replaces v2's `useAccount`, `useConnectors` / `useChains` list configured connectors and chains, and mutation hooks expose `.mutate()`). Comments in the code note the v2 equivalents where helpful.

---

## 2. Technologies Used

| Technology | Role in This Project | Official Docs |
|---|---|---|
| **React + TypeScript** | UI components and strict type safety | https://react.dev/ |
| **Vite** | Fast local development server and bundler | https://vite.dev/ |
| **Wagmi (v3)** | React hooks for wallets, networks, and contracts | https://wagmi.sh/ |
| **Viem (v2)** | TypeScript Ethereum toolkit (ABI encoding, ETH formatting, RPC calls) | https://viem.sh/ |
| **TanStack Query (v5)** | Async request caching, refetching, and mutation state | https://tanstack.com/query/latest/docs/framework/react/overview |
| **Tailwind CSS (v4)** | Responsive utility-first styling | https://tailwindcss.com/ |
| **MetaMask** | Browser wallet for key management and transaction signing | https://metamask.io/ |
| **Ethereum Sepolia** | Public Ethereum test network for safe practice | https://sepolia.etherscan.io/ |

---

## 3. From Web2 to Web3 (Mental Model)

Comparing Web2 tools you already know with Web3 equivalents helps bridge the gap quickly:

| Web2 Concept | Web3 Equivalent |
|---|---|
| **Axios / Fetch** | **Viem** (low-level Ethereum communication & encoding) |
| **React Query (`useQuery` / `useMutation`)** | **TanStack Query integration inside Wagmi** (`useReadContract`, `useWriteContract`) |
| **Backend API (Express / NestJS)** | **Smart contract** deployed on-chain |
| **Database state (PostgreSQL / MongoDB)** | **Blockchain state** (shared across network nodes) |
| **User session / Auth context** | **Wallet connection** (`useConnection`) |
| **API request (`GET` / `POST`)** | **Contract read (`view`) / Contract write (transaction)** |
| **API response JSON** | **Decoded contract return value / Transaction receipt** |

### Where These Comparisons Break Down

Analogies are helpful, **but Web3 has critical differences you must keep in mind**:

1. **Wallet connection ≠ Backend authentication:** Connecting MetaMask only shares a public `0x...` address with the frontend. Proving ownership of that address to a backend requires signing a cryptographic message and verifying it.
2. **Reads are free, writes cost gas and take time:** Calling a `view` function (like `totalDonations`) goes to an RPC node and returns immediately with no user-paid gas. Calling a state-changing function (like `donate`) requires user approval in MetaMask, costs gas, and must be mined into a block.
3. **A transaction hash ≠ HTTP `200 OK`:** Receiving a `txHash` only means your signed transaction was submitted to the network. It can still **revert** on-chain! Always wait for the **transaction receipt** and check `receipt.status === 'success'`.
4. **Blockchain data is public and immutable:** Anyone can inspect contract state and transaction history on Etherscan. Never store secrets in smart contracts or frontend `.env` files.

---

## 4. Core Web3 Concepts Explained

- **Blockchain:** A distributed, append-only ledger maintained by a network of nodes that agree on shared application state.
- **Ethereum:** A programmable blockchain capable of running smart contracts using the Ethereum Virtual Machine (EVM).
- **Smart Contract:** Code deployed to a blockchain address whose functions execute deterministically across the network (see `contracts/Donation.sol`).
- **Wallet (e.g., MetaMask):** Software that stores your cryptographic keys, exposes your public address to DApps, and prompts you to approve/sign transactions.
- **Public Address & Private Key:** Your **public address** (`0x...`) is like a bank account number you can safely share. Your **private key** (and seed phrase) proves ownership and authorizes transactions—**never share it or commit it to code**.
- **RPC Provider:** A service (or node endpoint) that exposes Ethereum's JSON-RPC API over HTTPS so Viem and Wagmi can read blockchain state and broadcast signed transactions.
- **ABI (Application Binary Interface):** A JSON description of a smart contract's functions, inputs, outputs, and events. Viem uses the ABI to encode function calls and decode responses.
- **Contract Address:** The unique `0x...` location where a smart contract is deployed on a specific network.
- **Gas Fees:** The computational fee (`gasUsed * effectiveGasPrice`) paid in ETH to execute state-changing transactions. Reading `view` functions does not cost user gas.
- **Transaction:** A signed instruction sent from an account to the blockchain (e.g., calling `donate()` with `0.01 ETH`).
- **Transaction Hash:** A unique `0x...` identifier generated when a transaction is signed and broadcast.
- **Transaction Receipt:** The post-execution record produced after a transaction is included in a block, showing `status` (`success` or `reverted`), `blockNumber`, and `gasUsed`.
- **Testnet (Sepolia):** A separate Ethereum network that behaves like Mainnet but uses free test ETH with no real monetary value.

---

## 5. Architecture Diagram & Data Flow

```mermaid
flowchart TD
    User["User (Browser + MetaMask)"] --> UI["React UI Components"]
    UI --> Hooks["Custom Hooks (useDonationStats, useDonate)"]
    Hooks --> Wagmi["Wagmi v3 Hooks + TanStack Query Cache"]
    Wagmi --> Viem["Viem (ABI Encoding, parseEther, formatEther)"]
    Viem -->|"Read Calls (no gas)"| RPC["Sepolia RPC Provider (HTTP)"]
    Viem -->|"Write Calls (requires signature)"| Wallet["MetaMask Wallet (Signs Tx)"]
    Wallet -->|"Broadcast Signed Tx"| RPC
    RPC --> Network["Ethereum Sepolia Network"]
    Network --> Contract["Donation Smart Contract (State + Events)"]
```

### How Configuration Works (`src/config/wagmi.ts` & `src/main.tsx`)

- **`createConfig(...)`**: Defines supported chains (`[sepolia]`), wallet connectors (`[injected()]`), and RPC transports (`{ [sepolia.id]: http(...) }`).
- **`http(url?)`**: Creates a Viem JSON-RPC transport. If `VITE_SEPOLIA_RPC_URL` is set, Viem talks to that RPC endpoint; otherwise it uses Viem's default public Sepolia endpoint.
- **`injected()`**: Connects to browser extension wallets (such as MetaMask) exposed via EIP-1193 / EIP-6963.
- **`WagmiProvider`**: Makes the Wagmi `config` available to all React hooks in the component tree.
- **`QueryClientProvider`**: Supplies TanStack Query so Wagmi can cache contract reads, deduplicate requests, and track loading/error states.

### Transaction Lifecycle (8 Steps)

1. User enters an ETH amount in `DonationForm`.
2. `useDonate` validates the input and converts the ETH string to Wei using Viem's `parseEther` (avoiding floating-point bugs).
3. `useWriteContract` prepares the `donate()` contract call and asks MetaMask for approval.
4. User reviews the amount + gas fee and signs in MetaMask.
5. Wagmi receives a **transaction hash** (`txHash`) and enters the `confirming` stage.
6. `useWaitForTransactionReceipt` polls Sepolia until the transaction is mined into a block.
7. The UI checks `receipt.status === 'success'` (not just the presence of a hash).
8. TanStack Query invalidates cached queries so **Total Donations** and **Wallet ETH Balance** refresh automatically.

---

## 6. Project Folder Structure

```text
wagmi-viem-donation-dapp/
│
├── contracts/
│   └── Donation.sol             # Solidity smart contract to deploy on Sepolia
├── public/
│   └── favicon.svg
├── tasks/                       # Numbered hands-on student practice tasks (01..13)
│   ├── README.md
│   ├── 01-warmup-exploration.md
│   └── ...
├── src/
│   ├── components/
│   │   ├── ConnectWallet.tsx    # useConnect, useConnectors, useConnection, useDisconnect
│   │   ├── WalletInfo.tsx       # Address, network, status, useBalance + Viem formatEther
│   │   ├── NetworkSwitcher.tsx  # Sepolia check & useSwitchChain error handling
│   │   ├── DonationStats.tsx    # Displays total ETH donated & donation count
│   │   ├── DonationForm.tsx     # Validated ETH input & quick-preset buttons
│   │   └── TransactionStatus.tsx# Signature -> txHash -> receipt lifecycle UI
│   │
│   ├── config/
│   │   └── wagmi.ts             # createConfig, sepolia, injected, http transport
│   │
│   ├── contracts/
│   │   ├── donationAbi.ts       # Typed ABI (`as const`) matching Donation.sol
│   │   └── contractConfig.ts    # Reads & validates VITE_DONATION_CONTRACT_ADDRESS
│   │
│   ├── hooks/
│   │   ├── useDonationStats.ts  # useReadContract for totalDonations & donationCount
│   │   └── useDonate.ts         # useWriteContract + useWaitForTransactionReceipt + cache refresh
│   │
│   ├── utils/
│   │   └── formatters.ts        # BigInt-safe ETH formatting, validation, friendly error parser
│   │
│   ├── App.tsx
│   ├── main.tsx                 # WagmiProvider + QueryClientProvider
│   └── index.css                # Tailwind CSS v4 entry
│
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── README.md
├── tsconfig.json
└── vite.config.ts
```

---

## 7. Prerequisites

- **Node.js** v20+ and **npm** v10+ ([nodejs.org](https://nodejs.org/))
- **MetaMask** browser extension ([metamask.io](https://metamask.io/))
- A web browser (Chrome, Brave, Edge, or Firefox)
- Optional: A free RPC URL from [Alchemy](https://www.alchemy.com/), [Infura](https://www.infura.io/), or [QuickNode](https://www.quicknode.com/) if public RPCs are rate-limited during a live classroom session

---

## 8. Installation Instructions

Clone the repository and install dependencies:

```bash
git clone https://github.com/Sihamkassim/blockchain-viem-and-wagmi.git
cd blockchain-viem-and-wagmi
npm install
```

---

## 9. Environment Variable Setup

Create your local `.env` file from `.env.example`:

```bash
cp .env.example .env
```

On Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Open `.env` and fill in your deployed Sepolia contract address (after completing Section 12):

```env
VITE_DONATION_CONTRACT_ADDRESS=0xYourDeployedContractAddressHere
VITE_SEPOLIA_RPC_URL=
```

> **Security Warning:** Anything prefixed with `VITE_` is embedded in browser JavaScript. **Never put wallet private keys, seed phrases, or secret API keys in `.env` for a frontend app.**

---

## 10. MetaMask & Sepolia Testnet Setup

1. Install the **MetaMask** browser extension and create a wallet (back up your seed phrase offline—never paste it into any website or repository).
2. Open MetaMask and click the **Network selector** at the top-left.
3. Enable **"Show test networks"** in the network menu (or under **Settings -> Advanced -> Show test networks**).
4. Select **Sepolia** (`Chain ID: 11155111`).

---

## 11. Getting Sepolia Test ETH

You need a small amount of free Sepolia test ETH to deploy the contract and pay gas for test donations:

- Google Cloud Web3 Faucet: https://cloud.google.com/application/web3/faucet/ethereum/sepolia
- Alchemy Sepolia Faucet: https://www.alchemy.com/faucets/ethereum-sepolia
- PoW Faucet (no account required): https://sepolia-faucet.pk910.de/

Paste your MetaMask public `0x...` address into one of the faucets and wait ~30 seconds for test ETH to arrive.

---

## 12. Deploying the Smart Contract with Remix

1. Open Remix IDE: https://remix.ethereum.org/
2. In the **File Explorer** panel, create a new file named `Donation.sol`.
3. Copy the entire contents of [`contracts/Donation.sol`](./contracts/Donation.sol) into Remix.
4. Open the **Solidity Compiler** tab (left sidebar):
   - Select compiler version **`0.8.20`** (or newer `0.8.x`).
   - Click **Compile Donation.sol** and ensure there is a green checkmark.
5. Open the **Deploy & Run Transactions** tab:
   - Set **Environment** to **Injected Provider - MetaMask**.
   - Approve the MetaMask connection popup and verify MetaMask is set to **Sepolia** (`11155111`).
   - Ensure **Contract** is set to `Donation`.
   - Click **Deploy** and confirm the transaction in MetaMask.
6. Under **Deployed Contracts**, copy the contract's `0x...` address.
7. Paste that address into `.env` as `VITE_DONATION_CONTRACT_ADDRESS=0x...`.
8. Restart `npm run dev` if Vite was already running so it picks up the updated `.env`.

---

## 13. Running the React Application

Start the local development server:

```bash
npm run dev
```

Open the URL printed in your terminal (usually `http://localhost:5173`).

Useful verification commands:

```bash
# Check TypeScript types without emitting build files
npm run typecheck

# Typecheck and create an optimized production bundle in dist/
npm run build
```

---

## 14. Testing Each Feature

Work through these steps in class to test every Wagmi and Viem feature:

1. **Read Without Connecting:** Before connecting MetaMask, verify `Contract Donation Stats` shows `0 ETH` (or the current on-chain total) read via `useReadContract`.
2. **Connect Wallet:** Click **Connect MetaMask** and approve in MetaMask. Confirm your shortened address and `connected` status appear.
3. **Inspect Wallet Info:** Verify your address (with copy + Etherscan link), active network, and Sepolia ETH balance formatted via Viem.
4. **Network Switching:** In MetaMask, switch to Ethereum Mainnet (or another network). Verify the **Wrong Network Detected** banner appears, click **Switch to Sepolia**, and also test clicking **Cancel** in MetaMask to see rejection error handling.
5. **Input Validation:** Try submitting `0`, `-1`, or `abc` in the donation form and confirm validation blocks the transaction locally before opening MetaMask.
6. **Donate ETH:** Select `0.001 ETH` (or enter a small amount), click **Donate**, and confirm in MetaMask.
7. **Track Lifecycle:** Watch the status progress through:
   - *Waiting for MetaMask Approval*
   - *Transaction Submitted — Confirming On-Chain* (with clickable Sepolia Etherscan tx hash)
   - *Donation Confirmed on Sepolia!* (with block number, gas used, and receipt status `success`)
8. **Auto-Refresh:** Confirm **Total Donated** and **Donations Received** increment automatically after confirmation.
9. **Disconnect:** Click **Disconnect** and confirm wallet state resets cleanly.

---

## 15. Common Errors & Troubleshooting

| Symptom / Error | Likely Cause | How to Fix |
|---|---|---|
| **"Smart Contract Address Not Configured"** | `.env` missing or `VITE_DONATION_CONTRACT_ADDRESS` is empty | Deploy `contracts/Donation.sol` in Remix, paste the `0x...` address in `.env`, and restart `npm run dev` |
| **Clicking Connect does nothing / no MetaMask popup** | MetaMask is not installed, locked, or disabled | Install/unlock MetaMask and refresh the browser tab |
| **"Request rejected in MetaMask"** | You clicked Cancel/Reject in the wallet popup | Expected behavior—retry when ready to approve |
| **"Insufficient Sepolia ETH..."** | Wallet lacks enough test ETH for `value + gas` | Request Sepolia ETH from a faucet (Section 11) |
| **"Your wallet is connected to the wrong network"** | MetaMask is on Mainnet or another chain instead of Sepolia | Click **Switch to Sepolia** in the app or change network in MetaMask |
| **Total donations stay `0` after deploying or RPC rate-limit errors** | Contract address is from another network, or public RPC is busy | Verify the contract was deployed on **Sepolia (11155111)** and optionally set `VITE_SEPOLIA_RPC_URL` in `.env` |

---

## 16. Important Security Considerations

1. **Protect Private Keys:** Never hardcode private keys or seed phrases in React components, `.env` files, or Git commits.
2. **Validate in Smart Contracts Too:** Frontend validation improves UX, but anyone can call a smart contract directly. That is why `Donation.sol` enforces `require(msg.value > 0)` on-chain.
3. **Verify Contract Addresses & Networks:** Always double-check that the contract address matches the intended chain (`sepolia.id === 11155111`).
4. **Never Treat a Tx Hash as Success:** Always inspect the transaction receipt (`status === 'success'`) using `useWaitForTransactionReceipt`.
5. **Handle All Failure Modes:** Users can reject popups, balances can be insufficient, RPCs can time out, and contracts can revert.

---

## 17. Student Practice Challenges

After you understand and run the base project, work through the numbered lab tasks in **[`tasks/`](./tasks/README.md)** on your own branch (complete with acceptance criteria, hints, and files to inspect)!

### Level 1 — Beginner

1. **Display the Full Address Toggle:** Add a button in `WalletInfo.tsx` that toggles between the shortened address (`0x1234...abcd`) and the full 42-character address.
2. **Formatted Balance Precision Selector:** Let users switch between 2, 4, and 6 decimal places when displaying their ETH balance via `formatEth`.
3. **Custom Disconnect Confirmation:** Update `ConnectWallet.tsx` to show a small confirmation state or toast message when the user disconnects.
4. **Network Badge Color:** Style the network indicator in `WalletInfo.tsx` green when on Sepolia and amber when on any other network.

### Level 2 — Intermediate

1. **Minimum / Maximum Donation Guardrails:** Extend `validateDonationAmount` in `src/utils/formatters.ts` to enforce a minimum donation of `0.0001 ETH` and warn if the entered amount exceeds the user's current wallet balance (`useBalance`).
2. **Simulate Before Sending:** Use Wagmi's `useSimulateContract` before `useWriteContract` so potential contract reverts are caught *before* MetaMask opens.
3. **Owner Withdraw Panel:** Read `owner()` from `Donation.sol` using `useReadContract`. If the connected wallet matches `owner`, render an **Owner Controls** card with a button that calls `withdraw()`.
4. **Recent Local Transaction List:** Keep an in-memory (or `localStorage`) list of transaction hashes submitted in the current browser session with their live confirmation status.

### Level 3 — Advanced

1. **Live Donation History from Contract Events:** Use Viem's `publicClient.getContractEvents` (via `usePublicClient`) and Wagmi's `useWatchContractEvent` to fetch and live-stream `DonationReceived(donor, amount, timestamp)` events from Sepolia.
2. **Donation Leaderboard:** Aggregate fetched `DonationReceived` events by `donor` address using `BigInt` addition, sort donors from highest to lowest total donated, and render a Top Donors table.
3. **Campaign Funding Goal & Progress Bar:** Add a configurable campaign target (e.g., `0.5 ETH`) and calculate a percentage progress bar safely using `BigInt` math (avoiding floating-point overflow).
4. **Add a Donor Message (Contract + UI Upgrade):** Extend `Donation.sol` so `donate(string calldata message)` stores or emits an optional supporter note, redeploy to Sepolia, update `donationAbi.ts`, and display messages next to each donation event.

---

Built for **CSEC ASTU** · *Connecting Web Applications to Blockchain Using Wagmi and Viem*
