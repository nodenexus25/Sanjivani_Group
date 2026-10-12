import React, { useEffect } from 'react';
import { useParams, Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { products, sectors } from '../data/siteData';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import BusinessBanner from '../components/BusinessBanner';
import Agriculture from './Agriculture';
import Chemical from './Chemical';
import Pharma from './Pharma';

const SectorDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const baseListPath = location.pathname.startsWith('/businesses') ? '/businesses' : '/sectors';
  const baseLabel = baseListPath === '/businesses' ? 'Businesses' : 'Sectors';
  const sector = sectors.find((s) => s.id === id);
  const sectorProducts = products.filter((p) => p.sectorId === sector?.id).slice(0, 6);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!sector && id !== 'agriculture' && id !== 'pharma' && id !== 'chemical-ethanol') {
      navigate(baseListPath);
    }
  }, [id, sector, navigate, baseListPath]);

  if (id === 'agriculture') {
    return <Agriculture />;
  }

  if (id === 'pharma') {
    return <Pharma />;
  }

  if (id === 'chemical-ethanol') {
    return <Chemical />;
  }

  if (!sector) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-white"
    >
      <BusinessBanner image={sector.image} alt={sector.title} />

      <section className="bg-white py-16 md:py-20">
        <div className="section-shell grid gap-10 lg:grid-cols-[0.96fr_1.04fr] lg:items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
          >
            <Link
              to={baseListPath}
              className="inline-flex items-center text-[10px] font-black uppercase tracking-[0.28em] text-sanjivani-accent"
            >
              <ArrowLeft size={16} className="mr-2" /> Back to {baseLabel}
            </Link>
            <div className="mt-6 inline-flex rounded-full border border-sanjivani-accent/15 bg-sanjivani-light px-4 py-2 text-[10px] font-black uppercase tracking-[0.35em] text-sanjivani-accent">
              Business Detail
            </div>
            <h1 className="mt-6 max-w-4xl text-5xl font-black tracking-tight text-sanjivani-green md:text-6xl">
              {sector.title}
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-600">{sector.details}</p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link to="/contact" className="btn-primary">
                Inquire Now <ArrowRight size={18} className="ml-3" />
              </Link>
              <Link to={baseListPath} className="btn-secondary">
                View All {baseLabel}
              </Link>
            </div>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2">
            {['Sustainable Growth', 'Operational Discipline', 'Innovative Solutions', 'Global Standards'].map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="rounded-[22px] border border-gray-200 bg-white p-6 shadow-[0_16px_42px_rgba(15,23,42,0.06)]"
              >
                <CheckCircle2 className="text-sanjivani-accent" size={18} />
                <div className="mt-4 text-lg font-black tracking-tight text-sanjivani-green">
                  {item}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {sectorProducts.length > 0 && (
        <section className="py-28 bg-white section-organic">
          <div className="section-shell">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
              <div>
                <div className="text-[10px] font-black uppercase tracking-[0.4em] text-sanjivani-accent mb-4">Products</div>
                <h2 className="text-4xl md:text-5xl font-black text-dark tracking-tight">Featured Offerings</h2>
              </div>
              <Link to="/contact" className="text-[10px] font-black uppercase tracking-[0.3em] text-sanjivani-accent hover:underline underline-offset-4">
                Request Information
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {sectorProducts.map((p) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -8 }}
                  className="card-premium overflow-hidden"
                >
                  <div className="h-44 overflow-hidden">
                    <img src={p.image} alt={p.name} className="w-full h-full object-cover transition-transform duration-700 hover:scale-110" />
                  </div>
                  <div className="p-8">
                    <div className="text-[10px] font-black uppercase tracking-[0.35em] text-gray-400 mb-3">{p.category}</div>
                    <div className="text-2xl font-black text-sanjivani-green tracking-tight mb-3">{p.name}</div>
                    <div className="text-gray-500 font-light leading-relaxed mb-6">{p.description}</div>
                    <Link to="/contact" className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-sanjivani-accent hover:gap-3 transition-all">
                      Enquire <ArrowRight size={14} />
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-28 bg-sanjivani-light section-organic">
        <div className="section-shell">
          <h2 className="text-3xl md:text-5xl font-black text-dark mb-12 tracking-tight">Explore Other Businesses</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {sectors.filter(s => s.id !== id).slice(0, 4).map((otherSector) => (
              <Link 
                key={otherSector.id}
                to={`${baseListPath}/${otherSector.id}`}
                className="card-premium p-6"
              >
                <h3 className="text-lg font-black text-sanjivani-green group-hover:text-sanjivani-accent transition-colors mb-2">
                  {otherSector.title}
                </h3>
                <p className="text-sm text-gray-500 line-clamp-3 font-light">
                  {otherSector.description}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default SectorDetail;
