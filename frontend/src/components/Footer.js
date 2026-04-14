import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Facebook, Instagram, MessageCircle, Mail, Phone, MapPin, Clock } from 'lucide-react';

const Footer = () => {
  return (
    <footer data-testid="site-footer" style={{ backgroundColor: '#0B0B12', color: '#fff' }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div style={{ width: 34, height: 34, backgroundColor: '#6B21A8', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <GraduationCap size={17} color="white" />
              </div>
              <span style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 700, color: '#fff', fontSize: '0.95rem' }}>Universal Consultancy</span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-4">
              Your Study, Your Future, Our Priority. Helping students start university since 2015 with a 100% FREE service.
            </p>
            <p className="text-slate-500 text-xs mb-4">Reg. No. 13428153 (England & Wales)</p>
            <div className="flex gap-2">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" style={{ width: 34, height: 34, backgroundColor: '#1a1a2e', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background-color 0.2s' }} onMouseEnter={e => e.currentTarget.style.backgroundColor='#6B21A8'} onMouseLeave={e => e.currentTarget.style.backgroundColor='#1a1a2e'}>
                <Facebook size={15} color="white" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style={{ width: 34, height: 34, backgroundColor: '#1a1a2e', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background-color 0.2s' }} onMouseEnter={e => e.currentTarget.style.backgroundColor='#6B21A8'} onMouseLeave={e => e.currentTarget.style.backgroundColor='#1a1a2e'}>
                <Instagram size={15} color="white" />
              </a>
              <a href="https://wa.me/447487249126" target="_blank" rel="noopener noreferrer" style={{ width: 34, height: 34, backgroundColor: '#1a1a2e', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background-color 0.2s' }} onMouseEnter={e => e.currentTarget.style.backgroundColor='#25D366'} onMouseLeave={e => e.currentTarget.style.backgroundColor='#1a1a2e'}>
                <MessageCircle size={15} color="white" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 600, color: '#fff', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1rem' }}>Our Services</h3>
            <ul className="space-y-2">
              {[
                { label: 'Application Support', path: '/services/application-support' },
                { label: 'Student Finance', path: '/services/student-finance' },
                { label: 'Interview Guidance', path: '/services/interview-guidance' },
                { label: 'Personal Statement', path: '/services/personal-statement' },
                { label: 'Career Advice', path: '/services/career-advice' },
                { label: 'Visa Xpress', path: '/services/visa-xpress' },
              ].map((item) => (
                <li key={item.path}>
                  <Link to={item.path} className="text-slate-400 hover:text-white text-sm" style={{ transition: 'color 0.15s' }}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 600, color: '#fff', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1rem' }}>Quick Links</h3>
            <ul className="space-y-2">
              {[
                { label: 'About Us', path: '/about' },
                { label: 'UK Student Courses', path: '/courses/uk' },
                { label: 'International Courses', path: '/courses/international' },
                { label: 'Study Destinations', path: '/destinations' },
                { label: 'Blog & Resources', path: '/blog' },
                { label: 'Contact Us', path: '/contact' },
              ].map((item) => (
                <li key={item.path}>
                  <Link to={item.path} className="text-slate-400 hover:text-white text-sm" style={{ transition: 'color 0.15s' }}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 600, color: '#fff', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1rem' }}>Manchester Head Office</h3>
            <div className="space-y-2.5">
              <div className="flex gap-2 text-sm text-slate-400">
                <MapPin size={13} className="text-purple-400 mt-0.5 shrink-0" />
                <span>552A Claremont Road, Rusholme, Manchester, M14 5XL</span>
              </div>
              <div className="flex gap-2 text-sm text-slate-400">
                <Phone size={13} className="text-purple-400 mt-0.5 shrink-0" />
                <a href="tel:+441618709608" className="hover:text-white" style={{ transition: 'color 0.15s' }}>+44 (0) 161 870 9608</a>
              </div>
              <div className="flex gap-2 text-sm text-slate-400">
                <Mail size={13} className="text-purple-400 mt-0.5 shrink-0" />
                <a href="mailto:info@universalconsultancy.co.uk" className="hover:text-white break-all" style={{ transition: 'color 0.15s' }}>info@universalconsultancy.co.uk</a>
              </div>
              <div className="flex gap-2 text-sm text-slate-400">
                <Clock size={13} className="text-purple-400 mt-0.5 shrink-0" />
                <span>7 Days a Week | 9am – 9pm</span>
              </div>
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid #1f2937', marginTop: '2.5rem', paddingTop: '1.5rem' }} className="flex flex-col sm:flex-row justify-between items-center gap-3">
          <div className="flex flex-wrap gap-4 justify-center sm:justify-start">
            {[
              { label: 'Privacy Policy', path: '/privacy' },
              { label: 'Terms & Conditions', path: '/terms' },
              { label: 'Data Protection', path: '/protection' },
            ].map(item => (
              <Link key={item.path} to={item.path} className="text-slate-500 hover:text-slate-300 text-xs" style={{ transition: 'color 0.15s' }}>{item.label}</Link>
            ))}
          </div>
          <p className="text-slate-500 text-xs text-center">© 2023 Universal Consultancy Global | Reg. No. 13428153 (England & Wales)</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
