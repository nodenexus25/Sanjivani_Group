import React from 'react';
import { motion } from 'framer-motion';

type BusinessBannerProps = {
  image: string;
  alt: string;
};

const BusinessBanner: React.FC<BusinessBannerProps> = ({ image, alt }) => (
  <section className="bg-white pt-[100px] section-organic">
    <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7 }}
        className="overflow-hidden rounded-b-[28px] shadow-[0_18px_50px_rgba(15,23,42,0.12)]"
      >
        <img
          src={image}
          alt={alt}
          className="h-[220px] w-full object-cover md:h-[360px] lg:h-[500px]"
        />
      </motion.div>
    </div>
  </section>
);

export default BusinessBanner;
