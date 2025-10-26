import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  FiShield,
  FiZap,
  FiGlobe,
  FiTrendingUp,
  FiUsers,
  FiCreditCard,
  FiLock,
  FiCheck,
  FiArrowRight,
  FiStar,
  FiDollarSign,
  FiClock,
  FiArrowDown,
  FiBarChart,
  FiActivity,
} from "react-icons/fi";

const CryptoLandingPage = () => {
  const [activeFeature, setActiveFeature] = useState(0);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const features = [
    {
      icon: FiShield,
      title: "Bank-Grade Security",
      description:
        "Multi-signature wallets with enterprise-level encryption and fraud protection",
      gradient: "from-emerald-400 to-teal-500",
      bgGradient: "from-emerald-500/10 to-teal-500/10",
      glowColor: "shadow-emerald-500/20",
    },
    {
      icon: FiZap,
      title: "Instant Settlement",
      description:
        "Process payments in under 3 seconds with minimal gas fees across all networks",
      gradient: "from-amber-400 to-orange-500",
      bgGradient: "from-amber-500/10 to-orange-500/10",
      glowColor: "shadow-amber-500/20",
    },
    {
      icon: FiGlobe,
      title: "Global Infrastructure",
      description:
        "Accept payments from 200+ countries with 24/7 uptime guarantee",
      gradient: "from-blue-400 to-cyan-500",
      bgGradient: "from-blue-500/10 to-cyan-500/10",
      glowColor: "shadow-blue-500/20",
    },
    {
      icon: FiBarChart,
      title: "Advanced Analytics",
      description:
        "Real-time dashboard with comprehensive insights and automated reporting",
      gradient: "from-purple-400 to-pink-500",
      bgGradient: "from-purple-500/10 to-pink-500/10",
      glowColor: "shadow-purple-500/20",
    },
  ];

  const stats = [
    {
      label: "Total Volume Processed",
      value: "$2.1B+",
      icon: FiDollarSign,
      color: "text-emerald-400",
    },
    {
      label: "Active Merchants",
      value: "50K+",
      icon: FiUsers,
      color: "text-blue-400",
    },
    {
      label: "Daily Transactions",
      value: "500K+",
      icon: FiActivity,
      color: "text-purple-400",
    },
    {
      label: "Success Rate",
      value: "99.98%",
      icon: FiClock,
      color: "text-amber-400",
    },
  ];

  const testimonials = [
    {
      name: "Sarah Chen",
      role: "CEO, TechCorp",
      avatar: "SC",
      content:
        "CryptoPay revolutionized our payment infrastructure. The seamless integration and instant settlements improved our cash flow by 300%.",
      rating: 5,
      company: "TechCorp",
    },
    {
      name: "Alex Rodriguez",
      role: "Founder, DeFi Solutions",
      avatar: "AR",
      content:
        "Outstanding security and performance. Our conversion rates increased 65% after implementing CryptoPay's gateway.",
      rating: 5,
      company: "DeFi Solutions",
    },
    {
      name: "Emma Thompson",
      role: "CTO, Global Commerce",
      avatar: "ET",
      content:
        "The analytics dashboard is incredible. Real-time insights helped us optimize our payment flow and reduce transaction costs by 40%.",
      rating: 5,
      company: "Global Commerce",
    },
  ];

  const pricingPlans = [
    {
      name: "Starter",
      price: "0",
      description: "Perfect for small businesses and startups",
      features: [
        "Up to $10K monthly volume",
        "Basic analytics dashboard",
        "Email support",
        "Standard security features",
        "5 supported cryptocurrencies",
      ],
      gradient: "from-slate-600 to-slate-700",
      popular: false,
      buttonText: "Start Free",
    },
    {
      name: "Professional",
      price: "199",
      description: "Ideal for growing businesses",
      features: [
        "Unlimited transaction volume",
        "Advanced analytics & insights",
        "Priority 24/7 support",
        "Multi-signature security",
        "Custom branding & white-label",
        "API access & webhooks",
        "20+ supported cryptocurrencies",
      ],
      gradient: "from-purple-500 to-pink-500",
      popular: true,
      buttonText: "Start 14-day Trial",
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "For large-scale operations",
      features: [
        "White-label solution",
        "Dedicated account manager",
        "Custom integrations & plugins",
        "Advanced compliance tools",
        "SLA with 99.99% uptime",
        "On-premise deployment option",
        "Unlimited cryptocurrencies",
      ],
      gradient: "from-emerald-500 to-teal-500",
      popular: false,
      buttonText: "Contact Sales",
    },
  ];

  const ParticleBackground = () => (
    <div className="absolute inset-0 overflow-hidden">
      {[...Array(80)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-purple-400/20 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -40, 0],
            opacity: [0.2, 0.8, 0.2],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: 4 + Math.random() * 3,
            repeat: Infinity,
            delay: Math.random() * 3,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );

  const FloatingElements = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{
            left: `${10 + ((i * 80) % 90)}%`,
            top: `${20 + ((i * 60) % 70)}%`,
          }}
          animate={{
            y: [-20, 20, -20],
            rotate: [0, 180, 360],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 8 + Math.random() * 4,
            repeat: Infinity,
            delay: i * 0.5,
            ease: "easeInOut",
          }}
        >
          <div
            className={`w-16 h-16 rounded-xl bg-gradient-to-br ${
              i % 4 === 0
                ? "from-purple-500/10 to-pink-500/10"
                : i % 4 === 1
                ? "from-blue-500/10 to-cyan-500/10"
                : i % 4 === 2
                ? "from-emerald-500/10 to-teal-500/10"
                : "from-amber-500/10 to-orange-500/10"
            } backdrop-blur-sm border border-white/5`}
          />
        </motion.div>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#140D19] text-white overflow-hidden relative">
      <ParticleBackground />
      <FloatingElements />

      {/* Enhanced Navigation */}
      <motion.nav
        className="fixed top-0 w-full z-50 backdrop-blur-2xl border-b border-purple-500/10"
        style={{
          background:
            scrollY > 50 ? "rgba(20, 13, 25, 0.95)" : "rgba(20, 13, 25, 0.8)",
        }}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <motion.div
              className="flex items-center space-x-3"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl blur opacity-60"></div>
                <div className="relative p-2 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600">
                  <FiCreditCard className="h-6 w-6 text-white" />
                </div>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                CryptoPay
              </span>
            </motion.div>

            <div className="hidden md:flex items-center space-x-8">
              {["Features", "Pricing", "Developers", "Enterprise"].map(
                (item, index) => (
                  <motion.a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    className="relative text-gray-300 hover:text-white transition-all duration-300 font-medium group"
                    whileHover={{ scale: 1.05 }}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    {item}
                    <span className="absolute inset-x-0 -bottom-1 h-0.5 bg-gradient-to-r from-purple-500 to-pink-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
                  </motion.a>
                )
              )}
            </div>

            <motion.button
              className="relative px-6 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold overflow-hidden group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <span className="relative">
                <a href="/dashboard">Launch Dashboard</a>
              </span>
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Enhanced Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6 pt-20">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/5 to-[#140D19]"></div>

        {/* Hero glow effect */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-full blur-3xl"></div>

        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.div
              className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 mb-8"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <div className="w-2 h-2 bg-emerald-400 rounded-full mr-2 animate-pulse"></div>
              <span className="text-sm text-gray-300">
                Now processing $2.1B+ in crypto payments
              </span>
            </motion.div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                Next-Gen
              </span>
              <br />
              <span className="text-white">Crypto Payments</span>
            </h1>
          </motion.div>

          <motion.p
            className="text-xl md:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Accept cryptocurrency payments instantly with enterprise-grade
            security, lightning-fast settlements, and comprehensive analytics.
            Join the future of commerce.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <button className="group relative px-8 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold text-lg overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative flex items-center space-x-2">
                <span>Start Processing</span>
                <FiArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
              </div>
            </button>

            <button className="px-8 py-4 rounded-xl border border-purple-500/30 text-white font-bold text-lg hover:bg-purple-600/10 hover:border-purple-500/50 transition-all duration-300 backdrop-blur-sm">
              View Live Demo
            </button>
          </motion.div>

          <motion.div
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="text-center group"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <div className="flex items-center justify-center mb-3">
                  <stat.icon className={`h-6 w-6 ${stat.color} mr-2`} />
                  <span className="text-3xl md:text-4xl font-bold text-white">
                    {stat.value}
                  </span>
                </div>
                <p className="text-gray-400 text-sm font-medium">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Enhanced scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          whileHover={{ scale: 1.2 }}
        >
          <div className="p-3 rounded-full border border-purple-500/30 bg-purple-500/10 backdrop-blur-sm">
            <FiArrowDown className="h-5 w-5 text-purple-400" />
          </div>
        </motion.div>
      </section>

      {/* Enhanced Features Section */}
      <section id="features" className="relative py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-20"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 mb-6"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <FiZap className="w-4 h-4 text-purple-400 mr-2" />
              <span className="text-sm text-gray-300">Powerful Features</span>
            </motion.div>

            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                Enterprise-Grade
              </span>
              <br />
              <span className="text-white">Payment Infrastructure</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Built for scale, security, and performance. Everything you need to
              accept crypto payments with confidence.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className={`relative overflow-hidden rounded-2xl backdrop-blur-xl border border-white/5 p-8 cursor-pointer transition-all duration-500 group ${
                  activeFeature === index
                    ? "border-purple-500/30 scale-105 shadow-2xl"
                    : "hover:border-purple-500/20 hover:scale-102"
                }`}
                style={{
                  background: `linear-gradient(135deg, rgba(20, 13, 25, 0.8) 0%, rgba(30, 20, 40, 0.6) 100%)`,
                }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                onHoverStart={() => setActiveFeature(index)}
                whileHover={{ y: -8 }}
              >
                {/* Gradient overlay */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${feature.bgGradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                ></div>

                {/* Glow effect */}
                <div
                  className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${feature.glowColor} blur-xl`}
                ></div>

                <div className="relative z-10">
                  <div
                    className={`inline-flex p-4 rounded-2xl bg-gradient-to-r ${feature.gradient} mb-6 shadow-lg`}
                  >
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>

                  <h3 className="text-xl font-bold text-white mb-4 group-hover:text-white transition-colors duration-300">
                    {feature.title}
                  </h3>
                  <p className="text-gray-300 leading-relaxed group-hover:text-gray-200 transition-colors duration-300">
                    {feature.description}
                  </p>
                </div>

                {/* Corner accent */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-white/5 to-transparent rounded-bl-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Testimonials Section */}
      <section className="relative py-24 px-6">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/10 via-pink-900/5 to-blue-900/10"></div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-20"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 mb-6"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <FiUsers className="w-4 h-4 text-purple-400 mr-2" />
              <span className="text-sm text-gray-300">Customer Stories</span>
            </motion.div>

            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                Trusted by Innovators
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              See how industry leaders are transforming their payment
              infrastructure with CryptoPay.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                className="relative overflow-hidden rounded-2xl backdrop-blur-xl border border-white/5 p-8 group hover:border-purple-500/20 transition-all duration-500"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(20, 13, 25, 0.9) 0%, rgba(30, 20, 40, 0.7) 100%)",
                }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.8 }}
                whileHover={{ y: -8, scale: 1.02 }}
              >
                {/* Gradient glow */}
                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-bl from-purple-600/10 via-pink-600/5 to-transparent rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                <div className="relative z-10">
                  <div className="flex items-center mb-6">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <FiStar
                        key={i}
                        className="h-5 w-5 text-amber-400 fill-current mr-1"
                      />
                    ))}
                  </div>

                  <p className="text-gray-300 mb-8 leading-relaxed text-lg group-hover:text-gray-200 transition-colors duration-300">
                    "{testimonial.content}"
                  </p>

                  <div className="flex items-center">
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full blur opacity-60"></div>
                      <div className="relative w-12 h-12 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 flex items-center justify-center text-white font-bold mr-4">
                        {testimonial.avatar}
                      </div>
                    </div>
                    <div>
                      <p className="text-white font-semibold text-lg">
                        {testimonial.name}
                      </p>
                      <p className="text-gray-400">{testimonial.role}</p>
                      <p className="text-purple-400 text-sm font-medium">
                        {testimonial.company}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Pricing Section */}
      <section id="pricing" className="relative py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-20"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 mb-6"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <FiDollarSign className="w-4 h-4 text-purple-400 mr-2" />
              <span className="text-sm text-gray-300">Transparent Pricing</span>
            </motion.div>

            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                Scale at Your Pace
              </span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Choose the perfect plan for your business. All plans include our
              enterprise-grade security and support.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={index}
                className={`relative overflow-hidden rounded-2xl backdrop-blur-xl border p-8 transition-all duration-500 group ${
                  plan.popular
                    ? "border-purple-500/40 scale-105 shadow-2xl shadow-purple-500/20"
                    : "border-white/5 hover:border-purple-500/20 hover:scale-102"
                }`}
                style={{
                  background: plan.popular
                    ? "linear-gradient(135deg, rgba(147, 51, 234, 0.1) 0%, rgba(219, 39, 119, 0.1) 100%)"
                    : "linear-gradient(135deg, rgba(20, 13, 25, 0.9) 0%, rgba(30, 20, 40, 0.7) 100%)",
                }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                whileHover={{ y: -8 }}
              >
                {plan.popular && (
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-600 to-pink-600"></div>
                )}

                {plan.popular && (
                  <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-white text-xs font-bold shadow-lg">
                    MOST POPULAR
                  </div>
                )}

                <div className="relative z-10">
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-gray-400 mb-8 leading-relaxed">
                    {plan.description}
                  </p>

                  <div className="mb-8">
                    {plan.price === "Custom" ? (
                      <div className="flex items-baseline">
                        <span className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                          Custom
                        </span>
                        <span className="text-gray-400 ml-2">pricing</span>
                      </div>
                    ) : (
                      <div className="flex items-baseline">
                        <span className="text-5xl font-bold text-white">
                          ${plan.price}
                        </span>
                        <span className="text-gray-400 ml-2 text-lg">
                          /month
                        </span>
                      </div>
                    )}
                  </div>

                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <li
                        key={featureIndex}
                        className="flex items-start text-gray-300 group-hover:text-gray-200 transition-colors duration-300"
                      >
                        <div className="flex-shrink-0 w-5 h-5 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 flex items-center justify-center mr-3 mt-0.5">
                          <FiCheck className="h-3 w-3 text-white" />
                        </div>
                        <span className="leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    className={`w-full py-4 rounded-xl font-bold text-lg transition-all duration-300 relative overflow-hidden group ${
                      plan.popular
                        ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:shadow-xl hover:shadow-purple-500/25"
                        : "border border-purple-500/30 text-white hover:bg-purple-600/10 hover:border-purple-500/50 backdrop-blur-sm"
                    }`}
                  >
                    {plan.popular && (
                      <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    )}
                    <span className="relative">{plan.buttonText}</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced CTA Section */}
      <section className="relative py-24 px-6">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/20 via-pink-900/10 to-blue-900/20"></div>

        {/* Large glow effect */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-purple-600/20 to-pink-600/20 rounded-full blur-3xl"></div>

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 mb-8"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <FiZap className="w-4 h-4 text-purple-400 mr-2" />
              <span className="text-sm text-gray-300">
                Ready to Get Started?
              </span>
            </motion.div>

            <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight">
              <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                Transform Your
              </span>
              <br />
              <span className="text-white">Payment Infrastructure</span>
            </h2>

            <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed">
              Join thousands of businesses processing billions in crypto
              payments. Start your integration today with our enterprise-grade
              platform.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-12">
              <button className="group relative px-10 py-5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold text-xl overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative flex items-center space-x-3">
                  <span>Start Free Trial</span>
                  <FiArrowRight className="h-6 w-6 group-hover:translate-x-1 transition-transform duration-300" />
                </div>
              </button>

              <button className="px-10 py-5 rounded-xl border border-purple-500/30 text-white font-bold text-xl hover:bg-purple-600/10 hover:border-purple-500/50 transition-all duration-300 backdrop-blur-sm">
                Schedule Demo
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-8 text-gray-400 text-sm">
              <div className="flex items-center">
                <FiShield className="h-4 w-4 text-emerald-400 mr-2" />
                <span>Enterprise Security</span>
              </div>
              <div className="flex items-center">
                <FiZap className="h-4 w-4 text-amber-400 mr-2" />
                <span>5-min Integration</span>
              </div>
              <div className="flex items-center">
                <FiUsers className="h-4 w-4 text-blue-400 mr-2" />
                <span>24/7 Support</span>
              </div>
              <div className="flex items-center">
                <FiLock className="h-4 w-4 text-purple-400 mr-2" />
                <span>SOC2 Compliant</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Enhanced Footer */}
      <footer className="relative border-t border-purple-500/10 py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
            <div className="lg:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl blur opacity-60"></div>
                  <div className="relative p-2 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600">
                    <FiCreditCard className="h-6 w-6 text-white" />
                  </div>
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
                  CryptoPay
                </span>
              </div>
              <p className="text-gray-400 leading-relaxed mb-6 max-w-md">
                The most advanced crypto payment infrastructure for modern
                businesses. Secure, fast, and globally accessible.
              </p>
              <div className="flex space-x-4">
                {["twitter", "linkedin", "github", "discord"].map(
                  (social, index) => (
                    <div
                      key={social}
                      className="w-10 h-10 rounded-lg bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-purple-500/20 flex items-center justify-center hover:border-purple-500/40 hover:bg-purple-600/30 transition-all duration-300 cursor-pointer"
                    >
                      <div className="w-4 h-4 bg-gray-400 rounded"></div>
                    </div>
                  )
                )}
              </div>
            </div>

            {[
              {
                title: "Product",
                links: [
                  "Features",
                  "Pricing",
                  "API Documentation",
                  "Security",
                  "Integrations",
                ],
              },
              {
                title: "Company",
                links: ["About Us", "Careers", "Blog", "Press Kit", "Contact"],
              },
              {
                title: "Resources",
                links: [
                  "Help Center",
                  "Community",
                  "Developers",
                  "Status Page",
                  "Changelog",
                ],
              },
            ].map((section, index) => (
              <div key={section.title}>
                <h4 className="text-white font-bold mb-4 text-lg">
                  {section.title}
                </h4>
                <ul className="space-y-3">
                  {section.links.map((item) => (
                    <li key={item}>
                      <a
                        href="#"
                        className="text-gray-400 hover:text-white transition-colors duration-300 hover:translate-x-1 transform inline-block"
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="border-t border-purple-500/10 pt-8 flex flex-col md:flex-row items-center justify-between">
            <p className="text-gray-400 text-center md:text-left">
              &copy; 2025 CryptoPay. All rights reserved.
            </p>
            <div className="flex items-center space-x-6 mt-4 md:mt-0">
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors duration-300 text-sm"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors duration-300 text-sm"
              >
                Terms of Service
              </a>
              <a
                href="#"
                className="text-gray-400 hover:text-white transition-colors duration-300 text-sm"
              >
                Cookies
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default CryptoLandingPage;
