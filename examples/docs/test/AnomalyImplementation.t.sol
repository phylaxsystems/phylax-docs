// SPDX-License-Identifier: MIT
pragma solidity 0.8.29;

import {Test} from "forge-std/Test.sol";
import {CredibleTest} from "credible-std/CredibleTest.sol";
import {TriggerRecorder} from "credible-std/TriggerRecorder.sol";
import {Sensitivity} from "credible-std/Sensitivity.sol";
import {AnomalyImplementationAssertion} from "../src/AnomalyImplementation.a.sol";

contract ProxyImplementationFixture {
    bytes32 internal constant IMPLEMENTATION_SLOT =
        bytes32(uint256(keccak256("eip1967.proxy.implementation")) - 1);

    constructor() { change(address(0x1234)); }

    function implementation() public view returns (address value) {
        bytes32 slot = IMPLEMENTATION_SLOT;
        assembly { value := sload(slot) }
    }

    function change(address next) public {
        bytes32 slot = IMPLEMENTATION_SLOT;
        assembly { sstore(slot, next) }
    }

    function changeAndRestore(address next) external {
        address previous = implementation();
        this.change(next);
        this.change(previous);
    }
}

// PCL 1.9.0 has no anomaly dispatch. Exercise the same body at transaction end.
contract TxEndImplementationHarness is AnomalyImplementationAssertion {
    constructor(address proxy_) AnomalyImplementationAssertion(proxy_) {}

    function triggers() external view override {
        registerTxEndTrigger(this.checkImplementation.selector);
    }
}

contract AnomalyImplementationTest is Test, CredibleTest {
    ProxyImplementationFixture target;

    function setUp() public { target = new ProxyImplementationFixture(); }

    function arm() internal {
        cl.assertion(
            address(target),
            abi.encodePacked(type(TxEndImplementationHarness).creationCode, abi.encode(address(target))),
            AnomalyImplementationAssertion.checkImplementation.selector
        );
    }

    function testUnchangedImplementationPasses() public {
        arm();
        target.change(address(0x1234));
        assertEq(target.implementation(), address(0x1234));
    }

    function testChangedImplementationRejectsAndRollsBack() public {
        arm();
        vm.expectRevert(bytes("Implementation changed"));
        target.change(address(0x5678));
        assertEq(target.implementation(), address(0x1234));
    }

    function testRestoredImplementationPassesEndpointCheck() public {
        arm();
        target.changeAndRestore(address(0x5678));
        assertEq(target.implementation(), address(0x1234));
    }
}

// Check the displayed trigger arguments independently of model dispatch.
contract AnomalyRegistrationTest is Test {
    function testRegistersWatchAnomalyForConfiguredProxy() public {
        address proxy = address(0x1234);
        AnomalyImplementationAssertion policy = new AnomalyImplementationAssertion(proxy);
        address recorder = address(uint160(uint256(keccak256("TriggerRecorder"))));
        bytes memory registration = abi.encodeCall(
            TriggerRecorder.watchAnomaly,
            (proxy, policy.checkImplementation.selector, Sensitivity.RECOMMENDED)
        );
        vm.mockCall(recorder, registration, "");
        vm.expectCall(recorder, registration);
        policy.triggers();
    }

    function testRejectsZeroProxy() public {
        vm.expectRevert(bytes("Proxy required"));
        new AnomalyImplementationAssertion(address(0));
    }
}
