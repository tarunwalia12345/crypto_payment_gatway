import { motion } from "framer-motion";

const StatsCard = ({
  title,
  value,
  icon: Icon,
  change,
  changeType = "positive",
  loading = false,
  className = "",
  onClick = null,
}) => {
  const cardVariants = {
    hover: {
      y: -8,
      scale: 1.02,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 20,
      },
    },
  };

  const iconVariants = {
    hover: {
      rotate: [0, -10, 10, 0],
      scale: 1.1,
      transition: {
        duration: 0.5,
      },
    },
  };

  const changeColor =
    changeType === "positive"
      ? "from-green-400 to-emerald-500"
      : "from-red-400 to-pink-500";

  const changeBg =
    changeType === "positive"
      ? "from-green-600/20 to-emerald-600/20"
      : "from-red-600/20 to-pink-600/20";

  const changeBorder =
    changeType === "positive" ? "border-green-500/30" : "border-red-500/30";

  return (
    <motion.div
      variants={cardVariants}
      whileHover="hover"
      className={`group relative overflow-hidden rounded-2xl backdrop-blur-xl border transition-all duration-300 ${
        onClick ? "cursor-pointer" : ""
      } ${className}`}
      style={{
        background:
          "linear-gradient(135deg, rgba(15, 11, 19, 0.8) 0%, rgba(26, 22, 37, 0.8) 50%, rgba(15, 11, 19, 0.8) 100%)",
        borderColor: "rgba(139, 92, 246, 0.2)",
        boxShadow: "0 8px 32px rgba(139, 92, 246, 0.1)",
      }}
      onClick={onClick}
    >
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-purple-600/10 to-transparent rounded-full blur-2xl group-hover:from-purple-600/20 transition-all duration-500"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-pink-600/10 to-transparent rounded-full blur-2xl group-hover:from-pink-600/20 transition-all duration-500"></div>
      </div>

      {/* Hover glow effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-600/0 via-pink-600/0 to-blue-600/0 group-hover:from-purple-600/5 group-hover:via-pink-600/5 group-hover:to-blue-600/5 transition-all duration-500 rounded-2xl"></div>

      {/* Border glow on hover */}
      <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-purple-500/30 group-hover:shadow-lg group-hover:shadow-purple-500/20 transition-all duration-300"></div>

      <div className="relative z-10 p-6">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            {/* Title with gradient */}
            <p className="text-sm font-medium text-gray-400 mb-3 group-hover:text-gray-300 transition-colors duration-300">
              {title}
            </p>

            {loading ? (
              <div className="flex items-center space-x-2">
                {/* Enhanced loading skeleton */}
                <div className="relative overflow-hidden">
                  <div
                    className="h-10 w-28 rounded-lg"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(236, 72, 153, 0.1) 100%)",
                    }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-pulse"></div>
                  </div>
                </div>
                <div className="relative overflow-hidden">
                  <div
                    className="h-6 w-16 rounded-full"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(139, 92, 246, 0.1) 0%, rgba(236, 72, 153, 0.1) 100%)",
                    }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-pulse delay-300"></div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex items-baseline space-x-3">
                {/* Enhanced value with gradient text */}
                <motion.p
                  className="text-3xl font-bold bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent group-hover:from-purple-300 group-hover:via-pink-300 group-hover:to-blue-300 transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                  transition={{ type: "spring", stiffness: 300, damping: 15 }}
                >
                  {value}
                </motion.p>

                {/* Enhanced change indicator */}
                {change && (
                  <motion.span
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    whileHover={{ scale: 1.1 }}
                    className={`px-3 py-1.5 text-xs font-bold rounded-full backdrop-blur-sm border transition-all duration-300 ${changeBorder}`}
                    style={{
                      background: `linear-gradient(135deg, ${changeBg})`,
                      color: "white",
                      textShadow: "0 1px 2px rgba(0, 0, 0, 0.3)",
                    }}
                  >
                    <span
                      className={`bg-gradient-to-r ${changeColor} bg-clip-text text-transparent font-extrabold`}
                    >
                      {change}
                    </span>
                  </motion.span>
                )}
              </div>
            )}
          </div>

          {/* Enhanced icon container */}
          {Icon && (
            <div className="flex-shrink-0 ml-4">
              <motion.div
                variants={iconVariants}
                className="relative group/icon"
              >
                {/* Icon glow effect */}
                <div className="absolute -inset-2 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur opacity-30 group-hover/icon:opacity-60 transition-opacity duration-300"></div>

                {/* Icon container with enhanced gradients */}
                <div
                  className="relative flex h-14 w-14 items-center justify-center rounded-2xl backdrop-blur-sm border border-purple-500/30 group-hover/icon:border-purple-400/50 transition-all duration-300 overflow-hidden"
                  style={{
                    background:
                      "linear-gradient(135deg, #8b5cf6 0%, #ec4899 50%, #3b82f6 100%)",
                    boxShadow: "0 8px 25px rgba(139, 92, 246, 0.3)",
                  }}
                >
                  {/* Icon background animation */}
                  <div className="absolute inset-0 bg-gradient-to-r from-white/0 to-white/20 transform -skew-x-12 -translate-x-full group-hover/icon:translate-x-full transition-transform duration-700"></div>

                  <Icon className="relative z-10 h-7 w-7 text-white drop-shadow-lg" />

                  {/* Rotating border */}
                  <div className="absolute inset-0 rounded-2xl border-2 border-transparent bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-border opacity-0 group-hover/icon:opacity-100 transition-opacity duration-300"></div>
                </div>
              </motion.div>
            </div>
          )}
        </div>

        {/* Bottom accent line */}
        <motion.div
          className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"
          style={{ width: "100%" }}
        />
      </div>

      {/* Click ripple effect */}
      {onClick && (
        <div className="absolute inset-0 rounded-2xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600/0 via-pink-600/0 to-blue-600/0 group-active:from-purple-600/20 group-active:via-pink-600/20 group-active:to-blue-600/20 transition-all duration-150"></div>
        </div>
      )}
    </motion.div>
  );
};

export default StatsCard;
