import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { BarChart3, Upload, Shield, Zap } from "lucide-react";

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-gradient-to-br from-blue-50 via-white to-gray-100 min-h-screen flex flex-col items-center">
      {/* Hero Section */}
      <section className="text-center py-20 px-4">
        <motion.h1
          className="text-5xl font-extrabold text-gray-800 mb-4"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Excel Analytics Platform
        </motion.h1>

        <motion.p
          className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          Turn your CSV data into beautiful, interactive graphs in seconds.
          Upload, analyze, and visualize — all in one seamless experience.
        </motion.p>

        <motion.div
          className="flex flex-col sm:flex-row justify-center gap-4 mb-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <button
            onClick={() => navigate("/login")}
            className="bg-blue-600 text-white px-8 py-3 rounded-full text-lg hover:bg-blue-700 shadow-md hover:shadow-lg transition"
          >
            Get Started
          </button>
          <button
            onClick={() => navigate("/register")}
            className="border border-blue-600 text-blue-600 px-8 py-3 rounded-full text-lg hover:bg-blue-50 shadow-md hover:shadow-lg transition"
          >
            Sign Up Free
          </button>
        </motion.div>

        {/* Animated Icon */}
        <motion.div
          className="flex justify-center"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.8, type: "spring" }}
        >
          <Zap className="text-yellow-500 w-12 h-12 animate-bounce" />
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6 mb-20">
        {[
          {
            icon: <Upload className="w-12 h-12 text-blue-600 mx-auto mb-3" />,
            title: "Easy CSV Upload",
            desc: "Upload Excel or CSV files effortlessly and get instant analysis.",
          },
          {
            icon: <BarChart3 className="w-12 h-12 text-blue-600 mx-auto mb-3" />,
            title: "AI-Powered Insights",
            desc: "Automatically detect patterns and visualize your data beautifully.",
          },
          {
            icon: <Shield className="w-12 h-12 text-blue-600 mx-auto mb-3" />,
            title: "Reliable & Fast",
            desc: "Experience smooth performance with advanced rendering technology.",
          },
        ].map((feature, i) => (
          <motion.div
            key={i}
            className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition transform hover:-translate-y-2"
            whileHover={{ scale: 1.05 }}
          >
            {feature.icon}
            <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
            <p className="text-gray-600">{feature.desc}</p>
          </motion.div>
        ))}
      </section>

      {/* CTA Section */}
      <motion.section
        className="bg-blue-600 text-white text-center py-16 px-4 w-full"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <h2 className="text-3xl font-bold mb-4">
          Ready to visualize your data?
        </h2>
        <p className="mb-6 text-lg opacity-90">
          Join thousands of users turning raw data into powerful insights.
        </p>
        <button
          onClick={() => navigate("/register")}
          className="bg-white text-blue-600 px-8 py-3 rounded-full text-lg font-semibold hover:bg-gray-100 transition"
        >
          Create Free Account
        </button>
      </motion.section>

      {/* Footer */}
      <footer className="py-6 text-gray-500 text-sm text-center">
        © {new Date().getFullYear()} Excel Analytics Platform — Empowering
        Data-Driven Decisions.
      </footer>
    </div>
  );
};

export default LandingPage;
