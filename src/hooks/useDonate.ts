import { useEffect, useRef, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import {
  useConnection,
  useWaitForTransactionReceipt,
  useWriteContract,
} from 'wagmi';
import { donationAbi } from '../contracts/donationAbi';
import {
  DONATION_CONTRACT_ADDRESS,
  TARGET_CHAIN,
  isContractConfigured,
} from '../contracts/contractConfig';
import {
  getFriendlyWeb3Error,
  validateDonationAmount,
} from '../utils/formatters';

export type DonationStage =
  | 'idle'
  | 'awaiting-signature'
  | 'confirming'
  | 'confirmed'
  | 'failed';

/**
 * Manages the full donation transaction lifecycle:
 * 1. Validate user input (`parseEther` via `validateDonationAmount`)
 * 2. Request wallet signature & broadcast transaction (`useWriteContract`)
 * 3. Receive transaction hash (NOT proof of success yet!)
 * 4. Poll for on-chain transaction receipt (`useWaitForTransactionReceipt`)
 * 5. Verify `receipt.status === 'success'`
 * 6. Invalidate TanStack Query caches & notify parent to refresh totals/balance
 */
export function useDonate(onConfirmed?: () => void) {
  const queryClient = useQueryClient();
  // Note: `useConnection` is the Wagmi v3 name for what was `useAccount` in v2.
  const { isConnected, chainId } = useConnection();

  const [validationError, setValidationError] = useState<string | null>(null);
  const lastConfirmedHashRef = useRef<string | null>(null);

  const writeMutation = useWriteContract();

  const txHash = writeMutation.data;

  const receiptQuery = useWaitForTransactionReceipt({
    hash: txHash,
    chainId: TARGET_CHAIN.id,
    query: {
      enabled: Boolean(txHash),
    },
  });

  // When a transaction receipt confirms as 'success', refresh cached blockchain reads.
  useEffect(() => {
    if (
      txHash &&
      receiptQuery.isSuccess &&
      receiptQuery.data?.status === 'success' &&
      lastConfirmedHashRef.current !== txHash
    ) {
      lastConfirmedHashRef.current = txHash;
      void queryClient.invalidateQueries();
      onConfirmed?.();
    }
  }, [txHash, receiptQuery.isSuccess, receiptQuery.data, queryClient, onConfirmed]);

  const donate = (amountEth: string) => {
    setValidationError(null);

    if (!isContractConfigured || !DONATION_CONTRACT_ADDRESS) {
      setValidationError(
        'Contract address is not configured. Add VITE_DONATION_CONTRACT_ADDRESS to your .env file.',
      );
      return;
    }

    if (!isConnected) {
      setValidationError('Connect your MetaMask wallet before donating.');
      return;
    }

    if (chainId !== TARGET_CHAIN.id) {
      setValidationError(
        `Please switch your wallet network to ${TARGET_CHAIN.name} before donating.`,
      );
      return;
    }

    const validation = validateDonationAmount(amountEth);
    if (!validation.isValid || !validation.parsedWei) {
      setValidationError(validation.error ?? 'Invalid donation amount.');
      return;
    }

    // Clear previous transaction state before starting a new write call.
    writeMutation.reset();

    writeMutation.mutate({
      address: DONATION_CONTRACT_ADDRESS,
      abi: donationAbi,
      functionName: 'donate',
      value: validation.parsedWei,
      chainId: TARGET_CHAIN.id,
    });
  };

  const reset = () => {
    setValidationError(null);
    lastConfirmedHashRef.current = null;
    writeMutation.reset();
  };

  // Derive a single, unambiguous transaction stage for the UI.
  let stage: DonationStage = 'idle';
  if (writeMutation.isPending) {
    stage = 'awaiting-signature';
  } else if (txHash && receiptQuery.isLoading) {
    stage = 'confirming';
  } else if (
    txHash &&
    receiptQuery.isSuccess &&
    receiptQuery.data?.status === 'success'
  ) {
    stage = 'confirmed';
  } else if (
    validationError ||
    writeMutation.isError ||
    receiptQuery.isError ||
    receiptQuery.data?.status === 'reverted'
  ) {
    stage = 'failed';
  }

  let errorMessage: string | null = null;
  if (validationError) {
    errorMessage = validationError;
  } else if (writeMutation.isError) {
    errorMessage = getFriendlyWeb3Error(writeMutation.error);
  } else if (receiptQuery.data?.status === 'reverted') {
    errorMessage =
      'Transaction was mined on-chain, but execution reverted inside the smart contract.';
  } else if (receiptQuery.isError) {
    errorMessage = getFriendlyWeb3Error(receiptQuery.error);
  }

  return {
    donate,
    reset,
    stage,
    txHash,
    receipt: receiptQuery.data,
    errorMessage,
    isBusy: stage === 'awaiting-signature' || stage === 'confirming',
  };
}
