'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import Configurator from '@/components/Configurator';
import CartPanel from '@/components/CartPanel';
import { useCart } from '@/context/CartContext';

export default function ConfigurePage() {
  const { totalItems, toggleCart } = useCart();

  return (
    <main className="relative min-h-screen">
      {/* Nav */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-white/90 backdrop-blur-md border-b-[3px] border-black">
        <div className="brutal-container flex items-center justify-between h-16">
          <div className="flex items-center gap-6">
            <Link href="/" className="text-lg font-extrabold tracking-tight">🍎</Link>
            <span className="text-sm font-bold text-gray-400 hidden md:inline">/</span>
            <span className="text-sm font-bold hidden md:inline">Configure Mac mini</span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="text-sm font-medium text-gray-500 hover:text-black underline underline-offset-4 transition-colors"
            >
              Back to overview
            </Link>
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
      </nav>

      <div className="pt-16">
        <Configurator />
      </div>

      <CartPanel />
    </main>
  );
}
