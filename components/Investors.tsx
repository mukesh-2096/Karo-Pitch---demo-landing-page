"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase } from "lucide-react";

/**
 * Investors Section
 * Showcases investor community with avatar placeholders
 */
export default function Investors() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const investors = [
    { name: "Rajesh Kumar", fund: "Sequoia Capital India" },
    { name: "Priya Sharma", fund: "Accel Partners" },
    { name: "Amit Patel", fund: "Matrix Partners" },
    { name: "Neha Gupta", fund: "Elevation Capital" },
    { name: "Vikram Singh", fund: "3one4 Capital" },
  ];

  // Generate random gradient for avatars
  const gradients = [
    "from-orange-500 to-red-500",
    "from-blue-500 to-purple-500",
    "from-green-500 to-teal-500",
    "from-pink-500 to-purple-500",
    "from-yellow-500 to-orange-500",
  ];

  return (
    <section
      id="investors"
      ref={ref}
      className="py-20 md:py-28 bg-[#0A0F1C]"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Dark Card Container */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="bg-linear-to-br from-white/5 to-white/10 backdrop-blur-sm border border-white/10 rounded-3xl p-8 md:p-12"
        >
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-['Syne']">
              Meet Investors Looking for the{" "}
              <span className="text-[#FF6B00]">Next Big Startup</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-3xl mx-auto">
              Our investor community includes VCs, angel investors, and family offices
              actively seeking early-stage opportunities across India
            </p>
          </div>

          {/* Investor Avatars Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 sm:gap-12 my-12 items-start">
            {investors.map((investor, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
                className="flex flex-col items-center gap-4 group"
              >
                {/* Avatar Circle */}
                <div
                  className={`relative w-20 h-20 rounded-full bg-linear-to-br ${gradients[index]} flex items-center justify-center transition-all duration-500 shadow-xl group-hover:scale-110 group-hover:rotate-6`}
                >
                  <div className="absolute inset-0 rounded-full border-4 border-white/10 group-hover:border-white/20 transition-colors" />
                  <span className="text-xl font-bold text-white font-['Syne']">
                    {investor.name.split(" ").map((n) => n[0]).join("")}
                  </span>
                </div>
                {/* Name & Fund */}
                <div className="text-center">
                  <p className="text-white font-bold text-base mb-1 font-['Syne']">{investor.name}</p>
                  <p className="text-xs text-[#FF6B00] font-medium uppercase tracking-wider">{investor.fund}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="text-center"
          >
            <motion.a
              href="#contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 border border-white/20 text-white rounded-full font-semibold text-lg hover:bg-[#FF6B00] hover:border-[#FF6B00] transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Briefcase className="w-5 h-5" />
              Partner as Investor
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
