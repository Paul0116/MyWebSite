'use client';

import { motion } from 'framer-motion';
import { Terminal } from 'lucide-react';

interface SectionHeaderProps {
  number: string;
  title: string;
}

export function SectionHeader({ number, title }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      className="flex items-center gap-4 mb-12"
    >
      <div className="flex items-center gap-2 font-mono text-primary text-sm md:text-base border border-primary/20 bg-primary/5 px-3 py-1 rounded">
        <Terminal size={16} />
        <span>SYS.{number}</span>
      </div>
      <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground uppercase">
        {title}
      </h2>
      <div className="flex-grow h-px bg-gradient-to-r from-border to-transparent ml-4"></div>
    </motion.div>
  );
}
