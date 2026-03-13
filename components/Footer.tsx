"use client";

import { motion } from "framer-motion";
import { Zap, Instagram, Linkedin, Twitter, Mail } from "lucide-react";

/**
 * Footer Component
 * Site footer with links, social media, and copyright
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { name: "About", href: "#about" },
    { name: "How It Works", href: "#how-it-works" },
    { name: "Apply", href: "#apply" },
    { name: "Contact", href: "#contact" },
  ];

  const socialLinks = [
    { icon: Instagram, href: "https://www.instagram.com/karo_startup_/", label: "Instagram" },
    { icon: Linkedin, href: "https://www.linkedin.com/company/karo-startup/", label: "LinkedIn" },
    { icon: Twitter, href: "https://x.com/karo_startup", label: "Twitter" },
    { icon: Mail, href: "mailto:hello@karostartup.com", label: "Email" },
  ];

  return (
    <footer className="border-t border-white/10 py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Top Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-16 items-start">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <Zap className="text-[#FF6B00] fill-[#FF6B00]" size={24} />
              <span className="text-white font-bold text-2xl font-['Syne'] tracking-tight">
                Karo Pitch
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              India&apos;s premier platform where founders from Bharat meet investors who believe 
              in their vision and potential.
            </p>
          </div>

          {/* Links 1 */}
          <div>
            <h4 className="text-white font-bold mb-6 font-['Syne'] uppercase tracking-widest text-xs">Platform</h4>
            <ul className="flex flex-col gap-4">
              {footerLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-[#FF6B00] transition-colors text-sm font-medium"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Links 2 */}
          <div>
            <h4 className="text-white font-bold mb-6 font-['Syne'] uppercase tracking-widest text-xs">Resources</h4>
            <ul className="flex flex-col gap-4">
              <li><a href="#" className="text-gray-400 hover:text-[#FF6B00] transition-colors text-sm font-medium">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-[#FF6B00] transition-colors text-sm font-medium">Terms of Service</a></li>
              <li><a href="#" className="text-gray-400 hover:text-[#FF6B00] transition-colors text-sm font-medium">FAQ</a></li>
            </ul>
          </div>

          {/* Social */}
          <div className="flex flex-col items-start">
            <h4 className="text-white font-bold mb-6 font-['Syne'] uppercase tracking-widest text-xs">
              Stay Connected
            </h4>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 text-gray-400 hover:text-[#FF6B00] hover:border-[#FF6B00]/40 hover:bg-[#FF6B00]/5 transition-all"
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <social.icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 text-center">
          <p className="text-gray-500 text-sm">
            © {currentYear} KaroStartup. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
