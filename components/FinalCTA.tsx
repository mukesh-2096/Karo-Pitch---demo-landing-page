"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

/**
 * Final CTA Section
 * Full-width call-to-action with gradient background
 */
export default function FinalCTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="apply"
      ref={ref}
      className="py-16 relative overflow-hidden bg-[#0A0F1C]"
    >
      {/* Immersive Background Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[600px] bg-[radial-gradient(circle_at_center,rgba(255,107,0,0.06)_0%,transparent_70%)]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative p-10 md:p-16 rounded-[40px] bg-[#0F1421]/60 border border-white/5 backdrop-blur-3xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.4)] text-center"
        >
          {/* Decorative Animated Glows */}
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-orange-600/10 blur-[80px] rounded-full" />
          <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-yellow-600/5 blur-[80px] rounded-full" />

          {/* Text Content */}
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-block text-orange-500 font-bold uppercase tracking-[0.25em] text-[10px] mb-4"
          >
            The Final Leap
          </motion.span>
          
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 font-['Syne'] leading-tight tracking-tight">
            Ready to Build Your
            <br />
            <span className="bg-gradient-to-r from-orange-500 to-yellow-500 bg-clip-text text-transparent">
              Success Story?
            </span>
          </h2>
          
          <p className="text-gray-400 text-base md:text-lg mb-10 max-w-2xl mx-auto font-['DM_Sans'] leading-relaxed">
            Join the league of Bharat&apos;s most promising founders. 
            Apply now to get discovered by India&apos;s top investors.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
            <motion.a
              href="#apply-form"
              className="px-10 py-4 rounded-full bg-orange-600 text-white font-bold text-lg hover:bg-orange-500 transition-all shadow-xl shadow-orange-600/20 min-w-[200px]"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Apply Now
            </motion.a>
            
            <motion.a
              href="#contact"
              className="px-10 py-4 rounded-full border border-white/10 text-white font-bold text-lg hover:bg-white/5 hover:border-white/20 transition-all min-w-[200px]"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Partner With Us
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
