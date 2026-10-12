import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'framer-motion';
import { sectors } from '../data/siteData';
import { ArrowRight, Activity, Zap, Shield, Globe, BriefcaseBusiness } from 'lucide-react';
import BusinessBanner from '../components/BusinessBanner';
import PageIntro from '../components/PageIntro';
import heroImage from '../assets/image_group.png';


const Sectors: React.FC = () => {
  const { hash } = useLocation();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace('#', ''));
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [hash]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col w-full relative"
    >
      <motion.div className="fixed top-0 left-0 right-0 h-1 bg-sanjivani-accent origin-left z-[60]" style={{ scaleX }} />

      <BusinessBanner image={heroImage} alt="Sanjivani Group businesses" />
      <PageIntro
        label="Businesses"
        title={
          <>
            A diversified
            <br />
            enterprise portfolio.
          </>
        }
        description="Explore the businesses that shape Sanjivani Group's long-term strategy, operational depth, and growth across multiple sectors."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            { label: 'Business Units', value: `${sectors.length}+`, icon: BriefcaseBusiness },
            { label: 'Operating Model', value: 'Diversified', icon: Activity },
            { label: 'Strategic Lens', value: 'Long-term', icon: Shield },
            { label: 'Market Reach', value: 'Multi-sector growth', icon: Globe },
          ].map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="card-premium p-6"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-sanjivani-light text-sanjivani-accent">
                <item.icon size={22} />
              </div>
              <div className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">{item.label}</div>
              <div className="mt-2 text-2xl font-black tracking-tight text-sanjivani-green">{item.value}</div>
            </motion.div>
          ))}
        </div>
      </PageIntro>

      <section className="py-20 bg-white section-organic">
        <div className="section-shell">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { label: 'Business Units', value: `${sectors.length}+`, icon: BriefcaseBusiness },
              { label: 'Operating Model', value: 'Diversified', icon: Activity },
              { label: 'Strategic Lens', value: 'Long-term', icon: Shield }
            ].map((item) => (
              <div key={item.label} className="card-premium p-8">
                <div className="w-14 h-14 rounded-2xl bg-sanjivani-light text-sanjivani-accent flex items-center justify-center mb-5">
                  <item.icon size={24} />
                </div>
                <div className="text-[10px] font-black uppercase tracking-[0.35em] text-gray-400 mb-2">{item.label}</div>
                <div className="text-2xl font-black text-sanjivani-green tracking-tight">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-28 bg-sanjivani-light section-organic">
        <div className="section-shell">
          <div className="space-y-16">
            {sectors.map((sector, index) => (
              <motion.div 
                key={sector.id} 
                id={sector.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className={`grid grid-cols-1 ${index % 2 === 0 ? 'lg:grid-cols-[1.1fr_0.9fr]' : 'lg:grid-cols-[0.9fr_1.1fr]'} gap-10 items-center rounded-[28px] border border-gray-200 bg-white p-6 lg:p-8 shadow-[0_8px_30px_rgba(0,0,0,0.05)]`}
              >
                <div className={`${index % 2 !== 0 ? 'lg:order-2' : ''}`}>
                  <div className="rounded-[24px] border border-gray-200 bg-white p-3 shadow-[0_20px_60px_rgba(31,41,55,0.08)]">
                    <img 
                      src={sector.image} 
                      alt={sector.title} 
                      className="rounded-[20px] w-full h-[420px] object-cover"
                    />
                  </div>
                </div>

                <div className={`${index % 2 !== 0 ? 'lg:order-1' : ''}`}>
                  <motion.div
                    initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                  >
                    <div className="flex items-center gap-3 mb-5">
                      <span className="inline-flex items-center rounded-full border border-sanjivani-accent/20 bg-sanjivani-light px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.35em] text-sanjivani-accent">
                        Business {index + 1}
                      </span>
                    </div>
                    <Link to={`/businesses/${sector.id}`}>
                      <h3 className="text-4xl md:text-5xl font-black text-dark mb-6 leading-tight tracking-tight hover:text-sanjivani-accent transition-colors">
                        {sector.title}
                      </h3>
                    </Link>
                    <p className="text-xl text-gray-600 mb-5 leading-relaxed font-light">
                      {sector.description}
                    </p>
                    <p className="text-base text-gray-500 mb-10 leading-relaxed font-light">
                      {sector.details}
                    </p>
                    
                    <div className="grid grid-cols-2 gap-4 mb-10">
                      {[
                        { icon: Activity, label: 'High Growth' },
                        { icon: Zap, label: 'Innovative' },
                        { icon: Shield, label: 'Certified' },
                        { icon: Globe, label: 'Global Scale' }
                      ].map((feature, i) => (
                        <div key={i} className="rounded-[16px] border border-gray-200 bg-sanjivani-light px-4 py-4 flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center text-sanjivani-accent border border-gray-200">
                            <feature.icon size={16} />
                          </div>
                          <span className="text-xs font-bold text-gray-600 uppercase tracking-[0.15em]">{feature.label}</span>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                      <Link to={`/businesses/${sector.id}`} className="btn-primary">
                        Explore Business <ArrowRight className="ml-3" size={18} />
                      </Link>
                      <Link to="/contact" className="btn-secondary">
                        Contact Team
                      </Link>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-28 bg-sanjivani-green relative overflow-hidden">
        <div className="section-shell relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-black text-white mb-16 tracking-tight">Impact Across Verticals</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {[
              { label: 'Market Cap', value: '$2.4B' },
              { label: 'Global Presence', value: '40+' },
              { label: 'Research Centers', value: '12+' },
              { label: 'Employees', value: '15k+' }
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-10 rounded-[2.5rem] bg-white/5 backdrop-blur-sm border border-white/10"
              >
                <div className="text-5xl font-black text-white mb-2">{stat.value}</div>
                <div className="text-[10px] text-green-300 uppercase tracking-[0.3em] font-black">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] border-[1px] border-white/5 rounded-full"
        />
      </section>
    </motion.div>
  );
};

export default Sectors;
