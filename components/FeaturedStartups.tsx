"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Leaf, Package, Sprout } from "lucide-react";

/**
 * Featured Startups Section
 * Showcases 3 example startup cards
 */
export default function FeaturedStartups() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const startups = [
    {
      icon: Leaf,
      name: "GreenKart",
      category: "D2C",
      categoryColor: "bg-green-500/20 text-green-400 border-green-500/30",
      description:
        "Sustainable home & personal care products made from natural ingredients, delivered across Bharat.",
      gradient: "from-green-500/10 to-emerald-500/10",
    },
    {
      icon: Package,
      name: "SwadeshiBox",
      category: "Consumer",
      categoryColor: "bg-orange-500/20 text-orange-400 border-orange-500/30",
      description:
        "Curated monthly subscription boxes featuring India's best local artisan products and crafts.",
      gradient: "from-orange-500/10 to-red-500/10",
    },
    {
      icon: Sprout,
      name: "KrushiTech",
      category: "AgriTech",
      categoryColor: "bg-blue-500/20 text-blue-400 border-blue-500/30",
      description:
        "IoT-powered precision agriculture platform helping farmers increase yield and reduce costs.",
      gradient: "from-blue-500/10 to-cyan-500/10",
    },
  ];

  return (
    <section
      id="featured"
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
            Featured <span className="text-[#FF6B00]">Startups</span>
          </h2>
          <p className="text-gray-400 text-center">
            Discover startups that have pitched on our platform
          </p>
        </motion.div>

        {/* Startup Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {startups.map((startup, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-white/20 transition-all group flex flex-col h-full overflow-hidden"
            >
              {/* Background Glow */}
              <div className={`absolute -top-24 -right-24 w-48 h-48 bg-linear-to-br ${startup.gradient} blur-3xl opacity-20 group-hover:opacity-40 transition-opacity`} />
              
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-[#FF6B00] w-fit mb-6 shadow-sm">
                <startup.icon className="w-7 h-7" />
              </div>

              <div>
                <h3 className="text-white font-bold text-2xl mb-2 font-['Syne'] tracking-tight">
                  {startup.name}
                </h3>
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold border ${startup.categoryColor} mb-4 uppercase tracking-widest`}>
                  {startup.category}
                </span>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">
                  {startup.description}
                </p>
              </div>

              <motion.a
                href="#"
                className="mt-auto flex items-center gap-2 text-[#FF6B00] font-bold text-sm group/link"
                whileHover={{ x: 5 }}
              >
                View Pitch 
                <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
              </motion.a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
