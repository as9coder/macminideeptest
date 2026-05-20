'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import FeatureCard, { type Feature } from './FeatureCard';

const features: Feature[] = [
  {
    title: 'M5 / M5 Pro',
    subtitle: 'Next-generation Apple Silicon',
    description: 'The M5 chip brings a 12-core CPU and 18-core GPU, while M5 Pro scales up to a 16-core CPU and 40-core GPU with up to 48GB unified memory.',
    metric: '2.5x',
    metricLabel: 'Faster than M1',
    color: 'bg-white',
  },
  {
    title: 'Compact Design',
    subtitle: 'Smaller than ever',
    description: 'At just 5 x 5 inches, the new Mac mini takes up 50% less space than the previous generation. The footprint is barely larger than two iPhones side by side.',
    metric: '5" x 5"',
    metricLabel: 'Footprint',
    color: 'bg-white',
  },
  {
    title: 'Thunderbolt 5',
    subtitle: 'Blazing connectivity',
    description: 'With Thunderbolt 5 ports delivering up to 120 Gb/s data transfer, plus HDMI 2.1, USB 4, and Wi-Fi 7. Connect up to three 6K displays.',
    metric: '120 Gb/s',
    metricLabel: 'Bandwidth',
    color: 'bg-white',
  },
  {
    title: 'Neural Engine',
    subtitle: 'AI performance leap',
    description: 'The 32-core Neural Engine in M5 Pro delivers 48 TOPS of AI performance. Run massive models locally with unprecedented speed.',
    metric: '48 TOPS',
    metricLabel: 'AI Performance',
    color: 'bg-white',
  },
  {
    title: 'ProRes Acceleration',
    subtitle: 'Video like never before',
    description: 'Dedicated ProRes encode/decode engines. Edit 8K ProRes RAW streams in real time. Export times cut by 60% compared to M2 Max.',
    metric: '8K RAW',
    metricLabel: 'Real-time editing',
    color: 'bg-white',
  },
  {
    title: 'Unified Memory',
    subtitle: 'Up to 48GB',
    description: 'High-bandwidth unified memory architecture with up to 400 GB/s memory bandwidth. Everything feels instantaneous.',
    metric: '400 GB/s',
    metricLabel: 'Memory bandwidth',
    color: 'bg-white',
  },
];

export default function Features() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const headerOpacity = useTransform(scrollYProgress, [0, 0.15], [0, 1]);
  const headerY = useTransform(scrollYProgress, [0, 0.15], [60, 0]);

  return (
    <section
      id="features"
      ref={ref}
      className="relative py-32 md:py-48 border-t-[3px] border-black"
    >
      <div className="brutal-container">
        <motion.div
          className="mb-20 md:mb-32"
          style={{ opacity: headerOpacity, y: headerY }}
        >
          <div className="section-label">Features</div>
          <h2 className="section-title">
            Tiny.
            <br />
            <span className="relative inline-block">
              Mighty.
              <motion.span
                className="absolute -bottom-2 left-0 w-full h-[6px] bg-black"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              />
            </span>
          </h2>
          <p className="section-subtitle">
            Every detail reimagined. The new Mac mini packs unprecedented power into a design so compact, it will change how you think about desktop computing.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <FeatureCard key={i} feature={feature} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
