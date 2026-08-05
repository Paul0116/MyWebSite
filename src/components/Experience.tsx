'use client';

import { motion } from 'framer-motion';
import { SectionHeader } from './SectionHeader';

const experience = [
  {
    role: 'Advanced App Engineering Assoc Manager',
    company: 'Accenture',
    period: 'Jan 2026 – Present',
    desc: 'Design software solutions to address specific business requirements. Develop system specifications and interfaces for complex components. Gather and interpret user and system requirements. Lead delivery of application design and communicate vision to application development teams. Develop and implement testing plans.',
  },
  {
    role: 'Lead Software Engineer / Interim Technical Project Lead',
    company: 'OPSolutions PH',
    period: 'Jan 2024 – Dec 2025',
    desc: 'Lead end-to-end project execution from planning, architecture design, and system structuring to client delivery. Develop scalable enterprise solutions using Spring Boot microservices, Docker, Kubernetes, RabbitMQ, and React.js. Establish clean architecture standards and best practices for team-wide implementation. Collaborate with stakeholders for technical alignment, while mentoring engineers for both technical and career growth.',
  },
  {
    role: 'Full Stack Developer',
    company: 'Gardenia Bakeries Inc. Philippines',
    period: 'Nov 2022 – Dec 2023',
    desc: 'Led design and development of a new enterprise system from scratch. Defined project structure and system architecture using an API-based approach with Laravel (backend) and React.js (frontend). Managed a small development team. Integrated RESTful APIs and implemented modern frontend workflows.',
  },
  {
    role: 'Sr. Web Designer / Developer',
    company: 'Personiv Manila',
    period: 'Sep 2017 – Nov 2022',
    desc: 'Developed and maintained responsive websites from prototype to full deployment using PHP (WordPress), AJAX, jQuery, HTML, and CSS. Handled backend integrations with Spring Boot (Java). Collaborated closely with designers and clients to translate UI/UX prototypes into production-ready web experiences.',
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-24 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto border-t border-border/50">
      <SectionHeader number="02" title="Career Trajectory" />

      <div className="relative border-l border-border ml-4 md:ml-8 mt-12 space-y-16">
        {experience.map((exp, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="relative pl-8 md:pl-12"
          >
            {/* Timeline Node */}
            <div className="absolute left-[-5px] top-1.5 w-2.5 h-2.5 rounded-full bg-background border-2 border-primary shadow-[0_0_10px_rgba(0,240,255,0.5)] z-10" />

            {/* Horizontal connection line */}
            <div className="absolute left-0 top-2.5 w-8 md:w-12 h-px bg-border z-0" />

            <div className="flex flex-col md:flex-row md:items-baseline md:justify-between mb-4">
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-foreground">{exp.role}</h3>
                <div className="text-lg text-primary font-mono mt-1">{exp.company}</div>
              </div>
              <div className="text-sm font-mono text-muted-foreground mt-2 md:mt-0 bg-card border border-border px-3 py-1 rounded-sm inline-block w-fit">
                {exp.period}
              </div>
            </div>

            <p className="text-muted-foreground leading-relaxed">{exp.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
