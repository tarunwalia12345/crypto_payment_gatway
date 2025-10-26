import { useState, useEffect } from "react";
import { ConnectButton } from "@rainbow-me/rainbowkit";
import { useAccount } from "wagmi";
import { FiMenu, FiBell, FiSearch } from "react-icons/fi";
import { motion } from "framer-motion";
import Sidebar from "./Sidebar";
import toast, { Toaster } from "react-hot-toast";

const Layout = ({ children, title = "CryptoPayment Gateway" }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mounted, setMounted] = useState(false);
  const { address, isConnected } = useAccount();

  useEffect(() => {
    setMounted(true);
  }, []);

  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    in: { opacity: 1, y: 0 },
    out: { opacity: 0, y: -20 },
  };

  const pageTransition = {
    type: "tween",
    ease: "anticipate",
    duration: 0.4,
  };

  if (!mounted) {
    return (
      <div
        className="min-h-screen flex items-center justify-center relative overflow-hidden"
        style={{ backgroundColor: "#0F0B13" }}
      >
        {/* Animated background particles */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute top-3/4 right-1/4 w-80 h-80 bg-gradient-to-r from-blue-500/10 to-cyan-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-gradient-to-r from-green-500/10 to-teal-500/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
        </div>

        {/* Loading spinner */}
        <div className="relative z-10 flex flex-col items-center space-y-4">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-transparent border-t-gradient-to-r from-purple-500 to-pink-500 rounded-full animate-spin"></div>
            <div className="absolute inset-0 w-16 h-16 border-4 border-transparent border-b-gradient-to-r from-blue-500 to-cyan-500 rounded-full animate-spin animate-reverse"></div>
          </div>
          <div className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent text-xl font-bold">
            Loading Crypto Gateway...
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen flex relative overflow-hidden"
      style={{ backgroundColor: "#0F0B13" }}
    >
      {/* Animated background effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-r from-purple-600/5 to-pink-600/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-gradient-to-r from-blue-600/5 to-cyan-600/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-0 w-72 h-72 bg-gradient-to-r from-green-600/5 to-teal-600/5 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: "linear-gradient(135deg, #1a1625 0%, #2d1b3d 100%)",
            color: "#fff",
            border: "1px solid rgba(139, 92, 246, 0.3)",
            borderRadius: "12px",
            boxShadow: "0 10px 30px rgba(139, 92, 246, 0.2)",
          },
        }}
      />

      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 relative z-10">
        {/* Header */}
        <header
          className="backdrop-blur-xl border-b sticky top-0 z-30 relative overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, rgba(15, 11, 19, 0.95) 0%, rgba(26, 22, 37, 0.95) 100%)",
            borderColor: "rgba(139, 92, 246, 0.2)",
          }}
        >
          {/* Header gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600/5 via-pink-600/5 to-blue-600/5"></div>

          <div className="relative z-10 flex items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-3 rounded-xl bg-gradient-to-r from-purple-600/20 to-pink-600/20 hover:from-purple-600/30 hover:to-pink-600/30 transition-all duration-300 backdrop-blur-sm border border-purple-500/20 group"
              >
                <FiMenu className="h-5 w-5 text-purple-300 group-hover:text-white transition-colors" />
              </button>

              <div className="space-y-1">
                <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                  {title}
                </h1>
                <div className="flex items-center space-x-2">
                  <div
                    className={`w-2 h-2 rounded-full ${
                      isConnected ? "bg-green-400" : "bg-red-400"
                    } animate-pulse`}
                  ></div>
                  <p className="text-sm text-gray-400">
                    {isConnected ? (
                      <span>
                        Connected:
                        <span className="ml-1 px-2 py-1 rounded-lg bg-gradient-to-r from-green-600/20 to-teal-600/20 text-green-300 font-mono text-xs border border-green-500/20">
                          {address?.slice(0, 6)}...{address?.slice(-4)}
                        </span>
                      </span>
                    ) : (
                      <span className="px-2 py-1 rounded-lg bg-gradient-to-r from-red-600/20 to-pink-600/20 text-red-300 text-xs border border-red-500/20">
                        Wallet not connected
                      </span>
                    )}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-3 sm:space-x-4">
              {/* Search */}
              <div className="hidden md:block relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <FiSearch className="h-5 w-5 text-purple-400 group-focus-within:text-pink-400 transition-colors" />
                </div>
                <input
                  type="text"
                  placeholder="Search transactions..."
                  className="block w-full pl-10 pr-4 py-2.5 rounded-xl text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-transparent transition-all duration-300 backdrop-blur-sm"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(236, 72, 153, 0.1) 100%)",
                    border: "1px solid rgba(139, 92, 246, 0.2)",
                    color: "#e5e7eb",
                  }}
                />
              </div>

              {/* Notifications */}
              <button className="relative p-3 rounded-xl bg-gradient-to-r from-blue-600/20 to-purple-600/20 hover:from-blue-600/30 hover:to-purple-600/30 transition-all duration-300 backdrop-blur-sm border border-blue-500/20 group">
                <FiBell className="h-5 w-5 text-blue-300 group-hover:text-white transition-colors" />
                <span className="absolute -top-1 -right-1 h-3 w-3 bg-gradient-to-r from-red-500 to-pink-500 rounded-full animate-pulse shadow-lg shadow-red-500/50"></span>
              </button>

              {/* Connect Wallet - Enhanced styling will be applied via global CSS if needed */}
              <div className="connect-wallet-container">
                <ConnectButton
                  chainStatus="icon"
                  accountStatus="address"
                  showBalance={false}
                />
              </div>
            </div>
          </div>
        </header>

        {/* Main content area */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 relative">
          {/* Content background overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900/5 via-transparent to-blue-900/5 pointer-events-none"></div>

          <motion.div
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
            className="relative z-10"
          >
            {children}
          </motion.div>
        </main>
      </div>

      {/* Enhanced global styles for the component */}
      <style jsx global>{`
        /* Connect Wallet Button Styling */
        .connect-wallet-container button {
          background: linear-gradient(
            135deg,
            #8b5cf6 0%,
            #ec4899 50%,
            #3b82f6 100%
          ) !important;
          border: none !important;
          border-radius: 12px !important;
          padding: 8px 16px !important;
          font-weight: 600 !important;
          transition: all 0.3s ease !important;
          box-shadow: 0 4px 20px rgba(139, 92, 246, 0.3) !important;
        }

        .connect-wallet-container button:hover {
          transform: translateY(-1px) !important;
          box-shadow: 0 6px 25px rgba(139, 92, 246, 0.4) !important;
        }

        /* Loading spinner gradient effect */
        .border-t-gradient-to-r {
          border-image: linear-gradient(to right, #8b5cf6, #ec4899) 1;
        }

        .border-b-gradient-to-r {
          border-image: linear-gradient(to right, #3b82f6, #06b6d4) 1;
        }

        .animate-reverse {
          animation-direction: reverse;
        }

        /* Scrollbar styling */
        ::-webkit-scrollbar {
          width: 8px;
        }

        ::-webkit-scrollbar-track {
          background: rgba(15, 11, 19, 0.5);
        }

        ::-webkit-scrollbar-thumb {
          background: linear-gradient(135deg, #8b5cf6, #ec4899);
          border-radius: 4px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(135deg, #7c3aed, #db2777);
        }

        /* Mobile responsive adjustments */
        @media (max-width: 640px) {
          .connect-wallet-container button {
            padding: 6px 12px !important;
            font-size: 14px !important;
          }
        }
      `}</style>
    </div>
  );
};

export default Layout;
