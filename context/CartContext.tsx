'use client';

import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';

export type ChipOption = 'M5' | 'M5 Pro';
export type ColorOption = 'Silver' | 'Space Gray' | 'Midnight Blue';
export type MemoryOption = '16GB Unified Memory' | '24GB Unified Memory' | '32GB Unified Memory' | '48GB Unified Memory';
export type StorageOption = '256GB SSD' | '512GB SSD' | '1TB SSD' | '2TB SSD' | '4TB SSD' | '8TB SSD';
export type PowerOption = 'Standard Power Adapter' | 'Power Adapter + 10Gb Ethernet';

export interface Config {
  chip: ChipOption;
  color: ColorOption;
  memory: MemoryOption;
  storage: StorageOption;
  power: PowerOption;
}

export interface CartItem {
  id: string;
  config: Config;
  price: number;
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  addItem: (config: Config, price: number) => void;
  removeItem: (id: string) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  toggleCart: () => void;
}

const defaultConfig: Config = {
  chip: 'M5',
  color: 'Silver',
  memory: '16GB Unified Memory',
  storage: '256GB SSD',
  power: 'Standard Power Adapter',
};

export function getDefaultConfig() {
  return { ...defaultConfig };
}

export function calculatePrice(config: Config): number {
  let price = 599;

  if (config.chip === 'M5 Pro') price += 400;
  if (config.memory === '24GB Unified Memory') price += 200;
  else if (config.memory === '32GB Unified Memory') price += 400;
  else if (config.memory === '48GB Unified Memory') price += 800;
  if (config.storage === '512GB SSD') price += 200;
  else if (config.storage === '1TB SSD') price += 400;
  else if (config.storage === '2TB SSD') price += 800;
  else if (config.storage === '4TB SSD') price += 1400;
  else if (config.storage === '8TB SSD') price += 2400;
  if (config.power === 'Power Adapter + 10Gb Ethernet') price += 100;

  return price;
}

function generateId(): string {
  return Math.random().toString(36).substring(2, 9);
}

function configToKey(config: Config): string {
  return `${config.chip}|${config.color}|${config.memory}|${config.storage}|${config.power}`;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isCartOpen, setCartOpen] = useState(false);

  const addItem = useCallback((config: Config, price: number) => {
    setItems(prev => {
      const key = configToKey(config);
      const existing = prev.find(item => configToKey(item.config) === key);
      if (existing) {
        return prev.map(item =>
          configToKey(item.config) === key
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { id: generateId(), config, price, quantity: 1 }];
    });
    setCartOpen(true);
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems(prev => prev.filter(item => item.id !== id));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const toggleCart = useCallback(() => {
    setCartOpen(prev => !prev);
  }, []);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        clearCart,
        totalItems,
        subtotal,
        isCartOpen,
        setCartOpen,
        toggleCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
