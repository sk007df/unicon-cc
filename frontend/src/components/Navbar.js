import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Sheet, SheetContent, SheetTrigger, SheetClose } from './ui/sheet';
import { Button } from './ui/button';
import { GraduationCap, Menu, ChevronDown, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  {
    label: 'Courses',
    path: '/courses',
    dropdown: [
      { label: 'UK Students', path: '/courses/uk' },
      { label: 'International Students', path: '/courses/international' },
    ],
  },
  {
    label: 'Destinations',
    path: '/destinations',
    dropdown: [
      { label: 'United Kingdom', path: '/destinations/united-kingdom' },
      { label: 'Australia', path: '/destinations/australia' },
      { label: 'Canada', path: '/destinations/canada' },
      { label: 'Europe', path: '/destinations/europe' },
      { label: 'Dubai', path: '/destinations/dubai' },
    ],
  },
  {
    label: 'Services',
    path: '/services',
    dropdown: [
      { label: 'Application Support', path: '/services/application-support' },
      { label: 'Student Finance', path: '/services/student-finance' },
      { label: 'Interview Guidance', path: '/services/interview-guidance' },
      { label: 'Personal Statement', path: '/services/personal-statement' },
      { label: 'Career Advice', path: '/services/career-advice' },
      { label: 'Visa Xpress', path: '/services/visa-xpress' },
    ],
  },
  { label: 'Blog', path: '/blog' },
  { label: 'Contact', path: '/contact' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
  }, [location.pathname]);

  const isActive = (link) => {
    if (link.path === '/') return location.pathname === '/';
    return location.pathname.startsWith(link.path);
  };

  return (
    <header
      data-testid="site-header"
      style={{
        position: 'fixed',
        top: 0, left: 0, right: 0,
        zIndex: 50,
        backgroundColor: '#ffffff',
        boxShadow: scrolled
          ? '0 2px 20px rgba(107,33,168,0.12)'
          : '0 1px 4px rgba(0,0,0,0.07)',
        transition: 'box-shadow 0.3s',
      }}
    >
      <nav
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between"
        style={{ height: 68 }}
      >
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          <div style={{
            width: 38, height: 38, backgroundColor: '#6B21A8',
            borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <GraduationCap size={20} color="white" />
          </div>
          <div>
            <div style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 800, color: '#6B21A8', fontSize: '0.95rem', lineHeight: 1.1 }}>Universal</div>
            <div style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 700, color: '#1e1b4b', fontSize: '0.95rem', lineHeight: 1.1 }}>Consultancy</div>
          </div>
        </Link>

        {/* Desktop nav links */}
        <div className="hidden lg:flex items-center gap-0.5">
          {NAV_LINKS.map((link) => (
            <div
              key={link.label}
              className="relative"
              onMouseEnter={() => link.dropdown && setActiveDropdown(link.label)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              {link.dropdown ? (
                <button
                  data-testid={`nav-${link.label.toLowerCase()}-dropdown`}
                  className={`flex items-center gap-1 px-3 py-2 text-sm font-semibold rounded-lg ${
                    isActive(link)
                      ? 'text-[#6B21A8] bg-purple-50'
                      : 'text-slate-700 hover:text-[#6B21A8] hover:bg-purple-50'
                  }`}
                  style={{ transition: 'color 0.15s, background-color 0.15s' }}
                >
                  {link.label}
                  <ChevronDown
                    size={13}
                    style={{
                      transition: 'transform 0.2s',
                      transform: activeDropdown === link.label ? 'rotate(180deg)' : 'none',
                    }}
                  />
                </button>
              ) : (
                <Link
                  to={link.path}
                  className={`block px-3 py-2 text-sm font-semibold rounded-lg ${
                    isActive(link)
                      ? 'text-[#6B21A8] bg-purple-50'
                      : 'text-slate-700 hover:text-[#6B21A8] hover:bg-purple-50'
                  }`}
                  style={{ transition: 'color 0.15s, background-color 0.15s' }}
                >
                  {link.label}
                </Link>
              )}

              {link.dropdown && (
                <AnimatePresence>
                  {activeDropdown === link.label && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.15 }}
                      style={{
                        position: 'absolute', top: '100%', left: 0,
                        marginTop: 4, minWidth: 210,
                        backgroundColor: '#fff',
                        borderRadius: 12,
                        boxShadow: '0 10px 30px rgba(17,24,39,0.13)',
                        border: '1px solid #f1f5f9',
                        padding: '4px 0', zIndex: 100,
                      }}
                    >
                      {link.dropdown.map((item) => (
                        <Link
                          key={item.path}
                          to={item.path}
                          className="block px-4 py-2.5 text-sm text-slate-700 hover:bg-purple-50 hover:text-[#6B21A8]"
                          style={{ transition: 'color 0.12s, background-color 0.12s' }}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              )}
            </div>
          ))}
        </div>

        {/* Desktop CTA – Apply Now only */}
        <div className="hidden lg:flex items-center">
          <Link to="/courses/uk" data-testid="nav-apply-now-button">
            <Button
              style={{
                backgroundColor: '#DC2626', color: '#fff',
                borderRadius: 10, fontFamily: 'Montserrat,sans-serif',
                fontWeight: 600, fontSize: '0.85rem',
                padding: '8px 20px', height: 'auto',
                boxShadow: '0 2px 8px rgba(220,38,38,0.25)',
              }}
              className="hover:bg-[#B91C1C]"
            >
              Apply Now
            </Button>
          </Link>
        </div>

        {/* Mobile hamburger */}
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild>
            <Button
              variant="ghost" size="icon"
              className="lg:hidden"
              data-testid="nav-mobile-open-button"
            >
              <Menu size={22} className="text-slate-700" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[85vw] sm:w-96 p-0 flex flex-col">
            <div
              style={{ backgroundColor: '#6B21A8', padding: '16px 20px' }}
              className="flex items-center justify-between shrink-0"
            >
              <div className="flex items-center gap-2">
                <GraduationCap size={20} color="white" />
                <span style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 700, color: '#fff', fontSize: '0.95rem' }}>Universal Consultancy</span>
              </div>
              <SheetClose asChild>
                <Button variant="ghost" size="icon" className="text-white hover:bg-purple-700 h-8 w-8">
                  <X size={16} />
                </Button>
              </SheetClose>
            </div>

            <div className="flex-1 overflow-y-auto py-2">
              {NAV_LINKS.map((link) => (
                <div key={link.label}>
                  {link.dropdown ? (
                    <details className="group">
                      <summary className="flex items-center justify-between px-5 py-3.5 text-sm font-semibold text-slate-800 cursor-pointer hover:bg-purple-50 list-none select-none">
                        {link.label}
                        <ChevronDown size={13} className="group-open:rotate-180" style={{ transition: 'transform 0.2s' }} />
                      </summary>
                      <div style={{ backgroundColor: '#f8f9fa', paddingLeft: '12px' }}>
                        {link.dropdown.map((item) => (
                          <Link
                            key={item.path} to={item.path}
                            className="block px-5 py-3 text-sm text-slate-600 hover:text-[#6B21A8] hover:bg-purple-50"
                            onClick={() => setMobileOpen(false)}
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    </details>
                  ) : (
                    <Link
                      to={link.path}
                      className="block px-5 py-3.5 text-sm font-semibold text-slate-800 hover:bg-purple-50 hover:text-[#6B21A8]"
                      onClick={() => setMobileOpen(false)}
                    >
                      {link.label}
                    </Link>
                  )}
                </div>
              ))}
            </div>

            {/* Mobile CTA – Apply Now only */}
            <div className="border-t border-slate-100 p-4 shrink-0">
              <Link to="/courses/uk" className="block" onClick={() => setMobileOpen(false)}>
                <Button className="w-full bg-[#DC2626] hover:bg-[#B91C1C] text-white font-bold rounded-xl text-sm py-3">
                  Apply Now – It\'s FREE
                </Button>
              </Link>
            </div>
          </SheetContent>
        </Sheet>
      </nav>
    </header>
  );
};

export default Navbar;
