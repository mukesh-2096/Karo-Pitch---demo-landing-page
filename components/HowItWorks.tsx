"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { FileText, CheckCircle, Mic, TrendingUp } from "lucide-react";

/**
 * How It Works Section
 * 4-step process with animated stepper
 */
export default function HowItWorks() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const steps = [
    {
      number: "01",
      icon: FileText,
      title: "Apply with Pitch Deck",
      description: "Submit your startup details and pitch deck through our application form.",
    },
    {
      number: "02",
      icon: CheckCircle,
      title: "Get Shortlisted",
      description: "Our team reviews and selects the most promising startups for investor presentation.",
    },
    {
      number: "03",
      icon: Mic,
      title: "Pitch Live to Investors",
      description: "Present your vision in exclusive closed-room sessions with active investors.",
    },
    {
      number: "04",
      icon: TrendingUp,
      title: "Raise Funding & Scale",
      description: "Close deals with investors and accelerate your startup's growth journey.",
    },
  ];

  return (
    <section
      id="how-it-works"
      ref={ref}
      className="py-20 md:py-28"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-3 font-['Syne']">
            How It <span className="text-[#FF6B00]">Works</span>
          </h2>
          <p className="text-gray-400 text-center">
            From application to funding — a simple 4-step journey
          </p>
        </motion.div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-[#FF6B00]/40 hover:bg-white/[0.08] transition-all group flex flex-col h-full shadow-xl shadow-black/20"
            >
              <div className="p-4 rounded-2xl bg-[#FF6B00]/10 text-[#FF6B00] group-hover:bg-[#FF6B00] group-hover:text-white transition-all w-fit mb-6">
                <step.icon className="w-7 h-7" />
              </div>
              <h3 className="text-white font-bold text-xl mb-3 font-['Syne']">
                {step.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed mb-8">
                {step.description}
              </p>
              
              {/* Big number background */}
              <span className="absolute bottom-4 right-6 text-8xl font-black text-white/[0.03] group-hover:text-[#FF6B00]/05 transition-all select-none pointer-events-none font-['DM_Sans']">
                0{index + 1}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
