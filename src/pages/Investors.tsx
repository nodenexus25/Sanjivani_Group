import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, BarChart3, FileText, Landmark, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import BusinessBanner from '../components/BusinessBanner';
import PageIntro from '../components/PageIntro';
import investorImage from '../assets/banking-finance.jpg';

const Investors: React.FC = () => {
  const highlights = [
    { label: 'Diversified portfolio', value: 'Multiple resilient verticals with disciplined capital allocation.', icon: Landmark },
    { label: 'Governance & risk', value: 'Controls, audits, and compliance programs across businesses.', icon: ShieldCheck },
    { label: 'Performance focus', value: 'Operational excellence backed by continuous improvement culture.', icon: BarChart3 }
  ];

  const resources = [
    { title: 'Corporate overview', description: 'Group profile, structure, and strategic priorities.', icon: FileText },
    { title: 'Financial snapshots', description: 'Key metrics and business-level highlights (illustrative).', icon: BarChart3 },
    { title: 'Governance', description: 'Policies, reporting cadence, and risk management approach.', icon: ShieldCheck }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col w-full"
    >
      <BusinessBanner image={investorImage} alt="Investor relations and financial overview" />
      <PageIntro
        label="Investors"
        title={
          <>
            Built for
            <br />
            resilience.
          </>
        }
        description="Investor information on this site is presented for demonstration purposes. Replace metrics, documents, and disclosures with your verified materials."
        actions={
          <Link to="/contact" className="btn-primary">
            Contact IR <ArrowRight size={18} className="inline-block ml-3" />
          </Link>
        }
      >
        <div className="grid gap-4 sm:grid-cols-3">
          {highlights.map((h, index) => (
            <motion.div
              key={h.label}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="card-premium p-6"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-sanjivani-light text-sanjivani-green">
                <h.icon size={22} />
              </div>
              <div className="text-sm font-black tracking-tight text-sanjivani-green">{h.label}</div>
            </motion.div>
          ))}
        </div>
      </PageIntro>

      <section className="py-28 bg-white section-organic">
        <div className="section-shell">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {highlights.map((h, i) => (
              <motion.div
                key={h.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="card-premium p-10"
              >
                <div className="w-16 h-16 rounded-2xl bg-sanjivani-light text-sanjivani-green flex items-center justify-center mb-7">
                  <h.icon size={28} />
                </div>
                <div className="text-[10px] font-black uppercase tracking-[0.35em] text-gray-400 mb-3">{h.label}</div>
                <div className="text-xl font-black text-sanjivani-green tracking-tight">{h.value}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-28 bg-sanjivani-light section-organic">
        <div className="section-shell">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-10 mb-14"
          >
            <div>
              <h2 className="text-5xl md:text-7xl font-black text-dark tracking-tight mb-6">Resources</h2>
              <p className="text-xl text-gray-500 max-w-2xl font-light leading-relaxed">
                Plug in your verified investor documents, updates, and regulatory disclosures.
              </p>
            </div>
            <Link to="/contact" className="btn-primary">
              Contact IR <ArrowRight size={18} className="inline-block ml-3" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {resources.map((r, i) => (
              <motion.div
                key={r.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="card-premium p-10"
              >
                <div className="w-14 h-14 rounded-2xl bg-sanjivani-green/5 text-sanjivani-accent flex items-center justify-center mb-7">
                  <r.icon size={24} />
                </div>
                <div className="text-2xl font-black text-sanjivani-green tracking-tight mb-4">{r.title}</div>
                <div className="text-gray-500 font-light leading-relaxed mb-7">{r.description}</div>
                <Link to="/contact" className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-sanjivani-accent hover:gap-3 transition-all">
                  Request details <ArrowRight size={14} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-28 bg-white section-organic">
        <div className="section-shell">
          <div className="rounded-[28px] overflow-hidden border border-gray-200 shadow-[0_8px_30px_rgba(0,0,0,0.05)] bg-white">
            <div className="p-12 md:p-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
              <div>
                <div className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-400 mb-4">Aligned</div>
                <div className="text-4xl md:text-5xl font-black text-sanjivani-green tracking-tight mb-5">Business + Responsibility</div>
                <div className="text-gray-500 font-light leading-relaxed max-w-2xl">
                  Long-term value depends on durable operations and responsible impact—see how sustainability and governance integrate into our operating model.
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-5">
                <Link to="/sustainability" className="btn-secondary">
                  Sustainability <ArrowRight size={18} className="inline-block ml-3" />
                </Link>
                <Link to="/governance" className="btn-primary">
                  Governance <ArrowRight size={18} className="inline-block ml-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default Investors;
