import React from 'react';
import { motion } from 'framer-motion';
import { Heart, GraduationCap, Droplets, Leaf } from 'lucide-react';

const CSR: React.FC = () => {
  const activities = [
    {
      title: 'Rural Healthcare',
      description: 'Providing accessible healthcare facilities and medical camps to rural communities.',
      icon: Heart,
    },
    {
      title: 'Education for All',
      description: 'Supporting schools and providing scholarships to underprivileged students.',
      icon: GraduationCap,
    },
    {
      title: 'Water Management',
      description: 'Implementing sustainable water conservation and management practices for farmers.',
      icon: Droplets,
    },
    {
      title: 'Eco-Sustainability',
      description: 'Promoting green initiatives and reducing carbon footprint across all sectors.',
      icon: Leaf,
    },
  ];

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
          <h1 className="text-5xl md:text-7xl font-bold mb-8">CSR Activities</h1>
          <p className="text-xl max-w-2xl text-green-100 font-light leading-relaxed">
            Empowering communities and nurturing nature. Our commitment to corporate social responsibility is at the heart of everything we do.
          </p>
        </motion.div>
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
      </section>

      {/* Main Content */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-24"
          >
            <h2 className="section-title mx-auto text-center inline-block mb-10 uppercase tracking-[0.3em] text-sm font-bold">Making a Difference</h2>
            <p className="text-gray-600 max-w-3xl mx-auto text-2xl leading-relaxed font-light">
              We believe that true progress is only achieved when the entire community thrives together. Our CSR initiatives are focused on creating long-term value.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {activities.map((activity, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className="bg-sanjivani-light p-12 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col items-center text-center group"
              >
                <div className="w-24 h-24 bg-white text-sanjivani-accent rounded-[1.5rem] flex items-center justify-center mb-10 shadow-md group-hover:bg-sanjivani-accent group-hover:text-white transition-all duration-300">
                  <activity.icon size={40} />
                </div>
                <h3 className="text-2xl font-bold text-sanjivani-green mb-6">{activity.title}</h3>
                <p className="text-gray-500 leading-relaxed font-light">
                  {activity.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-32 bg-sanjivani-green text-white overflow-hidden relative">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="absolute top-0 right-0 w-[500px] h-[500px] bg-white opacity-[0.03] rounded-full -mr-64 -mt-64 border-[50px] border-white"
        ></motion.div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
            <div className="lg:w-1/2">
              <motion.h2 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-4xl md:text-6xl font-bold mb-12"
              >
                Our Impact <br /> In Numbers
              </motion.h2>
              <div className="grid grid-cols-2 gap-12">
                {[
                  { label: 'Lives Impacted', value: '500k+' },
                  { label: 'Schools Supported', value: '100+' },
                  { label: 'Villages Adopted', value: '50+' },
                  { label: 'Trees Planted', value: '10k+' }
                ].map((stat, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <div className="text-5xl font-bold mb-3">{stat.value}</div>
                    <div className="text-green-200 uppercase tracking-[0.2em] text-[10px] font-bold">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </div>
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-1/2"
            >
              <div className="bg-white/10 backdrop-blur-xl p-16 rounded-[3rem] border border-white/20 shadow-2xl">
                <h3 className="text-3xl font-bold mb-8">Sustainable Development Goals</h3>
                <p className="text-green-100 mb-12 leading-relaxed text-lg font-light">
                  Our initiatives are aligned with the United Nations Sustainable Development Goals (SDGs), focusing on quality education, clean water, and climate action.
                </p>
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-12 py-5 bg-white text-sanjivani-green font-bold rounded-full hover:bg-green-50 transition-all shadow-xl"
                >
                  Read Impact Report
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default CSR;
