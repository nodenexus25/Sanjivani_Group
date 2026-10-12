import React, { useMemo, useState } from 'react';
import { ArrowRight, Award, BarChart3, BriefcaseBusiness, Leaf, Scale, Shield, TrendingUp, Users } from 'lucide-react';
import { news, products, sectors } from '../data/siteData';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import founderImage from '../assets/image_group.png';
import homeHeroImage from '../assets/h1.png';

const NEWS_CATEGORIES = ['All', ...Array.from(new Set(news.map((n) => n.category)))];

const Home: React.FC = () => {
  const [activeSectorId, setActiveSectorId] = useState(sectors[0]?.id ?? 'agriculture');
  const activeSector = useMemo(() => {
    return sectors.find((s) => s.id === activeSectorId) ?? sectors[0];
  }, [activeSectorId]);
  const activeProducts = useMemo(() => {
    return products.filter((p) => p.sectorId === activeSectorId).slice(0, 6);
  }, [activeSectorId]);
  const [activeNewsCategory, setActiveNewsCategory] = useState<string>(NEWS_CATEGORIES[0] ?? 'All');
  const filteredNews = useMemo(() => {
    if (activeNewsCategory === 'All') return news;
    return news.filter((n) => n.category === activeNewsCategory);
  }, [activeNewsCategory]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col w-full overflow-hidden"
    >
      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#ffffff_0%,#f7f9f7_100%)] pt-32 pb-20">
        <div className="absolute left-[-120px] top-[140px] w-[280px] h-[280px] rounded-full bg-sanjivani-accent/10 blur-3xl" />
        <div className="absolute right-[-100px] top-10 w-[240px] h-[240px] rounded-full border border-sanjivani-accent/15" />
        <div className="absolute right-[8%] bottom-[-40px] w-[180px] h-[180px] rounded-full bg-sanjivani-green/5 blur-3xl" />

        <div className="section-shell relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.1fr)] gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <span className="inline-flex items-center rounded-full border border-sanjivani-accent/20 bg-white px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.35em] text-sanjivani-accent">
                Sanjivani Group
              </span>
              <h1 className="mt-7 text-5xl md:text-7xl xl:text-[5.25rem] font-black tracking-tight leading-[0.98] text-dark">
                Corporate growth
                <br />
                <span className="text-gradient">with long-term vision.</span>
              </h1>
              <p className="mt-7 max-w-2xl text-lg md:text-xl text-gray-600 font-light leading-relaxed">
                A diversified enterprise shaping progress across businesses, innovation, sustainability, and institutional development with discipline and trust.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <Link to="/businesses" className="btn-primary">
                  Explore Businesses <ArrowRight size={18} className="ml-3" />
                </Link>
                <Link to="/about" className="btn-secondary">
                  About the Group
                </Link>
              </div>
              <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: 'Authority', value: 'Enterprise-led' },
                  { label: 'Growth', value: 'Multi-sector' },
                  { label: 'Stability', value: 'Long-term' },
                  { label: 'Vision', value: 'Future-ready' }
                ].map((item) => (
                  <div key={item.label} className="rounded-[20px] border border-gray-200 bg-white px-5 py-5 shadow-[0_8px_30px_rgba(0,0,0,0.05)]">
                    <div className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-400">{item.label}</div>
                    <div className="mt-2 text-sm font-bold tracking-tight text-sanjivani-green">{item.value}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="relative"
            >
              <div className="absolute -inset-6 rounded-[32px] bg-white/70 blur-2xl" />
              <div className="relative rounded-[28px] border border-gray-200 bg-white p-3 shadow-[0_20px_60px_rgba(31,41,55,0.10)]">
                <img
                  src={homeHeroImage}
                  alt="Sanjivani Group hero"
                  className="w-full rounded-[24px] object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-8 bg-white">
        <div className="section-shell">
          <motion.div 
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 rounded-[28px] border border-gray-200 bg-white p-6 shadow-[0_8px_30px_rgba(0,0,0,0.05)]"
          >
            {[
              { label: 'Years of Trust', value: '64+', icon: Award },
              { label: 'Businesses', value: '12+', icon: BriefcaseBusiness },
              { label: 'Group Members', value: '32k+', icon: Users },
              { label: 'Growth Focus', value: 'Long-term', icon: TrendingUp }
            ].map((stat, i) => (
              <div key={i} className={`p-5 ${i !== 0 ? 'md:border-l border-gray-100' : ''}`}>
                <div className="w-12 h-12 bg-sanjivani-light text-sanjivani-accent rounded-2xl flex items-center justify-center mb-4">
                  <stat.icon size={24} />
                </div>
                <div className="text-3xl md:text-4xl font-black text-sanjivani-green mb-1">{stat.value}</div>
                <div className="text-[10px] text-gray-400 uppercase tracking-[0.25em] font-black">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="py-28 bg-sanjivani-light">
        <div className="section-shell">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-10 mb-14"
          >
            <div>
              <span className="inline-block px-4 py-1 mb-6 text-[10px] font-black tracking-[0.4em] uppercase text-sanjivani-accent border border-sanjivani-accent/20 rounded-full">
                Businesses & Products
              </span>
              <h2 className="text-5xl md:text-7xl font-black text-dark tracking-tight mb-6">
                Built across verticals
              </h2>
              <p className="text-xl text-gray-500 max-w-3xl font-light leading-relaxed">
                Explore our core businesses and the products that support institutional growth.
              </p>
            </div>
            <Link to="/businesses" className="btn-secondary">
              View all businesses
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4 rounded-[20px] border border-gray-200 bg-white p-6 shadow-[0_8px_30px_rgba(0,0,0,0.05)]">
              <div className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-400 mb-4">Verticals</div>
              <div className="space-y-2">
                {sectors.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setActiveSectorId(s.id)}
                    className={`w-full text-left p-4 rounded-[16px] transition-all flex items-center justify-between group ${
                      activeSectorId === s.id ? 'bg-sanjivani-light border border-sanjivani-accent/15' : 'hover:bg-sanjivani-light'
                    }`}
                  >
                    <div>
                      <div className={`text-sm font-black tracking-tight ${activeSectorId === s.id ? 'text-sanjivani-green' : 'text-gray-700'}`}>
                        {s.title}
                      </div>
                      <div className="text-xs text-gray-500 line-clamp-1">{s.description}</div>
                    </div>
                    <ArrowRight size={16} className={`transition-transform ${activeSectorId === s.id ? 'text-sanjivani-accent translate-x-0' : 'text-gray-300 group-hover:translate-x-1'}`} />
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeSectorId}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                  className="rounded-[24px] overflow-hidden border border-gray-200 shadow-[0_8px_30px_rgba(0,0,0,0.05)] bg-white"
                >
                  <div className="relative h-72 overflow-hidden">
                    <img src={activeSector?.image} alt={activeSector?.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#1f2937]/78 via-[#1f2937]/32 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-10">
                      <div className="text-white text-4xl md:text-5xl font-black tracking-tight mb-3">
                        {activeSector?.title}
                      </div>
                      <div className="text-white/85 text-lg font-light max-w-2xl mb-6">
                        {activeSector?.details}
                      </div>
                      <div className="flex flex-col sm:flex-row gap-4">
                        <Link to={`/businesses/${activeSectorId}`} className="btn-primary">
                          Explore Sector <ArrowRight size={18} />
                        </Link>
                        <Link to="/contact" className="btn-secondary bg-white/92 text-sanjivani-green border-white/50">
                          Partner With Us
                        </Link>
                      </div>
                    </div>
                  </div>

                  <div className="p-10">
                    <div className="flex items-end justify-between gap-6 mb-8">
                      <div>
                        <div className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-400 mb-2">Products</div>
                        <div className="text-2xl md:text-3xl font-black text-sanjivani-green tracking-tight">
                          Featured from {activeSector?.title}
                        </div>
                      </div>
                      <Link to="/businesses" className="text-[10px] font-black uppercase tracking-[0.3em] text-sanjivani-accent hover:underline underline-offset-4">
                        View All Businesses
                      </Link>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                      {activeProducts.map((p) => (
                        <motion.div
                          key={p.id}
                          whileHover={{ y: -8 }}
                          className="rounded-[20px] overflow-hidden border border-gray-200 shadow-[0_8px_30px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.12)] transition-all bg-white group"
                        >
                          <div className="h-36 overflow-hidden">
                            <img src={p.image} alt={p.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                          </div>
                          <div className="p-5">
                            <div className="text-[10px] font-black uppercase tracking-[0.35em] text-gray-400 mb-2">{p.category}</div>
                            <div className="text-lg font-black text-sanjivani-green mb-2 tracking-tight">{p.name}</div>
                            <div className="text-sm text-gray-500 font-light leading-relaxed line-clamp-2">{p.description}</div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      <section className="py-28 bg-white">
        <div className="section-shell">
          <div className="flex flex-col lg:flex-row items-center gap-24">
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="lg:w-1/2 relative"
            >
              <div className="relative z-10 rounded-[24px] overflow-hidden border border-gray-200 shadow-[0_20px_60px_rgba(31,41,55,0.10)] aspect-[4/5] bg-white p-3">
                <img 
                  src={founderImage} 
                  alt="Founder" 
                  className="w-full h-full object-cover rounded-[20px]"
                />
              </div>
              <motion.div 
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="absolute -bottom-8 -right-4 bg-white p-8 rounded-[20px] shadow-[0_20px_50px_rgba(0,0,0,0.12)] z-20 max-w-xs border border-gray-200"
              >
                <Shield className="mb-4 text-sanjivani-accent" size={28} />
                <h4 className="text-xl font-black text-sanjivani-green mb-2">Visionary Leadership</h4>
                <p className="text-sm text-gray-500 font-light italic leading-relaxed">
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
              <h2 className="text-5xl md:text-7xl font-black text-dark mb-10 leading-tight tracking-tight">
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
              <Link to="/about" className="btn-primary">Read Full History</Link>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-28 bg-sanjivani-light">
        <div className="section-shell">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-24"
          >
            <h2 className="text-5xl md:text-7xl font-black text-dark mb-8 tracking-tight">Our Core Ecosystem</h2>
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
                whileHover={{ y: -8 }}
                className="group relative bg-white rounded-[20px] overflow-hidden border border-gray-200 shadow-[0_8px_30px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.12)] transition-all duration-300"
              >
                <div className="h-64 overflow-hidden relative">
                  <img 
                    src={sector.image} 
                    alt={sector.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1f2937]/35 to-transparent" />
                </div>
                <div className="p-10 relative">
                  <Link to={`/businesses/${sector.id}`}>
                    <h3 className="text-2xl font-black text-sanjivani-green mb-4 group-hover:text-sanjivani-accent transition-colors">{sector.title}</h3>
                  </Link>
                  <p className="text-gray-500 text-sm leading-relaxed mb-8 line-clamp-3 font-light">
                    {sector.description}
                  </p>
                  <Link 
                    to={`/businesses/${sector.id}`} 
                    className="inline-flex items-center text-[10px] font-black uppercase tracking-[0.2em] text-sanjivani-accent group-hover:gap-2 transition-all"
                  >
                    Explore Sector <ArrowRight size={14} className="ml-2" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-28 bg-white">
        <div className="section-shell">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-6xl font-black text-dark mb-6 tracking-tight">
              Product Showcase
            </h2>
            <p className="text-xl text-gray-500 max-w-3xl mx-auto font-light leading-relaxed">
              A glimpse of our diversified products across sectors — crafted with quality and innovation.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {products.slice(0, 9).map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -8 }}
                className="relative rounded-[20px] overflow-hidden border border-gray-200 shadow-[0_8px_30px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.12)] bg-white group"
              >
                <img 
                  src={p.image} 
                  alt={p.name} 
                  className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="text-white text-[10px] uppercase tracking-[0.35em] font-black mb-2">{p.category}</div>
                  <div className="text-white text-2xl font-black tracking-tight">{p.name}</div>
                  <div className="text-white/80 text-sm line-clamp-2">{p.description}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-28 bg-sanjivani-light">
        <div className="section-shell">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-8 mb-14"
          >
            <div>
              <span className="inline-block px-4 py-1 mb-6 text-[10px] font-black tracking-[0.4em] uppercase text-sanjivani-accent border border-sanjivani-accent/20 rounded-full">
                Media
              </span>
              <h2 className="text-5xl md:text-7xl font-black text-dark tracking-tight mb-4">
                Stories & Updates
              </h2>
              <p className="text-xl text-gray-500 max-w-2xl font-light leading-relaxed">
                News, milestones, and initiatives across the Group.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {NEWS_CATEGORIES.map((c) => (
                <button
                  key={c}
                  onClick={() => setActiveNewsCategory(c)}
                  className={`px-5 py-3 rounded-[12px] text-[11px] font-black uppercase tracking-[0.25em] transition-all border ${
                    activeNewsCategory === c ? 'bg-sanjivani-green text-white border-sanjivani-green shadow-[0_8px_24px_rgba(62,42,31,0.15)]' : 'bg-white text-gray-500 border-gray-200 hover:text-sanjivani-green'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {filteredNews.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -10 }}
                className="rounded-[2.5rem] bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all p-10"
              >
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div className="text-[10px] font-black uppercase tracking-[0.35em] text-sanjivani-accent">{item.category}</div>
                  <div className="text-xs text-gray-400 font-bold">{item.date}</div>
                </div>
                <div className="text-2xl font-black text-sanjivani-green tracking-tight mb-4">{item.title}</div>
                <div className="text-gray-500 font-light leading-relaxed mb-8">{item.excerpt}</div>
                <Link to="/newsroom" className="inline-flex items-center text-[10px] font-black uppercase tracking-[0.3em] text-sanjivani-accent hover:gap-2 transition-all">
                  Read More <ArrowRight size={14} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-28 bg-white">
        <div className="section-shell">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-10 mb-14"
          >
            <div>
              <span className="inline-block px-4 py-1 mb-6 text-[10px] font-black tracking-[0.4em] uppercase text-sanjivani-accent border border-sanjivani-accent/20 rounded-full">
                Responsible Growth
              </span>
              <h2 className="text-5xl md:text-7xl font-black text-dark tracking-tight mb-6">
                Performance with Principles
              </h2>
              <p className="text-xl text-gray-500 max-w-3xl font-light leading-relaxed">
                We build durable businesses by integrating sustainability, governance, and disciplined value creation.
              </p>
            </div>
            <Link to="/businesses" className="btn-secondary px-10 py-4">
              Explore businesses <ArrowRight size={18} className="inline-block ml-3" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Sustainability',
                description: 'Environmental efficiency and community programs designed for long-term outcomes.',
                href: '/sustainability',
                icon: Leaf
              },
              {
                title: 'Governance',
                description: 'Clear policies, accountability, and risk discipline that scales trust.',
                href: '/governance',
                icon: Scale
              },
              {
                title: 'Investors',
                description: 'A portfolio approach focused on resilience, performance, and transparency.',
                href: '/investors',
                icon: BarChart3
              }
            ].map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -10 }}
                className="rounded-[20px] bg-white border border-gray-200 shadow-[0_8px_30px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_50px_rgba(0,0,0,0.12)] transition-all p-10"
              >
                <div className="w-16 h-16 rounded-2xl bg-sanjivani-light text-sanjivani-green flex items-center justify-center mb-7">
                  <card.icon size={28} />
                </div>
                <div className="text-2xl font-black text-sanjivani-green tracking-tight mb-4">{card.title}</div>
                <div className="text-gray-500 font-light leading-relaxed mb-8">{card.description}</div>
                <Link to={card.href} className="inline-flex items-center text-[10px] font-black uppercase tracking-[0.3em] text-sanjivani-accent hover:gap-2 transition-all">
                  Learn more <ArrowRight size={14} className="ml-2" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-28 bg-sanjivani-green relative overflow-hidden">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1]
          }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-sanjivani-highlight rounded-full blur-[160px] -z-0"
        />
        
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-8xl font-black text-white mb-10 tracking-tighter">
              Build the next <br /> 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-[#d7f0a6]">
                chapter with us.
              </span>
            </h2>
            <p className="text-xl text-white/75 mb-16 font-light leading-relaxed">
              We continue to evolve across businesses, innovation, and long-term development.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-8">
              <Link to="/contact" className="btn-secondary bg-white text-sanjivani-green border-white">
                Partner With Us
              </Link>
              <Link to="/newsroom" className="inline-flex items-center justify-center px-6 py-3 rounded-[12px] border border-white/20 text-white font-semibold hover:bg-white/10 transition-all">
                Latest Updates
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default Home;
