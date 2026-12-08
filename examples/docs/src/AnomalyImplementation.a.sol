// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import {Assertion} from "credible-std/Assertion.sol";
import {AssertionSpec} from "credible-std/SpecRecorder.sol";
import {Sensitivity} from "credible-std/Sensitivity.sol";

contract AnomalyImplementationAssertion is Assertion {
    bytes32 internal constant IMPLEMENTATION_SLOT =
        bytes32(uint256(keccak256("eip1967.proxy.implementation")) - 1);

    address public immutable proxy;

    constructor(address proxy_) {
        require(proxy_ != address(0), "Proxy required");
        proxy = proxy_;
        registerAssertionSpec(AssertionSpec.Reshiram);
    }

    function triggers() external view virtual override {
        watchAnomaly(proxy, this.checkImplementation.selector, Sensitivity.RECOMMENDED);
    }

    function checkImplementation() external view {
        address beforeImpl = address(uint160(uint256(
            ph.loadStateAt(proxy, IMPLEMENTATION_SLOT, _preTx())
        )));
        address afterImpl = address(uint160(uint256(
            ph.loadStateAt(proxy, IMPLEMENTATION_SLOT, _postTx())
        )));
        require(beforeImpl == afterImpl, "Implementation changed");
    }
}
