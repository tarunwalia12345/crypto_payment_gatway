"use client";

import { useState, useEffect } from "react";
import { useAccount, useWalletClient } from "wagmi";
import {
  FiDollarSign,
  FiClock,
  FiCheck,
  FiAlertCircle,
  FiRefreshCw,
  FiDownload,
  FiEye,
  FiCalendar,
  FiTrendingUp,
  FiSend,
  FiDatabase,
  FiShield,
  FiX,
} from "react-icons/fi";
import { TfiWallet } from "react-icons/tfi";
import { motion, AnimatePresence } from "framer-motion";
import Layout from "../components/Layout";
import { contractService } from "../services/contract";
import { TOKEN_NAMES, PAYMENT_TOKENS, PAYOUT_INTERVAL } from "../lib/constants";
import toast from "react-hot-toast";
import ABI from "../web3/artifacts/contracts/CryptoPaymentGateway.sol/CryptoPaymentGateway.json";

const Payouts = () => {
  const { address, isConnected } = useAccount();
  const { data: walletClient } = useWalletClient();

  const [payoutData, setPayoutData] = useState({
    pending: { ETH: "0", USDT: "0", USDC: "0" },
    analytics: {
      totalTransactions: 0,
      totalProducts: 0,
      lastPayoutTime: 0,
    },
    history: [],
    loading: true,
  });

  const [processingPayout, setProcessingPayout] = useState(null);
  const [showPayoutModal, setShowPayoutModal] = useState(false);
  const [selectedToken, setSelectedToken] = useState(null);

  const CONTRACT_ABI = ABI.abi;

  useEffect(() => {
    if (isConnected && address) {
      loadPayoutData();
    }
  }, [isConnected, address]);

  const loadPayoutData = async () => {
    try {
      setPayoutData((prev) => ({ ...prev, loading: true }));

      const contract = contractService.getReadOnlyContract(CONTRACT_ABI);

      const pendingResult = await contractService.getPendingPayouts(contract, address);
      const analyticsResult = await contractService.getMerchantAnalytics(contract, address);
      const historyResult =
        (await contractService.getPayoutHistory?.(contract)) || { success: false };

      setPayoutData({
        pending: pendingResult.success
          ? pendingResult.data
          : { ETH: "0", USDT: "0", USDC: "0" },
        analytics: analyticsResult.success
          ? analyticsResult.data
          : { totalTransactions: 0, totalProducts: 0, lastPayoutTime: 0 },
        history: historyResult.success
          ? historyResult.data.filter((p) => p.merchant === address)
          : [],
        loading: false,
      });
    } catch (error) {
      console.error("Error loading payout data:", error);
      toast.error("Failed to load payout data");
      setPayoutData((prev) => ({ ...prev, loading: false }));
    }
  };

  const handleProcessPayout = async (token) => {
    try {
      if (!walletClient) {
        toast.error("Please connect your wallet");
        return;
      }

      setProcessingPayout(token);
      const contract = await contractService.getContractWithWagmi(walletClient, CONTRACT_ABI);
      const result = await contractService.processPayout(contract, address, token);

      if (result.success) {
        toast.success(`${TOKEN_NAMES[token]} payout processed successfully!`);
        await loadPayoutData();
      } else {
        toast.error(result.error || "Failed to process payout");
      }
    } catch (error) {
      console.error("Error processing payout:", error);
      toast.error("Failed to process payout");
    } finally {
      setProcessingPayout(null);
    }
  };

  const canProcessPayout = (token) => {
    const pendingAmount = parseFloat(payoutData.pending[token] || "0");
    if (pendingAmount <= 0) return false;

    const lastPayoutTime = payoutData.analytics?.lastPayoutTime || 0;
    const now = Math.floor(Date.now() / 1000);

    return now - parseInt(lastPayoutTime) >= PAYOUT_INTERVAL;
  };

  const getNextPayoutTime = () => {
    const lastPayoutTime = payoutData.analytics?.lastPayoutTime || 0;
    const nextPayoutTime = parseInt(lastPayoutTime) + PAYOUT_INTERVAL;
    const now = Math.floor(Date.now() / 1000);
    if (nextPayoutTime <= now) return "Available now";

    const timeLeft = nextPayoutTime - now;
    const days = Math.floor(timeLeft / (24 * 60 * 60));
    const hours = Math.floor((timeLeft % (24 * 60 * 60)) / (60 * 60));
    return days > 0 ? `${days}d ${hours}h` : `${hours}h`;
  };

  const getTotalPendingValue = () => {
    const ethValue = parseFloat(payoutData.pending.ETH || "0") * 2500;
    const usdtValue = parseFloat(payoutData.pending.USDT || "0");
    const usdcValue = parseFloat(payoutData.pending.USDC || "0");
    return ethValue + usdtValue + usdcValue;
  };

  const openPayoutModal = (token) => {
    setSelectedToken(token);
    setShowPayoutModal(true);
  };

  return (
    <Layout title="Payouts">
      <div className="min-h-screen space-y-8">
        {/* HEADER */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <TfiWallet className="h-8 w-8 text-green-300" />
            <h1 className="text-3xl font-bold text-white">Merchant Payouts</h1>
          </div>
          <button
            onClick={loadPayoutData}
            disabled={payoutData.loading}
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
          >
            <FiRefreshCw className={`mr-2 ${payoutData.loading ? "animate-spin" : ""}`} />
            Refresh
          </button>
        </div>

        {/* STAT CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard title="💰 Total Pending" value={`$${getTotalPendingValue().toLocaleString()}`} />
          <StatCard
            title="📦 Total Products"
            value={payoutData.analytics?.totalProducts?.toLocaleString() || "--"}
          />
          <StatCard title="⏰ Next Payout" value={getNextPayoutTime()} />
          <StatCard
            title="💳 Total Transactions"
            value={payoutData.analytics?.totalTransactions?.toLocaleString() || "--"}
          />
        </div>

        {/* PENDING PAYOUTS */}
        <PendingPayouts
          payoutData={payoutData}
          canProcessPayout={canProcessPayout}
          processingPayout={processingPayout}
          openPayoutModal={openPayoutModal}
        />

        {/* HISTORY */}
        <PayoutHistory payoutData={payoutData} />

        {/* CONFIRMATION MODAL */}
        <PayoutConfirmationModal
          isOpen={showPayoutModal}
          onClose={() => {
            setShowPayoutModal(false);
            setSelectedToken(null);
          }}
          token={selectedToken}
          amount={selectedToken ? payoutData.pending[selectedToken] : "0"}
          onConfirm={handleProcessPayout}
        />
      </div>
    </Layout>
  );
};

const StatCard = ({ title, value }) => (
  <div className="p-6 rounded-xl bg-gray-800 border border-gray-700">
    <p className="text-sm text-gray-400">{title}</p>
    <p className="text-2xl font-bold text-white mt-2">{value}</p>
  </div>
);

const PendingPayouts = ({ payoutData, canProcessPayout, processingPayout, openPayoutModal }) => (
  <div className="p-6 rounded-xl bg-gray-800 border border-gray-700">
    <h2 className="text-xl font-semibold text-white mb-4">Pending Withdrawals</h2>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {Object.keys(payoutData.pending).map((token) => (
        <div key={token} className="p-4 bg-gray-900 border border-gray-700 rounded-xl">
          <p className="text-gray-400 text-sm mb-2">{TOKEN_NAMES[token]}</p>
          <p className="text-2xl text-white font-bold mb-3">
            {parseFloat(payoutData.pending[token] || "0").toFixed(4)} {token}
          </p>
          <button
            onClick={() => openPayoutModal(token)}
            disabled={!canProcessPayout(token) || processingPayout === token}
            className="w-full bg-green-600 text-white py-2 rounded-lg disabled:opacity-50 flex items-center justify-center"
          >
            {processingPayout === token ? (
              <>
                <FiRefreshCw className="animate-spin mr-2" /> Processing...
              </>
            ) : (
              "Withdraw"
            )}
          </button>
        </div>
      ))}
    </div>
  </div>
);

const PayoutHistory = ({ payoutData }) => (
  <div className="p-6 rounded-xl bg-gray-800 border border-gray-700">
    <h2 className="text-xl font-semibold text-white mb-4">Payout History</h2>
    {payoutData.history.length === 0 ? (
      <p className="text-gray-400">No payout history yet.</p>
    ) : (
      <table className="w-full text-left text-sm text-white">
        <thead className="text-gray-400 border-b border-gray-700">
          <tr>
            <th className="py-2">Date</th>
            <th>Token</th>
            <th>Amount</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {payoutData.history.map((payout, i) => (
            <tr key={i} className="border-b border-gray-700">
              <td className="py-2">{new Date(payout.timestamp * 1000).toLocaleDateString()}</td>
              <td>{TOKEN_NAMES[payout.token]}</td>
              <td>{payout.formattedAmount}</td>
              <td className="text-green-400">✅ Completed</td>
            </tr>
          ))}
        </tbody>
      </table>
    )}
  </div>
);

const PayoutConfirmationModal = ({ isOpen, onClose, token, amount, onConfirm }) => {
  if (!isOpen || !token) return null;
  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <div className="bg-gray-900 border border-gray-700 rounded-xl p-6 max-w-md w-full text-white">
          <h3 className="text-lg font-bold mb-4">Confirm Withdrawal</h3>
          <p className="mb-4">
            Withdraw{" "}
            <span className="font-bold">
              {parseFloat(amount).toFixed(4)} {token}
            </span>{" "}
            to your wallet?
          </p>
          <div className="flex space-x-3">
            <button
              onClick={onClose}
              className="flex-1 py-2 border border-gray-600 rounded-lg text-gray-300 hover:bg-gray-800"
            >
              Cancel
            </button>
            <button
              onClick={() => {
                onConfirm(token);
                onClose();
              }}
              className="flex-1 py-2 bg-green-600 rounded-lg"
            >
              Confirm
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default Payouts;
  