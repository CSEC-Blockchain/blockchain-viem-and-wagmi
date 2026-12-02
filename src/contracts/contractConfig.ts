import { isAddress, type Address } from 'viem';
import { sepolia } from 'wagmi/chains';

/**
 * Contract address loaded from `.env` (`VITE_DONATION_CONTRACT_ADDRESS`).
 *
 * Note: We intentionally do NOT hardcode a fake contract address here.
 * Each student or instructor deploys `contracts/Donation.sol` to Sepolia
 * via Remix and configures their own contract address in `.env`.
 */
const rawContractAddress = (
  import.meta.env.VITE_DONATION_CONTRACT_ADDRESS ?? ''
).trim();

/**
 * Validated Ethereum address of the deployed Donation contract,
 * or `undefined` if not yet configured / invalid.
 */
export const DONATION_CONTRACT_ADDRESS: Address | undefined =
  rawContractAddress.length > 0 && isAddress(rawContractAddress)
    ? rawContractAddress
    : undefined;

/**
 * True when a syntactically valid contract address is present in `.env`.
 */
export const isContractConfigured = DONATION_CONTRACT_ADDRESS !== undefined;

/**
 * True when the user entered a non-empty value that is not a valid 0x address.
 */
export const hasInvalidContractAddress =
  rawContractAddress.length > 0 && !isAddress(rawContractAddress);

export const RAW_CONTRACT_ADDRESS = rawContractAddress;

/**
 * Target network for this workshop DApp (Ethereum Sepolia testnet).
 * A contract address is only valid on the network where it was deployed.
 */
export const TARGET_CHAIN = sepolia;
