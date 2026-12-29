// SPDX-License-Identifier: MIT
pragma solidity 0.8.29;

import {Test} from "forge-std/Test.sol";
import {Credible} from "credible-std/Credible.sol";
import {TriggerRecorder} from "credible-std/TriggerRecorder.sol";
import {BorrowClearanceAssertion, ISignalReader, ISingleCollateralPool} from "../src/BorrowClearanceAssertion.a.sol";

// Exercise the documented policy with synthetic, ABI-encoded PhEVM results.
// Registration is tested separately from the body. No remote feed is involved.
contract BorrowClearanceTest is Test, Credible {
    address constant ASSET = 0xaAaAaAaaAaAaAaaAaAAAAAAAAaaaAaAaAaaAaaAa;
    uint64 constant NOW = 1_797_991_200;
    BorrowClearanceAssertion policy;

    function setUp() public {
        vm.warp(NOW);
        policy = new BorrowClearanceAssertion(ASSET);
        setSyncTime(NOW);
    }

    function setSyncTime(uint64 syncedAt) internal {
        vm.mockCall(address(ph), abi.encodeCall(ISignalReader.riskSignalSyncedAt, ()), abi.encode(syncedAt));
    }

    function setRow(uint256 value, uint64 updatedAt, uint64 validUntil) internal {
        // Match the published reference vectors, independent of the assertion's encoding.
        bytes32 dataset = 0xbe613fa1749b0eb6b9fd8cf7831f28681da0587fd2c40403a7f48434d7ef23ae;
        bytes32 asset = 0x000000000000000000000000aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa;
        bytes memory lookup = abi.encodeCall(ISignalReader.riskSignal, (dataset, asset));
        vm.mockCall(address(ph), lookup, abi.encode(value, updatedAt, validUntil));
    }

    function testRegistersBorrowSelector() public {
        address recorder = address(uint160(uint256(keccak256("TriggerRecorder"))));
        bytes memory registration = abi.encodeCall(
            TriggerRecorder.registerFnCallTrigger,
            (policy.assertBorrowCleared.selector, ISingleCollateralPool.borrow.selector)
        );
        vm.mockCall(recorder, registration, "");
        vm.expectCall(recorder, registration);
        policy.triggers();
    }

    function testAcceptsCurrentClearanceAtFeedAgeLimit() public {
        setSyncTime(NOW - 30);
        setRow(1, NOW - 30, NOW + 270);
        policy.assertBorrowCleared();
    }

    function testRestrictionAndRecoveryRequireAnUpdatedSnapshot() public {
        setRow(1, NOW, NOW + 300);
        policy.assertBorrowCleared();

        vm.warp(NOW + 12);
        setSyncTime(NOW + 12);
        setRow(0, NOW + 10, NOW + 310);
        vm.expectRevert("Asset not cleared");
        policy.assertBorrowCleared();

        // A successful poll alone cannot turn a restriction into clearance.
        vm.warp(NOW + 24);
        setSyncTime(NOW + 24);
        vm.expectRevert("Asset not cleared");
        policy.assertBorrowCleared();

        vm.warp(NOW + 36);
        setSyncTime(NOW + 36);
        setRow(1, NOW + 34, NOW + 334);
        policy.assertBorrowCleared();
    }

    function testMissingIsDistinctFromRestriction() public {
        setRow(0, 0, 0);
        vm.expectRevert("Missing or future result");
        policy.assertBorrowCleared();
        setRow(0, NOW, NOW + 300);
        vm.expectRevert("Asset not cleared");
        policy.assertBorrowCleared();
    }

    function testRejectsUnknownStatus() public {
        setRow(2, NOW, NOW + 300);
        vm.expectRevert("Asset not cleared");
        policy.assertBorrowCleared();
    }

    function testExpiryBoundaryWithHealthyFeed() public {
        setRow(1, NOW - 299, NOW + 1);
        policy.assertBorrowCleared();
        vm.warp(NOW + 1);
        setSyncTime(NOW + 1);
        vm.expectRevert("Expired result");
        policy.assertBorrowCleared();
    }

    function testRejectsMissingFutureAndStaleFeed() public {
        setRow(1, NOW - 60, NOW + 240);
        setSyncTime(0);
        vm.expectRevert("Invalid feed time");
        policy.assertBorrowCleared();
        setSyncTime(NOW + 1);
        vm.expectRevert("Invalid feed time");
        policy.assertBorrowCleared();
        setSyncTime(NOW - 31);
        vm.expectRevert("Stale feed");
        policy.assertBorrowCleared();
    }

    function testRejectsFutureRowAndUnboundedApproval() public {
        setRow(1, NOW + 1, NOW + 300);
        vm.expectRevert("Missing or future result");
        policy.assertBorrowCleared();
        setRow(1, NOW, 253402300799);
        vm.expectRevert("Validity too long");
        policy.assertBorrowCleared();
        setRow(1, NOW, NOW + 301);
        vm.expectRevert("Validity too long");
        policy.assertBorrowCleared();
    }
}
