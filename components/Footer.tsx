'use client';

import { motion } from 'framer-motion';

export default function Footer() {
  return (
    <footer className="border-t-[3px] border-black bg-black text-white">
      <div className="brutal-container py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-3xl">🍎</span>
            <p className="text-sm text-gray-400 mt-4 leading-relaxed max-w-xs">
              The new Mac mini with M5 and M5 Pro.
              Available to order now.
            </p>
          </motion.div>

          {/* Links */}
          <motion.div
            className="grid grid-cols-2 gap-8 md:col-span-2"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {[
              {
                title: 'Shop',
                links: ['Mac mini', 'Accessories', 'Trade In', 'Financing'],
              },
              {
                title: 'Mac',
                links: ['MacBook Pro', 'iMac', 'Mac Pro', 'Mac Studio', 'Compare'],
              },
              {
                title: 'Support',
                links: ['Contact Support', 'Documentation', 'Service', 'Warranty'],
              },
              {
                title: 'Company',
                links: ['About Apple', 'News', 'Careers', 'Investors', 'Ethics'],
              },
            ].map((section, i) => (
              <div key={i}>
                <h4 className="text-xs font-bold uppercase tracking-widest mb-4 text-gray-400">
                  {section.title}
                </h4>
                <ul className="space-y-2">
                  {section.links.map((link, j) => (
                    <li key={j}>
                      <motion.a
                        href="#"
                        className="text-sm text-gray-300 hover:text-white transition-colors"
                        whileHover={{ x: 3 }}
                      >
                        {link}
                      </motion.a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Bottom bar */}
        <motion.div
          className="mt-16 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <p>© 2025 Apple Inc. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
            <a href="#" className="hover:text-white transition-colors">Legal</a>
          </div>
          <p className="text-gray-600">
            This is a concept website. Not affiliated with Apple Inc.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
