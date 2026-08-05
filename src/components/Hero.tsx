'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Terminal, Cpu, Braces, Command } from 'lucide-react';

export function Hero() {
  return (
    <section className="min-h-[100dvh] flex flex-col justify-center px-6 md:px-12 lg:px-24 max-w-7xl mx-auto pt-20 pb-10">
      <div className="flex flex-col-reverse md:flex-row items-center md:items-start gap-12 md:gap-16 lg:gap-24 w-full">
        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="flex-1 max-w-4xl"
        >
          <div className="flex items-center gap-3 mb-6 font-mono text-primary text-sm md:text-base">
            <Command size={18} />
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.1 }}
            >
              &gt; INITIALIZING_USER_PROFILE
            </motion.span>
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0] }}
              transition={{ delay: 0.6, duration: 0.8, repeat: Infinity }}
              className="w-2 h-4 bg-primary inline-block"
            />
          </div>

          <motion.h1
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter mb-6 text-foreground"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          >
            PAUL CHRISTIAN <br className="md:hidden" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-500 text-glow">
              ARGAO
            </span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
            className="flex flex-col md:flex-row gap-4 items-start md:items-center text-muted-foreground font-mono mb-8"
          >
            <div className="flex items-center gap-2 border border-border bg-card px-4 py-2 rounded-sm box-glow">
              <Cpu size={16} className="text-primary" />
              <span className="text-sm">ASSOCIATE MANAGER</span>
            </div>
            <span className="hidden md:inline text-border">|</span>
            <div className="flex items-center gap-2 border border-border bg-card px-4 py-2 rounded-sm box-glow">
              <Braces size={16} className="text-primary" />
              <span className="text-sm">ADVANCED APP ENG @ ACCENTURE</span>
            </div>
          </motion.div>

          <motion.p
            className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            Architecting and delivering enterprise-grade systems. Over 8+ years of scaling from front-end pixels to
            high-availability microservices. Building solutions that don&apos;t just work, but scale, perform, and endure.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-12 flex gap-4"
          >
            <a
              href="#experience"
              className="flex items-center gap-2 bg-primary/10 hover:bg-primary/20 text-primary border border-primary/30 px-6 py-3 rounded-sm font-mono text-sm transition-all box-glow hover:shadow-[0_0_20px_rgba(0,240,255,0.2)]"
            >
              <Terminal size={16} />
              [EXECUTE: VIEW_EXPERIENCE]
            </a>
          </motion.div>
        </motion.div>

        {/* Profile Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
          className="flex-shrink-0 flex flex-col items-center gap-3"
        >
          <div className="relative">
            {/* Outer glow ring */}
            <div className="absolute -inset-1 rounded-sm bg-gradient-to-br from-primary via-blue-500 to-primary/30 opacity-70 blur-sm" />
            {/* Corner brackets */}
            <div className="absolute -top-2 -left-2 w-5 h-5 border-t-2 border-l-2 border-primary z-10" />
            <div className="absolute -top-2 -right-2 w-5 h-5 border-t-2 border-r-2 border-primary z-10" />
            <div className="absolute -bottom-2 -left-2 w-5 h-5 border-b-2 border-l-2 border-primary z-10" />
            <div className="absolute -bottom-2 -right-2 w-5 h-5 border-b-2 border-r-2 border-primary z-10" />
            {/* Photo */}
            <div className="relative w-48 h-48 md:w-56 md:h-56 lg:w-64 lg:h-64 overflow-hidden rounded-sm border border-primary/40">
              <Image
                src="/images/paul-photo.jpg"
                alt="Paul Christian Argao"
                fill
                sizes="256px"
                priority
                className="object-cover object-top grayscale-[20%] contrast-[1.05]"
              />
              {/* Subtle scan-line overlay */}
              <div
                className="absolute inset-0 pointer-events-none opacity-[0.04]"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,240,255,1) 2px, rgba(0,240,255,1) 3px)',
                }}
              />
            </div>
          </div>
          {/* Terminal label */}
          <div className="font-mono text-xs text-primary/60 tracking-widest">USER_ID: PCA_001</div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-10 left-6 md:left-12 lg:left-24 font-mono text-xs text-muted-foreground flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <span className="rotate-90 origin-left translate-x-[10px] mb-8 tracking-widest uppercase">Scroll</span>
        <motion.div
          className="w-px h-16 bg-gradient-to-b from-primary to-transparent"
          animate={{ scaleY: [0, 1, 0], transformOrigin: ['top', 'top', 'bottom'] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
      </motion.div>
    </section>
  );
}
