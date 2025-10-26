import { useState, useEffect } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { useRouter } from "next/router";
import { useAccount, useWalletClient } from "wagmi";
import {
  FiHome,
  FiShoppingBag,
  FiCreditCard,
  FiUsers,
  FiBarChart,
  FiSettings,
  FiMenu,
  FiX,
  FiShield,
  FiDollarSign,
  FiFileText,
  FiLock,
} from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import { contractService } from "../services/contract";
import ABI from "../web3/artifacts/contracts/CryptoPaymentGateway.sol/CryptoPaymentGateway.json";

const Sidebar = ({ isOpen, setIsOpen }) => {
  const router = useRouter();
  const { address, isConnected } = useAccount();
  const { data: walletClient } = useWalletClient();

  const [isAdmin, setIsAdmin] = useState(false);

  const CONTRACT_ABI = ABI.abi;

  const navigation = [
    { name: "Dashboard", href: "/dashboard", icon: FiHome },
    { name: "Products", href: "/products", icon: FiShoppingBag },
    { name: "Payments", href: "/payments", icon: FiCreditCard },
    { name: "KYC Management", href: "/kyc", icon: FiShield },
    { name: "Analytics", href: "/analytics", icon: FiBarChart },
    { name: "Transactions", href: "/transactions", icon: FiFileText },
    { name: "Payouts", href: "/payouts", icon: FiDollarSign },
  ];

  const adminNavigation = [
    { name: "Users", href: "/users", icon: FiUsers },
    { name: "Admin", href: "/admin", icon: FiLock },
  ];

  const sidebarVariants = {
    open: {
      x: 0,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 40,
      },
    },
    closed: {
      x: "-100%",
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 40,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (index) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: index * 0.05,
        type: "spring",
        stiffness: 300,
        damping: 40,
      },
    }),
  };

  useEffect(() => {
    if (isConnected && address) {
      checkAdminAccess();
    }
  }, [isConnected, address]);

  const checkAdminAccess = async () => {
    try {
      const contract = contractService.getReadOnlyContract(CONTRACT_ABI);

      // Check if user is owner
      const owner = await contract.owner();
      const isOwner = owner.toLowerCase() === address.toLowerCase();

      setIsAdmin(isOwner);

      console.log(isOwner);
    } catch (error) {
      console.error("Error checking admin access:", error);
    }
  };

  return (
    <>
      {/* Mobile overlay with enhanced backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
            onClick={() => setIsOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Enhanced Sidebar */}
      <motion.aside
        variants={sidebarVariants}
        animate={isOpen ? "open" : "closed"}
        className="fixed inset-y-0 left-0 z-50 w-64 lg:relative lg:z-0 lg:translate-x-0 overflow-hidden"
        style={{ backgroundColor: "#0F0B13" }}
      >
        {/* Animated background effects */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-purple-600/10 to-pink-600/10 rounded-full blur-2xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-0 w-40 h-40 bg-gradient-to-tl from-blue-600/10 to-cyan-600/10 rounded-full blur-2xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-gradient-to-r from-green-600/10 to-teal-600/10 rounded-full blur-2xl animate-pulse delay-2000"></div>
        </div>

        {/* Glass effect overlay */}
        <div
          className="absolute inset-0 backdrop-blur-xl border-r"
          style={{
            background:
              "linear-gradient(135deg, rgba(15, 11, 19, 0.95) 0%, rgba(26, 22, 37, 0.95) 50%, rgba(15, 11, 19, 0.95) 100%)",
            borderColor: "rgba(139, 92, 246, 0.2)",
          }}
        ></div>

        <div className="relative z-10 flex h-full flex-col">
          {/* Enhanced Header */}
          <div className="flex items-center justify-between p-6 border-b border-purple-500/20 relative">
            {/* Header gradient glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600/5 via-pink-600/5 to-blue-600/5"></div>

            <div className="flex items-center space-x-3 relative z-10">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl blur opacity-75 group-hover:opacity-100 transition duration-200"></div>
                <div className="relative flex h-12 w-12 items-center justify-center bg-gradient-to-br from-purple-600 via-pink-600 to-blue-600 rounded-xl shadow-lg">
                  <FiCreditCard className="h-7 w-7 text-white" />
                </div>
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                  CryptoPay
                </h1>
                <p className="text-xs text-gray-400 font-medium">
                  Blockchain Gateway
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="lg:hidden relative group p-2 rounded-xl bg-gradient-to-r from-red-600/20 to-pink-600/20 hover:from-red-600/30 hover:to-pink-600/30 transition-all duration-300 backdrop-blur-sm border border-red-500/20"
            >
              <FiX className="h-5 w-5 text-red-300 group-hover:text-white transition-colors" />
            </button>
          </div>

          {/* Enhanced Navigation */}
          <nav className="flex-1 overflow-y-auto p-6 space-y-2">
            <motion.div
              initial="hidden"
              animate="visible"
              className="space-y-2"
            >
              {navigation.map((item, index) => {
                const isActive = router.pathname === item.href;
                return (
                  <motion.div
                    key={item.name}
                    variants={itemVariants}
                    custom={index}
                  >
                    <Link
                      href={item.href}
                      className={`group relative flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 overflow-hidden ${
                        isActive
                          ? "text-white"
                          : "text-gray-300 hover:text-white"
                      }`}
                      onClick={() => setIsOpen(false)}
                    >
                      {/* Active background with animated gradient */}
                      {isActive && (
                        <motion.div
                          layoutId="activeTab"
                          className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 rounded-xl"
                          initial={false}
                          transition={{
                            type: "spring",
                            stiffness: 300,
                            damping: 40,
                          }}
                        />
                      )}

                      {/* Hover background */}
                      {!isActive && (
                        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/10 to-pink-600/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      )}

                      {/* Glowing border on hover */}
                      <div
                        className={`absolute inset-0 rounded-xl border transition-all duration-300 ${
                          isActive
                            ? "border-purple-400/50 shadow-lg shadow-purple-500/25"
                            : "border-transparent group-hover:border-purple-500/30"
                        }`}
                      ></div>

                      <div className="relative z-10 flex items-center space-x-3">
                        <div
                          className={`p-1.5 rounded-lg transition-all duration-300 ${
                            isActive
                              ? "bg-white/20"
                              : "bg-gradient-to-br from-purple-600/20 to-pink-600/20 group-hover:from-purple-600/30 group-hover:to-pink-600/30"
                          }`}
                        >
                          <item.icon
                            className={`h-5 w-5 transition-colors duration-300 ${
                              isActive
                                ? "text-white"
                                : "text-purple-300 group-hover:text-white"
                            }`}
                          />
                        </div>
                        <span className="font-medium">{item.name}</span>

                        {/* Active indicator */}
                        {isActive && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="ml-auto w-2 h-2 bg-white rounded-full shadow-lg"
                          />
                        )}
                      </div>
                    </Link>
                  </motion.div>
                );
              })}

              {isAdmin &&
                adminNavigation.map((item, index) => {
                  const isActive = router.pathname === item.href;
                  return (
                    <motion.div
                      key={item.name}
                      variants={itemVariants}
                      custom={index}
                    >
                      <Link
                        href={item.href}
                        className={`group relative flex items-center space-x-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 overflow-hidden ${
                          isActive
                            ? "text-white"
                            : "text-gray-300 hover:text-white"
                        }`}
                        onClick={() => setIsOpen(false)}
                      >
                        {/* Active background with animated gradient */}
                        {isActive && (
                          <motion.div
                            layoutId="activeTab"
                            className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 rounded-xl"
                            initial={false}
                            transition={{
                              type: "spring",
                              stiffness: 300,
                              damping: 40,
                            }}
                          />
                        )}

                        {/* Hover background */}
                        {!isActive && (
                          <div className="absolute inset-0 bg-gradient-to-r from-purple-600/10 to-pink-600/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        )}

                        {/* Glowing border on hover */}
                        <div
                          className={`absolute inset-0 rounded-xl border transition-all duration-300 ${
                            isActive
                              ? "border-purple-400/50 shadow-lg shadow-purple-500/25"
                              : "border-transparent group-hover:border-purple-500/30"
                          }`}
                        ></div>

                        <div className="relative z-10 flex items-center space-x-3">
                          <div
                            className={`p-1.5 rounded-lg transition-all duration-300 ${
                              isActive
                                ? "bg-white/20"
                                : "bg-gradient-to-br from-purple-600/20 to-pink-600/20 group-hover:from-purple-600/30 group-hover:to-pink-600/30"
                            }`}
                          >
                            <item.icon
                              className={`h-5 w-5 transition-colors duration-300 ${
                                isActive
                                  ? "text-white"
                                  : "text-purple-300 group-hover:text-white"
                              }`}
                            />
                          </div>
                          <span className="font-medium">{item.name}</span>

                          {/* Active indicator */}
                          {isActive && (
                            <motion.div
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              className="ml-auto w-2 h-2 bg-white rounded-full shadow-lg"
                            />
                          )}
                        </div>
                      </Link>
                    </motion.div>
                  );
                })}
            </motion.div>
          </nav>

          {/* Enhanced Footer */}
          <div className="p-6 border-t border-purple-500/20 relative">
            {/* Footer gradient glow */}
            <div className="absolute inset-0 bg-gradient-to-t from-purple-600/5 to-transparent"></div>

            <div
              className="relative backdrop-blur-sm rounded-xl p-4 border border-purple-500/20 overflow-hidden"
              style={{
                background:
                  "linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(236, 72, 153, 0.1) 50%, rgba(59, 130, 246, 0.1) 100%)",
              }}
            >
              {/* Animated background particles for footer */}
              <div className="absolute top-0 left-0 w-8 h-8 bg-gradient-to-br from-green-500/20 to-teal-500/20 rounded-full blur-xl animate-pulse"></div>
              <div className="absolute bottom-0 right-0 w-6 h-6 bg-gradient-to-tl from-blue-500/20 to-purple-500/20 rounded-full blur-xl animate-pulse delay-1000"></div>

              <div className="relative flex items-center space-x-3">
                <div className="relative group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-green-500 to-teal-500 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-200"></div>
                  <div className="relative flex h-10 w-10 items-center justify-center bg-gradient-to-br from-green-500 to-teal-500 rounded-full shadow-lg">
                    <FiShield className="h-5 w-5 text-white" />
                  </div>
                </div>
                <div>
                  <p className="text-sm font-bold bg-gradient-to-r from-green-400 to-teal-400 bg-clip-text text-transparent">
                    Ultra Secure
                  </p>
                  <p className="text-xs text-gray-400">
                    Web3 Blockchain Powered
                  </p>
                </div>

                {/* Pulse indicator */}
                <div className="ml-auto">
                  <div className="w-3 h-3 bg-gradient-to-r from-green-400 to-teal-400 rounded-full animate-pulse shadow-lg shadow-green-500/50"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced scrollbar styling */}
        <style jsx>{`
          nav::-webkit-scrollbar {
            width: 6px;
          }

          nav::-webkit-scrollbar-track {
            background: rgba(139, 92, 246, 0.1);
            border-radius: 3px;
          }

          nav::-webkit-scrollbar-thumb {
            background: linear-gradient(135deg, #8b5cf6, #ec4899);
            border-radius: 3px;
          }

          nav::-webkit-scrollbar-thumb:hover {
            background: linear-gradient(135deg, #7c3aed, #db2777);
          }
        `}</style>
      </motion.aside>
    </>
  );
};

export default Sidebar;
