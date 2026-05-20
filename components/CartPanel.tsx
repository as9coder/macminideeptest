'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/context/CartContext';
import { useState } from 'react';
import CheckoutModal from './CheckoutModal';

export default function CartPanel() {
  const { items, isCartOpen, setCartOpen, removeItem, clearCart, totalItems, subtotal } = useCart();
  const [showCheckout, setShowCheckout] = useState(false);

  return (
    <>
      <AnimatePresence>
        {isCartOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 bg-black/30 z-[60]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCartOpen(false)}
            />

            {/* Panel */}
            <motion.div
              className="fixed top-0 right-0 h-full w-full max-w-md bg-white z-[70] border-l-[3px] border-black flex flex-col"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            >
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b-[3px] border-black">
                <div>
                  <h2 className="text-xl font-black">Your Bag</h2>
                  <p className="text-sm text-gray-500">{totalItems} {totalItems === 1 ? 'item' : 'items'}</p>
                </div>
                <button
                  onClick={() => setCartOpen(false)}
                  className="w-10 h-10 flex items-center justify-center border-2 border-black hover:bg-black hover:text-white transition-all font-bold text-lg"
                >
                  ✕
                </button>
              </div>

              {/* Items */}
              <div className="flex-1 overflow-y-auto p-6">
                {items.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center">
                    <div className="text-5xl mb-4">🛍️</div>
                    <h3 className="text-lg font-black mb-2">Your bag is empty</h3>
                    <p className="text-sm text-gray-500">Configure your Mac mini and add it to your bag.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {items.map(item => (
                      <motion.div
                        key={item.id}
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="border-2 border-gray-200 p-4 relative"
                      >
                        <button
                          onClick={() => removeItem(item.id)}
                          className="absolute top-2 right-2 w-6 h-6 flex items-center justify-center text-xs border border-gray-300 hover:border-black hover:bg-black hover:text-white transition-all"
                        >
                          ✕
                        </button>
                        <div className="flex items-center gap-3 mb-2">
                          <div
                            className="w-10 h-6 rounded border border-gray-300 flex-shrink-0"
                            style={{
                              backgroundColor:
                                item.config.color === 'Silver'
                                  ? '#e8e8e8'
                                  : item.config.color === 'Space Gray'
                                  ? '#3a3a3a'
                                  : '#0f1a30',
                            }}
                          />
                          <div>
                            <h4 className="font-bold text-sm">Mac mini {item.config.chip}</h4>
                            <p className="text-xs text-gray-500">{item.config.color}</p>
                          </div>
                        </div>
                        <div className="text-xs text-gray-500 space-y-0.5 ml-[52px]">
                          <div>{item.config.memory}</div>
                          <div>{item.config.storage}</div>
                          <div className="text-[10px]">{item.config.power}</div>
                        </div>
                        <div className="flex justify-between items-center mt-2 pt-2 border-t border-gray-100">
                          <span className="text-xs text-gray-400">Qty: {item.quantity}</span>
                          <span className="font-black">${item.price * item.quantity}</span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>

              {/* Footer */}
              {items.length > 0 && (
                <div className="border-t-[3px] border-black p-6">
                  <div className="flex justify-between items-baseline mb-1">
                    <span className="text-sm">Subtotal</span>
                    <span className="text-xl font-black">${subtotal}</span>
                  </div>
                  <p className="text-[10px] text-gray-400 mb-4">Free shipping included</p>

                  <motion.button
                    className="w-full py-4 bg-black text-white font-bold text-sm uppercase tracking-wider border-2 border-black hover:bg-white hover:text-black transition-all mb-2"
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setShowCheckout(true);
                    }}
                  >
                    Check out
                  </motion.button>

                  <button
                    onClick={clearCart}
                    className="w-full text-center text-xs text-gray-400 hover:text-black underline underline-offset-2"
                  >
                    Clear bag
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {showCheckout && <CheckoutModal onClose={() => setShowCheckout(false)} />}
    </>
  );
}
