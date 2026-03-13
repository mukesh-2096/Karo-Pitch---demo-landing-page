"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ShoppingBag, Users, Factory, Code, Cog, Map } from "lucide-react";

/**
 * Who Can Apply Section
 * Grid of startup categories
 */
export default function WhoCanApply() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const categories = [
    {
      icon: ShoppingBag,
      title: "D2C Brands",
      description: "Direct-to-consumer brands disrupting traditional retail",
    },
    {
      icon: Users,
      title: "Consumer Startups",
      description: "Consumer-facing products and services solving everyday problems",
    },
    {
      icon: Factory,
      title: "MSMEs",
      description: "Small and medium enterprises ready to scale operations",
    },
    {
      icon: Code,
      title: "SaaS Startups",
      description: "Software-as-a-Service platforms with scalable business models",
    },
    {
      icon: Cog,
      title: "Manufacturing",
      description: "Manufacturing businesses leveraging technology for growth",
    },
    {
      icon: Map,
      title: "Bharat-Focused Startups",
      description: "Startups solving problems for Tier-2, Tier-3 India",
    },
  ];

  return (
    <section
      id="who-can-apply"
      ref={ref}
      className="py-20 md:py-28 bg-[#0D1220]"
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
            Who Can <span className="text-[#FF6B00]">Apply</span>
          </h2>
          <p className="text-gray-400 text-center">
            We welcome early-stage startups across diverse sectors
          </p>
        </motion.div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {categories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-[#FF6B00]/40 hover:bg-white/[0.06] transition-all cursor-pointer group shadow-lg shadow-black/10"
            >
              <div className="p-4 rounded-2xl bg-[#FF6B00]/10 text-[#FF6B00] w-fit mb-6 group-hover:bg-[#FF6B00] group-hover:text-white transition-all transform group-hover:scale-110">
                <category.icon className="w-7 h-7" />
              </div>
              <h3 className="text-white font-bold text-xl mb-3 font-['Syne'] tracking-tight">
                {category.title}
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">{category.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-12 text-center"
        >
          <p className="text-gray-400 mb-4">
            Don&apos;t see your category? We&apos;re open to all innovative startups!
          </p>
          <motion.a
            href="#apply"
            className="inline-block px-8 py-3 rounded-full bg-[#FF6B00] text-white font-semibold hover:bg-[#ff8533] transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Start Your Application
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
