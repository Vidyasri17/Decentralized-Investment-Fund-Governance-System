# CryptoVentures DAO Governance System

A production-grade, on-chain governance system inspired by Compound and OpenZeppelin standards. This protocol enables token holders to propose, vote on, and execute investment decisions in a decentralized manner, featuring quadratic voting for whale resistance and time-locked execution for security.

## 🏗 Architecture

The system is composed of four core smart contracts designed with Separation of Concerns:

1.  **GovToken.sol (ERC20Votes)**
    * Represents voting power.
    * **Feature:** Implements *Quadratic Voting* (Square Root of balance) to mitigate "Whale Dominance."
    * Supports vote delegation.

2.  **DAO.sol (Governor)**
    * The "Brain" of the system.
    * Manages proposal lifecycles: `Pending` -> `Active` -> `Succeeded` -> `Queued` -> `Executed`.
    * Enforces Quorum requirements (4% of supply).
    * **Note:** Voting period is currently set to **5 blocks** for rapid testing/demo purposes.

3.  **TimeLock.sol (TimelockController)**
    * The "Security Guard."
    * Enforces a mandatory delay (Timelock) between a passed vote and execution.
    * Prevents flash-attacks and allows users to exit before malicious changes occur.

4.  **Treasury.sol**
    * The "Vault."
    * Holds the DAO's funds (ETH).
    * **Access Control:** Only the `TimeLock` contract can withdraw funds. No single admin has control.

## 🚀 Getting Started

### Prerequisites
* Node.js & NPM
* Hardhat

### Installation

```bash
git clone <your-repo-url>
cd CryptoVenturesDAO
npm install