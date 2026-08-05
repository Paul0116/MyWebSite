'use client';

import { motion } from 'framer-motion';
import { SectionHeader } from './SectionHeader';
import { BookOpen, Globe2 } from 'lucide-react';

export function Education() {
  return (
    <section id="education" className="py-24 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto border-t border-border/50">
      <SectionHeader number="03" title="Foundation & Config" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Education */}
        <div>
          <h3 className="flex items-center gap-2 text-xl font-mono text-foreground mb-8">
            <BookOpen className="text-primary" size={20} />
            <span>[ EDUCATION ]</span>
          </h3>

          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="border border-border bg-card p-6 rounded-sm relative overflow-hidden"
            >
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary/50"></div>
              <div className="text-sm font-mono text-muted-foreground mb-2">2013–2017</div>
              <div className="text-lg font-bold text-foreground">BS Information Technology</div>
              <div className="text-primary font-mono text-sm mt-1">Web Development Major</div>
              <div className="text-muted-foreground mt-2">Pamantasan ng Cabuyao</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="border border-border bg-card p-6 rounded-sm relative overflow-hidden"
            >
              <div className="absolute left-0 top-0 bottom-0 w-1 bg-border"></div>
              <div className="text-sm font-mono text-muted-foreground mb-2">2009–2013</div>
              <div className="text-lg font-bold text-foreground">High School</div>
              <div className="text-muted-foreground mt-2">Pulo National High School</div>
            </motion.div>
          </div>
        </div>

        {/* Languages & Core Traits */}
        <div>
          <h3 className="flex items-center gap-2 text-xl font-mono text-foreground mb-8">
            <Globe2 className="text-primary" size={20} />
            <span>[ LOCALIZATION ]</span>
          </h3>

          <div className="grid grid-cols-2 gap-4 mb-12">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="border border-border bg-card/50 p-6 rounded-sm text-center flex flex-col items-center justify-center gap-2"
            >
              <div className="text-3xl font-mono text-primary mb-1">EN</div>
              <div className="text-sm text-muted-foreground">English</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="border border-border bg-card/50 p-6 rounded-sm text-center flex flex-col items-center justify-center gap-2"
            >
              <div className="text-3xl font-mono text-primary mb-1">PH</div>
              <div className="text-sm text-muted-foreground">Filipino</div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="border border-primary/20 bg-primary/5 p-6 rounded-sm font-mono text-sm text-muted-foreground"
          >
            <div className="text-primary mb-4">{'// SYSTEM_DIAGNOSTICS'}</div>
            <div className="space-y-2">
              <div className="flex justify-between border-b border-border/50 pb-1">
                <span>STATUS</span>
                <span className="text-green-400">ONLINE_AND_READY</span>
              </div>
              <div className="flex justify-between border-b border-border/50 pb-1">
                <span>UPTIME</span>
                <span className="text-foreground">8+ YEARS</span>
              </div>
              <div className="flex justify-between pb-1">
                <span>MODE</span>
                <span className="text-foreground">LEADERSHIP_&_DELIVERY</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
