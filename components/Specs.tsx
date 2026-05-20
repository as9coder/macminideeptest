'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';

const specRows = [
  {
    label: 'Chip',
    m5: 'Apple M5',
    m5pro: 'Apple M5 Pro',
  },
  {
    label: 'CPU',
    m5: '12-core (4P + 8E)',
    m5pro: '16-core (8P + 8E)',
  },
  {
    label: 'GPU',
    m5: '18-core',
    m5pro: '40-core',
  },
  {
    label: 'Neural Engine',
    m5: '24-core / 36 TOPS',
    m5pro: '32-core / 48 TOPS',
  },
  {
    label: 'Memory',
    m5: '24GB unified',
    m5pro: '48GB unified',
  },
  {
    label: 'Memory Bandwidth',
    m5: '250 GB/s',
    m5pro: '400 GB/s',
  },
  {
    label: 'Storage',
    m5: '512GB — 2TB SSD',
    m5pro: '1TB — 8TB SSD',
  },
  {
    label: 'Thunderbolt',
    m5: '3x Thunderbolt 5',
    m5pro: '5x Thunderbolt 5',
  },
  {
    label: 'Display Support',
    m5: 'Up to 2x 6K',
    m5pro: 'Up to 3x 6K + 4K',
  },
  {
    label: 'HDMI',
    m5: 'HDMI 2.1',
    m5pro: 'HDMI 2.1',
  },
  {
    label: 'Wi-Fi',
    m5: 'Wi-Fi 7',
    m5pro: 'Wi-Fi 7',
  },
  {
    label: 'Bluetooth',
    m5: '5.4',
    m5pro: '5.4',
  },
  {
    label: 'Dimensions',
    m5: '5" x 5" x 1.4"',
    m5pro: '5" x 5" x 1.4"',
  },
  {
    label: 'Weight',
    m5: '1.18 lbs',
    m5pro: '1.32 lbs',
  },
  {
    label: 'Price',
    m5: 'From $599',
    m5pro: 'From $1,399',
  },
];

export default function Specs() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.1], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 0.1], [80, 0]);

  return (
    <section
      id="specs"
      ref={ref}
      className="relative py-32 md:py-48 border-t-[3px] border-black"
    >
      <div className="brutal-container">
        <motion.div className="mb-20" style={{ opacity, y }}>
          <div className="section-label">Technical Specifications</div>
          <h2 className="section-title">
            M5 vs
            <br />
            <span className="relative inline-block">
              M5 Pro.
              <motion.span
                className="absolute -bottom-2 left-0 w-full h-[6px] bg-black"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              />
            </span>
          </h2>
        </motion.div>

        {/* Specs table */}
        <div className="border-[3px] border-black divide-y-[1px] divide-black">
          {/* Header */}
          <div className="grid grid-cols-3 bg-black text-white">
            <div className="p-4 md:p-6 text-xs font-bold uppercase tracking-widest">Component</div>
            <div className="p-4 md:p-6 text-xs font-bold uppercase tracking-widest border-x-[1px] border-white/20">M5</div>
            <div className="p-4 md:p-6 text-xs font-bold uppercase tracking-widest">M5 Pro</div>
          </div>

          {/* Rows */}
          {specRows.map((row, i) => (
            <SpecRow key={i} row={row} index={i} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="mt-12 flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.a
            href="#"
            className="brutal-button text-center"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            Compare all models
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}

function SpecRow({ row, index }: { row: (typeof specRows)[0]; index: number }) {
  const rowRef = useRef(null);
  const isInView = useInView(rowRef, { once: true, margin: '-50px' });

  return (
    <motion.div
      ref={rowRef}
      className="grid grid-cols-3 bg-white hover:bg-gray-50 transition-colors"
      initial={{ opacity: 0, x: -20 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.4, delay: index * 0.03 }}
    >
      <div className="p-4 md:p-6 text-sm font-bold border-r-[1px] border-black">
        {row.label}
      </div>
      <div className="p-4 md:p-6 text-sm border-r-[1px] border-black">
        {row.m5}
      </div>
      <div className="p-4 md:p-6 text-sm">
        {row.m5pro}
      </div>
    </motion.div>
  );
}
