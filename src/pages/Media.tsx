import React from 'react';
import { motion } from 'framer-motion';
import { news } from '../data/siteData';
import { Calendar, Tag, ArrowRight, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import BusinessBanner from '../components/BusinessBanner';
import PageIntro from '../components/PageIntro';
import heroImage from '../assets/hero.png';

const Media: React.FC = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col w-full"
    >
      <BusinessBanner image={heroImage} alt="Sanjivani Group newsroom" />
      <PageIntro
        label="Newsroom"
        title={
          <>
            Stories and
            <br />
            updates.
          </>
        }
        description="Announcements, coverage, and milestones across the Group, organized for clarity."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            { label: 'Coverage', value: 'Group milestones and announcements' },
            { label: 'Format', value: 'Structured, easy-to-scan updates' },
            { label: 'Audience', value: 'Media, partners, and stakeholders' },
            { label: 'Access', value: 'News, press kit, and company profile' },
          ].map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="card-premium p-6"
            >
              <div className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">{item.label}</div>
              <div className="mt-3 text-lg font-black tracking-tight text-sanjivani-green">{item.value}</div>
            </motion.div>
          ))}
        </div>
      </PageIntro>

      {/* Featured News */}
      <section className="py-28 bg-white section-organic">
        <div className="section-shell">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col lg:flex-row gap-20 items-center mb-32"
          >
            <div className="lg:w-1/2 overflow-hidden rounded-[24px] border border-gray-200 shadow-[0_20px_60px_rgba(31,41,55,0.08)] relative group bg-white p-3">
              <img 
                src="https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&q=80&w=800" 
                alt="Featured News" 
                className="w-full h-[500px] object-cover rounded-[20px] group-hover:scale-105 transition-transform duration-700"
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
              <h2 className="text-4xl md:text-5xl font-black text-dark mb-8 leading-tight tracking-tight">
                Sanjivani Group Launches Next-Gen Digital Farming Platform
              </h2>
              <p className="text-gray-500 mb-10 text-xl leading-relaxed font-light">
                Our latest initiative aims to bridge the gap between technology and traditional farming, providing real-time data to over 50,000 farmers across Maharashtra.
              </p>
              <Link to="/stories" className="btn-primary">
                Read the story <ArrowRight size={18} className="ml-3" />
              </Link>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {news.map((item, index) => (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="card-premium p-10"
              >
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.35em] text-sanjivani-accent">
                    <Tag size={12} /> {item.category}
                  </div>
                  <div className="flex items-center text-xs text-gray-400 font-bold">
                    <Calendar size={14} className="mr-2" />
                    {item.date}
                  </div>
                </div>
                <div className="text-2xl font-black text-sanjivani-green tracking-tight mb-4">{item.title}</div>
                <div className="text-gray-500 mb-8 line-clamp-2 leading-relaxed font-light">
                  {item.excerpt}
                </div>
                <Link to="/stories" className="inline-flex items-center text-[10px] font-black uppercase tracking-[0.3em] text-sanjivani-accent hover:gap-2 transition-all">
                  Read more <ArrowRight size={14} className="ml-2" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Press Kit Section */}
      <section className="py-28 bg-sanjivani-light section-organic">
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
              className="card-premium p-12 flex flex-col items-center text-center group"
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
              className="card-premium p-12 flex flex-col items-center text-center group"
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
