'use client';

import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import Specs from '@/components/Specs';
import ChipShowcase from '@/components/ChipShowcase';
import Footer from '@/components/Footer';
import CartPanel from '@/components/CartPanel';
import { useCart } from '@/context/CartContext';

export default function Home() {
  const { scrollYProgress } = useScroll();
  const bgOpacity = useTransform(scrollYProgress, [0, 0.1], [0, 0.03]);

  return (
    <main className="relative">
      <motion.div
        className="fixed top-0 left-0 w-full h-full pointer-events-none z-0"
        style={{
          background: 'radial-gradient(ellipse at 50% 0%, #f0f0f0 0%, transparent 70%)',
          opacity: bgOpacity,
        }}
      />

      <div className="relative z-10">
        <NavBar />
        <Hero />
        <Features />
        <Specs />
        <ChipShowcase />
        <Footer />
      </div>
      <CartPanel />
    </main>
  );
}

function NavBar() {
  const { scrollYProgress } = useScroll();
  const borderScale = useTransform(scrollYProgress, [0, 0.1], [0, 1]);
  const { totalItems, toggleCart } = useCart();

  return (
    <motion.nav
      className="fixed top-0 left-0 w-full z-50 bg-white/90 backdrop-blur-md"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div
        className="absolute bottom-0 left-0 h-[3px] bg-black origin-left"
        style={{ scaleX: borderScale }}
      />
      <div className="brutal-container flex items-center justify-between h-16">
        <div className="flex items-center gap-10">
          <a href="/" className="text-lg font-extrabold tracking-tight">🍎</a>
          <div className="hidden md:flex items-center gap-8">
            <NavLink href="/#macmini">Mac mini</NavLink>
            <NavLink href="/#features">Features</NavLink>
            <NavLink href="/#specs">Specs</NavLink>
            <NavLink href="/#chip">M5 / M5 Pro</NavLink>
            <NavLink href="/configure">Configure</NavLink>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <motion.a
            href="/configure"
            className="brutal-button text-sm px-6 py-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Buy
          </motion.a>
          <motion.button
            onClick={toggleCart}
            className="relative w-10 h-10 flex items-center justify-center border-2 border-black hover:bg-black hover:text-white transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="text-sm font-bold">🛒</span>
            {totalItems > 0 && (
              <motion.span
                key={totalItems}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-2 -right-2 w-5 h-5 bg-black text-white text-[10px] font-bold flex items-center justify-center"
              >
                {totalItems}
              </motion.span>
            )}
          </motion.button>
        </div>
      </div>
    </motion.nav>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <motion.a
      href={href}
      className="text-sm font-medium text-gray-600 hover:text-black relative py-1"
      whileHover={{ color: '#000000' }}
    >
      {children}
      <motion.span
        className="absolute bottom-0 left-0 w-full h-[2px] bg-black origin-left"
        initial={{ scaleX: 0 }}
        whileHover={{ scaleX: 1 }}
        transition={{ duration: 0.3 }}
      />
    </motion.a>
  );
}