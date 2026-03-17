import React from 'react';
import { motion } from 'framer-motion';
import { news } from '../data/siteData';
import { Calendar, Tag, ArrowRight, Users } from 'lucide-react';

const Media: React.FC = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col w-full"
    >
      {/* Page Header */}
      <section className="bg-sanjivani-green py-32 text-white relative overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-8">Media & Press</h1>
          <p className="text-xl max-w-2xl text-green-100 font-light leading-relaxed">
            Stay updated with the latest news, announcements, and media coverage from the Sanjivani Group.
          </p>
        </motion.div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -mr-48 -mt-48 blur-3xl"></div>
      </section>

      {/* Featured News */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col lg:flex-row gap-20 items-center mb-32"
          >
            <div className="lg:w-1/2 overflow-hidden rounded-[3rem] shadow-2xl relative group">
              <img 
                src="https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&q=80&w=800" 
                alt="Featured News" 
                className="w-full h-[500px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
            </div>
            <div className="lg:w-1/2">
              <div className="flex items-center space-x-6 mb-8">
                <span className="px-4 py-1 bg-sanjivani-accent text-white text-xs font-bold uppercase tracking-[0.2em] rounded-full">
                  Featured
                </span>
                <span className="flex items-center text-sm text-gray-400 font-medium">
                  <Calendar size={16} className="mr-2" />
                  March 15, 2026
                </span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-sanjivani-green mb-8 leading-tight">
                Sanjivani Group Launches Next-Gen Digital Farming Platform
              </h2>
              <p className="text-gray-500 mb-10 text-xl leading-relaxed font-light">
                Our latest initiative aims to bridge the gap between technology and traditional farming, providing real-time data to over 50,000 farmers across Maharashtra.
              </p>
              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="btn-primary flex items-center px-10 py-4 rounded-full font-bold shadow-lg shadow-green-900/20"
              >
                Read Full Article <ArrowRight size={20} className="ml-2" />
              </motion.button>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
            {news.map((item, index) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="bg-sanjivani-light h-72 rounded-[2.5rem] mb-8 overflow-hidden relative">
                  <div className="absolute top-6 left-6 z-10">
                    <span className="px-4 py-1 bg-white/90 backdrop-blur-sm text-sanjivani-accent text-xs font-bold uppercase tracking-[0.2em] rounded-full shadow-sm">
                      {item.category}
                    </span>
                  </div>
                  <div className="w-full h-full bg-gray-100 flex items-center justify-center font-black text-gray-200 text-3xl italic group-hover:scale-110 transition-transform duration-700">
                    S{item.id}
                  </div>
                </div>
                <div className="flex items-center text-sm text-gray-400 mb-6 font-medium">
                  <Calendar size={14} className="mr-2" />
                  {item.date}
                </div>
                <h3 className="text-2xl font-bold text-sanjivani-green mb-6 leading-tight group-hover:text-sanjivani-accent transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-500 mb-8 line-clamp-2 leading-relaxed font-light">
                  {item.excerpt}
                </p>
                <div className="flex items-center text-sanjivani-green font-bold text-xs uppercase tracking-[0.2em]">
                  Read More <ArrowRight size={14} className="ml-2 group-hover:translate-x-2 transition-transform" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Press Kit Section */}
      <section className="py-32 bg-sanjivani-light">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-title mx-auto text-center inline-block mb-10"
          >
            Press Kit
          </motion.h2>
          <p className="text-gray-500 mb-16 text-xl leading-relaxed font-light">
            Need high-resolution logos, images, or official company information? Download our official press kit.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <motion.div 
              whileHover={{ y: -10 }}
              className="bg-white p-12 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all border border-gray-50 flex flex-col items-center text-center group"
            >
              <div className="w-20 h-20 bg-sanjivani-light text-sanjivani-green rounded-2xl flex items-center justify-center mb-8 group-hover:bg-sanjivani-green group-hover:text-white transition-colors">
                <Tag size={32} />
              </div>
              <h3 className="text-2xl font-bold text-sanjivani-green mb-4">Logos & Branding</h3>
              <p className="text-gray-400 mb-10 font-light">Download official logos in various formats.</p>
              <button className="text-sanjivani-accent font-bold text-xs uppercase tracking-[0.2em] hover:underline">Download (.zip)</button>
            </motion.div>
            <motion.div 
              whileHover={{ y: -10 }}
              className="bg-white p-12 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all border border-gray-50 flex flex-col items-center text-center group"
            >
              <div className="w-20 h-20 bg-sanjivani-light text-sanjivani-green rounded-2xl flex items-center justify-center mb-8 group-hover:bg-sanjivani-green group-hover:text-white transition-colors">
                <Users size={32} />
              </div>
              <h3 className="text-2xl font-bold text-sanjivani-green mb-4">Company Profile</h3>
              <p className="text-gray-400 mb-10 font-light">Download our latest corporate profile and facts.</p>
              <button className="text-sanjivani-accent font-bold text-xs uppercase tracking-[0.2em] hover:underline">Download (.pdf)</button>
            </motion.div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default Media;
