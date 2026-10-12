import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Briefcase, GraduationCap, HeartHandshake, MapPin, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import BusinessBanner from '../components/BusinessBanner';
import PageIntro from '../components/PageIntro';
import careerImage from '../assets/education.jpg';

const Career: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col w-full"
    >
      <BusinessBanner image={careerImage} alt="Careers at Sanjivani Group" />
      <PageIntro
        label="Careers"
        title={
          <>
            Grow with
            <br />
            purpose.
          </>
        }
        description="Build a career across a diversified group, where learning, impact, and operational excellence move together."
        actions={
          <Link to="/contact" className="btn-primary">
            Share your profile <ArrowRight size={18} className="inline-block ml-3" />
          </Link>
        }
      >
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { title: 'Meaningful work', icon: HeartHandshake },
            { title: 'Learning culture', icon: GraduationCap },
            { title: 'Opportunity at scale', icon: Sparkles },
          ].map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              className="card-premium p-6"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-sanjivani-light text-sanjivani-green">
                <item.icon size={22} />
              </div>
              <div className="text-lg font-black tracking-tight text-sanjivani-green">{item.title}</div>
            </motion.div>
          ))}
        </div>
      </PageIntro>

      <section className="py-28 bg-white section-organic">
        <div className="section-shell">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { title: 'Meaningful work', description: 'Solve real problems across businesses that touch everyday lives.', icon: HeartHandshake },
              { title: 'Learning culture', description: 'Structured learning and mentoring to grow skills and leadership.', icon: GraduationCap },
              { title: 'Opportunity at scale', description: 'Roles across functions, locations, and business units.', icon: Sparkles }
            ].map((c, i) => (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="card-premium p-10"
              >
                <div className="w-16 h-16 rounded-2xl bg-sanjivani-light text-sanjivani-green flex items-center justify-center mb-7">
                  <c.icon size={28} />
                </div>
                <h2 className="text-2xl font-black text-sanjivani-green tracking-tight mb-4">{c.title}</h2>
                <p className="text-gray-500 font-light leading-relaxed">{c.description}</p>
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
              <h2 className="text-5xl md:text-7xl font-black text-dark tracking-tight mb-6">Open Roles</h2>
              <p className="text-xl text-gray-500 max-w-2xl font-light leading-relaxed">
                These roles are placeholders. Replace with your real hiring data and application flow.
              </p>
            </div>
            <Link to="/contact" className="btn-primary">
              Share your profile <ArrowRight size={18} className="inline-block ml-3" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {[
              { title: 'Operations Excellence Associate', location: 'Maharashtra, IN', type: 'Full-time', team: 'Operations' },
              { title: 'Digital Product Analyst', location: 'Hybrid', type: 'Full-time', team: 'Innovation' },
              { title: 'Quality & Compliance Specialist', location: 'On-site', type: 'Full-time', team: 'Governance' },
              { title: 'Community Program Coordinator', location: 'Field', type: 'Contract', team: 'Sustainability' }
            ].map((role) => (
              <div key={role.title} className="card-premium p-10">
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <div className="text-2xl font-black text-sanjivani-green tracking-tight mb-3">{role.title}</div>
                    <div className="flex flex-wrap gap-3 text-xs font-black uppercase tracking-[0.25em] text-gray-400">
                      <span className="inline-flex items-center gap-2"><Briefcase size={14} /> {role.type}</span>
                      <span className="inline-flex items-center gap-2"><MapPin size={14} /> {role.location}</span>
                      <span className="inline-flex items-center gap-2"><ArrowRight size={14} /> {role.team}</span>
                    </div>
                  </div>
                  <Link
                    to="/contact"
                    className="btn-primary text-[11px]"
                  >
                    Apply <ArrowRight size={16} className="ml-2" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-28 bg-white section-organic">
        <div className="section-shell">
          <div className="rounded-[28px] bg-sanjivani-green text-white overflow-hidden border border-white/10">
            <div className="p-12 md:p-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-10">
              <div>
                <div className="text-[10px] font-black uppercase tracking-[0.4em] text-white/60 mb-4">Hiring Process</div>
                <div className="text-4xl md:text-5xl font-black tracking-tight mb-5">Clear, respectful, fast</div>
                <div className="text-gray-300 font-light leading-relaxed max-w-2xl">
                  Screening, conversation, practical assessment where relevant, and an offer—kept transparent at every step.
                </div>
              </div>
              <Link to="/contact" className="btn-secondary bg-white text-sanjivani-green border-white/40">
                Talk to recruiting <ArrowRight size={18} className="ml-3" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

export default Career;
