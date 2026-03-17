import React from 'react';
import { ArrowRight, ChevronDown, Award, Rocket, Users, TrendingUp, Shield } from 'lucide-react';
import { sectors } from '../data/siteData';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import founderImage from '../assets/image_group.png';

const Home: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col w-full overflow-hidden"
    >
      {/* Hero Section - Ultimate Version */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-dark">
        <motion.div 
          style={{ y: y1 }}
          className="absolute inset-0 z-0"
        >
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-110" 
            style={{ 
              backgroundImage: "linear-gradient(rgba(8, 28, 21, 0.7), rgba(8, 28, 21, 0.8)), url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=1600')" 
            }}
          />
        </motion.div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-block px-4 py-1.5 mb-6 text-xs font-bold tracking-[0.4em] uppercase border border-white/20 rounded-full bg-white/5 backdrop-blur-sm"
            >
              Excellence Since 1960
            </motion.span>
            
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-6xl md:text-8xl font-black mb-8 leading-[1.1] tracking-tighter"
            >
              Presence That <br /> 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sanjivani-accent to-green-300">
                Makes A Difference.
              </span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="text-xl md:text-2xl mb-12 max-w-3xl mx-auto text-gray-300 font-light leading-relaxed"
            >
              A diversified conglomerate driving growth across vital sectors of the economy. From Agriculture to Information Technology.
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="flex flex-col sm:flex-row justify-center gap-6"
            >
              <Link to="/sectors" className="px-12 py-5 bg-sanjivani-accent text-white font-bold rounded-full hover:bg-white hover:text-sanjivani-green hover:shadow-[0_0_30px_rgba(45,106,79,0.5)] transition-all flex items-center justify-center group">
                Our Ecosystem <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" size={20} />
              </Link>
              <Link to="/about" className="px-12 py-5 border-2 border-white/30 text-white font-bold rounded-full hover:bg-white/10 backdrop-blur-sm transition-all">
                The Legacy
              </Link>
            </motion.div>
          </motion.div>
        </div>

        <motion.div 
          style={{ opacity }}
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 flex flex-col items-center"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] mb-2 font-bold">Scroll to Explore</span>
          <ChevronDown size={20} />
        </motion.div>
        
        {/* Particle-like elements */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -100, 0],
              x: [0, 25, 0],
              opacity: [0.1, 0.3, 0.1]
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              delay: 5
            }}
            className="absolute w-2 h-2 bg-sanjivani-accent rounded-full blur-sm"
            style={{
              left: `${i * 10}%`,
              top: `${i * 10}%`
            }}
          />
        ))}
      </section>

      {/* Stats Section - Ultimate Glassmorphism */}
      <section className="relative z-20 py-20 -mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 p-8 bg-white/80 backdrop-blur-2xl rounded-[3rem] shadow-[0_32px_64px_rgba(0,0,0,0.1)] border border-white/20"
          >
            {[
              { label: 'Years of Trust', value: '64+', icon: Award },
              { label: 'Core Sectors', value: '12+', icon: Rocket },
              { label: 'Group Members', value: '32k+', icon: Users },
              { label: 'Growth Index', value: '150%', icon: TrendingUp }
            ].map((stat, i) => (
              <div key={i} className={`text-center p-6 ${i !== 0 ? 'md:border-l border-gray-100' : ''}`}>
                <motion.div 
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 100, delay: i * 0.1 }}
                  className="w-12 h-12 bg-sanjivani-green/5 text-sanjivani-green rounded-2xl flex items-center justify-center mx-auto mb-4"
                >
                  <stat.icon size={24} />
                </motion.div>
                <div className="text-4xl font-black text-sanjivani-green mb-1">{stat.value}</div>
                <div className="text-[10px] text-gray-400 uppercase tracking-[0.2em] font-black">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Founder Section - Ultimate Parallax */}
      <section className="py-40 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-24">
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="lg:w-1/2 relative"
            >
              <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.2)] aspect-[4/5]">
                <img 
                  src={founderImage} 
                  alt="Founder" 
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                />
              </div>
              <motion.div 
                animate={{ 
                  rotate: [0, 360],
                  scale: [1, 1.1, 1]
                }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -top-12 -left-12 w-48 h-48 border-[20px] border-sanjivani-accent/5 rounded-full -z-0"
              />
              <motion.div 
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="absolute -bottom-10 -right-10 bg-sanjivani-green text-white p-10 rounded-[2rem] shadow-2xl z-20 max-w-xs"
              >
                <Shield className="mb-4 text-sanjivani-accent" size={32} />
                <h4 className="text-xl font-bold mb-2">Visionary Leadership</h4>
                <p className="text-sm text-green-100 font-light italic leading-relaxed">
                  "Holistic growth and prosperity for everyone has always been my core philosophy."
                </p>
              </motion.div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2"
            >
              <span className="inline-block px-4 py-1 mb-6 text-[10px] font-black tracking-[0.4em] uppercase text-sanjivani-accent border border-sanjivani-accent/20 rounded-full">The Founder's Legacy</span>
              <h2 className="text-5xl md:text-7xl font-black text-sanjivani-green mb-10 leading-tight tracking-tighter">
                Late Sahakar Maharshi <br />
                <span className="text-sanjivani-accent">Shri Shankarrao Kolhe</span>
              </h2>
              <p className="text-xl text-gray-500 mb-12 leading-relaxed font-light">
                Across the Group, we have always inspired trust, integrity and transparency. We actively encourage our stakeholders to think, evolve and act for a better tomorrow.
              </p>
              <div className="grid grid-cols-2 gap-8 mb-12">
                <div className="space-y-2">
                  <div className="text-2xl font-black text-sanjivani-green">Integrity</div>
                  <div className="w-12 h-1 bg-sanjivani-accent"></div>
                </div>
                <div className="space-y-2">
                  <div className="text-2xl font-black text-sanjivani-green">Innovation</div>
                  <div className="w-12 h-1 bg-sanjivani-accent"></div>
                </div>
              </div>
              <Link to="/about" className="btn-primary px-12 py-5 font-bold rounded-full inline-block shadow-2xl shadow-green-900/20">Read Full History</Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Sectors Preview - Ultimate Grid */}
      <section className="py-40 bg-sanjivani-light relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-24"
          >
            <h2 className="text-5xl md:text-7xl font-black text-sanjivani-green mb-8 tracking-tighter">Our Core Ecosystem</h2>
            <p className="text-xl text-gray-500 max-w-3xl mx-auto font-light leading-relaxed">
              Operating in sectors that define the future. From sustainable agriculture to high-tech digital solutions.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {sectors.map((sector, index) => (
              <motion.div 
                key={sector.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -20 }}
                className="group relative bg-white rounded-[2.5rem] overflow-hidden shadow-xl hover:shadow-[0_40px_80px_rgba(0,0,0,0.15)] transition-all duration-500"
              >
                <div className="h-64 overflow-hidden relative">
                  <img 
                    src={sector.image} 
                    alt={sector.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-sanjivani-green to-transparent opacity-60"></div>
                  <div className="absolute top-6 right-6">
                    <div className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white">
                      <ArrowRight size={16} className="-rotate-45 group-hover:rotate-0 transition-transform duration-500" />
                    </div>
                  </div>
                </div>
                <div className="p-10 relative">
                  <h3 className="text-2xl font-black text-sanjivani-green mb-4 group-hover:text-sanjivani-accent transition-colors">{sector.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-8 line-clamp-3 font-light">
                    {sector.description}
                  </p>
                  <Link 
                    to={`/sectors#${sector.id}`} 
                    className="inline-flex items-center text-[10px] font-black uppercase tracking-[0.2em] text-sanjivani-accent group-hover:gap-2 transition-all"
                  >
                    Explore Sector <ChevronDown size={12} className="-rotate-90" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Ultimate CTA Section */}
      <section className="py-40 bg-dark relative overflow-hidden">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1]
          }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-sanjivani-accent rounded-full blur-[150px] -z-0"
        />
        
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-8xl font-black text-white mb-10 tracking-tighter">
              Join the <br /> 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-sanjivani-accent">
                Sanjivani Future.
              </span>
            </h2>
            <p className="text-xl text-gray-400 mb-16 font-light leading-relaxed">
              We are constantly evolving, innovating, and expanding. <br /> 
              Be a part of a legacy that builds for the next generation.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-8">
              <Link to="/contact" className="px-14 py-6 bg-white text-sanjivani-green font-black rounded-full hover:scale-105 hover:shadow-[0_0_50px_rgba(255,255,255,0.3)] transition-all">
                Partner With Us
              </Link>
              <Link to="/media" className="px-14 py-6 border-2 border-white/20 text-white font-black rounded-full hover:bg-white/10 transition-all">
                Latest News
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default Home;
