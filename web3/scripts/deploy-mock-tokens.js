// scripts/deploy-mock-tokens.js
import hardhat from "hardhat";
import fs from "fs";

const { ethers, network, run } = hardhat;

async function main() {
  console.log("🚀 Deploying Mock ERC20 tokens...");

  // Get deployer account
  const [deployer] = await ethers.getSigners();
  console.log("Deployer address:", deployer.address);

  const balance = await ethers.provider.getBalance(deployer.address);
  console.log("Deployer balance:", ethers.formatEther(balance), "ETH");

  // Deploy Mock USDT
  console.log("\nDeploying Mock USDT...");
  const MockERC20 = await ethers.getContractFactory("MockERC20");
  const mockUSDT = await MockERC20.deploy(
    "Mock Tether USD",
    "USDT",
    6,
    ethers.parseUnits("1000000", 6)
  );
  await mockUSDT.waitForDeployment();
  console.log("✅ Mock USDT deployed to:", await mockUSDT.getAddress());

  // Deploy Mock USDC
  console.log("\nDeploying Mock USDC...");
  const mockUSDC = await MockERC20.deploy(
    "Mock USD Coin",
    "USDC",
    6,
    ethers.parseUnits("1000000", 6)
  );
  await mockUSDC.waitForDeployment();
  console.log("✅ Mock USDC deployed to:", await mockUSDC.getAddress());

  // Save addresses to a JSON file
  const addresses = {
    mockUSDT: await mockUSDT.getAddress(),
    mockUSDC: await mockUSDC.getAddress(),
    network: network.name,
    deployer: deployer.address,
  };

  const fileName = `deployed-tokens-${network.name}.json`;
  fs.writeFileSync(fileName, JSON.stringify(addresses, null, 2));

  console.log("\n📜 === Mock Tokens Deployment Summary ===");
  console.log(`Network: ${network.name}`);
  console.log(`Mock USDT: ${await mockUSDT.getAddress()}`);
  console.log(`Mock USDC: ${await mockUSDC.getAddress()}`);
  console.log(`Addresses saved to: ${fileName}`);

  // Optional: Verify on Etherscan
  if (network.name !== "localhost" && network.name !== "hardhat") {
    console.log("\n⏳ Waiting for block confirmations...");
    await mockUSDT.deploymentTransaction().wait(6);
    await mockUSDC.deploymentTransaction().wait(6);

    console.log("🔍 Verifying contracts on Etherscan...");

    try {
      await run("verify:verify", {
        address: await mockUSDT.getAddress(),
        constructorArguments: [
          "Mock Tether USD",
          "USDT",
          6,
          ethers.parseUnits("1000000", 6),
        ],
      });
      console.log("✅ Mock USDT verified!");
    } catch (error) {
      console.log("❌ Mock USDT verification failed:", error.message);
    }

    try {
      await run("verify:verify", {
        address: await mockUSDC.getAddress(),
        constructorArguments: [
          "Mock USD Coin",
          "USDC",
          6,
          ethers.parseUnits("1000000", 6),
        ],
      });
      console.log("✅ Mock USDC verified!");
    } catch (error) {
      console.log("❌ Mock USDC verification failed:", error.message);
    }
  }
}

main().catch((error) => {
  console.error("❌ Deployment failed:", error);
  process.exitCode = 1;
});
