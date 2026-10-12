import React from 'react';
import { motion } from 'framer-motion';
import { History, Target, Users, Award } from 'lucide-react';
import BusinessBanner from '../components/BusinessBanner';
import PageIntro from '../components/PageIntro';
import { products } from '../data/siteData';
import heroImage from '../assets/hero.png';

const About: React.FC = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col w-full"
    >
      <BusinessBanner image={heroImage} alt="Sanjivani Group corporate overview" />
      <PageIntro
        label="About"
        title={
          <>
            A legacy of
            <br />
            responsible growth.
          </>
        }
        description="We build businesses with long horizons, rooted in operational discipline, community partnerships, and a commitment to trust."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          {[
            { icon: History, value: '1960', label: 'Registered legacy' },
            { icon: Users, value: '32,000+', label: 'Members connected' },
            { icon: Target, value: 'Diversified', label: 'Industrial platform' },
            { icon: Award, value: 'Trusted', label: 'Reputation built over decades' },
          ].map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="card-premium p-6"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-sanjivani-light text-sanjivani-green">
                <item.icon size={22} />
              </div>
              <div className="text-2xl font-black text-sanjivani-green">{item.value}</div>
              <div className="mt-2 text-sm font-semibold text-gray-600">{item.label}</div>
            </motion.div>
          ))}
        </div>
      </PageIntro>

      <section className="py-28 bg-white section-organic">
        <div className="section-shell">
          <div className="flex flex-col lg:flex-row gap-20 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2"
            >
              <h2 className="section-title">A Journey of 60 Years</h2>
              <p className="text-gray-600 mb-8 leading-relaxed text-lg font-light">
                Sahakar Maharshi Shankarrao Kolhe Sahakari Sakhar Karkhana Ltd. (Formerly the Sanjivani (Takli) S.S.K. Ltd.) is a highly reputed, well-managed co-operative sugar factory with diversified interests.
              </p>
              <p className="text-gray-600 mb-10 leading-relaxed font-light">
                Registered under the Society’s Registration Act, 1960, we have grown from a local sugar mill into a conglomerate with presence in Sugar, Liquor, Ethanol, Chemicals, Energy, Solvents, and Bulk drugs.
              </p>
              <div className="grid grid-cols-2 gap-10">
                <motion.div 
                  whileHover={{ y: -10 }}
                  className="card-premium flex items-start space-x-4 p-8"
                >
                  <div className="p-3 bg-sanjivani-light text-sanjivani-green rounded-xl shadow-sm">
                    <History size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-sanjivani-green text-xl">1960</h4>
                    <p className="text-xs text-gray-400 uppercase tracking-widest font-bold">Registration</p>
                  </div>
                </motion.div>
                <motion.div 
                  whileHover={{ y: -10 }}
                  className="card-premium flex items-start space-x-4 p-8"
                >
                  <div className="p-3 bg-sanjivani-light text-sanjivani-green rounded-xl shadow-sm">
                    <Users size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-sanjivani-green text-xl">32,000+</h4>
                    <p className="text-xs text-gray-400 uppercase tracking-widest font-bold">Members</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/2"
            >
              <div className="relative">
                <img 
                  src="https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&q=80&w=800" 
                  alt="Factory" 
                  className="rounded-[3rem] shadow-2xl relative z-10"
                />
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-sanjivani-accent/10 rounded-full -z-0"></div>
                <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-sanjivani-green/5 rounded-[3rem] -z-0"></div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="py-28 bg-sanjivani-light section-organic">
        <div className="section-shell">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-title text-center mx-auto mb-16"
          >
            Our Products Gallery
          </motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.slice(0, 12).map((p, i) => (
              <motion.div
                key={`gallery-${p.id}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -10 }}
                className="card-premium relative rounded-[20px] overflow-hidden bg-white"
              >
                <img 
                  src={p.image} 
                  alt={p.name} 
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-black/50 to-transparent">
                  <div className="text-white text-[10px] uppercase tracking-[0.35em] font-black mb-2">{p.category}</div>
                  <div className="text-white text-xl font-bold">{p.name}</div>
                  <div className="text-white/80 text-sm line-clamp-2">{p.description}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-28 bg-white section-organic">
        <div className="section-shell text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-title mx-auto text-center inline-block mb-20"
          >
            Our Core Values
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: Target, title: 'Innovation', desc: 'We find innovative ways and products that take us on the path of progress.' },
              { icon: Users, title: 'Prosperity', desc: 'Holistic growth and prosperity for everyone is our core philosophy.' },
              { icon: Award, title: 'Integrity', desc: 'We inspire trust, integrity and transparency in all our business dealings.' }
            ].map((value, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                whileHover={{ y: -10 }}
                className="card-premium p-12 duration-300 group"
              >
                <div className="w-20 h-20 bg-sanjivani-light text-sanjivani-green rounded-2xl flex items-center justify-center mx-auto mb-10 group-hover:bg-sanjivani-green group-hover:text-white transition-colors duration-300">
                  <value.icon size={36} />
                </div>
                <h3 className="text-2xl font-bold text-sanjivani-green mb-6">{value.title}</h3>
                <p className="text-gray-500 leading-relaxed font-light">
                  {value.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default About;
