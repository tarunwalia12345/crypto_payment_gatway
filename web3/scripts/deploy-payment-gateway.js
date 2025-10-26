// scripts/deploy-payment-gateway.js
import hardhat from "hardhat";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";

dotenv.config();
const { ethers, network, run } = hardhat;

async function main() {
  console.log("🚀 Deploying Crypto Payment Gateway...");

  const [deployer] = await ethers.getSigners();
  console.log("Deployer:", deployer.address);

  const balance = await ethers.provider.getBalance(deployer.address);
  console.log("Balance:", ethers.formatEther(balance), "ETH");

  let usdtAddress, usdcAddress;

  // Handle Localhost or Hardhat networks
  if (network.name === "localhost" || network.name === "hardhat") {
    try {
      const __filename = fileURLToPath(import.meta.url);
      const __dirname = path.dirname(__filename);
      const tokenFilePath = path.join(__dirname, `deployed-tokens-${network.name}.json`);

      const tokenAddresses = JSON.parse(fs.readFileSync(tokenFilePath, "utf8"));
      usdtAddress = tokenAddresses.mockUSDT;
      usdcAddress = tokenAddresses.mockUSDC;

      console.log("Using previously deployed mock tokens:");
      console.log(`USDT: ${usdtAddress}`);
      console.log(`USDC: ${usdcAddress}`);
    } catch (error) {
      console.log(
        "❌ Mock tokens not found. Please run:\n" +
        "npx hardhat run scripts/deploy-mock-tokens.js --network localhost"
      );
      process.exit(1);
    }
  }

  // Handle testnets like Holesky
  else if (network.name === "holesky") {
    usdtAddress = process.env.HOLESKY_USDT_ADDRESS;
    usdcAddress = process.env.HOLESKY_USDC_ADDRESS;

    if (!usdtAddress || !usdcAddress) {
      console.log("Deploying mock tokens for Holesky...");
      const MockERC20 = await ethers.getContractFactory("MockERC20");

      const mockUSDT = await MockERC20.deploy(
        "Mock Tether USD",
        "USDT",
        6,
        ethers.parseUnits("1000000", 6)
      );
      await mockUSDT.waitForDeployment();
      usdtAddress = await mockUSDT.getAddress();

      const mockUSDC = await MockERC20.deploy(
        "Mock USD Coin",
        "USDC",
        6,
        ethers.parseUnits("1000000", 6)
      );
      await mockUSDC.waitForDeployment();
      usdcAddress = await mockUSDC.getAddress();

      console.log("Mock tokens deployed:");
      console.log(`USDT: ${usdtAddress}`);
      console.log(`USDC: ${usdcAddress}`);
    }
  }

  // Deploy the main contract
  console.log("\nDeploying CryptoPaymentGateway...");
  const CryptoPaymentGateway = await ethers.getContractFactory("CryptoPaymentGateway");
  const paymentGateway = await CryptoPaymentGateway.deploy(usdtAddress, usdcAddress);
  await paymentGateway.waitForDeployment();

  const gatewayAddress = await paymentGateway.getAddress();
  console.log("✅ CryptoPaymentGateway deployed to:", gatewayAddress);

  // Save deployment info
  const deploymentInfo = {
    network: network.name,
    chainId: network.config.chainId,
    deployer: deployer.address,
    timestamp: new Date().toISOString(),
    contracts: {
      CryptoPaymentGateway: gatewayAddress,
      USDT: usdtAddress,
      USDC: usdcAddress,
    },
    constructorArgs: [usdtAddress, usdcAddress],
  };

  const __filename = fileURLToPath(import.meta.url);
  const __dirname = path.dirname(__filename);
  const filePath = path.join(__dirname, `deployment-${network.name}.json`);
  fs.writeFileSync(filePath, JSON.stringify(deploymentInfo, null, 2));

  console.log("\n📜 === Deployment Summary ===");
  console.log(`Network: ${network.name} (Chain ID: ${network.config.chainId})`);
  console.log(`CryptoPaymentGateway: ${gatewayAddress}`);
  console.log(`USDT Token: ${usdtAddress}`);
  console.log(`USDC Token: ${usdcAddress}`);
  console.log(`Deployer: ${deployer.address}`);
  console.log(`Deployment info saved to: ${filePath}`);

  // Optional Etherscan verification
  if (network.name !== "localhost" && network.name !== "hardhat") {
    console.log("\n⏳ Waiting for block confirmations...");
    await paymentGateway.deploymentTransaction().wait(6);

    console.log("🔍 Verifying contract...");
    try {
      await run("verify:verify", {
        address: gatewayAddress,
        constructorArguments: [usdtAddress, usdcAddress],
      });
      console.log("✅ Contract verified successfully!");
    } catch (error) {
      console.log("❌ Contract verification failed:", error.message);
    }
  }

  console.log("\n✅ Next Steps:");
  console.log("1. Add this address to your frontend .env.local:");
  console.log(`   NEXT_PUBLIC_PAYMENT_GATEWAY_ADDRESS=${gatewayAddress}`);
  console.log("2. Restart your frontend server.");
}

main().catch((error) => {
  console.error("❌ Deployment failed:", error);
  process.exitCode = 1;
});
