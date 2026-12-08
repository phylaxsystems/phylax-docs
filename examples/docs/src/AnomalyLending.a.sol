// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {Assertion} from "credible-std/Assertion.sol";
import {AssertionSpec} from "credible-std/SpecRecorder.sol";
import {Sensitivity} from "credible-std/Sensitivity.sol";

interface ILendingActions {
    function borrow(uint256 amount) external;
    function withdrawCollateral(uint256 amount) external;
}

/// @notice Rejects flagged transactions that borrow or withdraw collateral from the pool.
contract AnomalyLendingAssertion is Assertion {
    error FlaggedLendingAction();

    address public immutable pool;

    constructor(address pool_) {
        require(pool_ != address(0), "Pool required");
        pool = pool_;
        registerAssertionSpec(AssertionSpec.Reshiram);
    }

    function triggers() external view virtual override {
        watchAnomaly(pool, this.checkLendingActions.selector, Sensitivity.RECOMMENDED);
    }

    function checkLendingActions() external view {
        if (
            _matchingCalls(pool, ILendingActions.borrow.selector, 1).length != 0
                || _matchingCalls(pool, ILendingActions.withdrawCollateral.selector, 1).length != 0
        ) revert FlaggedLendingAction();
    }
}
