import React from 'react';
import { motion } from 'framer-motion';
import { Smartphone, Truck, BookOpen, Globe, Cpu, Zap, ArrowRight } from 'lucide-react';
import { digitalInitiatives } from '../data/siteData';
import { Link } from 'react-router-dom';
import BusinessBanner from '../components/BusinessBanner';
import PageIntro from '../components/PageIntro';
import innovationImage from '../assets/it.jpg';

const iconMap: { [key: string]: React.ElementType } = {
  Smartphone: Smartphone,
  Truck: Truck,
  BookOpen: BookOpen,
};

const DigitalInitiatives: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col w-full"
    >
      <BusinessBanner image={innovationImage} alt="Digital initiatives and technology" />
      <PageIntro
        label="Innovation"
        title={
          <>
            Building what
            <br />
            simplifies.
          </>
        }
        description="Platforms, data, and automation that improve productivity and transparency, designed for real-world operations."
        actions={
          <Link to="/contact" className="btn-primary">
            Work with us <ArrowRight size={18} className="inline-block ml-3" />
          </Link>
        }
      >
        <div className="grid gap-4 sm:grid-cols-3">
          {digitalInitiatives.map((item, index) => {
            const Icon = iconMap[item.icon] || Globe;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="card-premium p-6"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-sanjivani-light text-sanjivani-green">
                  <Icon size={22} />
                </div>
                <div className="text-lg font-black tracking-tight text-sanjivani-green">{item.title}</div>
              </motion.div>
            );
          })}
        </div>
      </PageIntro>

      {/* Main Initiatives */}
      <section className="py-28 bg-white section-organic">
        <div className="section-shell">
          <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-10 mb-14">
            <div>
              <h2 className="text-5xl md:text-7xl font-black text-dark tracking-tight mb-6">Initiatives</h2>
              <p className="text-xl text-gray-500 max-w-2xl font-light leading-relaxed">
                A focused set of programs that connect partners, improve service quality, and reduce operational friction.
              </p>
            </div>
            <Link to="/contact" className="btn-primary">
              Work with us <ArrowRight size={18} className="inline-block ml-3" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {digitalInitiatives.map((item, index) => {
              const Icon = iconMap[item.icon] || Globe;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  whileHover={{ y: -10 }}
                  className="card-premium p-10 duration-300 flex flex-col items-center text-center"
                >
                  <div className="w-16 h-16 bg-sanjivani-light text-sanjivani-green rounded-2xl flex items-center justify-center mb-7">
                    <Icon size={36} />
                  </div>
                  <h3 className="text-2xl font-black text-sanjivani-green mb-4 tracking-tight">{item.title}</h3>
                  <p className="text-gray-500 leading-relaxed font-light">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Future Tech Section */}
      <section className="py-28 bg-sanjivani-light section-organic">
        <div className="section-shell">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2"
            >
              <h2 className="text-5xl md:text-7xl font-black text-dark tracking-tight mb-8">What’s Next</h2>
              <p className="text-gray-600 mb-10 leading-relaxed text-lg font-light">
                Our digital transformation journey is not just about adopting new tools, but about fundamentally changing how we deliver value to our stakeholders.
              </p>
              <div className="space-y-6">
                {[
                  { icon: Cpu, title: 'AI in Agriculture', desc: 'Predictive analytics for crop yield and pest management.' },
                  { icon: Zap, title: 'Smart Energy Management', desc: 'IoT-enabled monitoring of power generation and distribution.' },
                  { icon: Globe, title: 'Blockchain Transparency', desc: 'Ensuring traceability and fair trade in our supply chain.' }
                ].map((item, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + (i * 0.1) }}
                    className="flex items-start space-x-5"
                  >
                    <div className="p-3 bg-white text-sanjivani-accent rounded-2xl border border-gray-100 shadow-sm">
                      <item.icon size={20} />
                    </div>
                    <div>
                      <h4 className="font-black text-sanjivani-green tracking-tight">{item.title}</h4>
                      <p className="text-sm text-gray-500 font-light">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2"
            >
              <div className="bg-white p-4 rounded-[28px] shadow-[0_20px_60px_rgba(31,41,55,0.08)] relative border border-gray-200">
                <img 
                  src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800" 
                  alt="Technology" 
                  className="rounded-[2.5rem]"
                />
                <div className="absolute -bottom-8 -left-8 bg-sanjivani-accent text-white p-8 rounded-2xl shadow-xl hidden md:block">
                  <div className="text-3xl font-bold mb-1">100%</div>
                  <div className="text-xs uppercase tracking-widest opacity-80 font-bold">Digital Integration Goal</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default DigitalInitiatives;
