"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { TrendingUp, Users, IndianRupee, LucideIcon } from "lucide-react";

/**
 * Hero Section Component
 * Main landing section with animated headline, CTAs, and stat cards
 * Features gradient mesh background and floating stat animations
 */
export default function Hero() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  
  const statsRef = useRef(null);
  const isStatsInView = useInView(statsRef, { once: true, margin: "-100px" });

  // Stat Cards Data
  const stats = [
    { icon: Users, value: 500, label: "Startups Pitched", suffix: "+" },
    { icon: IndianRupee, value: 50, label: "Raised", suffix: "Cr+", prefix: "₹" },
    { icon: TrendingUp, value: 200, label: "Investors", suffix: "+" },
  ];

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 pt-36 pb-20"
    >
      {/* Animated Gradient Mesh Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-orange-600 rounded-full blur-[150px] animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-yellow-600 rounded-full blur-[150px] animate-pulse delay-1000"></div>
      </div>

      {/* Grain Texture Overlay */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxwYXRoIGQ9Ik0wIDBoMzAwdjMwMEgweiIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIuMDUiLz48L3N2Zz4=')] opacity-30"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center gap-8 max-w-6xl mx-auto">
        {/* Badge */}
        <motion.span
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-white/10 bg-white/5 text-sm font-medium text-gray-400 backdrop-blur-md"
        >
          <span className="text-orange-500">✦</span>
          India&apos;s Startup Pitch Platform
        </motion.span>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl sm:text-7xl lg:text-8xl font-bold leading-[1.1] font-['Syne'] tracking-tight"
        >
          <span className="text-white">Pitch Your Startup to</span>
          <br />
          <span className="bg-gradient-to-r from-orange-500 via-yellow-500 to-orange-500 bg-clip-text text-transparent">India&apos;s Top Investors</span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg sm:text-xl text-gray-400 max-w-3xl leading-relaxed font-medium"
        >
          Karo Pitch is where founders from Bharat get discovered. Apply, pitch
          live, and raise funding from investors who believe in your vision.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center mt-4 w-full"
        >
          <motion.a
            href="#apply"
            className="inline-flex items-center justify-center h-16 px-14 rounded-full bg-orange-600 text-white font-bold text-xl hover:bg-orange-500 transition-all shadow-2xl shadow-orange-600/30 w-full sm:w-auto min-w-[260px]"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Apply to Pitch
          </motion.a>
          <motion.a
            href="#featured"
            className="inline-flex items-center justify-center h-16 px-14 rounded-full border-2 border-white/10 text-white font-bold text-xl hover:border-orange-500/50 hover:bg-white/5 transition-all w-full sm:w-auto min-w-[260px] backdrop-blur-md"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Explore Startups
          </motion.a>
        </motion.div>

        {/* Stat Cards - RESPONSIVE GRID */}
        <motion.div
          ref={statsRef}
          initial={{ opacity: 0, y: 40 }}
          animate={isStatsInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 w-full max-w-6xl mt-20"
        >
          {stats.map((stat, index) => (
            <StatCard key={index} {...stat} delay={index * 0.15} isInView={isStatsInView} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/**
 * Stat Card Component
 * Animated counter card with icon
 */
function StatCard({
  icon: Icon,
  value,
  label,
  suffix,
  prefix,
  delay,
  isInView,
}: {
  icon: LucideIcon;
  value: number;
  label: string;
  suffix: string;
  prefix?: string;
  delay: number;
  isInView: boolean;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      const duration = 2000;
      const increment = end / (duration / 16);

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);

      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <motion.div 
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center justify-center flex-1 py-4"
    >
      {/* Icon */}
      <div className="mb-4">
        <Icon className="w-8 h-8 text-orange-500" />
      </div>

      {/* Text Content */}
      <div className="flex flex-col items-center text-center">
        <span className="text-5xl sm:text-6xl font-bold font-['DM_Sans'] tracking-tighter text-white">
          {prefix}{count}{suffix}
        </span>
        <span className="text-[11px] font-bold text-gray-500 uppercase tracking-[0.4em] mt-3">
          {label}
        </span>
      </div>
    </motion.div>
  );
}
