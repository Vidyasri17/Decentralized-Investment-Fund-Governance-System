// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Permit.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Votes.sol";

contract GovToken is ERC20, ERC20Permit, ERC20Votes {
    constructor() ERC20("CryptoVentures", "CVT") ERC20Permit("CryptoVentures") {}

    // 1. Members deposit ETH to get Votes
    function deposit() external payable {
        _mint(msg.sender, msg.value); 
    }

    // 2. Override for "Whale Dominance" (Quadratic Voting Logic)
    function getVotes(address account) public view virtual override returns (uint256) {
        uint256 rawBalance = super.getVotes(account);
        return sqrt(rawBalance); 
    }

    function sqrt(uint y) internal pure returns (uint z) {
        if (y > 3) {
            z = y;
            uint x = y / 2 + 1;
            while (x < z) {
                z = x;
                x = (y / x + x) / 2;
            }
        } else if (y != 0) {
            z = 1;
        }
    }
    
    // Required overrides for OpenZeppelin 5.0
    function _update(address from, address to, uint256 value) internal override(ERC20, ERC20Votes) {
        super._update(from, to, value);
    }

    function nonces(address owner) public view override(ERC20Permit, Nonces) returns (uint256) {
        return super.nonces(owner);
    }
}