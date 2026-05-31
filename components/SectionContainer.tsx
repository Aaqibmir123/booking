'use client';

import { motion } from 'framer-motion';
import React from 'react';

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  id?: string;
}

export default function SectionContainer({
  children,
  className = '',
  delay = 0,
  id,
}: SectionProps) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6, delay }}
      className={`px-4 py-16 md:py-20 lg:py-24 ${className}`}
    >
      {children}
    </motion.section>
  );
}
