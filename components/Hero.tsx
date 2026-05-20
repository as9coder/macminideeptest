'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import MacMini3D from './MacMini3D';

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.8]);

  return (
    <section
      id="macmini"
      ref={ref}
      className="relative min-h-screen flex items-center pt-16 overflow-hidden"
    >
      {/* Background texture */}
      <div className="absolute inset-0 bg-[radial-gradient(#d0d0d0_1px,transparent_1px)] [background-size:32px_32px] opacity-30" />

      {/* Large background text */}
      <motion.div
        className="absolute top-20 left-0 w-full text-center pointer-events-none select-none"
        style={{ y, opacity: useTransform(scrollYProgress, [0, 0.5], [0.06, 0]) }}
      >
        <span className="text-[clamp(10rem,25vw,25rem)] font-black text-black/[0.04] tracking-[-0.06em] leading-none">
          M5
        </span>
      </motion.div>

      <div className="brutal-container w-full relative z-10">
        <div className="brutal-grid items-center min-h-[80vh]">
          {/* Left content */}
          <motion.div
            className="col-span-12 md:col-span-5"
            style={{ y, opacity }}
          >
            <motion.div
              initial={{ opacity: 0, x: -60 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="inline-block border-2 border-black px-4 py-1 text-xs font-bold uppercase tracking-[0.2em] mb-6">
                Announced 2025
              </div>
            </motion.div>

            <motion.h1
              className="section-title text-left"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              Mac<br />
              <span className="relative inline-block">
                mini
                <motion.span
                  className="absolute -bottom-2 left-0 w-full h-[6px] bg-black"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.8, delay: 1, ease: [0.16, 1, 0.3, 1] }}
                />
              </span>
            </motion.h1>

            <motion.p
              className="section-subtitle text-left mb-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              Supercharged by the all-new M5 and M5 Pro chips. 
              Tiny footprint. Infinite possibility.
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <motion.a
                href="#"
                className="brutal-button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                From $599
              </motion.a>
              <motion.a
                href="#specs"
                className="brutal-button brutal-button-outline"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                View specs
              </motion.a>
            </motion.div>

            {/* Chip badges */}
            <motion.div
              className="flex gap-3 mt-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1 }}
            >
              <ChipBadge label="M5" />
              <ChipBadge label="M5 Pro" />
            </motion.div>
          </motion.div>

          {/* Right — 3D Model */}
          <motion.div
            className="col-span-12 md:col-span-7 h-[50vh] md:h-[70vh] relative"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.4 }}
          >
            <MacMini3D />

            {/* Spec badges floating */}
            <motion.div
              className="absolute top-[15%] -right-4 md:right-10 border-2 border-black bg-white p-3 md:p-4"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 1.4 }}
            >
              <div className="text-xs font-bold uppercase tracking-wider">Up to</div>
              <div className="text-2xl md:text-3xl font-black">16-core</div>
              <div className="text-xs font-medium">CPU</div>
            </motion.div>

            <motion.div
              className="absolute bottom-[25%] -left-4 md:left-6 border-2 border-black bg-white p-3 md:p-4"
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 1.6 }}
            >
              <div className="text-xs font-bold uppercase tracking-wider">Up to</div>
              <div className="text-2xl md:text-3xl font-black">40-core</div>
              <div className="text-xs font-medium">GPU</div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <span className="text-[10px] font-bold uppercase tracking-[0.3em]">Scroll</span>
        <motion.div
          className="w-[1px] h-8 bg-black"
          animate={{ height: [8, 32, 8] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </section>
  );
}

function ChipBadge({ label }: { label: string }) {
  return (
    <motion.div
      className="border-2 border-black px-4 py-2 font-black text-sm tracking-tight"
      whileHover={{
        scale: 1.05,
        backgroundColor: '#000000',
        color: '#ffffff',
      }}
    >
      {label}
    </motion.div>
  );
}
