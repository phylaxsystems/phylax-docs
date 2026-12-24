// SPDX-License-Identifier: MIT
pragma solidity 0.8.29;

import {Test} from "forge-std/Test.sol";
import {CredibleTest} from "credible-std/CredibleTest.sol";
import {Sensitivity} from "credible-std/Sensitivity.sol";
import {TriggerRecorder} from "credible-std/TriggerRecorder.sol";
import {AnomalyLendingAssertion, ILendingActions} from "../src/AnomalyLending.a.sol";

contract LendingPoolFixture is ILendingActions {
    uint256 public debt;
    uint256 public collateral;

    function borrow(uint256 amount) external {
        require(amount != 0, "Zero borrow");
        debt += amount;
    }

    function withdrawCollateral(uint256 amount) external {
        collateral -= amount;
    }

    function supply(uint256 amount) external {
        collateral += amount;
    }

    function repay(uint256 amount) external {
        debt -= amount;
    }

    function tryBorrow(uint256 amount) external returns (bool) {
        try this.borrow(amount) {
            return true;
        } catch {
            return false;
        }
    }
}

// PCL 1.9.0 runs the policy body at transaction end in place of anomaly dispatch.
contract FlaggedLendingHarness is AnomalyLendingAssertion {
    constructor(address pool_) AnomalyLendingAssertion(pool_) {}

    function triggers() external view override {
        registerTxEndTrigger(this.checkLendingActions.selector);
    }
}

contract AnomalyLendingTest is Test, CredibleTest {
    LendingPoolFixture pool;

    function setUp() public {
        pool = new LendingPoolFixture();
    }

    function armFlaggedTransaction() internal {
        cl.assertion(
            address(pool),
            abi.encodePacked(type(FlaggedLendingHarness).creationCode, abi.encode(address(pool))),
            AnomalyLendingAssertion.checkLendingActions.selector
        );
    }

    function testFlaggedBorrowRejectsAndRollsBack() public {
        armFlaggedTransaction();
        vm.expectRevert(AnomalyLendingAssertion.FlaggedLendingAction.selector);
        pool.borrow(10);
        assertEq(pool.debt(), 0);
    }

    function testFlaggedCollateralWithdrawalRejectsAndRollsBack() public {
        pool.supply(10);
        armFlaggedTransaction();
        vm.expectRevert(AnomalyLendingAssertion.FlaggedLendingAction.selector);
        pool.withdrawCollateral(5);
        assertEq(pool.collateral(), 10);
    }

    function testFlaggedSupplyPasses() public {
        armFlaggedTransaction();
        pool.supply(10);
        assertEq(pool.collateral(), 10);
    }

    function testFlaggedRepayPasses() public {
        pool.borrow(10);
        armFlaggedTransaction();
        pool.repay(5);
        assertEq(pool.debt(), 5);
    }

    function testFlaggedFailedBorrowPasses() public {
        armFlaggedTransaction();
        assertFalse(pool.tryBorrow(0));
        assertEq(pool.debt(), 0);
    }
}

contract AnomalyLendingRegistrationTest is Test {
    function testRegistersWatchAnomalyForConfiguredPool() public {
        address pool = address(0x1234);
        AnomalyLendingAssertion policy = new AnomalyLendingAssertion(pool);
        address recorder = address(uint160(uint256(keccak256("TriggerRecorder"))));
        bytes memory registration = abi.encodeCall(
            TriggerRecorder.watchAnomaly, (pool, policy.checkLendingActions.selector, Sensitivity.RECOMMENDED)
        );
        vm.mockCall(recorder, registration, "");
        vm.expectCall(recorder, registration);
        policy.triggers();
    }
}
