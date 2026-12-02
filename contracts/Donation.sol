// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title Donation
 * @notice A minimal, beginner-friendly smart contract for the CSEC ASTU
 *         Wagmi + Viem hands-on workshop.
 *
 * Deploy this contract to the Ethereum Sepolia testnet using Remix IDE:
 * https://remix.ethereum.org
 */
contract Donation {
    /// @notice Address of the account that deployed the contract.
    address public immutable owner;

    /// @notice Cumulative amount of ETH (in Wei) donated to this contract.
    uint256 public totalDonations;

    /// @notice Total number of successful donations received.
    uint256 public donationCount;

    /// @notice Emitted whenever a donation is received.
    /// @dev Indexed `donor` makes it easy to filter events by address on the frontend.
    event DonationReceived(
        address indexed donor,
        uint256 amount,
        uint256 timestamp
    );

    /// @notice Emitted when the contract owner withdraws collected funds.
    event FundsWithdrawn(address indexed recipient, uint256 amount);

    constructor() {
        owner = msg.sender;
    }

    /**
     * @notice Accept an ETH donation and update on-chain totals.
     * @dev Requires `msg.value > 0` so zero-value transactions revert cleanly.
     */
    function donate() public payable {
        require(msg.value > 0, "Donation amount must be greater than 0");

        totalDonations += msg.value;
        donationCount += 1;

        emit DonationReceived(msg.sender, msg.value, block.timestamp);
    }

    /**
     * @notice Returns the total ETH donated (in Wei).
     * @dev Explicit helper alongside the auto-generated `totalDonations()` getter.
     */
    function getTotalDonations() external view returns (uint256) {
        return totalDonations;
    }

    /**
     * @notice Allows the contract owner to withdraw the contract's ETH balance.
     * @dev Only callable by `owner`. Useful for recovering Sepolia test ETH after class.
     */
    function withdraw() external {
        require(msg.sender == owner, "Only the owner can withdraw");

        uint256 balance = address(this).balance;
        require(balance > 0, "No funds available to withdraw");

        (bool success, ) = payable(owner).call{value: balance}("");
        require(success, "Withdrawal transfer failed");

        emit FundsWithdrawn(owner, balance);
    }

    /**
     * @notice Fallback for direct ETH transfers sent to the contract address.
     */
    receive() external payable {
        donate();
    }
}
