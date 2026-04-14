import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { FileText, Banknote, Mic, PenTool, Briefcase, Plane, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';

const Reveal = ({ children, delay = 0 }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px 0px' });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
};

const SERVICES = [
  {
    id: 'application-support',
    icon: FileText,
    title: 'Application Support',
    tagline: 'Expert guidance at every step',
    desc: 'We guide you through every step of the university application process, from choosing the right course to submitting a compelling UCAS application.',
    highlights: ['Course selection and university matching', 'UCAS application assistance', 'Personal statement support', 'Offer negotiation and confirmation', 'Enrolment day preparation'],
    color: '#3B82F6',
  },
  {
    id: 'student-finance',
    icon: Banknote,
    title: 'Student Finance',
    tagline: 'Access up to £24,000 in loans & grants',
    desc: 'We help UK home students access every penny of student finance they are entitled to, covering tuition fees and living costs.',
    highlights: ['Tuition fee loan applications (up to £9,250)', 'Maintenance loan guidance (up to £14,000+)', 'Grants and bursaries advice', 'Eligibility assessment', 'Annual renewal support'],
    color: '#16A34A',
  },
  {
    id: 'interview-guidance',
    icon: Mic,
    title: 'Interview Guidance',
    tagline: 'Prepare for success',
    desc: 'Our expert team prepares you for credibility interviews, academic interviews and English language test requirements.',
    highlights: ['Credibility interview preparation (international students)', 'Mock interview practice sessions', 'Academic interview coaching', 'IELTS/English test guidance', 'Interview do\'s and don\'ts'],
    color: '#7C3AED',
  },
  {
    id: 'personal-statement',
    icon: PenTool,
    title: 'Personal Statement',
    tagline: 'Make your application stand out',
    desc: 'Our advisers work with you to craft a compelling, authentic personal statement that showcases your strengths and secures your place.',
    highlights: ['One-to-one personal statement sessions', 'Structure and content guidance', 'Multiple rounds of professional review', 'Tailored to your chosen course', 'UCAS compliance checking'],
    color: '#EC4899',
  },
  {
    id: 'career-advice',
    icon: Briefcase,
    title: 'Career Advice',
    tagline: 'Choose courses that lead to careers',
    desc: 'We help you choose courses that align with your career goals and maximise your employment prospects after graduation.',
    highlights: ['Career pathway assessment', 'Employment rate data by course', 'Graduate salary benchmarking', 'Industry demand analysis', 'Professional development planning'],
    color: '#F59E0B',
  },
  {
    id: 'visa-xpress',
    icon: Plane,
    title: 'Visa Xpress',
    tagline: 'Industry-leading visa success rate',
    desc: 'Our specialist Visa Xpress service handles your entire UK Student Visa application, from document preparation to interview coaching.',
    highlights: ['Full visa application preparation', 'Document checklist and review', 'Credibility interview coaching', 'CAS letter guidance', 'Post-visa settlement support'],
    color: '#DC2626',
  },
];

export default function Services() {
  return (
    <div>
      {/* Hero */}
      <section style={{ background: 'linear-gradient(135deg, #6B21A8 0%, #4c1d95 100%)', padding: '4rem 0 5rem' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.18em', color: 'rgba(196,181,253,1)', fontWeight: 600, display: 'block', marginBottom: 12 }}>What We Offer</span>
          <h1 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 900, fontSize: 'clamp(2rem, 5vw, 3.2rem)', color: '#fff', lineHeight: 1.15, marginBottom: 14 }}>Our Services</h1>
          <p style={{ color: 'rgba(196,181,253,0.9)', fontSize: '1.05rem', lineHeight: 1.7, maxWidth: 560, margin: '0 auto' }}>Comprehensive, free support at every stage of your university journey — from first enquiry to graduation day.</p>
        </div>
      </section>

      {/* Services Grid */}
      <section style={{ padding: '5rem 0', backgroundColor: '#F8FAFC' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '1.5rem' }}>
            {SERVICES.map((service, i) => (
              <Reveal key={service.id} delay={i * 0.08}>
                <Link to={`/services/${service.id}`} style={{ textDecoration: 'none', display: 'block', height: '100%' }}>
                  <div className="card-hover" style={{ backgroundColor: '#fff', borderRadius: 20, overflow: 'hidden', border: '1px solid #E5E7EB', height: '100%', display: 'flex', flexDirection: 'column', cursor: 'pointer' }}>
                    <div style={{ backgroundColor: service.color, padding: '1.5rem' }}>
                      <service.icon size={32} color="white" style={{ marginBottom: 12 }} />
                      <h3 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 800, color: '#fff', fontSize: '1.2rem', marginBottom: 4 }}>{service.title}</h3>
                      <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: '0.82rem' }}>{service.tagline}</p>
                    </div>
                    <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                      <p style={{ color: '#4B5563', fontSize: '0.88rem', lineHeight: 1.65, marginBottom: 16, flex: 1 }}>{service.desc}</p>
                      <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 16px' }}>
                        {service.highlights.slice(0, 3).map((h, j) => (
                          <li key={j} style={{ display: 'flex', alignItems: 'flex-start', gap: 7, fontSize: '0.8rem', color: '#374151', marginBottom: 5 }}>
                            <span style={{ color: service.color, fontWeight: 700, marginTop: 1 }}>✓</span>
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: service.color, fontSize: '0.8rem', fontWeight: 700 }}>
                        Learn more <ArrowRight size={13} />
                      </div>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ backgroundColor: '#6B21A8', padding: '4rem 0' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 800, color: '#fff', fontSize: 'clamp(1.4rem, 3vw, 2rem)', marginBottom: 12 }}>All Services Are 100% FREE</h2>
          <p style={{ color: 'rgba(196,181,253,0.9)', fontSize: '0.95rem', marginBottom: 20, maxWidth: 440, margin: '0 auto 20px' }}>We never charge students for our consultancy services. Get started today.</p>
          <Link to="/contact">
            <Button style={{ backgroundColor: '#DC2626', color: '#fff', fontFamily: 'Montserrat,sans-serif', fontWeight: 700, padding: '12px 28px', height: 'auto', borderRadius: 12, fontSize: '0.95rem' }} className="hover:bg-[#B91C1C]">Enquire Now – It\'s Free</Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
