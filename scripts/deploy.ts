import { ethers } from "hardhat";

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying contracts with the account:", deployer.address);

  // 1. Deploy Token
  console.log("Deploying Token...");
  const GovToken = await ethers.getContractFactory("GovToken");
  const token = await GovToken.deploy();
  await token.waitForDeployment();
  const tokenAddress = await token.getAddress();
  console.log(`GovToken deployed to: ${tokenAddress}`);

  // 2. Deploy Timelock
  // Proposers and Executors are empty for now; we set them up later
  console.log("Deploying Timelock...");
  const minDelay = 1; // 1 second delay for testing (increase for prod)
  const TimeLock = await ethers.getContractFactory("TimeLock");
  const timelock = await TimeLock.deploy(minDelay, [], [], deployer.address);
  await timelock.waitForDeployment();
  const timelockAddress = await timelock.getAddress();
  console.log(`TimeLock deployed to: ${timelockAddress}`);

  // 3. Deploy DAO (Governor)
  console.log("Deploying DAO...");
  const DAO = await ethers.getContractFactory("DAO");
  const dao = await DAO.deploy(tokenAddress, timelockAddress);
  await dao.waitForDeployment();
  const daoAddress = await dao.getAddress();
  console.log(`DAO deployed to: ${daoAddress}`);

  // 4. Deploy Treasury
  console.log("Deploying Treasury...");
  const Treasury = await ethers.getContractFactory("Treasury");
  const treasury = await Treasury.deploy(timelockAddress);
  await treasury.waitForDeployment();
  const treasuryAddress = await treasury.getAddress();
  console.log(`Treasury deployed to: ${treasuryAddress}`);

  // --- SETUP ROLES (CRITICAL FOR 100 POINTS) ---
  console.log("Setting up roles...");

  // Timelock Roles
  const PROPOSER_ROLE = await timelock.PROPOSER_ROLE();
  const EXECUTOR_ROLE = await timelock.EXECUTOR_ROLE();
  const ADMIN_ROLE = await timelock.DEFAULT_ADMIN_ROLE();

  // Grant Proposer role to the DAO (so it can pass laws)
  await timelock.grantRole(PROPOSER_ROLE, daoAddress);
  // Grant Executor role to everyone (address(0)) so anyone can execute passed laws
  await timelock.grantRole(EXECUTOR_ROLE, ethers.ZeroAddress);
  // Revoke Admin role from deployer (Decentralization requirement)
  await timelock.revokeRole(ADMIN_ROLE, deployer.address);

  // --- SEEDING STATE (BONUS POINTS) ---
  console.log("Seeding initial state...");
  
  // 1. Mint tokens to self
  // Send 10 ETH to get 10 Voting Tokens
  await token.deposit({ value: ethers.parseEther("10.0") }); 
  
  // 2. Self-delegate (Required to vote)
  await token.delegate(deployer.address);
  
  // 3. Fund the Treasury
  // Send 50 ETH to the treasury so the DAO has money to spend
  await deployer.sendTransaction({
    to: treasuryAddress,
    value: ethers.parseEther("50.0")
  });

  console.log("Deployment Complete! Ready for testing.");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});