import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Scale, Users, ClipboardCheck, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import BusinessBanner from '../components/BusinessBanner';
import PageIntro from '../components/PageIntro';
import governanceImage from '../assets/banking-finance.jpg';

const Governance: React.FC = () => {
  const principles = [
    { title: 'Integrity', description: 'Clear policies, responsible conduct, and strong internal controls.', icon: Shield },
    { title: 'Accountability', description: 'Defined ownership, governance cadence, and measurable outcomes.', icon: ClipboardCheck },
    { title: 'Fairness', description: 'Balanced stakeholder decisions with transparent processes.', icon: Scale },
    { title: 'Leadership', description: 'Capability-building and succession planning across the Group.', icon: Users }
  ];

  const disclosures = [
    { label: 'Policies', value: 'Code of conduct, anti-bribery, and whistleblowing channels' },
    { label: 'Risk', value: 'Periodic review, audit programs, and mitigation tracking' },
    { label: 'Compliance', value: 'Regulatory alignment and training across functions' },
    { label: 'Ethics', value: 'Speak-up culture and non-retaliation commitment' }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col w-full"
    >
      <BusinessBanner image={governanceImage} alt="Governance and corporate management" />
      <PageIntro
        label="Governance"
        title={
          <>
            Trust,
            <br />
            built in.
          </>
        }
        description="Governance is how we scale responsibly through clear principles, disciplined decision-making, and transparent accountability."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          {principles.map((p, index) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="card-premium p-6"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-sanjivani-light text-sanjivani-green">
                <p.icon size={22} />
              </div>
              <div className="text-lg font-black tracking-tight text-sanjivani-green">{p.title}</div>
              <div className="mt-2 text-sm leading-7 text-gray-600">{p.description}</div>
            </motion.div>
          ))}
        </div>
      </PageIntro>

      <section className="py-28 bg-white section-organic">
        <div className="section-shell">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {principles.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="card-premium p-10"
              >
                <div className="w-16 h-16 rounded-2xl bg-sanjivani-light text-sanjivani-green flex items-center justify-center mb-7">
                  <p.icon size={28} />
                </div>
                <h2 className="text-2xl font-black text-sanjivani-green tracking-tight mb-4">{p.title}</h2>
                <p className="text-gray-500 font-light leading-relaxed">{p.description}</p>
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
              <h2 className="text-5xl md:text-7xl font-black text-dark tracking-tight mb-6">How We Operate</h2>
              <p className="text-xl text-gray-500 max-w-2xl font-light leading-relaxed">
                A consistent governance model across businesses, designed to enable speed with control.
              </p>
            </div>
            <div className="flex gap-4">
              <Link to="/investors" className="btn-secondary">
                Investor relations <ArrowRight size={18} className="inline-block ml-3" />
              </Link>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {disclosures.map((d, i) => (
              <motion.div
                key={d.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="card-premium p-10"
              >
                <div className="text-[10px] font-black uppercase tracking-[0.35em] text-gray-400 mb-3">{d.label}</div>
                <div className="text-2xl font-black text-sanjivani-green tracking-tight mb-4">{d.value}</div>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 rounded-[28px] bg-sanjivani-green text-white overflow-hidden border border-white/10">
            <div className="p-12 md:p-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
              <div>
                <div className="text-[10px] font-black uppercase tracking-[0.4em] text-white/60 mb-4">Speak Up</div>
                <div className="text-4xl md:text-5xl font-black tracking-tight mb-5">Raise concerns safely</div>
                <div className="text-gray-300 font-light leading-relaxed max-w-2xl">
                  A healthy organization invites feedback. We support confidential reporting and protect against retaliation.
                </div>
              </div>
              <Link to="/contact" className="btn-secondary bg-white text-sanjivani-green border-white/40">
                Contact compliance <ArrowRight size={18} className="ml-3" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default Governance;
