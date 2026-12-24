// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {Assertion} from "credible-std/Assertion.sol";
import {AssertionSpec} from "credible-std/SpecRecorder.sol";

interface ISingleCollateralPool {
    function borrow(uint256 amount) external;
}

// Both reads use the same PhEVM address and the same pinned snapshot.
interface ISignalReader {
    function riskSignal(bytes32 dataset, bytes32 subject)
        external
        view
        returns (uint256 value, uint64 updatedAt, uint64 validUntil);
    function riskSignalSyncedAt() external view returns (uint64);
}

/// @notice Require current clearance for the pool's single collateral asset.
contract BorrowClearanceAssertion is Assertion {
    bytes32 private constant DATASET = keccak256("pool-clearance-v1");
    bytes32 private immutable subject;

    constructor(address collateral) {
        require(collateral != address(0), "Missing collateral");
        subject = bytes32(uint256(uint160(collateral)));
        registerAssertionSpec(AssertionSpec.Reshiram);
    }

    function triggers() external view override {
        registerFnCallTrigger(this.assertBorrowCleared.selector, ISingleCollateralPool.borrow.selector);
    }

    /// @notice Reject a borrow if the feed is stale or the asset lacks current approval.
    function assertBorrowCleared() external view {
        ISignalReader reader = ISignalReader(address(ph));
        uint256 syncedAt = reader.riskSignalSyncedAt();
        require(syncedAt != 0 && syncedAt <= block.timestamp, "Invalid feed time");
        require(block.timestamp - syncedAt <= 30 seconds, "Stale feed");

        (uint256 value, uint64 updatedAt, uint64 validUntil) = reader.riskSignal(DATASET, subject);
        require(updatedAt != 0 && updatedAt <= block.timestamp, "Missing or future result");
        require(validUntil <= uint256(updatedAt) + 5 minutes, "Validity too long");
        require(block.timestamp < validUntil, "Expired result");
        require(value == 1, "Asset not cleared");
    }
}
