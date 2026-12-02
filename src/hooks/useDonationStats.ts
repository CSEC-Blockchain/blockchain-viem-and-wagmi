import { useCallback } from 'react';
import { useReadContract } from 'wagmi';
import { donationAbi } from '../contracts/donationAbi';
import {
  DONATION_CONTRACT_ADDRESS,
  TARGET_CHAIN,
  isContractConfigured,
} from '../contracts/contractConfig';

/**
 * Reads on-chain donation statistics from the deployed `Donation` smart contract.
 *
 * Key concepts demonstrated:
 * - `useReadContract` wraps Viem's `readContract` inside TanStack Query.
 * - Reading `view` functions (`totalDonations`, `donationCount`) goes through
 *   the configured RPC provider and does NOT require a wallet signature or gas.
 * - Explicitly specifying `chainId: TARGET_CHAIN.id` ensures we always query
 *   Sepolia, even if the user's wallet is currently on a different network.
 */
export function useDonationStats() {
  const totalDonationsQuery = useReadContract({
    address: DONATION_CONTRACT_ADDRESS,
    abi: donationAbi,
    functionName: 'totalDonations',
    chainId: TARGET_CHAIN.id,
    query: {
      enabled: isContractConfigured,
    },
  });

  const donationCountQuery = useReadContract({
    address: DONATION_CONTRACT_ADDRESS,
    abi: donationAbi,
    functionName: 'donationCount',
    chainId: TARGET_CHAIN.id,
    query: {
      enabled: isContractConfigured,
    },
  });

  const refetchStats = useCallback(async () => {
    await Promise.all([
      totalDonationsQuery.refetch(),
      donationCountQuery.refetch(),
    ]);
  }, [totalDonationsQuery, donationCountQuery]);

  return {
    totalDonationsWei: totalDonationsQuery.data,
    donationCount: donationCountQuery.data,
    isLoading:
      totalDonationsQuery.isPending || donationCountQuery.isPending,
    isFetching:
      totalDonationsQuery.isFetching || donationCountQuery.isFetching,
    isError: totalDonationsQuery.isError || donationCountQuery.isError,
    error: totalDonationsQuery.error ?? donationCountQuery.error,
    refetchStats,
  };
}
