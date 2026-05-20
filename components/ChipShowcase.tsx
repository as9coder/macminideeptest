'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import Chip3D from './Chip3D';

export default function ChipShowcase() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.1], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 0.1], [60, 0]);

  return (
    <section
      id="chip"
      ref={ref}
      className="relative py-32 md:py-48 border-t-[3px] border-black overflow-hidden"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(#000000_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.03]" />

      <div className="brutal-container relative z-10">
        <motion.div className="mb-20" style={{ opacity, y }}>
          <div className="section-label">Apple Silicon</div>
          <h2 className="section-title">
            The chips
            <br />
            <span className="relative inline-block">
              that define us.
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

        {/* M5 Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 mb-24 md:mb-40">
          <ChipCard
            type="M5"
            tag="Standard"
            description="The M5 chip brings a massive leap in performance and efficiency. With a 12-core CPU and 18-core GPU, it handles everything from everyday tasks to professional workflows with ease."
            highlights={[
              '12-core CPU (4 performance + 8 efficiency)',
              '18-core GPU with hardware ray tracing',
              '24-core Neural Engine — 36 TOPS',
              '24GB unified memory — 250 GB/s',
              'Dual ProRes encode/decode engines',
            ]}
            index={0}
          />

          <ChipCard
            type="M5 Pro"
            tag="Pro Power"
            description="M5 Pro takes everything further. A 16-core CPU and 40-core GPU deliver workstation-class performance. The 32-core Neural Engine crushes AI workloads at 48 TOPS."
            highlights={[
              '16-core CPU (8 performance + 8 efficiency)',
              '40-core GPU with hardware ray tracing',
              '32-core Neural Engine — 48 TOPS',
              '48GB unified memory — 400 GB/s',
              'Triple ProRes encode/decode engines',
            ]}
            index={1}
          />
        </div>

        {/* Architecture note */}
        <motion.div
          className="border-t-[3px] border-black pt-12 md:pt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <div className="brutal-grid">
            <div className="col-span-12 md:col-span-4">
              <div className="text-xs font-bold uppercase tracking-widest mb-4">Architecture</div>
            </div>
            <div className="col-span-12 md:col-span-8">
              <p className="text-xl md:text-2xl font-bold leading-tight">
                Built on second-generation 3nm technology. 
                58 billion transistors on M5 Pro. 
                Every component custom-designed by Apple for maximum efficiency.
              </p>
              <div className="grid grid-cols-3 gap-6 mt-10">
                {[
                  { value: '58B', label: 'Transistors (M5 Pro)' },
                  { value: '3nm', label: 'Process technology' },
                  { value: '48', label: 'TOPS AI performance' },
                ].map((stat, i) => (
                  <motion.div
                    key={i}
                    className="border-[3px] border-black p-6 text-center"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                  >
                    <div className="text-3xl md:text-4xl font-black">{stat.value}</div>
                    <div className="text-xs font-medium uppercase tracking-wider mt-1">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ChipCard({
  type,
  tag,
  description,
  highlights,
  index,
}: {
  type: 'M5' | 'M5 Pro';
  tag: string;
  description: string;
  highlights: string[];
  index: number;
}) {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: '-100px' });

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.2, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* 3D Chip */}
      <div className="h-[280px] md:h-[320px] border-[3px] border-black mb-6 bg-gray-50 overflow-hidden">
        <Chip3D type={type} />
      </div>

      <div className="flex items-center gap-3 mb-3">
        <span className="text-2xl font-black tracking-tight">{type}</span>
        <span className="border-2 border-black px-3 py-1 text-[10px] font-bold uppercase tracking-widest">
          {tag}
        </span>
      </div>

      <p className="text-sm text-gray-600 leading-relaxed mb-6">
        {description}
      </p>

      <ul className="space-y-2">
        {highlights.map((item, i) => (
          <motion.li
            key={i}
            className="flex items-start gap-3 text-sm font-medium"
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.4, delay: 0.4 + i * 0.08 }}
          >
            <span className="mt-0.5 w-2 h-2 bg-black flex-shrink-0" />
            {item}
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}
