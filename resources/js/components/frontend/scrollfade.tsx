import { motion } from 'framer-motion';
import React from 'react';

interface ScrollFadeProps {
  children: React.ReactNode;
  className?: string;
}

export default function ScrollFade({ children, className }: ScrollFadeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  );
}