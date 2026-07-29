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
    <section id={id} className={`py-16 sm:py-24 w-[90%] max-w-[1400px] mx-auto ${className}`}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-8 sm:mb-12"
      >
        {subtitle && (
          <p className="text-xs sm:text-sm font-mono font-bold uppercase tracking-[0.3em] text-blue-500 mb-2">
            {subtitle}
          </p>
        )}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-content">
          {title}
        </h2>
      </motion.div>
      {children}
    </section>
  );
};

export default Section;
