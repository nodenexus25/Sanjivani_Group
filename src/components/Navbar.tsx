import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, Globe, LayoutGrid } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { sectors } from '../data/siteData';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showSectors, setShowSectors] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'CSR', path: '/csr' },
    { name: 'Media', path: '/media' },
    { name: 'IT', path: '/digital-initiatives' },
    { name: 'Contact', path: '/contact' },
    { name: 'Career', path: '/career' },
    { name: 'Blogs', path: '/blogs' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
      isScrolled ? 'bg-white/80 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.05)] py-4' : 'bg-transparent py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-3 group">
              <motion.div 
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="w-12 h-12 bg-sanjivani-green rounded-2xl flex items-center justify-center shadow-lg shadow-green-900/20"
              >
                <span className="text-white font-black text-2xl italic">S</span>
              </motion.div>
              <div className="flex flex-col">
                <span className={`font-black text-2xl leading-tight tracking-tighter transition-colors duration-300 ${isScrolled ? 'text-sanjivani-green' : 'text-white'}`}>SANJIVANI</span>
                <span className={`text-[8px] tracking-[0.4em] uppercase font-black transition-colors duration-300 ${isScrolled ? 'text-gray-400' : 'text-white/60'}`}>Ultimate Group</span>
              </div>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`px-5 py-2 text-[11px] font-black uppercase tracking-[0.2em] transition-all duration-300 rounded-full hover:bg-sanjivani-accent/10 relative group ${
                  location.pathname === link.path
                    ? 'text-sanjivani-accent'
                    : isScrolled ? 'text-gray-500 hover:text-sanjivani-accent' : 'text-white/80 hover:text-white'
                }`}
              >
                {link.name}
                {location.pathname === link.path && (
                  <motion.span 
                    layoutId="navUnderline"
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-sanjivani-accent rounded-full"
                  />
                )}
              </Link>
            ))}
            
            <div className="relative ml-4">
              <button
                onMouseEnter={() => setShowSectors(true)}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-full font-black text-[11px] uppercase tracking-[0.2em] transition-all duration-300 ${
                  isScrolled ? 'bg-sanjivani-green text-white shadow-lg' : 'bg-white/10 text-white backdrop-blur-md border border-white/20'
                }`}
              >
                <LayoutGrid size={14} />
                Sectors
                <ChevronDown size={12} className={`transition-transform duration-300 ${showSectors ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {showSectors && (
                  <motion.div
                    initial={{ opacity: 0, y: 20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 20, scale: 0.95 }}
                    onMouseLeave={() => setShowSectors(false)}
                    className="absolute top-full right-0 mt-4 w-[600px] bg-white rounded-[2.5rem] shadow-[0_40px_80px_rgba(0,0,0,0.15)] border border-gray-100 p-8 grid grid-cols-2 gap-4 overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-sanjivani-accent/5 rounded-full -mr-16 -mt-16 blur-2xl" />
                    {sectors.map((sector) => (
                      <Link
                        key={sector.id}
                        to={`/sectors#${sector.id}`}
                        onClick={() => setShowSectors(false)}
                        className="flex items-center gap-4 p-4 rounded-2xl hover:bg-sanjivani-light transition-all group"
                      >
                        <div className="w-10 h-10 rounded-xl bg-sanjivani-accent/10 flex items-center justify-center text-sanjivani-accent group-hover:bg-sanjivani-accent group-hover:text-white transition-all">
                          <Globe size={18} />
                        </div>
                        <div>
                          <div className="text-xs font-black text-sanjivani-green uppercase tracking-widest">{sector.title}</div>
                          <div className="text-[10px] text-gray-400 line-clamp-1">{sector.description}</div>
                        </div>
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-3 rounded-2xl transition-colors ${isScrolled ? 'text-sanjivani-green hover:bg-gray-100' : 'text-white hover:bg-white/10'}`}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu - Ultimate Version */}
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
              <div className="font-black text-2xl tracking-tighter text-sanjivani-green italic underline decoration-sanjivani-accent underline-offset-8">SANJIVANI</div>
              <button onClick={() => setIsOpen(false)} className="p-3 bg-sanjivani-light rounded-2xl text-sanjivani-green">
                <X size={28} />
              </button>
            </div>
            
            <div className="space-y-4 flex-grow overflow-y-auto pr-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="block text-4xl font-black text-sanjivani-green hover:text-sanjivani-accent transition-colors tracking-tighter"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <div className="h-px bg-gray-100 my-8" />
              <div className="text-[10px] font-black uppercase tracking-[0.4em] text-gray-400 mb-6">Our Sectors</div>
              <div className="grid grid-cols-1 gap-4">
                {sectors.map((sector) => (
                  <Link
                    key={sector.id}
                    to={`/sectors#${sector.id}`}
                    className="flex items-center gap-4 text-sm font-bold text-gray-500 hover:text-sanjivani-green"
                    onClick={() => setIsOpen(false)}
                  >
                    <div className="w-2 h-2 rounded-full bg-sanjivani-accent" />
                    {sector.title}
                  </Link>
                ))}
              </div>
            </div>

            <div className="pt-8">
              <button className="w-full btn-primary py-6 rounded-[2rem] text-lg font-black shadow-2xl shadow-green-900/20 uppercase tracking-widest">Join the Future</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
