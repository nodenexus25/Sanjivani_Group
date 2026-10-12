import React from 'react';
import { motion } from 'framer-motion';

type PageIntroProps = {
  label: string;
  title: React.ReactNode;
  description: string;
  actions?: React.ReactNode;
  children?: React.ReactNode;
};

const PageIntro: React.FC<PageIntroProps> = ({
  label,
  title,
  description,
  actions,
  children,
}) => (
  <section className="bg-white py-16 md:py-20">
    <div
      className={`section-shell grid gap-10 ${
        children ? 'lg:grid-cols-[0.96fr_1.04fr] lg:items-start' : ''
      }`}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65 }}
      >
        <div className="inline-flex rounded-full border border-sanjivani-accent/15 bg-sanjivani-light px-4 py-2 text-[10px] font-black uppercase tracking-[0.35em] text-sanjivani-accent">
          {label}
        </div>
        <h1 className="mt-6 max-w-4xl text-5xl font-black tracking-tight text-sanjivani-green md:text-6xl">
          {title}
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-600">{description}</p>
        {actions && <div className="mt-8 flex flex-col gap-4 sm:flex-row">{actions}</div>}
      </motion.div>

      {children && <div>{children}</div>}
    </div>
  </section>
);

export default PageIntro;
