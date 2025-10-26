import { getDefaultConfig } from "@rainbow-me/rainbowkit";
import { localhost } from "wagmi/chains";

// Ensure env variables exist
const projectId = process.env.NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID;

if (!projectId) {
  throw new Error(
    "❌ WalletConnect Project ID is missing. Please set NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID in your .env.local file."
  );
}

export const config = getDefaultConfig({
  appName: process.env.NEXT_PUBLIC_APP_NAME || "CryptoPaymentGateway",
  projectId,
  chains: [localhost],
  ssr: true,
});
