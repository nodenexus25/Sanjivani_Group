import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter, Linkedin } from 'lucide-react';
import { sectors } from '../data/siteData';

const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/10 bg-[linear-gradient(135deg,#2a1d16_0%,#3e2a1f_42%,#25313f_100%)] pt-20 text-white">
      <div className="section-shell">
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr_0.85fr_1.15fr]">
          <div className="rounded-[28px] border border-white/10 bg-white/7 p-8 backdrop-blur-sm">
            <div className="flex items-center space-x-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-xl font-bold text-sanjivani-green shadow-[0_12px_30px_rgba(255,255,255,0.14)]">
                S
              </div>
              <div>
                <div className="text-2xl font-black tracking-tight text-white">SANJIVANI</div>
                <div className="text-[10px] font-semibold uppercase tracking-[0.35em] text-white/55">
                  Group
                </div>
              </div>
            </div>

            <p className="mt-6 max-w-sm text-sm leading-7 text-white/72">
              A diversified group advancing long-term growth across businesses, innovation, and
              institutional excellence.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/6 transition-colors hover:bg-white/12"
              >
                <Facebook size={18} />
              </a>
              <a
                href="#"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/6 transition-colors hover:bg-white/12"
              >
                <Instagram size={18} />
              </a>
              <a
                href="#"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/6 transition-colors hover:bg-white/12"
              >
                <Twitter size={18} />
              </a>
              <a
                href="#"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/6 transition-colors hover:bg-white/12"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          <div className="px-2 py-2">
            <div className="mb-5 text-[11px] font-black uppercase tracking-[0.35em] text-sanjivani-highlight">
              Quick Links
            </div>
            <ul className="space-y-3 text-sm text-white/72">
              <li>
                <Link to="/about" className="transition-colors hover:text-white">
                  About
                </Link>
              </li>
              <li>
                <Link to="/businesses" className="transition-colors hover:text-white">
                  Businesses
                </Link>
              </li>
              <li>
                <Link to="/sustainability" className="transition-colors hover:text-white">
                  Sustainability
                </Link>
              </li>
              <li>
                <Link to="/governance" className="transition-colors hover:text-white">
                  Governance
                </Link>
              </li>
              <li>
                <Link to="/investors" className="transition-colors hover:text-white">
                  Investors
                </Link>
              </li>
              <li>
                <Link to="/newsroom" className="transition-colors hover:text-white">
                  Newsroom
                </Link>
              </li>
              <li>
                <Link to="/careers" className="transition-colors hover:text-white">
                  Careers
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="px-2 py-2">
            <div className="mb-5 text-[11px] font-black uppercase tracking-[0.35em] text-sanjivani-highlight">
              Businesses
            </div>
            <ul className="space-y-3 text-sm text-white/72">
              {sectors.slice(0, 6).map((s) => (
                <li key={s.id}>
                  <Link to={`/businesses/${s.id}`} className="transition-colors hover:text-white">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-black/12 p-8">
            <div className="mb-5 text-[11px] font-black uppercase tracking-[0.35em] text-sanjivani-highlight">
              Contact Us
            </div>
            <ul className="space-y-5 text-sm text-white/74">
              <li className="flex items-start gap-3">
                <MapPin className="mt-1 flex-shrink-0 text-sanjivani-highlight" size={18} />
                <span>
                  Sahajanandnagar, P.O Shingnapur Tal. Kopargaon, Dist. Ahmednagar, Maharashtra
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-sanjivani-highlight" size={18} />
                <span>+91 2423 222 368</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-sanjivani-highlight" size={18} />
                <span>info@sanjivanigroup.org.in</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 py-8 text-sm text-white/55 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Sanjivani Group. All rights reserved.</p>
          <div className="flex flex-wrap gap-6">
            <a href="#" className="transition-colors hover:text-white">
              Privacy Policy
            </a>
            <a href="#" className="transition-colors hover:text-white">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
