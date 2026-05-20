'use client';

import { useEffect, useRef, useState } from 'react';

export interface Feature {
  title: string;
  subtitle: string;
  description: string;
  metric: string;
  metricLabel: string;
  color: string;
}

export default function FeatureCard({ feature, index }: { feature: Feature; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(el);
        }
      },
      { rootMargin: '-100px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      className="border-[3px] border-black p-8 md:p-10 flex flex-col relative overflow-hidden group cursor-default"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(60px)',
        transition: `all 0.7s cubic-bezier(0.16, 1, 0.3, 1) ${index * 0.1}s`,
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Hover fill effect */}
      <div
        className="absolute inset-0 bg-black"
        style={{
          transformOrigin: 'bottom',
          transform: isHovered ? 'scaleY(1)' : 'scaleY(0)',
          transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      />

      <div className="relative z-10 text-[10px] font-bold mb-6"
        style={{ color: isHovered ? '#999' : '#999' }}
      >
        {(index + 1).toString().padStart(2, '0')}
      </div>

      <div className="relative z-10 mb-4">
        <span
          className="text-4xl md:text-5xl font-black tracking-tighter"
          style={{
            color: isHovered ? '#fff' : '#000',
            transition: 'color 0.3s',
          }}
        >
          {feature.metric}
        </span>
        <div
          className="text-xs font-medium uppercase tracking-wider mt-1"
          style={{
            color: isHovered ? '#ccc' : '#666',
            transition: 'color 0.3s',
          }}
        >
          {feature.metricLabel}
        </div>
      </div>

      <div className="relative z-10 mt-auto">
        <h3
          className="text-2xl font-black mb-1"
          style={{
            color: isHovered ? '#fff' : '#000',
            transition: 'color 0.3s',
          }}
        >
          {feature.title}
        </h3>
        <p
          className="text-sm font-semibold mb-3"
          style={{
            color: isHovered ? '#ccc' : '#666',
            transition: 'color 0.3s',
          }}
        >
          {feature.subtitle}
        </p>
        <p
          className="text-sm leading-relaxed"
          style={{
            color: isHovered ? '#ddd' : '#555',
            transition: 'color 0.3s',
          }}
        >
          {feature.description}
        </p>
      </div>
    </div>
  );
}
