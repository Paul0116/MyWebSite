'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, ChevronRight } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="py-24 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto border-t border-border/50">
      <div className="border border-border bg-card box-glow rounded-sm overflow-hidden">
        {/* Terminal Header */}
        <div className="bg-secondary/50 border-b border-border px-4 py-3 flex items-center gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-destructive"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
          <div className="ml-4 font-mono text-xs text-muted-foreground flex-grow text-center">contact_protocol.sh</div>
        </div>

        {/* Terminal Body */}
        <div className="p-6 md:p-10 font-mono text-sm md:text-base">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="space-y-4">
            <div className="flex items-center gap-2 text-primary">
              <ChevronRight size={16} />
              <span>Initiating connection sequence...</span>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="flex items-center gap-2 text-primary"
            >
              <ChevronRight size={16} />
              <span>Loading contact endpoints...</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1 }}
              className="pl-6 pt-4 space-y-6"
            >
              <div className="group">
                <div className="text-muted-foreground mb-1">{'// EMAIL_ENDPOINT'}</div>
                <a
                  href="mailto:yohanceargao@gmail.com"
                  className="flex items-center gap-3 text-lg text-foreground hover:text-primary transition-colors"
                >
                  <Mail size={20} className="text-primary group-hover:scale-110 transition-transform" />
                  yohanceargao@gmail.com
                </a>
                <a
                  href="mailto:paulchristianargao@gmail.com"
                  className="flex items-center gap-3 text-lg text-foreground hover:text-primary transition-colors mt-2"
                >
                  <Mail size={20} className="text-primary group-hover:scale-110 transition-transform" />
                  paulchristianargao@gmail.com
                </a>
              </div>

              <div className="group">
                <div className="text-muted-foreground mb-1">{'// VOICE_COMMUNICATION'}</div>
                <a
                  href="tel:09926927919"
                  className="flex items-center gap-3 text-lg text-foreground hover:text-primary transition-colors"
                >
                  <Phone size={20} className="text-primary group-hover:scale-110 transition-transform" />
                  09926927919
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1.5 }}
              className="pt-8 flex items-center gap-2"
            >
              <ChevronRight size={16} className="text-primary" />
              <span className="text-muted-foreground">Awaiting transmission</span>
              <motion.span
                animate={{ opacity: [0, 1, 0] }}
                transition={{ repeat: Infinity, duration: 0.8 }}
                className="w-2 h-4 bg-primary inline-block"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>

      <footer className="mt-16 text-center font-mono text-sm text-muted-foreground flex flex-col items-center justify-center gap-2">
        <p>© {new Date().getFullYear()} Paul Christian Argao.</p>
        <p>SYSTEM_ARCHITECTURE_V1.0</p>
      </footer>
    </section>
  );
}
