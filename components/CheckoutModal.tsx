'use client';

import { motion } from 'framer-motion';
import { useCart } from '@/context/CartContext';
import { useState } from 'react';

interface CheckoutModalProps {
  onClose: () => void;
}

export default function CheckoutModal({ onClose }: CheckoutModalProps) {
  const { items, subtotal, clearCart } = useCart();
  const [step, setStep] = useState<'details' | 'payment' | 'confirm'>('details');
  const [form, setForm] = useState({ name: '', email: '', address: '', city: '', zip: '', cardName: '', cardNumber: '', expiry: '', cvv: '' });
  const [processing, setProcessing] = useState(false);

  const updateForm = (key: string, value: string) => setForm(prev => ({ ...prev, [key]: value }));

  const handlePay = () => {
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setStep('confirm');
    }, 2000);
  };

  const handleDone = () => {
    clearCart();
    onClose();
  };

  const inputClass = "w-full border-2 border-gray-200 px-4 py-3 text-sm font-medium focus:border-black focus:outline-none transition-colors bg-white";

  return (
    <motion.div
      className="fixed inset-0 z-[80] flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />

      {/* Modal */}
      <motion.div
        className="relative bg-white w-full max-w-lg max-h-[90vh] overflow-y-auto border-[3px] border-black"
        initial={{ scale: 0.9, y: 40 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
      >
        {/* Header */}
        <div className="border-b-[3px] border-black p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-black">
              {step === 'details' && 'Shipping Details'}
              {step === 'payment' && 'Payment'}
              {step === 'confirm' && 'Order Confirmed'}
            </h2>
            <button onClick={onClose} className="w-8 h-8 flex items-center justify-center border-2 border-black hover:bg-black hover:text-white transition-all text-sm font-bold">✕</button>
          </div>
          {/* Steps */}
          <div className="flex gap-2 mt-4">
            {['details', 'payment', 'confirm'].map((s, i) => (
              <div
                key={s}
                className={`h-1 flex-1 rounded-full transition-colors ${
                  ['details', 'payment', 'confirm'].indexOf(step) >= i ? 'bg-black' : 'bg-gray-200'
                }`}
              />
            ))}
          </div>
          <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider mt-1 text-gray-400">
            <span>Shipping</span>
            <span>Payment</span>
            <span>Done</span>
          </div>
        </div>

        {step === 'details' && (
          <div className="p-6 space-y-4">
            <input className={inputClass} placeholder="Full name" value={form.name} onChange={e => updateForm('name', e.target.value)} />
            <input className={inputClass} placeholder="Email address" type="email" value={form.email} onChange={e => updateForm('email', e.target.value)} />
            <input className={inputClass} placeholder="Street address" value={form.address} onChange={e => updateForm('address', e.target.value)} />
            <div className="grid grid-cols-2 gap-4">
              <input className={inputClass} placeholder="City" value={form.city} onChange={e => updateForm('city', e.target.value)} />
              <input className={inputClass} placeholder="ZIP code" value={form.zip} onChange={e => updateForm('zip', e.target.value)} />
            </div>

            <div className="border-t border-gray-200 pt-4 mt-6">
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-500">Subtotal</span>
                <span className="font-bold">${subtotal}</span>
              </div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-500">Shipping</span>
                <span className="font-bold text-green-600">Free</span>
              </div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-500">Tax</span>
                <span className="font-bold">${(subtotal * 0.08).toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-lg font-black border-t border-black pt-2 mt-2">
                <span>Total</span>
                <span>${(subtotal + subtotal * 0.08).toFixed(2)}</span>
              </div>
            </div>

            <motion.button
              className="w-full py-4 bg-black text-white font-bold text-sm uppercase tracking-wider border-2 border-black hover:bg-white hover:text-black transition-all"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setStep('payment')}
              disabled={!form.name || !form.email || !form.address}
              style={{ opacity: !form.name || !form.email || !form.address ? 0.5 : 1 }}
            >
              Continue to Payment
            </motion.button>
          </div>
        )}

        {step === 'payment' && (
          <div className="p-6 space-y-4">
            <div className="border-2 border-gray-200 p-4 bg-gray-50 mb-2">
              <p className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">Dummy Payment — Demo Only</p>
              <p className="text-xs text-gray-400">No real payment will be processed. Use any dummy data.</p>
            </div>
            <input className={inputClass} placeholder="Cardholder name" value={form.cardName} onChange={e => updateForm('cardName', e.target.value)} />
            <input className={inputClass} placeholder="Card number (e.g. 4242 4242 4242 4242)" value={form.cardNumber} onChange={e => updateForm('cardNumber', e.target.value)} />
            <div className="grid grid-cols-2 gap-4">
              <input className={inputClass} placeholder="MM / YY" value={form.expiry} onChange={e => updateForm('expiry', e.target.value)} />
              <input className={inputClass} placeholder="CVV" type="password" value={form.cvv} onChange={e => updateForm('cvv', e.target.value)} />
            </div>

            <div className="border-t border-gray-200 pt-4 mt-6">
              <div className="flex justify-between text-lg font-black">
                <span>Total</span>
                <span>${(subtotal + subtotal * 0.08).toFixed(2)}</span>
              </div>
            </div>

            <motion.button
              className={`w-full py-4 font-bold text-sm uppercase tracking-wider border-2 transition-all ${
                processing
                  ? 'bg-gray-200 text-gray-400 border-gray-200 cursor-not-allowed'
                  : 'bg-black text-white border-black hover:bg-white hover:text-black'
              }`}
              whileHover={processing ? {} : { scale: 1.01 }}
              whileTap={processing ? {} : { scale: 0.98 }}
              onClick={handlePay}
              disabled={processing}
            >
              {processing ? 'Processing…' : `Pay $${(subtotal + subtotal * 0.08).toFixed(2)}`}
            </motion.button>

            {processing && (
              <div className="flex justify-center">
                <motion.div
                  className="w-6 h-6 border-2 border-black border-t-transparent rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                />
              </div>
            )}
          </div>
        )}

        {step === 'confirm' && (
          <div className="p-6 text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', damping: 15, stiffness: 200 }}
              className="text-6xl mb-4"
            >
              ✅
            </motion.div>
            <h3 className="text-2xl font-black mb-2">Order Confirmed!</h3>
            <p className="text-sm text-gray-500 mb-6">
              Your Mac mini is being built to your specs. You'll receive a confirmation at <strong>{form.email}</strong>.
            </p>
            <div className="border-2 border-gray-200 p-4 bg-gray-50 mb-6 text-left">
              <h4 className="font-bold text-sm mb-2">Order Summary</h4>
              {items.map((item, i) => (
                <div key={i} className="text-xs text-gray-600 mb-1 flex justify-between">
                  <span>Mac mini {item.config.chip} ({item.config.color}) × {item.quantity}</span>
                  <span className="font-bold">${item.price * item.quantity}</span>
                </div>
              ))}
              <div className="border-t border-gray-300 mt-2 pt-2 flex justify-between text-sm font-black">
                <span>Total Paid</span>
                <span>${(subtotal + subtotal * 0.08).toFixed(2)}</span>
              </div>
            </div>
            <p className="text-[10px] text-gray-400 mb-6">This was a dummy payment. No real money was charged.</p>
            <motion.button
              className="w-full py-4 bg-black text-white font-bold text-sm uppercase tracking-wider border-2 border-black hover:bg-white hover:text-black transition-all"
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleDone}
            >
              Done
            </motion.button>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
