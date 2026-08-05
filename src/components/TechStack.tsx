'use client';

import { motion } from 'framer-motion';
import { SectionHeader } from './SectionHeader';

const skills = [
  { category: 'Frontend', items: ['React JS', 'HTML/CSS', 'AJAX', 'jQuery'] },
  { category: 'Backend', items: ['Node.js', 'Spring Framework', 'Java Microservices', 'C#', 'Laravel', 'JAVA', 'PHP'] },
  { category: 'Architecture', items: ['Docker', 'Kubernetes', 'RabbitMQ', 'Clean Architecture', 'RESTful APIs'] },
  { category: 'Leadership', items: ['Technical Project Lead', 'Mentorship', 'System Specification', 'Team Management'] },
];

export function TechStack() {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  };

  return (
    <section id="tech-stack" className="py-24 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto border-t border-border/50">
      <SectionHeader number="01" title="Technical Arsenal" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {skills.map((skillGroup, idx) => (
          <motion.div
            key={idx}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-100px' }}
            variants={container}
            className="group relative border border-border bg-card/50 p-6 rounded-sm box-glow hover:border-primary/50 transition-colors"
          >
            <div className="absolute top-0 right-0 p-2 opacity-20 group-hover:opacity-100 transition-opacity">
              <div className="w-2 h-2 rounded-full bg-primary shadow-[0_0_10px_rgba(0,240,255,0.8)]"></div>
            </div>

            <h3 className="text-sm font-mono text-primary mb-6 tracking-wider uppercase border-b border-border/50 pb-2">
              // {skillGroup.category}
            </h3>

            <ul className="space-y-3">
              {skillGroup.items.map((skill, sIdx) => (
                <motion.li key={sIdx} variants={item} className="flex items-center gap-3 text-foreground/80 font-sans">
                  <span className="text-primary font-mono opacity-50 text-xs">{'>'}</span>
                  {skill}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
