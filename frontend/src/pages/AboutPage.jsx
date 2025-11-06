import React from "react";
import { motion } from "framer-motion";
import { BarChart3, Brain, Upload, Shield, Users } from "lucide-react";

const AboutPage = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-16 px-6 md:px-12">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-5xl mx-auto text-center"
      >
        <h1 className="text-5xl font-bold text-gray-800 mb-4">
          About <span className="text-blue-600">Excel Analytics</span>
        </h1>
        <p className="text-lg text-gray-600 max-w-3xl mx-auto">
          Your smart platform for turning spreadsheets into meaningful insights.
          Upload, analyze, and visualize your Excel data in seconds — with
          beautiful charts and intuitive tools designed for everyone.
        </p>
      </motion.div>

      {/* Mission Section */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto mt-16 grid md:grid-cols-2 gap-10 items-center"
      >
        <div>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Mission</h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            At <span className="font-semibold text-blue-600">Excel Analytics</span>,
            we believe data analysis should be accessible, fast, and visually clear.
            Our mission is to simplify analytics for students, professionals, and
            businesses — empowering everyone to make confident, data-driven decisions.
          </p>
        </div>
    <div className="flex justify-center items-center mt-8 p-4">
  <img
    src="https://images.unsplash.com/photo-1556761175-4b46a572b786?auto=format&fit=crop&w=800&q=80"
    alt="Analytics"
    className="rounded-2xl shadow-lg w-full max-w-md"
  />
</div>


      </motion.section>

      {/* Features Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="mt-20 max-w-6xl mx-auto text-center"
      >
        <h2 className="text-3xl font-bold text-gray-800 mb-10">Platform Highlights</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: <Upload className="w-10 h-10 text-blue-600 mx-auto mb-3" />,
              title: "Easy File Uploads",
              desc: "Upload Excel or CSV files and get instant analysis dashboards.",
            },
            {
              icon: <BarChart3 className="w-10 h-10 text-blue-600 mx-auto mb-3" />,
              title: "Interactive Visuals",
              desc: "Auto-generate charts and graphs to visualize key insights.",
            },
            {
              icon: <Brain className="w-10 h-10 text-blue-600 mx-auto mb-3" />,
              title: "AI Insights",
              desc: "Smart algorithms identify trends and suggest improvements.",
            },
            {
              icon: <Shield className="w-10 h-10 text-blue-600 mx-auto mb-3" />,
              title: "Secure Platform",
              desc: "Your data is encrypted and securely handled at every step.",
            },
            {
              icon: <Users className="w-10 h-10 text-blue-600 mx-auto mb-3" />,
              title: "Team Collaboration",
              desc: "Invite teammates, share reports, and work together seamlessly.",
            },
          ].map((feature, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.05 }}
              className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition-all"
            >
              {feature.icon}
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Vision Section */}
      <motion.section
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="max-w-5xl mx-auto mt-24 text-center"
      >
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Vision</h2>
        <p className="text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed">
          We aim to redefine how people interact with data — making analytics intuitive
          and approachable. Our goal is to help every user, from students to enterprises,
          make sense of data with clarity and confidence.
        </p>
      </motion.section>

      {/* Footer */}
      <footer className="mt-24 text-center text-gray-500 text-sm border-t border-gray-200 pt-6">
        © {new Date().getFullYear()} Excel Analytics — Empowering Smarter Decisions.
      </footer>
    </div>
  );
};

export default AboutPage;
