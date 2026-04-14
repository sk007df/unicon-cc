import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import {
  GraduationCap, Users, BookOpen, Clock, Globe,
  CheckCircle, ArrowRight, Star, ChevronLeft, ChevronRight,
  FileText, Banknote, Mic, PenTool, Briefcase, Plane, MapPin,
  ShieldCheck, BadgeCheck, PhoneCall,
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import AnimatedCounter from '../components/AnimatedCounter';
import axios from 'axios';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const HERO_SLIDES = [
  {
    bg: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1600&q=80',
    badge: '100% FREE Service',
    title: 'Start University without\nAny Qualifications',
    subtitle: 'Our expert team guides you from application to graduation. No A-levels? No problem. We help 2,500+ students begin their university journey.',
    cta1: { label: 'Apply Now – It\'s FREE', path: '/courses/uk' },
    cta2: { label: 'Explore Courses', path: '/courses/uk' },
  },
  {
    bg: 'https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=1600&q=80',
    badge: 'Student Finance Available',
    title: 'Up to \u00a324,000\nStudent Loans & Grants',
    subtitle: "Don't let finances hold you back. Access comprehensive student finance support covering tuition fees and living costs.",
    cta1: { label: 'Learn About Finance', path: '/services/student-finance' },
    cta2: { label: 'Contact Us', path: '/contact' },
  },
  {
    bg: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1600&q=80',
    badge: 'Flexible Study Options',
    title: 'Just 2 Days Class\nPer Week',
    subtitle: 'Study around your life with flexible schedules. Balance your education with work and family commitments easily.',
    cta1: { label: 'View Courses', path: '/courses/uk' },
    cta2: { label: 'Get in Touch', path: '/contact' },
  },
];

const STATS = [
  { value: 20, suffix: '+', label: 'Partner Universities', icon: GraduationCap, testId: 'stats-universities' },
  { value: 100, suffix: '+', label: 'Available Courses', icon: BookOpen, testId: 'stats-courses' },
  { value: 9, suffix: '+', label: 'Years Experience', icon: Clock, testId: 'stats-years' },
  { value: 2500, suffix: '+', label: 'Students Recruited', icon: Users, testId: 'stats-students' },
];

const WHY_CHOOSE = [
  { icon: CheckCircle, title: '100% FREE Service', desc: 'Our consultancy service is completely free for all students. No hidden fees, no charges — ever.' },
  { icon: GraduationCap, title: 'Guaranteed Unconditional Offer', desc: 'We secure unconditional university offers for qualifying students, removing all uncertainty.' },
  { icon: Users, title: 'Expert Team', desc: 'British graduates, admission advisers, counsellors, compliance officers and specialist lawyers.' },
  { icon: Globe, title: 'Multilingual Support', desc: 'Our consultants speak 6 languages to support students from diverse backgrounds worldwide.' },
  { icon: FileText, title: 'End-to-End Support', desc: 'From your first enquiry to graduation day, we support you every single step of the way.' },
  { icon: Plane, title: 'Highest Visa Success Rate', desc: 'Industry-leading visa success rates for international students applying to the UK.' },
];

const UK_DESTINATIONS = [
  { city: 'London', image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=600&q=80', universities: '12+', desc: 'The capital city offers world-class universities, endless career opportunities and a vibrant multicultural environment.' },
  { city: 'Manchester', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=600&q=80', universities: '6+', desc: 'A vibrant student city with top-rated universities, affordable living and a thriving job market.' },
  { city: 'Birmingham', image: 'https://images.unsplash.com/photo-1549918864-48ac978761a4?auto=format&fit=crop&w=600&q=80', universities: '5+', desc: "The UK's second city offers excellent academic institutions and a diverse, welcoming community." },
  { city: 'Leeds', image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=600&q=80', universities: '4+', desc: 'A thriving student hub with affordable living costs and impressive graduate employment rates.' },
];

const SERVICES_OVERVIEW = [
  { icon: FileText, title: 'Application Support', desc: 'Step-by-step guidance through the entire university application process.', path: '/services/application-support' },
  { icon: Banknote, title: 'Student Finance', desc: 'Access up to \u00a324,000 in student loans and grants with our expert guidance.', path: '/services/student-finance' },
  { icon: Mic, title: 'Interview Guidance', desc: 'Comprehensive preparation for credibility and academic interviews.', path: '/services/interview-guidance' },
  { icon: PenTool, title: 'Personal Statement', desc: 'Expert help crafting a compelling personal statement that stands out.', path: '/services/personal-statement' },
  { icon: Briefcase, title: 'Career Advice', desc: 'Choose courses aligned with your career goals and future prospects.', path: '/services/career-advice' },
  { icon: Plane, title: 'Visa Xpress', desc: 'Specialised visa support with the industry highest success rate.', path: '/services/visa-xpress' },
];

const Reveal = ({ children, delay = 0, direction = 'up' }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px 0px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: direction === 'up' ? 28 : direction === 'down' ? -28 : 0, x: direction === 'left' ? 28 : direction === 'right' ? -28 : 0 }}
      animate={inView ? { opacity: 1, y: 0, x: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
};

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [testimonials, setTestimonials] = useState([]);
  const [universities, setUniversities] = useState([]);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    const load = async () => {
      try {
        const [t, u] = await Promise.all([
          axios.get(`${API}/testimonials`),
          axios.get(`${API}/universities`),
        ]);
        setTestimonials(t.data.testimonials || []);
        setUniversities(u.data.universities || []);
      } catch (e) { console.error(e); }
    };
    load();
  }, []);

  // preload hero images
  useEffect(() => {
    HERO_SLIDES.forEach(s => { const img = new Image(); img.src = s.bg; });
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setCurrentSlide(p => (p + 1) % HERO_SLIDES.length), 5500);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (testimonials.length > 0) {
      const timer = setInterval(() => setCurrentTestimonial(p => (p + 1) % testimonials.length), 4500);
      return () => clearInterval(timer);
    }
  }, [testimonials]);

  return (
    <div>

      {/* ════════════════════════
          HERO SLIDER
      ════════════════════════ */}
      <section
        data-testid="home-hero-slider"
        style={{
          position: 'relative',
          /* full viewport minus navbar, clamped for very tall / very short screens */
          height: 'calc(100vh - 68px)',
          minHeight: 520,
          maxHeight: 860,
          overflow: 'hidden',
          /* slide the section upward so it fills behind the fixed navbar */
          marginTop: '-68px',
        }}
      >
        <AnimatePresence mode="wait">
          {HERO_SLIDES.map((slide, index) =>
            index === currentSlide ? (
              <motion.div
                key={index}
                data-testid={`home-hero-slide-${index + 1}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.55 }}
                style={{ position: 'absolute', inset: 0 }}
              >
                {/* ── Background IMAGE (img tag = reliable on all devices) ── */}
                <img
                  src={slide.bg}
                  alt=""
                  style={{
                    position: 'absolute', inset: 0,
                    width: '100%', height: '100%',
                    objectFit: 'cover',
                    objectPosition: 'center 30%',
                    /* push image behind overlay */
                    zIndex: 0,
                  }}
                />

                {/* ── Dark-purple overlay ── */}
                <div
                  style={{
                    position: 'absolute', inset: 0, zIndex: 1,
                    background:
                      'linear-gradient(135deg, rgba(46,16,101,0.93) 0%, rgba(107,33,168,0.78) 48%, rgba(30,27,75,0.55) 100%)',
                  }}
                />

                {/* ── Content ── */}
                <div
                  style={{
                    position: 'relative', zIndex: 2,
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    /* extra top padding = navbar height so text never hides under nav */
                    paddingTop: 68,
                  }}
                >
                  <div
                    className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full"
                    /* comfortable vertical breathing room */
                    style={{ paddingTop: '2rem', paddingBottom: '2.5rem' }}
                  >
                    {/* Badge */}
                    <div style={{ marginBottom: '0.85rem' }}>
                      <Badge
                        style={{
                          backgroundColor: 'rgba(255,255,255,0.18)',
                          color: '#fff',
                          border: '1px solid rgba(255,255,255,0.35)',
                          backdropFilter: 'blur(8px)',
                          fontSize: '0.7rem', fontWeight: 600,
                          padding: '4px 14px',
                          display: 'inline-block',
                        }}
                      >
                        {slide.badge}
                      </Badge>
                    </div>

                    {/* Headline */}
                    <h1
                      style={{
                        fontFamily: 'Montserrat,sans-serif',
                        fontWeight: 900,
                        fontSize: 'clamp(1.9rem, 5vw, 3.4rem)',
                        color: '#fff',
                        lineHeight: 1.13,
                        marginBottom: '1rem',
                        maxWidth: 680,
                        whiteSpace: 'pre-line',
                      }}
                    >
                      {slide.title}
                    </h1>

                    {/* Subtitle */}
                    <p
                      style={{
                        color: 'rgba(255,255,255,0.88)',
                        fontSize: 'clamp(0.875rem, 1.3vw, 1.05rem)',
                        lineHeight: 1.65,
                        maxWidth: 540,
                        marginBottom: '1.6rem',
                      }}
                    >
                      {slide.subtitle}
                    </p>

                    {/* CTA buttons */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.7rem', marginBottom: '1.6rem' }}>
                      <Link to={slide.cta1.path} data-testid="home-hero-apply-now-button">
                        <Button
                          style={{
                            backgroundColor: '#DC2626', color: '#fff',
                            fontFamily: 'Montserrat,sans-serif', fontWeight: 700,
                            padding: '12px 28px', height: 'auto',
                            borderRadius: 11, fontSize: '0.9rem',
                            boxShadow: '0 4px 18px rgba(220,38,38,0.42)',
                          }}
                          className="hover:bg-[#B91C1C]"
                        >
                          {slide.cta1.label}
                        </Button>
                      </Link>
                      <Link to={slide.cta2.path} data-testid="home-hero-explore-courses-button">
                        <Button
                          variant="outline"
                          style={{
                            border: '2px solid rgba(255,255,255,0.85)',
                            color: '#fff',
                            backgroundColor: 'rgba(255,255,255,0.12)',
                            fontFamily: 'Montserrat,sans-serif', fontWeight: 700,
                            padding: '12px 28px', height: 'auto',
                            borderRadius: 11, fontSize: '0.9rem',
                          }}
                          className="hover:bg-white/20"
                        >
                          {slide.cta2.label}
                        </Button>
                      </Link>
                    </div>

                    {/* Trust strip */}
                    <div
                      style={{
                        display: 'flex', flexWrap: 'wrap', gap: '1.25rem',
                        borderTop: '1px solid rgba(255,255,255,0.18)',
                        paddingTop: '1.2rem',
                      }}
                    >
                      {[
                        { icon: BadgeCheck, text: 'No qualifications needed' },
                        { icon: ShieldCheck, text: 'Guaranteed university offer' },
                        { icon: PhoneCall, text: '7-day expert support' },
                      ].map(({ icon: Icon, text }) => (
                        <div key={text} style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                          <Icon size={15} style={{ color: '#c4b5fd', flexShrink: 0 }} />
                          <span style={{ color: 'rgba(255,255,255,0.82)', fontSize: '0.8rem', fontWeight: 500 }}>{text}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : null
          )}
        </AnimatePresence>

        {/* Slide dots */}
        <div
          style={{
            position: 'absolute', bottom: 20, left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex', gap: 7, zIndex: 10,
          }}
        >
          {HERO_SLIDES.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentSlide(i)}
              style={{
                height: 8,
                width: i === currentSlide ? 26 : 8,
                borderRadius: 4,
                backgroundColor: i === currentSlide ? '#fff' : 'rgba(255,255,255,0.42)',
                border: 'none', cursor: 'pointer',
                transition: 'all 0.3s', padding: 0,
              }}
            />
          ))}
        </div>

        {/* Prev / Next arrows */}
        <button
          onClick={() => setCurrentSlide(p => (p - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
          style={{
            position: 'absolute', left: 14, top: '50%',
            transform: 'translateY(-50%)',
            width: 38, height: 38, borderRadius: '50%',
            backgroundColor: 'rgba(255,255,255,0.18)',
            backdropFilter: 'blur(6px)',
            border: '1px solid rgba(255,255,255,0.3)',
            cursor: 'pointer', display: 'flex',
            alignItems: 'center', justifyContent: 'center',
            color: '#fff', zIndex: 10,
          }}
          className="hover:bg-white/30"
        >
          <ChevronLeft size={18} />
        </button>
        <button
          onClick={() => setCurrentSlide(p => (p + 1) % HERO_SLIDES.length)}
          style={{
            position: 'absolute', right: 14, top: '50%',
            transform: 'translateY(-50%)',
            width: 38, height: 38, borderRadius: '50%',
            backgroundColor: 'rgba(255,255,255,0.18)',
            backdropFilter: 'blur(6px)',
            border: '1px solid rgba(255,255,255,0.3)',
            cursor: 'pointer', display: 'flex',
            alignItems: 'center', justifyContent: 'center',
            color: '#fff', zIndex: 10,
          }}
          className="hover:bg-white/30"
        >
          <ChevronRight size={18} />
        </button>
      </section>

      {/* ══ Stats Bar ══ */}
      <section data-testid="stats-counters" style={{ backgroundColor: '#6B21A8', padding: '2.25rem 0' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center text-white">
            {STATS.map((stat, i) => (
              <div key={i} className="flex flex-col items-center">
                <stat.icon size={20} style={{ marginBottom: 6, color: 'rgba(196,181,253,1)' }} />
                <div style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 900, fontSize: 'clamp(1.6rem, 4vw, 2.4rem)', lineHeight: 1 }}>
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </div>
                <div style={{ color: 'rgba(196,181,253,0.9)', fontSize: '0.78rem', marginTop: 4 }} data-testid={stat.testId}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ About Snippet ══ */}
      <section style={{ padding: '4.5rem 0', backgroundColor: '#fff' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <Reveal direction="right">
              <div style={{ position: 'relative' }}>
                <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=700&q=80" alt="Students consulting" style={{ borderRadius: 18, width: '100%', objectFit: 'cover', height: 400 }} />
                <div style={{ position: 'absolute', bottom: -16, right: -16, backgroundColor: '#6B21A8', color: '#fff', borderRadius: 14, padding: '12px 16px', boxShadow: '0 8px 24px rgba(107,33,168,0.3)' }}>
                  <div style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 800, fontSize: '1.5rem', lineHeight: 1 }}>2015</div>
                  <div style={{ fontSize: '0.68rem', color: 'rgba(196,181,253,0.9)', marginTop: 2 }}>Established in Manchester</div>
                </div>
              </div>
            </Reveal>
            <Reveal direction="left">
              <div>
                <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.18em', color: '#6B21A8', fontWeight: 600 }}>About Universal Consultancy</span>
                <h2 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 800, fontSize: 'clamp(1.5rem, 2.8vw, 2rem)', color: '#0f0e17', marginTop: 8, marginBottom: 14, lineHeight: 1.2 }}>Your Trusted UK Education Partner Since 2015</h2>
                <p style={{ color: '#4B5563', lineHeight: 1.7, marginBottom: 12, fontSize: '0.93rem' }}>
                  Universal Consultancy was founded with a single mission: to make higher education accessible to everyone. Since 2015, we have helped over 2,500 students from the UK and around the world begin their university journey.
                </p>
                <p style={{ color: '#4B5563', lineHeight: 1.7, marginBottom: 18, fontSize: '0.93rem' }}>
                  Our team of British graduates, admission advisers, counsellors, compliance officers, lawyers and marketing experts work tirelessly to guide you through every step — all completely free of charge.
                </p>
                <div className="grid grid-cols-2 gap-2.5 mb-5">
                  {['100% FREE service', 'Multilingual support (6 languages)', '20+ university partners', '7-day availability'].map(point => (
                    <div key={point} style={{ display: 'flex', alignItems: 'flex-start', gap: 7, fontSize: '0.83rem', color: '#374151' }}>
                      <CheckCircle size={14} style={{ color: '#6B21A8', marginTop: 2, flexShrink: 0 }} />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
                <Link to="/about">
                  <Button style={{ backgroundColor: '#6B21A8', color: '#fff', borderRadius: 10, fontFamily: 'Montserrat,sans-serif', fontWeight: 600, padding: '10px 22px', height: 'auto', fontSize: '0.88rem', display: 'inline-flex', alignItems: 'center', gap: 6 }} className="hover:bg-[#5B1C8F]">
                    Learn More About Us <ArrowRight size={14} />
                  </Button>
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ══ Why Choose Universal ══ */}
      <section data-testid="why-choose-universal-section" style={{ padding: '4.5rem 0', backgroundColor: '#F8FAFC' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div style={{ textAlign: 'center', maxWidth: 560, margin: '0 auto 2.5rem' }}>
              <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.18em', color: '#6B21A8', fontWeight: 600 }}>Why Choose Us</span>
              <h2 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 800, fontSize: 'clamp(1.5rem, 2.8vw, 2rem)', color: '#0f0e17', marginTop: 8, marginBottom: 10, lineHeight: 1.2 }}>Why 2,500+ Students Trust Universal Consultancy</h2>
              <p style={{ color: '#4B5563', fontSize: '0.92rem', lineHeight: 1.65 }}>We are the UK's leading free student consultancy, dedicated to making university accessible for everyone.</p>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {WHY_CHOOSE.map((item, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div className="card-hover" style={{ backgroundColor: '#fff', borderRadius: 14, padding: '1.35rem', border: '1px solid #E5E7EB', height: '100%' }}>
                  <div style={{ width: 44, height: 44, backgroundColor: '#f3e8ff', borderRadius: 11, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12 }}>
                    <item.icon size={20} style={{ color: '#6B21A8' }} />
                  </div>
                  <h3 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 700, color: '#0f0e17', fontSize: '0.95rem', marginBottom: 7 }}>{item.title}</h3>
                  <p style={{ color: '#4B5563', fontSize: '0.83rem', lineHeight: 1.65 }}>{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══ UK Destinations ══ */}
      <section data-testid="top-study-destinations-grid" style={{ padding: '4.5rem 0', backgroundColor: '#fff' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div style={{ textAlign: 'center', maxWidth: 540, margin: '0 auto 2.5rem' }}>
              <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.18em', color: '#6B21A8', fontWeight: 600 }}>Top Study Destinations</span>
              <h2 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 800, fontSize: 'clamp(1.5rem, 2.8vw, 2rem)', color: '#0f0e17', marginTop: 8, marginBottom: 10, lineHeight: 1.2 }}>Choose Your Study City</h2>
              <p style={{ color: '#4B5563', fontSize: '0.92rem', lineHeight: 1.65 }}>We have partners across London, Manchester, Birmingham and Leeds with courses for all backgrounds.</p>
            </div>
          </Reveal>
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {UK_DESTINATIONS.map((dest, i) => (
              <Reveal key={i} delay={i * 0.09}>
                <Link to="/destinations/united-kingdom" style={{ textDecoration: 'none', display: 'block' }}>
                  <div className="card-hover" style={{ position: 'relative', borderRadius: 14, overflow: 'hidden', height: 240, cursor: 'pointer' }}>
                    <img
                      src={dest.image}
                      alt={dest.city}
                      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(15,14,23,0.88) 0%, rgba(15,14,23,0.25) 55%, transparent 100%)' }} />
                    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '1rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 4 }}>
                        <MapPin size={11} style={{ color: '#a78bfa' }} />
                        <span style={{ color: 'rgba(255,255,255,0.72)', fontSize: '0.7rem' }}>{dest.universities} Universities</span>
                      </div>
                      <h3 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 700, color: '#fff', fontSize: '1.05rem', marginBottom: 3 }}>{dest.city}</h3>
                      <p className="line-clamp-2" style={{ color: 'rgba(255,255,255,0.68)', fontSize: '0.7rem', lineHeight: 1.45 }}>{dest.desc}</p>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '1.75rem' }}>
            <Link to="/destinations">
              <Button variant="outline" style={{ borderColor: '#6B21A8', color: '#6B21A8', borderRadius: 10, fontFamily: 'Montserrat,sans-serif', fontWeight: 600, padding: '9px 20px', height: 'auto', display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: '0.88rem' }} className="hover:bg-purple-50">
                View All Destinations <ArrowRight size={14} />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ══ Services Overview ══ */}
      <section data-testid="services-overview" style={{ padding: '4.5rem 0', backgroundColor: '#F8FAFC' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div style={{ textAlign: 'center', maxWidth: 540, margin: '0 auto 2.5rem' }}>
              <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.18em', color: '#6B21A8', fontWeight: 600 }}>Our Services</span>
              <h2 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 800, fontSize: 'clamp(1.5rem, 2.8vw, 2rem)', color: '#0f0e17', marginTop: 8, marginBottom: 10, lineHeight: 1.2 }}>Comprehensive Support at Every Step</h2>
              <p style={{ color: '#4B5563', fontSize: '0.92rem', lineHeight: 1.65 }}>From your first enquiry to graduation day, our team provides expert support at every stage.</p>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SERVICES_OVERVIEW.map((service, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <Link to={service.path} style={{ textDecoration: 'none', display: 'block', height: '100%' }}>
                  <div className="card-hover" style={{ backgroundColor: '#fff', borderRadius: 14, padding: '1.35rem', border: '1px solid #E5E7EB', height: '100%', cursor: 'pointer' }}>
                    <div style={{ width: 44, height: 44, backgroundColor: '#f3e8ff', borderRadius: 11, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12 }}>
                      <service.icon size={20} style={{ color: '#6B21A8' }} />
                    </div>
                    <h3 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 700, color: '#0f0e17', fontSize: '0.95rem', marginBottom: 7 }}>{service.title}</h3>
                    <p style={{ color: '#4B5563', fontSize: '0.83rem', lineHeight: 1.65, marginBottom: 10 }}>{service.desc}</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#6B21A8', fontSize: '0.78rem', fontWeight: 600 }}>
                      Learn more <ArrowRight size={12} />
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══ Featured Universities ══ */}
      <section data-testid="featured-universities" style={{ padding: '4.5rem 0', backgroundColor: '#fff' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: 12, marginBottom: '2rem' }}>
              <div>
                <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.18em', color: '#6B21A8', fontWeight: 600 }}>Our Partners</span>
                <h2 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 800, fontSize: 'clamp(1.4rem, 2.5vw, 1.9rem)', color: '#0f0e17', marginTop: 6, marginBottom: 5, lineHeight: 1.2 }}>20+ Partner Universities</h2>
                <p style={{ color: '#4B5563', fontSize: '0.88rem', lineHeight: 1.6, maxWidth: 460, margin: 0 }}>Leading UK universities across London, Manchester, Birmingham, Leeds and beyond.</p>
              </div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {['London', 'Manchester', 'Birmingham', 'Leeds'].map(city => (
                  <span key={city} style={{ backgroundColor: '#F3E8FF', color: '#6B21A8', fontSize: '0.7rem', fontWeight: 600, padding: '3px 10px', borderRadius: 20 }}>{city}</span>
                ))}
              </div>
            </div>
          </Reveal>

          {universities.length > 0 && (() => {
            const getInitials = (name) => {
              const clean = name.replace(/University of |University /gi, '').trim();
              const words = clean.split(' ');
              return words.length >= 2
                ? (words[0][0] + words[1][0]).toUpperCase()
                : clean.slice(0, 2).toUpperCase();
            };
            return (
              <Reveal delay={0.1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(230px, 1fr))', gap: '0.65rem' }}>
                  {universities.slice(0, 20).map((uni, i) => {
                    const initials = getInitials(uni.name);
                    return (
                      <div
                        key={i}
                        style={{
                          backgroundColor: '#fff', borderRadius: 10,
                          border: '1px solid #E5E7EB',
                          padding: '0.7rem 0.9rem',
                          display: 'flex', alignItems: 'center', gap: 10,
                          transition: 'border-color 0.2s, box-shadow 0.2s',
                        }}
                        onMouseEnter={e => {
                          e.currentTarget.style.borderColor = '#DDD6FE';
                          e.currentTarget.style.boxShadow = '0 4px 14px rgba(107,33,168,0.09)';
                        }}
                        onMouseLeave={e => {
                          e.currentTarget.style.borderColor = '#E5E7EB';
                          e.currentTarget.style.boxShadow = 'none';
                        }}
                      >
                        {/* Initials badge — single neutral purple */}
                        <div style={{
                          width: 36, height: 36, borderRadius: 8, flexShrink: 0,
                          backgroundColor: '#F3E8FF',
                          border: '1px solid #DDD6FE',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }}>
                          <span style={{ color: '#6B21A8', fontFamily: 'Montserrat,sans-serif', fontWeight: 800, fontSize: '0.68rem' }}>{initials}</span>
                        </div>
                        <div style={{ minWidth: 0 }}>
                          <p style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 600, color: '#1e1b4b', fontSize: '0.76rem', lineHeight: 1.35, marginBottom: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{uni.name}</p>
                          <span style={{ fontSize: '0.64rem', color: '#6B7280', fontWeight: 500 }}>
                            {uni.location.split('&')[0].split(',')[0].trim()}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </Reveal>
            );
          })()}
        </div>
      </section>

      {/* ══ Testimonials ══ */}
      {testimonials.length > 0 && (
        <section data-testid="testimonials-carousel" style={{ padding: '4.5rem 0', backgroundColor: '#6B21A8' }}>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div style={{ textAlign: 'center', maxWidth: 540, margin: '0 auto 2.5rem' }}>
                <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.18em', color: 'rgba(196,181,253,1)', fontWeight: 600 }}>Student Stories</span>
                <h2 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 800, fontSize: 'clamp(1.5rem, 2.8vw, 2rem)', color: '#fff', marginTop: 8, marginBottom: 10, lineHeight: 1.2 }}>What Our Students Say</h2>
                <p style={{ color: 'rgba(196,181,253,0.85)', fontSize: '0.92rem', lineHeight: 1.65 }}>Real stories from students whose lives were changed by Universal Consultancy.</p>
              </div>
            </Reveal>
            <div style={{ maxWidth: 680, margin: '0 auto', position: 'relative' }}>
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTestimonial}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  style={{ backgroundColor: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)', borderRadius: 18, padding: '2rem', textAlign: 'center', border: '1px solid rgba(255,255,255,0.15)' }}
                >
                  <img src={testimonials[currentTestimonial].avatar} alt={testimonials[currentTestimonial].name} style={{ width: 60, height: 60, borderRadius: '50%', margin: '0 auto 0.85rem', objectFit: 'cover', border: '3px solid rgba(255,255,255,0.3)' }} />
                  <div style={{ display: 'flex', justifyContent: 'center', gap: 3, marginBottom: 14 }}>
                    {Array.from({ length: testimonials[currentTestimonial].rating }).map((_, i) => (
                      <Star key={i} size={14} style={{ color: '#FBD44A', fill: '#FBD44A' }} />
                    ))}
                  </div>
                  <blockquote style={{ color: 'rgba(255,255,255,0.92)', fontSize: '0.95rem', fontStyle: 'italic', lineHeight: 1.7, marginBottom: '1.25rem' }}>
                    "{testimonials[currentTestimonial].text}"
                  </blockquote>
                  <div style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 700, color: '#fff', fontSize: '0.95rem' }}>{testimonials[currentTestimonial].name}</div>
                  <div style={{ color: 'rgba(196,181,253,0.9)', fontSize: '0.78rem', marginTop: 3 }}>{testimonials[currentTestimonial].course} · {testimonials[currentTestimonial].university}</div>
                  <div style={{ color: 'rgba(196,181,253,0.7)', fontSize: '0.72rem', marginTop: 2 }}>{testimonials[currentTestimonial].country}</div>
                </motion.div>
              </AnimatePresence>
              <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 7, marginTop: 18 }}>
                <button onClick={() => setCurrentTestimonial(p => (p - 1 + testimonials.length) % testimonials.length)} data-testid="testimonial-carousel-prev-button" style={{ width: 34, height: 34, borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.2)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}><ChevronLeft size={15} /></button>
                {testimonials.map((_, i) => (<button key={i} onClick={() => setCurrentTestimonial(i)} style={{ height: 7, width: i === currentTestimonial ? 22 : 7, borderRadius: 4, backgroundColor: i === currentTestimonial ? '#fff' : 'rgba(255,255,255,0.38)', border: 'none', cursor: 'pointer', transition: 'all 0.3s', padding: 0 }} />))}
                <button onClick={() => setCurrentTestimonial(p => (p + 1) % testimonials.length)} data-testid="testimonial-carousel-next-button" style={{ width: 34, height: 34, borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.2)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}><ChevronRight size={15} /></button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ══ Final CTA ══ */}
      <section style={{ padding: '4.5rem 0', backgroundColor: '#F8FAFC' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" style={{ textAlign: 'center' }}>
          <Reveal>
            <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.18em', color: '#6B21A8', fontWeight: 600 }}>Get Started Today</span>
            <h2 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 900, fontSize: 'clamp(1.7rem, 3.5vw, 2.6rem)', color: '#0f0e17', marginTop: 8, marginBottom: 10, lineHeight: 1.2, maxWidth: 560, margin: '8px auto 10px' }}>Ready to Start Your University Journey?</h2>
            <p style={{ color: '#4B5563', fontSize: '0.95rem', lineHeight: 1.7, maxWidth: 450, margin: '0 auto 1.75rem' }}>Join 2,500+ students who trusted Universal Consultancy. Our service is 100% FREE.</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 10 }}>
              <Link to="/courses/uk">
                <Button data-testid="home-cta-apply-button" style={{ backgroundColor: '#DC2626', color: '#fff', fontFamily: 'Montserrat,sans-serif', fontWeight: 700, padding: '13px 30px', height: 'auto', borderRadius: 11, fontSize: '0.95rem', boxShadow: '0 4px 14px rgba(220,38,38,0.28)' }} className="hover:bg-[#B91C1C]">Apply Now – It's FREE</Button>
              </Link>
              <Link to="/contact">
                <Button data-testid="home-cta-enquire-button" variant="outline" style={{ borderColor: '#6B21A8', color: '#6B21A8', fontFamily: 'Montserrat,sans-serif', fontWeight: 700, padding: '13px 30px', height: 'auto', borderRadius: 11, fontSize: '0.95rem' }} className="hover:bg-purple-50">Contact Us</Button>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
