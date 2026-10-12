import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import {
  ArrowRight,
  Beaker,
  ChevronRight,
  CircleDollarSign,
  Droplets,
  Factory,
  FlaskConical,
  Fuel,
  Leaf,
  Microscope,
  PackageCheck,
  Recycle,
  ShieldCheck,
  Sprout,
  Tractor,
  Trees,
  Wheat,
  Wind,
} from 'lucide-react';
import BusinessBanner from '../components/BusinessBanner';
import agricultureImage from '../assets/agriculture.jpg';
import agricultureHeroBanner from '../assets/ah1.png';
import chemicalEthanolImage from '../assets/chemical-ethanol.jpg';
import distillerySpiritsImage from '../assets/distillery-spirits.jpg';
import heroImage from '../assets/h1.png';
import emblemImage from '../assets/h3.png';

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0 },
};

const timeline = [
  {
    year: '1960',
    title: 'Cooperative Foundation',
    description:
      'Established under the visionary leadership of Late Hon. Shri Shankarrao Genuji Kolhe Saheb to build shared rural prosperity.',
  },
  {
    year: 'Growth Phase',
    title: 'Manufacturing Scale-Up',
    description:
      'Expanded cooperative sugar manufacturing strength with stronger farmer linkages and dependable processing capability.',
  },
  {
    year: 'Modernization',
    title: 'Technology-Led Operations',
    description:
      'Adopted modern engineering, process discipline, and quality systems to improve efficiency across field and factory.',
  },
  {
    year: 'Innovation',
    title: 'Juice-to-Ethanol Milestone',
    description:
      'Became the first sugar factory to successfully produce Juice-to-Ethanol, strengthening energy innovation.',
  },
  {
    year: 'Future Vision',
    title: 'Capacity Expansion',
    description:
      'Advancing from 5000 MT/day to 6000 MT/day with a sharper focus on sustainability, farmer prosperity, and value-added growth.',
  },
];

const leadershipProfiles = [
  {
    name: 'Shri Bipindada Kolhe',
    role: 'Group President',
    initials: 'BK',
  },
  {
    name: 'Shri Vivek Bipindada Kolhe',
    role: 'Chairman',
    initials: 'VK',
  },
];

const highlightCards = [
  '63+ Years of Operation',
  '5000 MT/Day Capacity',
  '6000 MT Expansion Planned',
  'Regional Industry Pioneer',
];

const caneInitiatives = [
  { title: 'Annual Cane Seed Development Program', icon: Wheat },
  { title: 'Soil & Water Analysis', icon: Microscope },
  { title: 'Green Manuring Crop Seed Subsidies', icon: Leaf },
  { title: 'Financial Assistance for Pre-Tillage', icon: CircleDollarSign },
  { title: 'Credit Support for Fertilizers', icon: Sprout },
  { title: 'Weedicide & Insecticide Support', icon: ShieldCheck },
  { title: 'Subsidized Bio-Compost', icon: Recycle },
  { title: 'Drip Irrigation Support', icon: Droplets },
  { title: 'Farm Pond Promotion', icon: Wind },
  { title: 'Coco Peat & Poly Tray Subsidies', icon: PackageCheck },
  { title: 'Organic Manure Production', icon: Trees },
  { title: 'Drone Spraying Services', icon: Tractor },
];

const impactStats = [
  { value: 'Thousands', label: 'Farmers Connected' },
  { value: 'Hundreds', label: 'Acres Under Modern Irrigation' },
  { value: 'Rising', label: 'Sustainable Farming Adoption' },
  { value: 'Continuous', label: 'Agricultural Training' },
];

const farmerImpactAreas = ['Training', 'Irrigation', 'Inputs', 'Prosperity'];

const premiumShowcase = [
  {
    title: 'Modern Processing Standards',
    description:
      'Integrated production lines support consistency, hygiene, and dependable output for large institutional customers.',
    image: agricultureImage,
  },
  {
    title: 'Reliable Farm-to-Home Supply',
    description:
      'Strong procurement relationships and disciplined logistics ensure trustworthy quality across the supply chain.',
    image: chemicalEthanolImage,
  },
];

const productCards = [
  {
    title: 'Refined Sugar',
    description:
      'High-purity white crystal sugar trusted by food and beverage industries for consistency and performance.',
    image: agricultureImage,
    specs: ['High whiteness', 'Consistent crystal size', 'Bulk and institutional supply'],
  },
  {
    title: 'Raw Sugar',
    description:
      'Industrial-grade sugar engineered for diverse applications with dependable quality and process suitability.',
    image: distillerySpiritsImage,
    specs: ['Industrial quality', 'Stable supply chain', 'Application-ready handling'],
  },
  {
    title: 'Natural Brown Sugar',
    description:
      'Naturally processed sugar with rich taste, authentic character, and premium retail-ready positioning.',
    image: heroImage,
    specs: ['Natural taste profile', 'Premium appearance', 'Nutritional value perception'],
  },
];

const byProducts = [
  {
    title: 'Molasses',
    icon: FlaskConical,
    uses: ['Ethanol', 'Rum Production', 'Animal Feed'],
  },
  {
    title: 'Bagasse',
    icon: Factory,
    uses: ['Renewable Energy', 'Paper Manufacturing'],
  },
  {
    title: 'Press Mud',
    icon: Leaf,
    uses: ['Organic Fertilizer', 'Soil Restoration'],
  },
  {
    title: 'Ethanol',
    icon: Fuel,
    uses: ['Green Energy', 'Reduced Carbon Emissions'],
  },
];

const ethanolSteps = [
  { title: 'Juice Recovery', icon: Beaker },
  { title: 'Conversion & Distillation', icon: FlaskConical },
  { title: 'Green Energy Output', icon: Fuel },
];

const sectionPadding = 'py-20 md:py-24';
const surfaceCard =
  'rounded-[28px] border border-gray-200/80 bg-white shadow-[0_18px_50px_rgba(15,23,42,0.06)]';
const metricCard =
  'rounded-[24px] border border-white/12 bg-white/10 p-6 backdrop-blur-sm shadow-[0_16px_40px_rgba(15,23,42,0.14)]';

const SectionLabel: React.FC<{ children: React.ReactNode; tone?: 'light' | 'dark' }> = ({
  children,
  tone = 'light',
}) => (
  <div
    className={
      tone === 'dark'
        ? 'mb-4 inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-2 text-[10px] font-black uppercase tracking-[0.4em] text-sanjivani-highlight backdrop-blur-sm'
        : 'mb-4 inline-flex rounded-full border border-sanjivani-accent/20 bg-white/75 px-4 py-2 text-[10px] font-black uppercase tracking-[0.4em] text-sanjivani-accent'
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
        tone === 'dark' ? 'text-white' : 'text-sanjivani-green'
      }`}
    >
      {title}
    </h2>
    {description && (
      <p
        className={`mt-5 max-w-3xl text-lg leading-8 ${
          tone === 'dark' ? 'text-white/78' : 'text-gray-600'
        }`}
      >
        {description}
      </p>
    )}
  </motion.div>
);

const Agriculture: React.FC = () => {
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
      className="bg-white text-dark"
    >
      <motion.div
        aria-hidden
        className="fixed left-0 top-0 z-50 h-1 w-full origin-left bg-gradient-to-r from-sanjivani-accent via-sanjivani-highlight to-sanjivani-accent"
        style={{ scaleX: progressX }}
      />

      <BusinessBanner image={agricultureHeroBanner} alt="Agriculture hero banner" />

      {/* <section className="relative overflow-hidden bg-[linear-gradient(135deg,#1f2937_0%,#3e2a1f_52%,#32404d_100%)]">
        <motion.div
          aria-hidden
          initial="hidden"
          animate="visible"
          variants={fadeIn}
          transition={{ duration: 0.9 }}
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(167,207,90,0.18),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(127,180,58,0.18),transparent_30%)]"
        />
        {!shouldReduceMotion && (
          <>
            <motion.div
              aria-hidden
              className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-sanjivani-highlight/18 blur-3xl"
              animate={{ y: [0, 24, 0], opacity: [0.18, 0.3, 0.18] }}
              transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
              aria-hidden
              className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-sanjivani-accent/16 blur-3xl"
              animate={{ y: [0, -18, 0], opacity: [0.16, 0.26, 0.16] }}
              transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
            />
          </>
        )}

        <div className="section-shell relative z-10 py-18 md:py-24">
          <div className="grid gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              transition={{ duration: 0.8 }}
              className="max-w-3xl"
            >
              <SectionLabel tone="dark">Agriculture & Agro Industries</SectionLabel>
              <h1 className="max-w-4xl text-5xl font-black leading-[1.02] tracking-tight text-white md:text-6xl xl:text-7xl">
                Rooted in Cooperation, Growing with Innovation.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/82 md:text-xl">
                From fertile fields to refined excellence, we deliver premium sugar and sustainable
                by-products that fuel food, energy, and agriculture while empowering thousands of
                farmers.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link to="/about" className="btn-primary">
                  Explore Our Legacy <ArrowRight size={18} className="ml-3" />
                </Link>
                <a
                  href="#products"
                  className="btn-secondary border-white/25 bg-white/92 text-sanjivani-green"
                >
                  View Products
                </a>
              </div>

              <div className="mt-12 grid gap-4 sm:grid-cols-2">
                {heroStats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55, delay: 0.18 + index * 0.08 }}
                    whileHover={shouldReduceMotion ? undefined : { y: -6 }}
                    className={metricCard}
                  >
                    <div className="text-3xl font-black text-white">{stat.value}</div>
                    <div className="mt-2 text-[10px] font-black uppercase tracking-[0.35em] text-white/68">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              transition={{ duration: 0.75, delay: 0.12 }}
              className={`${surfaceCard} overflow-hidden bg-white/92`}
            >
              <div className="p-3">
                <img
                  src={heroImage}
                  alt="Sanjivani agriculture operations"
                  className="h-[340px] w-full rounded-[22px] object-cover md:h-[420px] lg:h-[520px]"
                />
              </div>
              <div className="grid gap-4 border-t border-gray-200/80 px-6 py-6 md:grid-cols-[1.1fr_0.9fr]">
                <div>
                  <div className="text-[10px] font-black uppercase tracking-[0.35em] text-sanjivani-accent">
                    Integrated Enterprise
                  </div>
                  <div className="mt-3 text-2xl font-black tracking-tight text-sanjivani-green">
                    Content-led storytelling with stronger operational clarity.
                  </div>
                  <p className="mt-3 text-sm leading-7 text-gray-600">
                    A more compact hero gives the brand presence while keeping decision-driving
                    facts, value propositions, and navigation visible above the fold.
                  </p>
                </div>
                <div className="rounded-[22px] bg-sanjivani-light p-5">
                  <div className="text-[10px] font-black uppercase tracking-[0.35em] text-sanjivani-accent">
                    Enterprise Focus
                  </div>
                  <div className="mt-3 space-y-3 text-sm leading-7 text-gray-700">
                    <div className="flex items-start gap-3">
                      <div className="mt-2 h-2 w-2 rounded-full bg-sanjivani-accent" />
                      <span>Premium sugar manufacturing with disciplined quality systems</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="mt-2 h-2 w-2 rounded-full bg-sanjivani-accent" />
                      <span>Farmer prosperity supported by technology and field services</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="mt-2 h-2 w-2 rounded-full bg-sanjivani-accent" />
                      <span>Green energy and by-product utilization integrated into operations</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section> */}

      <section className={`bg-sanjivani-light ${sectionPadding} section-organic`}>
        <div className="section-shell">
          <SectionIntro
            label="A Legacy Built Since 1960"
            title="A cooperative journey shaped by heritage, modernization, and future-ready ambition."
            description="A cleaner timeline structure places the story first, with every milestone easier to scan across desktop and mobile."
            className="mb-14 max-w-3xl"
          />

          <div className="grid gap-6 lg:grid-cols-5">
            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                whileHover={shouldReduceMotion ? undefined : { y: -8 }}
                className={`${surfaceCard} h-full p-6 transition-transform`}
              >
                <div className="mb-5 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sanjivani-green text-sm font-black text-white">
                    {index + 1}
                  </div>
                  <div className="text-[10px] font-black uppercase tracking-[0.35em] text-sanjivani-accent">
                    {item.year}
                  </div>
                </div>
                <h3 className="text-2xl font-black tracking-tight text-sanjivani-green">
                  {item.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-gray-600">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className={`bg-white ${sectionPadding} section-organic`}>
        <div className="section-shell grid gap-8 lg:grid-cols-[0.96fr_1.04fr] lg:items-start">
          <div className="space-y-8">
            <SectionIntro
              label="Leadership"
              title="Stewardship built on cooperative values and long-term rural growth."
              description="Our leadership vision blends heritage, technology, and farmer-first execution to build one of India&apos;s most trusted cooperative sugar and agro-industrial enterprises."
              className="max-w-2xl"
            />

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className={`${surfaceCard} overflow-hidden p-3`}
            >
              <img
                src={agricultureImage}
                alt="Sanjivani agriculture landscape"
                className="h-[300px] w-full rounded-[22px] object-cover md:h-[360px] lg:h-[430px]"
              />
            </motion.div>
          </div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="rounded-[32px] bg-[linear-gradient(135deg,#3e2a1f_0%,#25313f_100%)] p-7 text-white shadow-[0_24px_65px_rgba(17,24,39,0.16)] md:p-8"
          >
            <div className="grid gap-5 md:grid-cols-2">
              {leadershipProfiles.map((leader) => (
                <motion.div
                  key={leader.name}
                  whileHover={shouldReduceMotion ? undefined : { y: -6 }}
                  className="rounded-[24px] border border-white/10 bg-white/10 p-6 backdrop-blur-sm transition-transform"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-sanjivani-accent to-sanjivani-highlight text-xl font-black text-white">
                      {leader.initials}
                    </div>
                    <div>
                      <div className="text-xl font-black text-white">{leader.name}</div>
                      <div className="mt-1 text-[10px] font-black uppercase tracking-[0.35em] text-sanjivani-highlight">
                        {leader.role}
                      </div>
                    </div>
                  </div>
                  <p className="mt-5 text-sm leading-7 text-white/75">
                    Driving scale with responsibility, strengthening farmer relationships, and
                    advancing technology-led growth across sugar, ethanol, and agriculture.
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="mt-6 rounded-[24px] border border-white/10 bg-black/12 p-6">
              <div className="text-[10px] font-black uppercase tracking-[0.35em] text-sanjivani-highlight">
                Governance Priorities
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                {['Heritage', 'Execution', 'Trust'].map((item) => (
                  <div
                    key={item}
                    className="rounded-[18px] border border-white/8 bg-white/8 px-4 py-4 text-center text-sm font-semibold text-white/82"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className={`bg-white ${sectionPadding} section-organic`}>
        <div className="section-shell grid gap-10 lg:grid-cols-[1fr_1.02fr] lg:items-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className={`${surfaceCard} overflow-hidden p-3`}
          >
            <img
              src={heroImage}
              alt="Sugar factory and sugarcane operations"
              className="h-[320px] w-full rounded-[24px] object-cover md:h-[390px] lg:h-[480px]"
            />
          </motion.div>

          <div>
            <SectionIntro
              label="About The Factory"
              title="Sahakar Maharshi Shankar Rao Kolhe Sahakari Sakhar Karkhana Ltd."
              description="Over six decades of excellence in cooperative sugar manufacturing, innovation, rural development, and sustainable growth."
              className="max-w-3xl"
            />

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {highlightCards.map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.06 }}
                  whileHover={shouldReduceMotion ? undefined : { y: -6 }}
                  className={`${surfaceCard} p-5 transition-transform`}
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-sanjivani-green text-white">
                    <Factory size={22} />
                  </div>
                  <div className="text-base font-black tracking-tight text-sanjivani-green">{item}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={`bg-sanjivani-light ${sectionPadding} section-organic`}>
        <div className="section-shell">
          <SectionIntro
            label="Cane Development"
            title="Empowering Farmers Through Innovation"
            description="Farmers are the foundation of our success. Every initiative is designed to improve farm economics, crop quality, resource efficiency, and long-term prosperity."
            className="mb-14 max-w-3xl"
          />

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {caneInitiatives.map((initiative, index) => (
              <motion.div
                key={initiative.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: index * 0.04 }}
                whileHover={shouldReduceMotion ? undefined : { y: -8 }}
                className={`${surfaceCard} group p-7 transition-transform`}
              >
                <div className="mb-5 h-1 w-16 rounded-full bg-sanjivani-accent transition-all duration-300 group-hover:w-24" />
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-sanjivani-light text-sanjivani-green ring-1 ring-sanjivani-accent/10">
                  <initiative.icon size={24} />
                </div>
                <h3 className="text-xl font-black tracking-tight text-sanjivani-green">
                  {initiative.title}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className={`bg-[linear-gradient(135deg,#24303d_0%,#3e2a1f_55%,#2a3642_100%)] ${sectionPadding}`}>
        <div className="section-shell grid gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
          <div>
            <SectionIntro
              label="Farmer Impact"
              title="A farmer-first ecosystem with measurable field-level progress."
              description="A calmer premium background keeps the performance narrative readable while the supporting imagery moves into a dedicated, non-competing container."
              tone="dark"
              className="max-w-3xl"
            />

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {impactStats.map((item) => (
                <div key={item.label} className={metricCard}>
                  <div className="text-3xl font-black text-white">{item.value}</div>
                  <div className="mt-2 text-[10px] font-black uppercase tracking-[0.35em] text-white/68">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="rounded-[32px] border border-white/12 bg-white/10 p-6 backdrop-blur-sm shadow-[0_24px_60px_rgba(15,23,42,0.18)]"
          >
            <div className="grid gap-6 md:grid-cols-[0.85fr_1.15fr] md:items-center">
              <div className="rounded-[28px] border border-white/10 bg-white/10 p-5">
                <img
                  src={emblemImage}
                  alt="Sanjivani agriculture emblem"
                  className="mx-auto h-[220px] w-[220px] rounded-full object-cover shadow-[0_16px_45px_rgba(0,0,0,0.22)]"
                />
              </div>
              <div>
                <div className="text-[10px] font-black uppercase tracking-[0.35em] text-sanjivani-highlight">
                  Field-Level Enablers
                </div>
                <p className="mt-4 text-base leading-8 text-white/80">
                  Every farmer intervention is organized around practical outcomes: higher resource
                  efficiency, stronger crop quality, better access to inputs, and dependable rural
                  income support.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  {farmerImpactAreas.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/12 bg-white/10 px-4 py-2 text-[11px] font-black uppercase tracking-[0.2em] text-white"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className={`bg-white ${sectionPadding} section-organic`}>
        <div className="section-shell">
          <SectionIntro
            label="Amrut Sanjivani"
            title="Amrut Sanjivani Sugarcane Pvt. Ltd."
            description="A premium sugar showcase anchored in hygienic production, modern equipment, reliable supply chain execution, and farm-to-home quality assurance."
            className="mb-14 max-w-3xl"
          />

          <div className="space-y-8">
            {premiumShowcase.map((item, index) => (
              <motion.div
                key={item.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: index * 0.06 }}
                className={`${surfaceCard} grid gap-8 overflow-hidden p-4 lg:grid-cols-[0.95fr_1.05fr] ${index % 2 !== 0 ? 'lg:[&>*:first-child]:order-2' : ''}`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-[260px] w-full rounded-[22px] object-cover md:h-[300px]"
                />
                <div className="flex flex-col justify-center px-2 py-4 md:px-4">
                  <div className="text-[10px] font-black uppercase tracking-[0.35em] text-sanjivani-accent">
                    Premium Product Ecosystem
                  </div>
                  <h3 className="mt-3 text-3xl font-black tracking-tight text-sanjivani-green">
                    {item.title}
                  </h3>
                  <p className="mt-5 text-base leading-8 text-gray-600">{item.description}</p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    {[
                      'Hygienic production',
                      'Modern equipment',
                      'Reliable supply chain',
                      'Farm-to-home quality',
                    ].map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-sanjivani-accent/20 bg-sanjivani-light px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-sanjivani-green"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="products" className={`bg-sanjivani-light ${sectionPadding} section-organic`}>
        <div className="section-shell">
          <SectionIntro
            label="Our Core Products"
            title="Premium sugar products engineered for trust, consistency, and market relevance."
            description="Product imagery now supports the story from dedicated media containers while names, descriptions, and specifications remain fully readable in structured content cards."
            className="mb-14 max-w-3xl"
          />

          <div className="grid gap-6 lg:grid-cols-3">
            {productCards.map((product, index) => (
              <motion.div
                key={product.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                whileHover={shouldReduceMotion ? undefined : { y: -8 }}
                className={`${surfaceCard} overflow-hidden transition-transform`}
              >
                <div className="p-4 pb-0">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="h-[240px] w-full rounded-[22px] object-cover"
                  />
                </div>
                <div className="p-7">
                  <div className="text-[10px] font-black uppercase tracking-[0.35em] text-sanjivani-accent">
                    Product Excellence
                  </div>
                  <h3 className="mt-3 text-2xl font-black tracking-tight text-sanjivani-green">
                    {product.title}
                  </h3>
                  <p className="mt-5 text-base leading-8 text-gray-600">{product.description}</p>
                  <div className="mt-6 space-y-3">
                    {product.specs.map((spec) => (
                      <div key={spec} className="flex items-center gap-3 text-sm text-gray-700">
                        <div className="h-2 w-2 rounded-full bg-sanjivani-accent" />
                        <span className="font-medium">{spec}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className={`bg-white ${sectionPadding} section-organic`}>
        <div className="section-shell">
          <SectionIntro
            label="By-Products Ecosystem"
            title="From every harvest, maximum value."
            description="Our circular economy model transforms sugarcane into multiple value streams that support food, energy, manufacturing, and regenerative agriculture."
            className="mb-14 max-w-3xl"
          />

          <div className="rounded-[34px] bg-[linear-gradient(135deg,#3e2a1f_0%,#25313f_62%,#58703a_100%)] p-8 text-white shadow-[0_24px_60px_rgba(17,24,39,0.16)] md:p-10">
            <div className="grid gap-8 lg:grid-cols-[0.88fr_1.12fr]">
              <div className="flex flex-col justify-center">
                <div className="mb-3 text-[10px] font-black uppercase tracking-[0.35em] text-sanjivani-highlight">
                  Circular Economy Flow
                </div>
                <div className="text-4xl font-black tracking-tight">
                  Sugarcane <ChevronRight className="mx-2 inline" size={24} />
                  Sugar Production <ChevronRight className="mx-2 inline" size={24} />
                  Four Value Streams
                </div>
                <p className="mt-5 max-w-xl text-base leading-8 text-white/76">
                  Every stage of production is designed to extract value responsibly and reduce
                  waste through integrated downstream utilization.
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                {byProducts.map((stream, index) => (
                  <motion.div
                    key={stream.title}
                    initial={{ opacity: 0, scale: 0.96 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    whileHover={shouldReduceMotion ? undefined : { y: -6 }}
                    className="rounded-[24px] border border-white/12 bg-white/10 p-6 backdrop-blur-sm transition-transform"
                  >
                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/12 text-sanjivani-highlight">
                      <stream.icon size={24} />
                    </div>
                    <h3 className="text-2xl font-black tracking-tight text-white">{stream.title}</h3>
                    <div className="mt-5 space-y-3">
                      {stream.uses.map((use) => (
                        <div key={use} className="flex items-center gap-3 text-sm text-white/82">
                          <div className="h-2 w-2 rounded-full bg-sanjivani-accent" />
                          <span>{use}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={`bg-sanjivani-light ${sectionPadding} section-organic`}>
        <div className="section-shell grid gap-8 lg:grid-cols-[0.96fr_1.04fr] lg:items-center">
          <div>
            <SectionIntro
              label="Ethanol Innovation"
              title="Pioneering Juice-to-Ethanol Production"
              description="First sugar factory to successfully produce Juice-to-Ethanol, turning cooperative strength into a technology-led green energy milestone."
              className="max-w-3xl"
            />

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                { value: '1st', label: 'Juice-to-Ethanol factory' },
                { value: '5000', label: 'MT/day current scale' },
                { value: '6000', label: 'MT/day expansion vision' },
              ].map((item) => (
                <div
                  key={item.label}
                  className={`${surfaceCard} rounded-[24px] px-6 py-6`}
                >
                  <div className="text-4xl font-black text-sanjivani-green">{item.value}</div>
                  <div className="mt-2 text-[10px] font-black uppercase tracking-[0.35em] text-sanjivani-accent">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className={`${surfaceCard} overflow-hidden p-4`}
          >
            <img
              src={chemicalEthanolImage}
              alt="Ethanol production facility"
              className="h-[280px] w-full rounded-[24px] object-cover md:h-[320px]"
            />
            <div className="mt-6 px-2 pb-2">
              <div className="mb-4 text-[10px] font-black uppercase tracking-[0.35em] text-sanjivani-accent">
                Process Overview
              </div>
              <div className="grid gap-4">
                {ethanolSteps.map((step, index) => (
                  <motion.div
                    key={step.title}
                    whileHover={shouldReduceMotion ? undefined : { x: 4 }}
                    className="flex items-center gap-4 rounded-[22px] border border-gray-200 bg-sanjivani-light p-5 transition-transform"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-sanjivani-green shadow-[0_12px_30px_rgba(15,23,42,0.08)]">
                      <step.icon size={24} />
                    </div>
                    <div className="flex-1">
                      <div className="text-[10px] font-black uppercase tracking-[0.35em] text-sanjivani-accent">
                        Step {index + 1}
                      </div>
                      <div className="mt-1 text-xl font-black text-sanjivani-green">{step.title}</div>
                    </div>
                    {index < ethanolSteps.length - 1 && (
                      <ArrowRight size={20} className="text-sanjivani-accent" />
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* <section className={`bg-white ${sectionPadding} section-organic`}>
        <div className="section-shell">
          <SectionIntro
            label="Sustainability"
            title="Sustainability at every stage."
            description="A more disciplined layout gives sustainability equal strategic weight alongside manufacturing, farmer development, and energy innovation."
            className="mb-14 max-w-3xl"
          />

          <div className="grid gap-6 lg:grid-cols-3">
            {sustainabilityPillars.map((pillar, index) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                whileHover={shouldReduceMotion ? undefined : { y: -8 }}
                className={`${surfaceCard} p-7 transition-transform`}
              >
                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-sanjivani-green text-sanjivani-highlight">
                  <pillar.icon size={28} />
                </div>
                <h3 className="text-2xl font-black tracking-tight text-sanjivani-green">
                  {pillar.title}
                </h3>
                <p className="mt-4 text-base leading-8 text-gray-600">{pillar.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className={`bg-[linear-gradient(135deg,#24303d_0%,#3e2a1f_100%)] ${sectionPadding}`}>
        <div className="section-shell grid gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
          <SectionIntro
            label="Future Vision"
            title="Growing beyond today."
            description="Expansion plans, 6000 MT/day capacity, technology modernization, farmer prosperity, renewable energy initiatives, and sustainability-driven growth remain at the center of our next chapter."
            tone="dark"
            className="max-w-3xl"
          />

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="rounded-[30px] border border-white/12 bg-white/10 p-7 backdrop-blur-sm shadow-[0_24px_60px_rgba(17,24,39,0.18)]"
          >
            <div className="mb-5 flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.35em] text-sanjivani-highlight">
              <Orbit size={16} />
              Roadmap Priorities
            </div>
            <div className="space-y-5">
              {futureRoadmap.map((item, index) => (
                <div key={item} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-sm font-black text-sanjivani-green">
                      {index + 1}
                    </div>
                    {index < futureRoadmap.length - 1 && (
                      <div className="mt-2 h-full w-px bg-white/20" />
                    )}
                  </div>
                  <div className="pb-4 pt-2 text-base leading-7 text-white/84">{item}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section> */}

      <section className="bg-gradient-to-r from-sanjivani-green to-[#25313f] py-20 section-organic">
        <div className="section-shell">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="rounded-[34px] border border-white/10 bg-white/8 px-8 py-10 text-center backdrop-blur-sm md:px-12 md:py-14"
          >
            <div className="mb-4 text-[10px] font-black uppercase tracking-[0.35em] text-sanjivani-highlight">
              Rural Prosperity Through Innovation
            </div>
            <h2 className="mx-auto max-w-4xl text-4xl font-black tracking-tight text-white md:text-5xl">
              Building rural prosperity through innovation
            </h2>
            <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-white/78">
              Partnering with farmers, industries, and communities to create sustainable
              agricultural value.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
              <Link to="/contact" className="btn-primary">
                Contact Us
              </Link>
              <Link
                to="/"
                className="btn-secondary border-white/25 bg-white/92 text-sanjivani-green"
              >
                Explore Sanjivani Group
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
};

export default Agriculture;
