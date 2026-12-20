import React from 'react';
import { motion } from 'framer-motion';

interface SectionProps {
  id: string;
  title: string;
  subtitle?: string;
  className?: string;
  children: React.ReactNode;
}

const Section: React.FC<SectionProps> = ({ id, title, subtitle, className = '', children }) => {
  return (
    <section id={id} className={`py-14 sm:py-20 w-[90%] max-w-[1400px] mx-auto ${className}`}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.45 }}
        className="mb-8 sm:mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-6"
      >
        <div>
          {subtitle && (
            <p className="text-xs sm:text-sm font-mono font-bold uppercase tracking-[0.28em] text-cyan-400 mb-2">
              // {subtitle}
            </p>
          )}
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-content">
            {title}
          </h2>
        </div>
        <div className="hidden sm:block h-px flex-1 max-w-[180px] bg-gradient-to-r from-cyan-500/40 to-transparent mb-2" />
      </motion.div>
      {children}
    </section>
  );
};

export default Section;
