import { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useApp } from '../../context/AppContext';

const navItems = (t: ReturnType<typeof useApp>['t']) => [
  { to: '/', label: t.nav.home },
  { to: '/support', label: t.nav.support },
  { to: '/track', label: t.nav.track },
  { to: '/centers', label: t.nav.centers },
  { to: '/downloads', label: t.nav.downloads },
  { to: '/contact', label: t.nav.contact },
];

export default function Header() {
  const { t } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const items = navItems(t);

  return (
    <header
      className={`sticky top-0 z-50 bg-white transition-all duration-300 ${
        scrolled ? 'shadow-nav' : 'border-b border-gray-100'
      }`}
    >
      <div className="page-container">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <NavLink to="/" className="flex items-center gap-2 group">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-iris-red-500 rounded-lg flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                <span className="text-white font-black text-sm">I</span>
              </div>
              <div className="ml-2">
                <span className="font-black text-xl text-iris-dark tracking-tight">IRIS</span>
                <span className="block text-[10px] text-gray-400 font-medium tracking-widest uppercase -mt-0.5 leading-none">
                  Service
                </span>
              </div>
            </div>
          </NavLink>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {items.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'text-iris-red-500 bg-iris-red-50'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-2">
            <a
              href="tel:+213982310410"
              className="hidden md:flex items-center gap-2 iris-btn-primary text-sm py-2 px-4"
            >
              <Phone className="w-4 h-4" />
              <span>+213 98 231 04 10</span>
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden border-t border-gray-100 bg-white"
          >
            <div className="page-container py-3 flex flex-col gap-1">
              {items.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? 'text-iris-red-500 bg-iris-red-50'
                        : 'text-gray-700 hover:bg-gray-50'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <a
                href="tel:+213982310410"
                className="iris-btn-primary flex items-center gap-2 text-center justify-center"
              >
                <Phone className="w-4 h-4 inline mr-2" />
                +213 98 231 04 10
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
