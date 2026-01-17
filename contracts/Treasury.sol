// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/AccessControl.sol";

contract Treasury is AccessControl {
    bytes32 public constant EXECUTION_ROLE = keccak256("EXECUTION_ROLE");

    event FundsReceived(address sender, uint256 amount);
    event FundsReleased(address to, uint256 amount);

    constructor(address timelock) {
        // Grant the TimeLock contract the power to withdraw funds
        _grantRole(DEFAULT_ADMIN_ROLE, timelock);
        _grantRole(EXECUTION_ROLE, timelock);
    }

    // Allow the contract to receive ETH
    receive() external payable {
        emit FundsReceived(msg.sender, msg.value);
    }

    // The function to send money out
    function releaseFunds(address payable to, uint256 amount) external onlyRole(EXECUTION_ROLE) {
        require(address(this).balance >= amount, "Insufficient funds");
        
        (bool success, ) = to.call{value: amount}("");
        require(success, "Transfer failed");
        
        emit FundsReleased(to, amount);
    }
}