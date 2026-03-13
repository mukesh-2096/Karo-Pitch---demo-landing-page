"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Target, Video, MapPin } from "lucide-react";

/**
 * About Karo Pitch Section
 * Showcases the mission and key features
 */
export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const features = [
    {
      icon: Target,
      title: "Curated Pitching",
      description: "Only the best founders get shortlisted through our rigorous selection process.",
    },
    {
      icon: Video,
      title: "Live Investor Meets",
      description: "Pitch directly in closed-room sessions with active investors.",
    },
    {
      icon: MapPin,
      title: "Pan-India Access",
      description: "From metros to Bharat, open to all — we believe talent has no geography.",
    },
  ];

  return (
    <section
      id="about"
      ref={ref}
      className="py-20 md:py-28 bg-[#0D1220]"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* Left: Mission Statement */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[#FF6B00] font-semibold uppercase tracking-widest text-sm">
              About Karo Pitch
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mt-3 mb-6 leading-tight font-['Syne']">
              Where India&apos;s{" "}
              <span className="text-[#FF6B00]">Next Unicorns</span> Are Born
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-4">
              Karo Pitch is India&apos;s premier platform connecting early-stage founders
              with investors actively looking for the next big opportunity.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed">
              We democratize access to capital by bringing together startups from every
              corner of Bharat — one pitch at a time.
            </p>
          </motion.div>

          {/* Right: Feature Cards */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col gap-4"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 + index * 0.1 }}
                className="flex items-start gap-5 p-6 rounded-3xl bg-white/5 border border-white/10 hover:border-[#FF6B00]/40 hover:bg-white/[0.07] transition-all group"
              >
                <div className="p-4 rounded-2xl bg-[#FF6B00]/10 text-[#FF6B00] group-hover:bg-[#FF6B00] group-hover:text-white transition-all shrink-0">
                  <feature.icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-xl mb-2 font-['Syne']">
                    {feature.title}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
