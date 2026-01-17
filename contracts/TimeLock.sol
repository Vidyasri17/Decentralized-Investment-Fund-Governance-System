// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/governance/TimelockController.sol";

contract TimeLock is TimelockController {
    // We just pass the setup values to the parent OpenZeppelin contract
    // minDelay: How long to wait (in seconds)
    // proposers: Who can suggest new delays (Usually the DAO)
    // executors: Who can execute the transaction (Usually anyone)
    constructor(
        uint256 minDelay,
        address[] memory proposers,
        address[] memory executors,
        address admin
    ) TimelockController(minDelay, proposers, executors, admin) {}
}