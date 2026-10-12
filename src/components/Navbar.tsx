import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Globe, Search, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { products, sectors } from '../data/siteData';

const NAV_LINKS = [
  { name: 'About', path: '/about' },
  { name: 'Sustainability', path: '/sustainability' },
  { name: 'Innovation', path: '/innovation' },
  { name: 'Newsroom', path: '/newsroom' },
  { name: 'Investors', path: '/investors' },
  { name: 'Careers', path: '/careers' },
  { name: 'Stories', path: '/stories' },
  { name: 'Contact', path: '/contact' }
];

const buildSearchResults = (query: string) => {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const pages = [
    { id: 'page-/', title: 'Home', meta: 'Page', href: '/' },
    ...NAV_LINKS.map((l) => ({
      id: `page-${l.path}`,
      title: l.name,
      meta: 'Page',
      href: l.path
    }))
  ];

  const sectorResults = sectors.map((s) => ({
    id: `sector-${s.id}`,
    title: s.title,
    meta: 'Sector',
    href: `/businesses/${s.id}`
  }));

  const productResults = products.map((p) => ({
    id: `product-${p.id}`,
    title: p.name,
    meta: p.category,
    href: `/businesses/${p.sectorId}`
  }));

  return [...pages, ...sectorResults, ...productResults]
    .filter((r) => `${r.title} ${r.meta}`.toLowerCase().includes(q))
    .slice(0, 10);
};

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showSectors, setShowSectors] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const location = useLocation();
  const isBusinessesActive = location.pathname.startsWith('/businesses') || location.pathname.startsWith('/sectors');

  const closeSearch = () => {
    setIsSearchOpen(false);
    setSearchQuery('');
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsSearchOpen(false);
        setSearchQuery('');
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const searchResults = buildSearchResults(searchQuery);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[100] h-20 border-b border-gray-200/80 bg-white/95 backdrop-blur-xl transition-shadow duration-300 ${isScrolled ? 'shadow-[0_12px_40px_rgba(31,41,55,0.08)]' : 'shadow-[0_4px_20px_rgba(31,41,55,0.04)]'}`}>
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8">
        <div className="grid h-full grid-cols-[auto_1fr_auto] items-center gap-6">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-3 group">
              <motion.div
                whileHover={{ y: -2 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className="w-12 h-12 rounded-2xl bg-sanjivani-green flex items-center justify-center shadow-[0_10px_25px_rgba(62,42,31,0.18)]"
              >
                <span className="text-white font-black text-2xl italic">S</span>
              </motion.div>
              <div className="hidden sm:flex flex-col">
                <span className="font-black text-xl leading-tight tracking-tight text-sanjivani-green">SANJIVANI</span>
                <span className="text-[9px] tracking-[0.35em] uppercase font-bold text-gray-400">Group</span>
              </div>
            </Link>
          </div>

          <div className="hidden xl:flex items-center justify-center h-full">
            <div className="flex items-center gap-7 h-full">
              <div className="relative h-full flex items-center">
                <button
                  onMouseEnter={() => setShowSectors(true)}
                  className={`relative h-full inline-flex items-center gap-2 text-[13px] font-semibold tracking-[0.02em] transition-colors ${
                    isBusinessesActive ? 'text-sanjivani-green' : 'text-gray-600 hover:text-sanjivani-green'
                  }`}
                >
                  Businesses
                  <ChevronDown size={14} className={`transition-transform duration-300 ${showSectors ? 'rotate-180' : ''}`} />
                  {isBusinessesActive && (
                    <motion.span
                      layoutId="navUnderline"
                      className="absolute left-0 right-0 bottom-0 h-[2px] rounded-full bg-sanjivani-accent"
                    />
                  )}
                </button>

                <AnimatePresence>
                  {showSectors && (
                    <motion.div
                      initial={{ opacity: 0, y: 16, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 16, scale: 0.98 }}
                      onMouseLeave={() => setShowSectors(false)}
                      className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-[720px] rounded-[24px] bg-white border border-gray-200 shadow-[0_20px_60px_rgba(31,41,55,0.12)] p-8 grid grid-cols-2 gap-4 overflow-hidden"
                    >
                      <div className="absolute top-0 right-0 w-40 h-40 bg-sanjivani-accent/8 rounded-full -mr-20 -mt-20 blur-3xl" />
                      {sectors.map((sector) => (
                        <Link
                          key={sector.id}
                          to={`/businesses/${sector.id}`}
                          onClick={() => setShowSectors(false)}
                          className="flex items-center gap-4 p-4 rounded-[18px] hover:bg-sanjivani-light transition-all group"
                        >
                          <div className="w-10 h-10 rounded-xl bg-sanjivani-accent/10 flex items-center justify-center text-sanjivani-accent group-hover:bg-sanjivani-accent group-hover:text-white transition-all">
                            <Globe size={18} />
                          </div>
                          <div>
                            <div className="text-sm font-bold text-sanjivani-green tracking-tight">{sector.title}</div>
                            <div className="text-xs text-gray-500 line-clamp-1">{sector.description}</div>
                          </div>
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {NAV_LINKS.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`relative h-full inline-flex items-center text-[13px] font-semibold tracking-[0.02em] transition-colors ${
                    location.pathname === link.path ? 'text-sanjivani-green' : 'text-gray-600 hover:text-sanjivani-green'
                  }`}
                >
                  {link.name}
                  {location.pathname === link.path && (
                    <motion.span
                      layoutId="navUnderline"
                      className="absolute left-0 right-0 bottom-0 h-[2px] rounded-full bg-sanjivani-accent"
                    />
                  )}
                </Link>
              ))}
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-3 justify-end">
            <button
              onClick={() => setIsSearchOpen(true)}
              className="inline-flex items-center justify-center w-11 h-11 rounded-[12px] border border-gray-200 bg-white text-gray-600 hover:text-sanjivani-green hover:border-sanjivani-accent/30 transition-all"
              aria-label="Search"
            >
              <Search size={18} />
            </button>
            <Link to="/contact" className="btn-primary">
              Partner With Us
            </Link>
          </div>

          <div className="lg:hidden flex items-center justify-end">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center w-11 h-11 rounded-[12px] border border-gray-200 bg-white text-sanjivani-green hover:bg-sanjivani-light transition-colors"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-white z-[110] flex flex-col p-8 lg:hidden"
          >
            <div className="flex justify-between items-center mb-12">
              <div className="font-black text-2xl tracking-tight text-sanjivani-green">SANJIVANI</div>
              <button onClick={() => setIsOpen(false)} className="inline-flex items-center justify-center w-11 h-11 rounded-[12px] border border-gray-200 bg-white text-sanjivani-green">
                <X size={22} />
              </button>
            </div>
            
            <div className="space-y-4 flex-grow overflow-y-auto pr-4">
              <Link
                to="/businesses"
                className="block text-3xl font-black text-sanjivani-green hover:text-sanjivani-accent transition-colors tracking-tight"
                onClick={() => setIsOpen(false)}
              >
                Businesses
              </Link>
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="block text-3xl font-black text-sanjivani-green hover:text-sanjivani-accent transition-colors tracking-tight"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <div className="h-px bg-gray-100 my-8" />
              <div className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-400 mb-6">Business Units</div>
              <div className="grid grid-cols-1 gap-4">
                {sectors.map((sector) => (
                  <Link
                    key={sector.id}
                    to={`/businesses/${sector.id}`}
                    className="flex items-center gap-4 text-sm font-bold text-gray-500 hover:text-sanjivani-green"
                    onClick={() => setIsOpen(false)}
                  >
                    <div className="w-2 h-2 rounded-full bg-sanjivani-accent" />
                    {sector.title}
                  </Link>
                ))}
              </div>
            </div>

            <div className="pt-8 space-y-3">
              <button
                onClick={() => {
                  setIsOpen(false);
                  setIsSearchOpen(true);
                }}
                className="w-full inline-flex items-center justify-center rounded-[12px] border border-gray-200 bg-white text-sanjivani-green py-3 font-semibold"
              >
                Search
              </button>
              <Link
                to="/contact"
                className="w-full btn-primary py-3 text-base"
                onClick={() => setIsOpen(false)}
              >
                Partner With Us
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] bg-black/50 backdrop-blur-sm"
            onClick={closeSearch}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 250, damping: 26 }}
              className="absolute top-24 left-1/2 -translate-x-1/2 w-[min(900px,calc(100%-2rem))] rounded-[2.5rem] bg-white border border-gray-100 shadow-[0_60px_140px_rgba(0,0,0,0.25)] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6 sm:p-8">
                <div className="flex items-center justify-between gap-4 mb-5">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-sanjivani-light text-sanjivani-green flex items-center justify-center">
                      <Search size={18} />
                    </div>
                    <div>
                      <div className="text-sm font-black text-sanjivani-green tracking-tight">Search</div>
                      <div className="text-xs text-gray-400 font-bold">Pages, businesses, and products</div>
                    </div>
                  </div>
                  <button
                    onClick={closeSearch}
                    className="p-3 rounded-xl bg-sanjivani-light text-sanjivani-green hover:bg-gray-100 transition-colors"
                    aria-label="Close search"
                  >
                    <X size={18} />
                  </button>
                </div>

                <input
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Type to search…"
                  className="w-full rounded-2xl border border-gray-200 px-5 py-4 text-base font-bold text-sanjivani-green placeholder:text-gray-400 focus:outline-none focus:ring-4 focus:ring-sanjivani-accent/10"
                />

                <div className="mt-6">
                  {searchQuery.trim() && searchResults.length === 0 && (
                    <div className="text-sm text-gray-500 font-bold px-1">No results found.</div>
                  )}

                  {searchResults.length > 0 && (
                    <div className="divide-y divide-gray-100 rounded-2xl border border-gray-100 overflow-hidden">
                      {searchResults.map((r) => (
                        <Link
                          key={r.id}
                          to={r.href}
                          onClick={closeSearch}
                          className="flex items-center justify-between gap-6 px-6 py-5 hover:bg-sanjivani-light transition-colors group"
                        >
                          <div>
                            <div className="text-sm font-black text-sanjivani-green tracking-tight">{r.title}</div>
                            <div className="text-[10px] font-black uppercase tracking-[0.35em] text-gray-400">{r.meta}</div>
                          </div>
                          <ArrowRight size={18} className="text-sanjivani-accent transition-transform group-hover:translate-x-1" />
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
