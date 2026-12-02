import { BaseError, formatEther, parseEther } from 'viem';

/**
 * Shortens an Ethereum address for display (e.g., `0x71C7...9A2B`).
 */
export function shortenAddress(address?: string, chars = 4): string {
  if (!address) return '';
  if (address.length <= chars * 2 + 2) return address;
  return `${address.slice(0, chars + 2)}...${address.slice(-chars)}`;
}

/**
 * Formats a Wei amount (`bigint`) into a clean ETH string using Viem's
 * `formatEther` and string slicing (never floating-point arithmetic).
 */
export function formatEth(wei: bigint | undefined, maxDecimals = 4): string {
  if (wei === undefined) return '0';

  const formatted = formatEther(wei);
  const [integerPart, decimalPart] = formatted.split('.');

  if (!decimalPart) return integerPart;

  const trimmedDecimals = decimalPart.slice(0, maxDecimals).replace(/0+$/, '');
  return trimmedDecimals.length > 0
    ? `${integerPart}.${trimmedDecimals}`
    : integerPart;
}

/**
 * Validates user-entered ETH input without using floating-point math.
 * Accepts positive decimal numbers with up to 18 decimal places (1 Wei precision).
 */
export function validateDonationAmount(rawValue: string): {
  isValid: boolean;
  parsedWei?: bigint;
  error?: string;
} {
  const trimmed = rawValue.trim();

  if (!trimmed) {
    return { isValid: false, error: 'Please enter a donation amount in ETH.' };
  }

  if (!/^\d+(\.\d{1,18})?$/.test(trimmed)) {
    return {
      isValid: false,
      error:
        'Enter a valid positive number with up to 18 decimal places (e.g. 0.01).',
    };
  }

  try {
    const parsedWei = parseEther(trimmed);
    if (parsedWei <= 0n) {
      return {
        isValid: false,
        error: 'Donation amount must be greater than 0 ETH.',
      };
    }
    return { isValid: true, parsedWei };
  } catch {
    return {
      isValid: false,
      error: 'Unable to parse ETH amount. Please check the number format.',
    };
  }
}

/**
 * Converts low-level Viem / Wagmi / MetaMask errors into beginner-friendly
 * messages that explain what happened during the blockchain interaction.
 */
export function getFriendlyWeb3Error(error: unknown): string {
  if (!error) return 'An unknown error occurred.';

  const rawMessage =
    error instanceof BaseError
      ? `${error.shortMessage} ${error.message}`
      : error instanceof Error
        ? error.message
        : String(error);

  const normalized = rawMessage.toLowerCase();

  if (
    normalized.includes('user rejected') ||
    normalized.includes('user denied') ||
    normalized.includes('rejected the request')
  ) {
    return 'Request rejected in MetaMask. No transaction or network change was submitted.';
  }

  if (normalized.includes('insufficient funds')) {
    return 'Insufficient Sepolia ETH to cover the donation value plus gas fees.';
  }

  if (
    normalized.includes('unrecognized chain id') ||
    normalized.includes('try adding the chain') ||
    normalized.includes('4902')
  ) {
    return 'Sepolia testnet is not configured in your wallet. Please add or enable Sepolia in MetaMask.';
  }

  if (
    normalized.includes('chain mismatch') ||
    normalized.includes('wrong network') ||
    normalized.includes('does not match the target chain')
  ) {
    return 'Your wallet is connected to the wrong network. Please switch to Sepolia first.';
  }

  if (
    normalized.includes('reverted') ||
    normalized.includes('execution reverted')
  ) {
    return 'The smart contract reverted the transaction. Verify the contract address, network, and donation amount.';
  }

  if (
    normalized.includes('failed to fetch') ||
    normalized.includes('network error') ||
    normalized.includes('http request failed') ||
    normalized.includes('timeout')
  ) {
    return 'Network or RPC error while reaching Sepolia. Check your internet connection or custom RPC URL.';
  }

  if (error instanceof BaseError && error.shortMessage) {
    return error.shortMessage;
  }

  return rawMessage.length > 180
    ? `${rawMessage.slice(0, 180)}...`
    : rawMessage;
}

/**
 * Returns a Sepolia Etherscan URL for a transaction hash or address.
 */
export function getSepoliaExplorerUrl(
  type: 'tx' | 'address',
  value: string,
): string {
  return `https://sepolia.etherscan.io/${type}/${value}`;
}
