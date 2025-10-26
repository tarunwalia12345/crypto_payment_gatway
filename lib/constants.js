import { localhost } from "wagmi/chains";

// Contract Addresses with fallbacks for localhost development
export const CONTRACT_ADDRESSES = {
  PAYMENT_GATEWAY:
    process.env.NEXT_PUBLIC_PAYMENT_GATEWAY_ADDRESS ||
    "0x9fE46736679d2D9a65F0992F2272dE9f3c7fa6e0",

  // Token addresses with fallbacks
  USDT:
    process.env.NEXT_PUBLIC_USDT_ADDRESS ||
    "0x5FbDB2315678afecb367f032d93F642f64180aa3",
  USDC:
    process.env.NEXT_PUBLIC_USDC_ADDRESS ||
    "0xe7f1725E7734CE288F8367e1Bb143E90bb3F0512",
};

// Helper function to get token address based on network
export const getTokenAddress = (tokenSymbol) => {
  const networkName = process.env.NEXT_PUBLIC_NETWORK || "localhost";

  // For production networks, you might want different addresses per network
  switch (networkName) {
    case "mainnet":
      return {
        USDT: "0xdAC17F958D2ee523a2206206994597C13D831ec7", // Real USDT
        USDC: "0xA0b86a33E6Ff5C0164C9c20E68040A9Cd89B48C2", // Real USDC
      }[tokenSymbol];

    case "holesky":
      return {
        USDT: process.env.NEXT_PUBLIC_HOLESKY_USDT_ADDRESS || "0x...", // Holesky USDT
        USDC: process.env.NEXT_PUBLIC_HOLESKY_USDC_ADDRESS || "0x...", // Holesky USDC
      }[tokenSymbol];

    case "localhost":
    default:
      return CONTRACT_ADDRESSES[tokenSymbol];
  }
};

// Payment Tokens
export const PAYMENT_TOKENS = {
  ETH: 0,
  USDT: 1,
  USDC: 2,
};

export const TOKEN_NAMES = {
  0: "ETH",
  1: "USDT",
  2: "USDC",
};

// Token configurations
export const TOKEN_CONFIG = {
  ETH: {
    symbol: "ETH",
    name: "Ethereum",
    decimals: 18,
    color: "#627EEA",
    icon: "⚡",
    address: null, // Native token
  },
  USDT: {
    symbol: "USDT",
    name: "Tether USD",
    decimals: 6,
    color: "#26A17B",
    icon: "💵",
    getAddress: () => getTokenAddress("USDT"),
  },
  USDC: {
    symbol: "USDC",
    name: "USD Coin",
    decimals: 6,
    color: "#2775CA",
    icon: "💰",
    getAddress: () => getTokenAddress("USDC"),
  },
};

// KYC Status
export const KYC_STATUS = {
  NotSubmitted: 0,
  Pending: 1,
  Approved: 2,
  Rejected: 3,
  Cancelled: 4,
};

export const KYC_STATUS_NAMES = {
  0: "Not Submitted",
  1: "Pending",
  2: "Approved",
  3: "Rejected",
  4: "Cancelled",
};

// Product Status
export const PRODUCT_STATUS = {
  Active: 0,
  Deactivated: 1,
  Paused: 2,
};

export const PRODUCT_STATUS_NAMES = {
  0: "Active",
  1: "Deactivated",
  2: "Paused",
};

// Pinata Configuration
export const PINATA_CONFIG = {
  API_KEY: process.env.NEXT_PUBLIC_PINATA_API_KEY,
  SECRET_KEY: process.env.NEXT_PUBLIC_PINATA_SECRET_API_KEY,
  JWT: process.env.NEXT_PUBLIC_PINATA_JWT,
  GATEWAY: process.env.NEXT_PUBLIC_PINATA_GATEWAY,
};

// Fee Constants
export const MAX_FEE_RATE = 1000; // 10%
export const PAYOUT_INTERVAL = 7 * 24 * 60 * 60; // 7 days in seconds

// Validation function to check if all required addresses are set
export const validateContractAddresses = () => {
  const issues = [];

  if (!CONTRACT_ADDRESSES.PAYMENT_GATEWAY) {
    issues.push("PAYMENT_GATEWAY address is missing");
  }

  if (!getTokenAddress("USDT")) {
    issues.push("USDT address is missing");
  }

  if (!getTokenAddress("USDC")) {
    issues.push("USDC address is missing");
  }

  if (issues.length > 0) {
    console.warn("⚠️ Contract address issues:", issues);
    console.warn("Please check your .env.local file");
  }

  return issues.length === 0;
};

// Debug function to log current configuration
export const debugConfiguration = () => {
  console.log("🔧 Contract Configuration:");
  console.log("  Network:", process.env.NEXT_PUBLIC_NETWORK || "localhost");
  console.log("  Payment Gateway:", CONTRACT_ADDRESSES.PAYMENT_GATEWAY);
  console.log("  USDT Address:", getTokenAddress("USDT"));
  console.log("  USDC Address:", getTokenAddress("USDC"));

  validateContractAddresses();
};
