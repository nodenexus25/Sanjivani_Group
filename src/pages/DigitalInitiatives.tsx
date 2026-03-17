import React from 'react';
import { motion } from 'framer-motion';
import { Smartphone, Truck, BookOpen, Globe, Cpu, Zap } from 'lucide-react';
import { digitalInitiatives } from '../data/siteData';

const iconMap: { [key: string]: React.ElementType } = {
  Smartphone: Smartphone,
  Truck: Truck,
  BookOpen: BookOpen,
};

const DigitalInitiatives: React.FC = () => {
  return (
    <div className="flex flex-col w-full">
      {/* Page Header */}
      <section className="bg-sanjivani-green py-24 text-white overflow-hidden relative">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Digital Initiatives</h1>
          <p className="text-xl max-w-2xl text-green-100 font-light">
            Embracing technology to drive efficiency, transparency, and growth across all our operations.
          </p>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.1, scale: 1 }}
          transition={{ duration: 1.5, repeat: Infinity, repeatType: "reverse" }}
          className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full -mr-20 -mt-20 blur-3xl"
        ></motion.div>
      </section>

      {/* Main Initiatives */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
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
                  className="bg-sanjivani-light p-10 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center group border border-transparent hover:border-sanjivani-accent/20"
                >
                  <div className="w-20 h-20 bg-white text-sanjivani-accent rounded-2xl flex items-center justify-center mb-8 shadow-md group-hover:bg-sanjivani-accent group-hover:text-white transition-all duration-300">
                    <Icon size={36} />
                  </div>
                  <h3 className="text-2xl font-bold text-sanjivani-green mb-4">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Future Tech Section */}
      <section className="py-24 bg-sanjivani-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2"
            >
              <h2 className="section-title">Innovating for Tomorrow</h2>
              <p className="text-gray-600 mb-8 leading-relaxed text-lg font-light">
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
                    className="flex items-start space-x-4"
                  >
                    <div className="p-2 bg-sanjivani-accent/10 text-sanjivani-accent rounded-lg">
                      <item.icon size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-sanjivani-green">{item.title}</h4>
                      <p className="text-sm text-gray-500">{item.desc}</p>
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
              <div className="bg-white p-4 rounded-3xl shadow-2xl relative">
                <img 
                  src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800" 
                  alt="Technology" 
                  className="rounded-2xl"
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
    </div>
  );
};

export default DigitalInitiatives;
