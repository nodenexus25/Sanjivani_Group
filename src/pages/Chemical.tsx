import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import {
  ArrowRight,
  Beaker,
  Bolt,
  Factory,
  FlaskConical,
  Fuel,
  Leaf,
  Orbit,
  ShieldCheck,
} from 'lucide-react';
import BusinessBanner from '../components/BusinessBanner';
import chemicalImage from '../assets/chemical-ethanol.jpg';
import distilleryImage from '../assets/distillery-spirits.jpg';
import pharmaImage from '../assets/pharma.jpg';
import agricultureImage from '../assets/agriculture.jpg';

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0 },
};

const heroStats = [
  'First in Maharashtra to Produce Ethanol from ESJ',
  '12 MW Co-Generation Plant',
  'Since 1985',
  'Renewable Chemical Manufacturing',
];

const achievementCards = [
  {
    title: 'Industry First',
    description:
      'First Sugar Factory in Maharashtra to manufacture Ethanol directly from Enzymatic Sugar Juice (ESJ).',
  },
  {
    title: 'Market Leadership',
    description:
      'Largest producer and supplier of Ethanol-based Hand Sanitizer in the Cooperative Sector.',
  },
  {
    title: 'Leadership',
    description:
      "Innovation driven under the visionary leadership of Hon'ble President Shri. Bipindada Kolhe Saheb.",
  },
];

const productCards = [
  {
    title: 'Ethyl Acetate Plant',
    year: 'Established in 1985',
    application: 'Used in paints, pigments, dyes, plastics and pharmaceutical industries.',
    icon: FlaskConical,
    image: chemicalImage,
  },
  {
    title: 'Acetic Anhydride Plant',
    year: 'Established in 1993',
    application: 'Used in pharmaceuticals, textiles, cellulose acetate and plastics.',
    icon: Beaker,
    image: distilleryImage,
  },
  {
    title: 'TEO & EMME Plant',
    year: 'Pilot facility',
    application: 'Manufactures pharmaceutical intermediates for the pharmaceutical industry.',
    icon: Orbit,
    image: pharmaImage,
  },
  {
    title: 'ESJ to Ethanol',
    year: 'Renewable pathway',
    application:
      "Renewable ethanol produced directly from Enzymatic Sugar Juice sourced from the group's sugar operations.",
    icon: Fuel,
    image: agricultureImage,
  },
  {
    title: 'Sulphur Recovery Division',
    year: 'Clean utility stream',
    application:
      'Purifies biogas by removing sulphur and supplying clean methane for industrial applications.',
    icon: ShieldCheck,
    image: chemicalImage,
  },
];

const energyCards = [
  {
    title: 'Bio Gas Division',
    badge: 'Established in 1991',
    description:
      'Produces biogas for industrial applications and efficiently utilizes methane within the Acetic Anhydride Plant while supplying surplus gas for clean power generation.',
    icon: Leaf,
  },
  {
    title: 'Co-Generation Division',
    badge: 'Commissioned on 21 February 2013',
    description:
      '12 MW Co-Generation Plant supplying in-house electricity while exporting surplus power to the national grid during crushing season.',
    icon: Bolt,
  },
];

const processFlow = [
  'Sugarcane',
  'Sugar Plant',
  'Ethanol',
  'Chemicals',
  'Biogas',
  'Co-Generation',
  'Renewable Power',
];

const sectionPadding = 'py-20 md:py-24';
const surfaceCard =
  'rounded-[30px] border border-slate-200/80 bg-white shadow-[0_24px_60px_rgba(15,23,42,0.08)]';

const SectionLabel: React.FC<{ children: React.ReactNode; tone?: 'light' | 'dark' }> = ({
  children,
  tone = 'light',
}) => (
  <div
    className={
      tone === 'dark'
        ? 'mb-4 inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-2 text-[10px] font-black uppercase tracking-[0.38em] text-[#84CC6B] backdrop-blur-sm'
        : 'mb-4 inline-flex rounded-full border border-[#0F4C81]/12 bg-[#F4F8FB] px-4 py-2 text-[10px] font-black uppercase tracking-[0.38em] text-[#0F4C81]'
    }
  >
    {children}
  </div>
);

const SectionIntro: React.FC<{
  label: string;
  title: string;
  description?: string;
  tone?: 'light' | 'dark';
  className?: string;
}> = ({ label, title, description, tone = 'light', className = '' }) => (
  <motion.div
    variants={fadeUp}
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true, margin: '-80px' }}
    transition={{ duration: 0.65 }}
    className={className}
  >
    <SectionLabel tone={tone}>{label}</SectionLabel>
    <h2
      className={`text-4xl font-black tracking-tight md:text-5xl ${
        tone === 'dark' ? 'text-white' : 'text-slate-900'
      }`}
    >
      {title}
    </h2>
    {description && (
      <p
        className={`mt-5 max-w-3xl text-lg leading-8 ${
          tone === 'dark' ? 'text-white/78' : 'text-slate-600'
        }`}
      >
        {description}
      </p>
    )}
  </motion.div>
);

const Chemical: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const progressX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.25,
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="bg-white text-slate-900"
    >
      <motion.div
        aria-hidden
        className="fixed left-0 top-0 z-50 h-1 w-full origin-left bg-gradient-to-r from-[#0F4C81] via-[#5D7C95] to-[#6B9D59]"
        style={{ scaleX: progressX }}
      />

      <BusinessBanner
        image={chemicalImage}
        alt="Modern chemical manufacturing plant"
      />

      <section className={`bg-white ${sectionPadding}`}>
        <div className="section-shell grid gap-10 lg:grid-cols-[0.94fr_1.06fr] lg:items-start">
          <div>
            <SectionIntro
              label="Sanjivani Group - Chemical Division"
              title="Engineering Sustainable Chemistry for Tomorrow"
              description="A pioneer in ethanol, bulk drugs, and specialty chemicals, delivering innovative industrial solutions while advancing renewable energy, pharmaceutical manufacturing, and environmental sustainability."
              className="max-w-3xl"
            />
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className="mt-8 flex flex-col gap-4 sm:flex-row"
            >
              <a
                href="#products"
                className="btn-primary border-[#1E65A6] bg-[#1E65A6] shadow-[0_18px_45px_rgba(30,101,166,0.3)]"
              >
                Explore Our Products <ArrowRight size={18} className="ml-3" />
              </a>
              <Link to="/contact" className="btn-secondary">
                Contact Chemical Division
              </Link>
            </motion.div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {heroStats.map((stat, index) => (
              <motion.div
                key={stat}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                whileHover={shouldReduceMotion ? undefined : { y: -6 }}
                className={`${surfaceCard} p-6`}
              >
                <div className="text-[10px] font-black uppercase tracking-[0.34em] text-[#6B9D59]">
                  Strategic Stat
                </div>
                <div className="mt-4 text-xl font-black leading-8 tracking-tight text-slate-900">
                  {stat}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className={`bg-[#F4F7FA] ${sectionPadding}`}>
        <div className="section-shell grid gap-10 lg:grid-cols-[0.94fr_1.06fr] lg:items-start">
          <div>
            <SectionIntro
              label="Overview"
              title="Integrated chemical manufacturing built for industrial reliability."
              description="The Chemical Division manufactures industrial chemicals including Acetic Acid, Ethyl Acetate, Acetic Anhydride, Ethanol, and Bulk Drugs while supporting pharmaceutical, textile, plastics, paints, energy, and chemical industries."
              className="max-w-3xl"
            />

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className={`${surfaceCard} mt-8 overflow-hidden p-3`}
            >
              <img
                src={distilleryImage}
                alt="Industrial columns and pipelines"
                className="h-[320px] w-full rounded-[24px] object-cover md:h-[420px]"
              />
              <div className="grid gap-4 px-3 pb-3 pt-6 sm:grid-cols-2">
                {[
                  'Renewable ethanol integration',
                  'Industrial solvent manufacturing',
                  'Pharmaceutical intermediates capability',
                  'Energy-linked circular operations',
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-[20px] border border-slate-200 bg-white px-5 py-4 text-sm font-semibold text-slate-700"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <div>
            <SectionIntro
              label="Achievements"
              title="Pioneering growth with science, scale, and leadership."
              description="A focused manufacturing strategy has positioned the division as a trusted producer for industrial and pharmaceutical ecosystems."
              className="max-w-3xl"
            />

            <div className="mt-8 space-y-5">
              {achievementCards.map((card, index) => (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.48, delay: index * 0.08 }}
                  whileHover={shouldReduceMotion ? undefined : { y: -8 }}
                  className="rounded-[28px] border border-white/70 bg-white/70 p-7 backdrop-blur-xl shadow-[0_24px_60px_rgba(15,23,42,0.08)]"
                >
                  <div className="flex items-start gap-5">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[18px] bg-[linear-gradient(135deg,#0F4C81_0%,#4E6C86_100%)] text-white shadow-[0_16px_34px_rgba(15,76,129,0.18)]">
                      <Factory size={24} />
                    </div>
                    <div>
                      <div className="text-[10px] font-black uppercase tracking-[0.34em] text-[#0F4C81]">
                        {card.title}
                      </div>
                      <p className="mt-4 text-base leading-8 text-slate-600">{card.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="products" className={`bg-white ${sectionPadding}`}>
        <div className="section-shell">
          <SectionIntro
            label="Products & Divisions"
            title="Manufacturing assets designed for specialty chemistry and integrated production."
            description="Each facility contributes to a tightly connected industrial platform spanning solvents, intermediates, renewable fuel, and clean utility streams."
            className="mb-14 max-w-3xl"
          />

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {productCards.map((card, index) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.48, delay: index * 0.05 }}
                whileHover={shouldReduceMotion ? undefined : { y: -10 }}
                className="overflow-hidden rounded-[30px] border border-slate-200 bg-white shadow-[0_20px_55px_rgba(15,23,42,0.08)]"
              >
                <div className="p-4 pb-0">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="h-[220px] w-full rounded-[22px] object-cover"
                  />
                </div>
                <div className="p-7">
                  <div className="mb-5 flex items-start justify-between gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-[18px] bg-[#EEF5FB] text-[#0F4C81]">
                      <card.icon size={24} />
                    </div>
                    <div className="rounded-full border border-[#0F4C81]/10 bg-[#F4F8FB] px-4 py-2 text-[10px] font-black uppercase tracking-[0.28em] text-[#0F4C81]">
                      {card.year}
                    </div>
                  </div>
                  <h3 className="text-2xl font-black tracking-tight text-slate-900">{card.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-slate-600">{card.application}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className={`bg-[linear-gradient(180deg,#F6F9FC_0%,#EEF3F8_100%)] ${sectionPadding}`}>
        <div className="section-shell grid gap-10 lg:grid-cols-[0.96fr_1.04fr] lg:items-start">
          <div>
            <SectionIntro
              label="Integrated Energy"
              title="Circular manufacturing powered by energy recovery and resource optimization."
              description="Biogas utilization, methane recovery, and co-generation connect the chemical business to a broader renewable manufacturing system."
              className="max-w-3xl"
            />

            <div className="mt-8 space-y-5">
              {energyCards.map((card, index) => (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.48, delay: index * 0.08 }}
                  className={`${surfaceCard} p-7`}
                >
                  <div className="mb-5 flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-[18px] bg-[linear-gradient(135deg,#0F4C81_0%,#6B9D59_100%)] text-white">
                      <card.icon size={24} />
                    </div>
                    <div>
                      <div className="text-[10px] font-black uppercase tracking-[0.32em] text-[#6B9D59]">
                        {card.badge}
                      </div>
                      <h3 className="mt-2 text-2xl font-black tracking-tight text-slate-900">
                        {card.title}
                      </h3>
                    </div>
                  </div>
                  <p className="text-base leading-8 text-slate-600">{card.description}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="rounded-[34px] bg-[linear-gradient(135deg,#0B1626_0%,#12304C_54%,#28465F_100%)] p-8 text-white shadow-[0_24px_65px_rgba(15,23,42,0.18)] md:p-9"
          >
            <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.35em] text-[#84CC6B]">
              <Fuel size={16} />
              Sustainability Flow
            </div>
            <h3 className="mt-5 max-w-2xl text-3xl font-black tracking-tight">
              One integrated chain converts agricultural input into chemicals, clean gas, and renewable power.
            </h3>
            <div className="mt-8 rounded-[28px] border border-white/10 bg-white/6 p-5 backdrop-blur-sm">
              <div className="grid gap-4">
                {processFlow.map((step, index) => (
                  <div key={step}>
                    <div className="flex items-center gap-4">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-sm font-black text-white">
                        {index + 1}
                      </div>
                      <div className="flex-1 rounded-[18px] border border-white/10 bg-white/8 px-5 py-4 text-base font-semibold text-white/92">
                        {step}
                      </div>
                    </div>
                    {index < processFlow.length - 1 && (
                      <div className="ml-6 mt-2 h-8 w-px bg-gradient-to-b from-[#84CC6B] to-white/10" />
                    )}
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                'Low-waste industrial integration',
                'Methane valorization for process efficiency',
                'In-house power resilience',
                'Renewable energy contribution to grid',
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-[20px] border border-white/10 bg-white/8 px-5 py-4 text-sm font-semibold text-white/82"
                >
                  {item}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[linear-gradient(135deg,#0B1B2E_0%,#0F4C81_54%,#31596E_100%)] py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(132,204,107,0.18),transparent_24%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.12),transparent_30%)]" />
        <div className="section-shell relative z-10">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="rounded-[36px] border border-white/10 bg-white/8 px-8 py-10 text-center backdrop-blur-sm md:px-12 md:py-14"
          >
            <div className="mb-4 text-[10px] font-black uppercase tracking-[0.35em] text-[#84CC6B]">
              Sanjivani Group - Chemical Division
            </div>
            <h2 className="mx-auto max-w-4xl text-4xl font-black tracking-tight text-white md:text-5xl">
              Powering Industries Through Innovation and Sustainable Chemistry
            </h2>
            <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-white/80">
              From renewable ethanol and pharmaceutical intermediates to industrial
              chemicals and clean energy solutions, Sanjivani Group continues to build
              a future driven by innovation, efficiency, and environmental responsibility.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
              <Link
                to="/contact"
                className="btn-primary border-[#84CC6B] bg-[#84CC6B] text-slate-950"
              >
                Contact Our Chemical Division
              </Link>
              <Link
                to="/businesses"
                className="btn-secondary border-white/20 bg-white/95 text-[#0F4C81]"
              >
                Explore Other Businesses
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default Chemical;
