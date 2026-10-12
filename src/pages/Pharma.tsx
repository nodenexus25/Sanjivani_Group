import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import {
  ArrowRight,
  BadgeCheck,
  Beaker,
  Building2,
  CheckCircle2,
  ChevronRight,
  Factory,
  FlaskConical,
  Microscope,
  Orbit,
  Pill,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import BusinessBanner from '../components/BusinessBanner';
import pharmaImage from '../assets/pharma.jpg';
import facilityImage from '../assets/chemical-ethanol.jpg';

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0 },
};

const heroStats = [
  {
    value: '2021',
    label: 'Established R&D Facility',
    description: 'A focused platform for science-led healthcare manufacturing.',
  },
  {
    value: 'GMP',
    label: 'GMP-Oriented Manufacturing',
    description: 'Disciplined production systems built around quality and traceability.',
  },
  {
    value: 'Innovation',
    label: 'Healthcare-Driven Innovation',
    description: 'Solutions shaped by public health relevance and product reliability.',
  },
  {
    value: 'Trust',
    label: 'Trusted Quality Standards',
    description: 'Strong testing, documentation, and process accountability.',
  },
];

const timeline = [
  {
    year: '2021',
    title: 'R&D Pharma Plant Inauguration',
    description:
      "The Pharma Division R&D Plant was inaugurated on 7 July 2021 by Hon'ble Shri Shekharji Gaikwad, Commissioner of Sugar, marking Sanjivani Group's strategic diversification into healthcare.",
  },
  {
    year: 'Research & Development',
    title: 'Advanced Infrastructure Investment',
    description:
      'Dedicated investment in laboratory capability, process development, and pharmaceutical manufacturing infrastructure established the foundation for scale and scientific excellence.',
  },
  {
    year: 'Product Manufacturing',
    title: 'Healthcare & Hygiene Solutions',
    description:
      'Manufacturing efforts expanded into reliable healthcare and hygiene solutions with quality-controlled processes and safety-focused execution.',
  },
  {
    year: 'Future Growth',
    title: 'Advanced Pharma Expansion',
    description:
      'The next phase focuses on broader pharmaceutical products, stronger R&D capability, and healthcare innovations with responsible manufacturing practices.',
  },
];

const rdCards = [
  {
    title: 'Innovation',
    description: 'Developing safe, effective, and reliable healthcare products through research-led formulation and process refinement.',
    icon: Sparkles,
  },
  {
    title: 'Quality Control',
    description: 'Advanced testing procedures support batch consistency, process validation, and product confidence.',
    icon: Microscope,
  },
  {
    title: 'Compliance',
    description: 'Manufacturing protocols align with disciplined pharmaceutical standards and documentation-driven controls.',
    icon: ShieldCheck,
  },
];

const manufacturingFeatures = [
  'Advanced production systems',
  'Controlled manufacturing environment',
  'Hygiene-focused operations',
  'Modern equipment',
  'Quality assurance protocols',
];

const facilityCards = [
  { title: 'Advanced Equipment', icon: Factory },
  { title: 'Quality Assurance', icon: BadgeCheck },
  { title: 'Safe Manufacturing', icon: ShieldCheck },
  { title: 'Reliable Production', icon: Building2 },
];

const products = [
  {
    title: 'Hand Sanitizer',
    subtitle: 'High-performance hygiene protection for institutions and everyday use.',
    image: pharmaImage,
    highlights: [
      'WHO-recommended alcohol concentration',
      'Rapid germ protection',
      'Everyday hygiene solution',
      'Suitable for personal and professional use',
    ],
    features: ['Instant Protection', 'Hospital Grade Hygiene', 'Quick Dry Formula', 'Skin-Friendly'],
    tone: 'from-[#0F4C81] to-[#12365C]',
  },
  {
    title: 'Paracetamol',
    subtitle: 'A dependable healthcare product manufactured with pharmaceutical discipline.',
    image: facilityImage,
    highlights: [
      'Quality-controlled manufacturing',
      'Reliable pain and fever relief',
      'Pharmaceutical-grade formulation',
    ],
    features: [
      'Quality Assured',
      'Safe Formulation',
      'Trusted Healthcare Product',
      'Consistent Effectiveness',
    ],
    tone: 'from-[#2E8B57] to-[#0F4C81]',
  },
];

const reasons = [
  {
    title: 'Pharma-Grade Quality',
    description:
      'Manufactured following strict Good Manufacturing Practices and quality protocols.',
  },
  {
    title: 'Effective Protection',
    description:
      'Scientifically formulated products designed for reliable performance and safety.',
  },
  {
    title: 'Skin-Friendly Formulation',
    description:
      'Carefully developed solutions that balance effectiveness with user comfort.',
  },
  {
    title: 'Trusted by Professionals',
    description:
      'Suitable for healthcare institutions, workplaces, educational campuses, and industrial environments.',
  },
];

const processFlow = [
  { title: 'Research', icon: Beaker },
  { title: 'Testing', icon: Microscope },
  { title: 'Manufacturing', icon: Factory },
  { title: 'Quality Inspection', icon: BadgeCheck },
  { title: 'Distribution', icon: Building2 },
];

const complianceCards = [
  {
    title: 'Manufacturing Standards',
    description: 'Disciplined production practices support process consistency and product confidence.',
    icon: Factory,
  },
  {
    title: 'Product Testing',
    description: 'Quality checks and laboratory review reinforce safety, effectiveness, and batch reliability.',
    icon: FlaskConical,
  },
  {
    title: 'Hygiene Protocols',
    description: 'Operational hygiene and controlled environments help maintain pharmaceutical-grade discipline.',
    icon: ShieldCheck,
  },
  {
    title: 'Quality Monitoring',
    description: 'Documentation, checkpoints, and continuous monitoring strengthen process accountability.',
    icon: BadgeCheck,
  },
];

const impactAreas = [
  {
    value: 'Community Healthcare',
    description: 'Supporting access to dependable products that align with public health needs.',
  },
  {
    value: 'Workplace Safety',
    description: 'Enabling safer institutional environments with hygiene-driven healthcare solutions.',
  },
  {
    value: 'Public Hygiene Awareness',
    description: 'Reinforcing preventive health practices through trusted formulations and education.',
  },
  {
    value: 'Reliable Products',
    description: 'Building confidence through manufacturing consistency and quality-focused delivery.',
  },
];

const futureVision = [
  'Expanded product portfolio across healthcare and pharmaceutical categories',
  'Advanced R&D capabilities for formulation, testing, and process innovation',
  'Pharmaceutical innovation centered on safety, trust, and effectiveness',
  'Healthcare accessibility through reliable production and responsible growth',
  'Sustainable manufacturing practices that support long-term resilience',
];

const sectionPadding = 'py-20 md:py-24';
const surfaceCard =
  'rounded-[28px] border border-slate-200/80 bg-white shadow-[0_24px_60px_rgba(15,23,42,0.08)]';

const SectionLabel: React.FC<{ children: React.ReactNode; tone?: 'light' | 'dark' }> = ({
  children,
  tone = 'light',
}) => (
  <div
    className={
      tone === 'dark'
        ? 'mb-4 inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-2 text-[10px] font-black uppercase tracking-[0.4em] text-[#7FB43A] backdrop-blur-sm'
        : 'mb-4 inline-flex rounded-full border border-[#0F4C81]/12 bg-[#F5F9FC] px-4 py-2 text-[10px] font-black uppercase tracking-[0.4em] text-[#0F4C81]'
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
        tone === 'dark' ? 'text-white' : 'text-[#1F2937]'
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

const Pharma: React.FC = () => {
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
      className="bg-white text-[#1F2937]"
    >
      <motion.div
        aria-hidden
        className="fixed left-0 top-0 z-50 h-1 w-full origin-left bg-gradient-to-r from-[#0F4C81] via-[#2E8B57] to-[#7FB43A]"
        style={{ scaleX: progressX }}
      />

      <BusinessBanner
        image={pharmaImage}
        alt="Pharmaceutical laboratory and manufacturing"
      />

      <section className={`bg-white ${sectionPadding}`}>
        <div className="section-shell grid gap-10 lg:grid-cols-[0.94fr_1.06fr] lg:items-start">
          <div>
            <SectionIntro
              label="Sanjivani Group - Pharma Division"
              title="Pure Protection, Every Drop."
              description="Delivering high-quality pharmaceutical solutions through advanced manufacturing, rigorous quality standards, and a commitment to public health and safety."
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
                className="btn-primary border-[#2E8B57] bg-[#2E8B57] shadow-[0_18px_45px_rgba(46,139,87,0.25)]"
              >
                Explore Products <ArrowRight size={18} className="ml-3" />
              </a>
              <a href="#manufacturing" className="btn-secondary">
                Our Manufacturing Excellence
              </a>
            </motion.div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {heroStats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                whileHover={shouldReduceMotion ? undefined : { y: -6 }}
                className={`${surfaceCard} p-6`}
              >
                <div className="text-sm font-black uppercase tracking-[0.35em] text-[#2E8B57]">
                  {stat.value}
                </div>
                <div className="mt-3 text-xl font-black tracking-tight text-[#1F2937]">
                  {stat.label}
                </div>
                <p className="mt-3 text-sm leading-7 text-slate-600">{stat.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className={`bg-[#F5F9FC] ${sectionPadding}`}>
        <div className="section-shell grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className={`${surfaceCard} overflow-hidden p-3`}
          >
            <img
              src={pharmaImage}
              alt="Modern pharmaceutical laboratory"
              className="h-[340px] w-full rounded-[24px] object-cover md:h-[430px]"
            />
          </motion.div>

          <div>
            <SectionIntro
              label="Introduction"
              title="Advancing Healthcare Through Innovation"
              description="Sanjivani Group's Pharma Division brings together scientific rigor, process discipline, and healthcare responsibility to build a trusted manufacturing platform for modern healthcare products."
              className="max-w-3xl"
            />
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className={`${surfaceCard} mt-8 p-8`}
            >
              <p className="text-base leading-8 text-slate-600">
                The Pharma Division R&amp;D Plant was inaugurated on <strong>7 July 2021</strong>
                {' '}by <strong>Hon&apos;ble Shri Shekharji Gaikwad, Commissioner of Sugar</strong>,
                {' '}marking a significant step in Sanjivani Group&apos;s diversification into healthcare
                and pharmaceutical manufacturing.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {[
                  'Research-driven approach',
                  'Quality assurance focus',
                  'Healthcare responsibility',
                  'Continuous innovation',
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-[20px] border border-[#0F4C81]/8 bg-[#F5F9FC] px-5 py-4 text-sm font-semibold text-[#1F2937]"
                  >
                    <CheckCircle2 size={18} className="mb-3 text-[#2E8B57]" />
                    {item}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className={`bg-white ${sectionPadding}`}>
        <div className="section-shell">
          <SectionIntro
            label="Milestones"
            title="Our Journey in Healthcare"
            description="A timeline of how Sanjivani Group established its pharmaceutical platform through infrastructure, research, quality systems, and future-ready expansion."
            className="mb-14 max-w-3xl"
          />

          <div className="relative overflow-hidden rounded-[32px] border border-slate-200 bg-[#F8FBFE] p-6 md:p-8">
            <div className="pointer-events-none absolute left-10 right-10 top-16 hidden h-px bg-gradient-to-r from-[#0F4C81] via-[#7FB43A] to-[#2E8B57] lg:block" />
            <div className="flex gap-5 overflow-x-auto pb-4 lg:grid lg:grid-cols-4 lg:overflow-visible">
              {timeline.map((item, index) => (
                <motion.div
                  key={item.title}
                  variants={fadeUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  whileHover={shouldReduceMotion ? undefined : { y: -8 }}
                  className="relative min-w-[280px] rounded-[26px] border border-slate-200 bg-white p-6 shadow-[0_16px_40px_rgba(15,23,42,0.06)] lg:min-w-0"
                >
                  <div className="mb-5 flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0F4C81] text-sm font-black text-white">
                      {index + 1}
                    </div>
                    <div className="text-[11px] font-black uppercase tracking-[0.25em] text-[#2E8B57]">
                      {item.year}
                    </div>
                  </div>
                  <h3 className="text-2xl font-black tracking-tight text-[#1F2937]">{item.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-slate-600">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={`bg-[linear-gradient(180deg,#F9FCFF_0%,#EEF6FB_100%)] ${sectionPadding}`}>
        <div className="section-shell">
          <SectionIntro
            label="R&D Excellence"
            title="Research & Development Excellence"
            description="Formulation science, rigorous testing, and disciplined compliance build the foundation for dependable healthcare products."
            className="mb-14 max-w-3xl"
          />

          <div className="grid gap-6 lg:grid-cols-3">
            {rdCards.map((card, index) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                whileHover={shouldReduceMotion ? undefined : { y: -8 }}
                className={`${surfaceCard} group overflow-hidden p-8 transition-transform`}
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-[20px] bg-[#EAF3FA] text-[#0F4C81]">
                  <card.icon size={28} />
                </div>
                <h3 className="text-2xl font-black tracking-tight text-[#1F2937]">{card.title}</h3>
                <p className="mt-4 text-base leading-8 text-slate-600">{card.description}</p>
                <div className="mt-8 h-1 w-16 rounded-full bg-[#7FB43A] transition-all duration-300 group-hover:w-24" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="manufacturing" className={`bg-white ${sectionPadding}`}>
        <div className="section-shell grid gap-10 lg:grid-cols-[0.96fr_1.04fr] lg:items-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className={`${surfaceCard} overflow-hidden p-3`}
          >
            <img
              src={facilityImage}
              alt="Advanced pharmaceutical manufacturing facility"
              className="h-[360px] w-full rounded-[24px] object-cover md:h-[470px]"
            />
          </motion.div>

          <div>
            <SectionIntro
              label="Manufacturing Facility"
              title="State-of-the-Art Manufacturing"
              description="Our production environment is designed to support quality, hygiene, process control, and dependable pharmaceutical output."
              className="max-w-3xl"
            />

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className={`${surfaceCard} mt-8 p-8`}
            >
              <div className="space-y-3">
                {manufacturingFeatures.map((item) => (
                  <div key={item} className="flex items-start gap-3 text-base leading-8 text-slate-600">
                    <div className="mt-3 h-2 w-2 rounded-full bg-[#2E8B57]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {facilityCards.map((card, index) => (
                  <motion.div
                    key={card.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    className="rounded-[22px] border border-slate-200 bg-[#F5F9FC] p-5"
                  >
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-[16px] bg-white text-[#0F4C81] shadow-[0_12px_30px_rgba(15,23,42,0.08)]">
                      <card.icon size={22} />
                    </div>
                    <div className="text-base font-black tracking-tight text-[#1F2937]">{card.title}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="products" className={`bg-[#F5F9FC] ${sectionPadding}`}>
        <div className="section-shell">
          <SectionIntro
            label="Products"
            title="Our Products"
            description="Healthcare solutions designed for safety, effectiveness, and trust."
            className="mb-14 max-w-3xl"
          />

          <div className="grid gap-8 xl:grid-cols-2">
            {products.map((product, index) => (
              <motion.div
                key={product.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                whileHover={shouldReduceMotion ? undefined : { y: -10 }}
                className="overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-[0_24px_60px_rgba(15,23,42,0.08)]"
              >
                <div className={`bg-gradient-to-br ${product.tone} p-4`}>
                  <img
                    src={product.image}
                    alt={product.title}
                    className="h-[280px] w-full rounded-[26px] object-cover opacity-95"
                  />
                </div>
                <div className="p-8">
                  <div className="text-[10px] font-black uppercase tracking-[0.35em] text-[#2E8B57]">
                    Healthcare Product
                  </div>
                  <div className="mt-3 flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-[16px] bg-[#EAF3FA] text-[#0F4C81]">
                      <Pill size={24} />
                    </div>
                    <div>
                      <h3 className="text-3xl font-black tracking-tight text-[#1F2937]">
                        {product.title}
                      </h3>
                      <p className="mt-1 text-sm leading-7 text-slate-600">{product.subtitle}</p>
                    </div>
                  </div>

                  <div className="mt-8">
                    <div className="text-[10px] font-black uppercase tracking-[0.32em] text-slate-400">
                      Highlights
                    </div>
                    <div className="mt-4 space-y-3">
                      {product.highlights.map((item) => (
                        <div key={item} className="flex items-start gap-3 text-sm leading-7 text-slate-600">
                          <CheckCircle2 size={18} className="mt-1 shrink-0 text-[#2E8B57]" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8">
                    <div className="text-[10px] font-black uppercase tracking-[0.32em] text-slate-400">
                      Key Features
                    </div>
                    <div className="mt-4 flex flex-wrap gap-3">
                      {product.features.map((feature) => (
                        <span
                          key={feature}
                          className="rounded-full border border-[#2E8B57]/16 bg-[#F5F9FC] px-4 py-2 text-xs font-black uppercase tracking-[0.12em] text-[#0F4C81]"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className={`bg-white ${sectionPadding}`}>
        <div className="section-shell">
          <SectionIntro
            label="Why Choose Us"
            title="Why Choose Sanjivani Pharma?"
            description="A premium manufacturing and healthcare platform shaped by trust, scientific discipline, and product reliability."
            className="mb-14 max-w-3xl"
          />

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {reasons.map((reason, index) => (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                whileHover={shouldReduceMotion ? undefined : { y: -8 }}
                className="rounded-[26px] border border-slate-200 bg-white p-7 shadow-[0_16px_42px_rgba(15,23,42,0.06)] transition-all duration-300 hover:border-[#2E8B57]/45 hover:shadow-[0_24px_55px_rgba(46,139,87,0.12)]"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-[18px] bg-[#F1F8F3] text-[#2E8B57]">
                  <ShieldCheck size={24} />
                </div>
                <h3 className="text-xl font-black tracking-tight text-[#1F2937]">{reason.title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-600">{reason.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className={`relative overflow-hidden bg-[#0F172A] ${sectionPadding}`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(127,180,58,0.14),transparent_24%),radial-gradient(circle_at_80%_30%,rgba(14,165,233,0.14),transparent_24%),radial-gradient(circle_at_50%_85%,rgba(46,139,87,0.14),transparent_28%)]" />
        {!shouldReduceMotion && (
          <motion.div
            aria-hidden
            className="absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/8"
            animate={{ rotate: 360 }}
            transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
          />
        )}

        <div className="section-shell relative z-10">
          <SectionIntro
            label="Quality Assurance"
            title="Quality Without Compromise"
            description="Every product journey is reinforced by scientific evaluation, disciplined manufacturing, inspection controls, and responsible distribution."
            tone="dark"
            className="mb-14 max-w-3xl"
          />

          <div className="grid gap-4 lg:grid-cols-[repeat(5,minmax(0,1fr))]">
            {processFlow.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                whileHover={shouldReduceMotion ? undefined : { y: -8, scale: 1.01 }}
                className="relative rounded-[26px] border border-white/12 bg-white/8 p-6 backdrop-blur-sm"
              >
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-[18px] bg-white/10 text-[#7FB43A]">
                  <step.icon size={24} />
                </div>
                <div className="text-[10px] font-black uppercase tracking-[0.35em] text-white/55">
                  Stage {index + 1}
                </div>
                <h3 className="mt-3 text-xl font-black tracking-tight text-white">{step.title}</h3>
                {index < processFlow.length - 1 && (
                  <ChevronRight
                    size={20}
                    className="absolute right-4 top-6 hidden text-white/40 lg:block"
                  />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className={`bg-white ${sectionPadding}`}>
        <div className="section-shell">
          <SectionIntro
            label="Safety & Compliance"
            title="Commitment to Safety"
            description="Certification-style quality signals, testing controls, and hygiene-led monitoring reinforce the credibility of our pharmaceutical operations."
            className="mb-14 max-w-3xl"
          />

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {complianceCards.map((card, index) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className="rounded-[26px] border border-slate-200 bg-[linear-gradient(180deg,#FFFFFF_0%,#F5F9FC_100%)] p-7 shadow-[0_16px_40px_rgba(15,23,42,0.06)]"
              >
                <div className="mb-6 flex items-start justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-[18px] bg-white text-[#0F4C81] shadow-[0_14px_35px_rgba(15,23,42,0.08)]">
                    <card.icon size={24} />
                  </div>
                  <div className="rounded-full border border-[#2E8B57]/15 bg-[#F1F8F3] px-3 py-1 text-[10px] font-black uppercase tracking-[0.28em] text-[#2E8B57]">
                    Verified
                  </div>
                </div>
                <h3 className="text-xl font-black tracking-tight text-[#1F2937]">{card.title}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-600">{card.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className={`bg-[linear-gradient(180deg,#F7FBFF_0%,#EFF7F2_100%)] ${sectionPadding}`}>
        <div className="section-shell grid gap-8 lg:grid-cols-[1.02fr_0.98fr] lg:items-start">
          <div>
            <SectionIntro
              label="Healthcare Impact"
              title="Supporting Health & Well-Being"
              description="The Pharma Division is positioned to contribute to safer communities, better workplace hygiene, dependable healthcare access, and stronger public-health confidence."
              className="max-w-3xl"
            />
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.65, delay: 0.08 }}
              className={`${surfaceCard} mt-8 p-8`}
            >
              <div className="grid gap-4 sm:grid-cols-2">
                {impactAreas.map((item, index) => (
                  <div
                    key={item.value}
                    className="rounded-[22px] border border-slate-200 bg-white p-5"
                  >
                    <div className="text-[10px] font-black uppercase tracking-[0.32em] text-[#2E8B57]">
                      Focus {index + 1}
                    </div>
                    <h3 className="mt-3 text-lg font-black tracking-tight text-[#1F2937]">
                      {item.value}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="rounded-[32px] bg-[linear-gradient(135deg,#0F4C81_0%,#16375B_54%,#2E8B57_100%)] p-8 text-white shadow-[0_24px_60px_rgba(15,23,42,0.16)]"
          >
            <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.35em] text-[#7FB43A]">
              <Sparkles size={16} />
              Public Health Commitment
            </div>
            <h3 className="mt-5 text-3xl font-black tracking-tight">
              Science-led products with responsibility at the center.
            </h3>
            <p className="mt-5 text-base leading-8 text-white/80">
              Our approach aligns manufacturing quality with healthcare relevance, institutional
              trust, and preventive health support across communities and professional environments.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                'Community confidence',
                'Institutional reliability',
                'Preventive hygiene support',
                'Responsible manufacturing',
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-[20px] border border-white/10 bg-white/10 px-5 py-4 text-sm font-semibold text-white/84"
                >
                  {item}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className={`bg-white ${sectionPadding}`}>
        <div className="section-shell grid gap-10 lg:grid-cols-[0.94fr_1.06fr] lg:items-start">
          <div>
            <SectionIntro
              label="Future Vision"
              title="Building the Future of Healthcare"
              description="Sanjivani Pharma continues to scale toward broader healthcare relevance through stronger science, disciplined manufacturing, and sustainable growth."
              className="max-w-3xl"
            />
          </div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="rounded-[32px] border border-slate-200 bg-[#F8FBFE] p-8 shadow-[0_20px_55px_rgba(15,23,42,0.08)]"
          >
            <div className="mb-6 flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.35em] text-[#0F4C81]">
              <Orbit size={16} />
              Roadmap Visualization
            </div>
            <div className="space-y-6">
              {futureVision.map((item, index) => (
                <div key={item} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0F4C81] text-sm font-black text-white">
                      {index + 1}
                    </div>
                    {index < futureVision.length - 1 && (
                      <div className="mt-2 h-full w-px bg-gradient-to-b from-[#0F4C81] to-[#7FB43A]" />
                    )}
                  </div>
                  <div className="rounded-[22px] border border-slate-200 bg-white px-5 py-4 text-base leading-7 text-slate-600">
                    {item}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="bg-[linear-gradient(135deg,#0F4C81_0%,#13436E_52%,#2E8B57_100%)] py-20">
        <div className="section-shell">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="rounded-[36px] border border-white/10 bg-white/8 px-8 py-10 text-center backdrop-blur-sm md:px-12 md:py-14"
          >
            <div className="mb-4 text-[10px] font-black uppercase tracking-[0.35em] text-[#7FB43A]">
              Sanjivani Group - Pharma Division
            </div>
            <h2 className="mx-auto max-w-4xl text-4xl font-black tracking-tight text-white md:text-5xl">
              Healthcare Innovation You Can Trust
            </h2>
            <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-white/80">
              Delivering pharmaceutical quality, safety, and reliability through science-driven
              manufacturing excellence.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
              <Link to="/contact" className="btn-primary border-[#2E8B57] bg-[#2E8B57]">
                Contact Pharma Division
              </Link>
              <Link
                to="/"
                className="btn-secondary border-white/20 bg-white/95 text-[#0F4C81]"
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

export default Pharma;
