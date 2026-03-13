"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { BookOpen, Users as UsersIcon, Calendar } from "lucide-react";

/**
 * About KaroStartup Section
 * Information about the parent company
 */
export default function AboutKaroStartup() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const stats = [
    { icon: Calendar, value: "5+", label: "Years" },
    { icon: BookOpen, value: "10,000+", label: "Stories" },
    { icon: UsersIcon, value: "500K+", label: "Community" },
  ];

  return (
    <section
      id="about-karo"
      ref={ref}
      className="py-20 md:py-28 bg-[#0D1220]"
    >
      <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
        <h2 className="text-4xl md:text-6xl font-bold text-white mb-10 font-['Syne'] leading-tight">
          Powered by{" "}
          <span className="text-[#FF6B00]">KaroStartup</span>
        </h2>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-16 px-4">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 + index * 0.1 }}
              className="flex flex-col items-center gap-4 p-8 rounded-3xl bg-white/[0.03] border border-white/5 hover:bg-white/[0.05] transition-all group"
            >
              <div className="p-4 rounded-2xl bg-[#FF6B00]/10 text-[#FF6B00] group-hover:bg-[#FF6B00] group-hover:text-white transition-all shadow-lg group-hover:scale-110">
                <stat.icon className="w-8 h-8" />
              </div>
              <div className="text-center">
                <p className="text-white font-bold text-4xl mb-1 font-['DM_Sans']">{stat.value}</p>
                <p className="text-gray-400 text-sm font-medium uppercase tracking-widest">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* About Text */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative px-8 py-10 rounded-[40px] bg-linear-to-br from-white/[0.05] to-transparent border border-white/10 overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-transparent via-[#FF6B00]/40 to-transparent" />
          <p className="text-gray-300 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-6 relative z-10 font-medium">
            KaroStartup is India&apos;s premier startup storytelling platform, 
            documenting and amplifying the voices of Indian entrepreneurs 
            for over 5 years.
          </p>
          <p className="text-gray-400 text-base md:text-lg leading-relaxed max-w-2xl mx-auto relative z-10">
            Karo Pitch is our way of taking that mission further — from 
            storytelling to action, from inspiration to investment. We bridge the gap
            between Bharat&apos;s potential and India&apos;s capital.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
