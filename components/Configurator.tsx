'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  type Config,
  type ChipOption,
  type ColorOption,
  type MemoryOption,
  type StorageOption,
  type PowerOption,
  getDefaultConfig,
  calculatePrice,
  useCart,
} from '@/context/CartContext';

const chips: ChipOption[] = ['M5', 'M5 Pro'];
const colors: { name: ColorOption; hex: string }[] = [
  { name: 'Silver', hex: '#e0e0e0' },
  { name: 'Space Gray', hex: '#4a4a4a' },
  { name: 'Midnight Blue', hex: '#1a2744' },
];
const memories: MemoryOption[] = [
  '16GB Unified Memory',
  '24GB Unified Memory',
  '32GB Unified Memory',
  '48GB Unified Memory',
];
const storages: StorageOption[] = [
  '256GB SSD',
  '512GB SSD',
  '1TB SSD',
  '2TB SSD',
  '4TB SSD',
  '8TB SSD',
];
const powerOptions: PowerOption[] = [
  'Standard Power Adapter',
  'Power Adapter + 10Gb Ethernet',
];

interface OptionGroupProps {
  label: string;
  children: React.ReactNode;
}

function OptionGroup({ label, children }: OptionGroupProps) {
  return (
    <div className="mb-8">
      <h3 className="text-xs font-bold uppercase tracking-[0.15em] mb-3 text-gray-500">{label}</h3>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

interface OptionChipProps {
  selected: boolean;
  onClick: () => void;
  children: React.ReactNode;
  subtext?: string;
}

function OptionChip({ selected, onClick, children, subtext }: OptionChipProps) {
  return (
    <button
      onClick={onClick}
      className={`relative border-2 px-4 py-3 text-left transition-all duration-200 ${
        selected
          ? 'border-black bg-black text-white'
          : 'border-gray-200 bg-white text-black hover:border-gray-400'
      }`}
    >
      <div className="font-bold text-sm">{children}</div>
      {subtext && <div className={`text-xs mt-0.5 ${selected ? 'text-white/70' : 'text-gray-500'}`}>{subtext}</div>}
    </button>
  );
}

interface ColorSwatchProps {
  color: string;
  name: string;
  selected: boolean;
  onClick: () => void;
}

function ColorSwatch({ color, name, selected, onClick }: ColorSwatchProps) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center gap-2 p-3 border-2 transition-all duration-200 ${
        selected ? 'border-black' : 'border-gray-200 hover:border-gray-400'
      }`}
    >
      <div
        className="w-10 h-10 rounded-full border-2 border-gray-300"
        style={{ backgroundColor: color }}
      />
      <span className={`text-xs font-bold ${selected ? 'text-black' : 'text-gray-500'}`}>{name}</span>
    </button>
  );
}

interface ConfiguratorProps {
  onClose?: () => void;
}

export default function Configurator({ onClose }: ConfiguratorProps) {
  const [config, setConfig] = useState<Config>(getDefaultConfig());
  const [addedToCart, setAddedToCart] = useState(false);
  const { addItem } = useCart();

  const price = calculatePrice(config);

  const update = <K extends keyof Config>(key: K, value: Config[K]) => {
    setConfig(prev => ({ ...prev, [key]: value }));
    setAddedToCart(false);
  };

  const handleAddToCart = () => {
    addItem(config, price);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  return (
    <div className="brutal-container py-12">
      <div className="brutal-grid">
        {/* Left — Summary */}
        <div className="col-span-12 md:col-span-5">
          <div className="sticky top-24">
            {/* Preview */}
            <div className="border-[3px] border-black p-8 mb-6 bg-white">
              <div className="flex items-center justify-center mb-6">
                <div
                  className="w-32 h-20 rounded-xl border-2 border-gray-300 relative overflow-hidden"
                  style={{
                    backgroundColor:
                      config.color === 'Silver'
                        ? '#e8e8e8'
                        : config.color === 'Space Gray'
                        ? '#3a3a3a'
                        : '#0f1a30',
                  }}
                >
                  <div className="absolute top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-white/30" />
                  <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
                    <div className="w-1 h-1 rounded-full bg-white/20" />
                    <div className="w-1 h-1 rounded-full bg-white/20" />
                    <div className="w-1 h-1 rounded-full bg-white/20" />
                  </div>
                </div>
              </div>
              <h3 className="text-xl font-black text-center">Mac mini {config.chip}</h3>
              <div className="text-center text-sm text-gray-500 mt-1">{config.color}</div>

              <div className="border-t border-gray-200 my-4" />

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-500">Chip</span>
                  <span className="font-bold">{config.chip}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Memory</span>
                  <span className="font-bold">{config.memory}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Storage</span>
                  <span className="font-bold">{config.storage}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Accessories</span>
                  <span className="font-bold text-xs text-right leading-tight">{config.power}</span>
                </div>
              </div>

              <div className="border-t border-black my-4" />

              <div className="flex justify-between items-baseline">
                <span className="text-sm font-medium">Total</span>
                <span className="text-3xl font-black">${price}</span>
              </div>
              <div className="text-xs text-gray-400 text-right">or ${(price * 0.04).toFixed(2)}/mo for 24 mo</div>

              <motion.button
                className={`w-full mt-4 py-4 font-bold text-sm uppercase tracking-wider border-2 transition-all ${
                  addedToCart
                    ? 'bg-green-500 text-white border-green-500'
                    : 'bg-black text-white border-black hover:bg-white hover:text-black'
                }`}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAddToCart}
              >
                {addedToCart ? '✓ Added to Bag' : 'Add to Bag'}
              </motion.button>

              <p className="text-[10px] text-gray-400 text-center mt-2">
                Free shipping • Free returns • No interest financing
              </p>
            </div>
          </div>
        </div>

        {/* Right — Options */}
        <div className="col-span-12 md:col-span-6 md:col-start-7">
          <h2 className="text-3xl md:text-5xl font-black mb-2">Configure</h2>
          <p className="text-gray-500 mb-8 text-sm">Customize your Mac mini to fit your workflow.</p>

          {/* Chip */}
          <OptionGroup label="Chip">
            {chips.map(chip => (
              <OptionChip
                key={chip}
                selected={config.chip === chip}
                onClick={() => update('chip', chip)}
                subtext={chip === 'M5' ? '12-core CPU, 18-core GPU' : '16-core CPU, 40-core GPU'}
              >
                {chip}
              </OptionChip>
            ))}
          </OptionGroup>

          {/* Color */}
          <OptionGroup label="Color">
            {colors.map(c => (
              <ColorSwatch
                key={c.name}
                color={c.hex}
                name={c.name}
                selected={config.color === c.name}
                onClick={() => update('color', c.name)}
              />
            ))}
          </OptionGroup>

          {/* Memory */}
          <OptionGroup label="Memory">
            {memories.map(m => {
              const isDisabled = config.chip === 'M5' && (m === '32GB Unified Memory' || m === '48GB Unified Memory');
              return (
                <button
                  key={m}
                  disabled={isDisabled}
                  onClick={() => update('memory', m)}
                  className={`relative border-2 px-4 py-3 text-left transition-all duration-200 ${
                    config.memory === m
                      ? 'border-black bg-black text-white'
                      : isDisabled
                      ? 'border-gray-100 bg-gray-50 text-gray-300 cursor-not-allowed'
                      : 'border-gray-200 bg-white text-black hover:border-gray-400'
                  }`}
                >
                  <div className="font-bold text-sm">{m.replace('Unified Memory', '').trim()}</div>
                  <div className="text-xs mt-0.5 text-gray-400">Unified Memory</div>
                  {isDisabled && (
                    <div className="text-[10px] text-gray-300 mt-1">Not available with M5</div>
                  )}
                </button>
              );
            })}
          </OptionGroup>

          {/* Storage */}
          <OptionGroup label="Storage">
            {storages.map(s => (
              <OptionChip
                key={s}
                selected={config.storage === s}
                onClick={() => update('storage', s)}
              >
                {s}
              </OptionChip>
            ))}
          </OptionGroup>

          {/* Power / Ethernet */}
          <OptionGroup label="Power and Connectivity">
            {powerOptions.map(p => (
              <OptionChip
                key={p}
                selected={config.power === p}
                onClick={() => update('power', p)}
              >
                {p}
              </OptionChip>
            ))}
          </OptionGroup>

          <p className="text-[10px] text-gray-400 mt-8">
            * Prices are in USD. Final price may vary by region. Configured Mac minis are built to order and ship within 1–2 weeks.
          </p>
        </div>
      </div>
    </div>
  );
}
