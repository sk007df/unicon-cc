import React, { useRef } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { FileText, Banknote, Mic, PenTool, Briefcase, Plane, CheckCircle, ArrowRight } from 'lucide-react';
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

const SERVICES_DATA = {
  'application-support': {
    icon: FileText, color: '#3B82F6',
    title: 'Application Support',
    subtitle: 'We guide you through every step of the university application process',
    overview: 'Applying to university in the UK can be a complex process, especially if you are unfamiliar with the UCAS system or have non-traditional qualifications. Our application support service provides expert guidance at every stage, from choosing the right course to confirming your place.',
    steps: [
      { title: 'Initial Consultation', desc: 'We assess your background, qualifications and goals to recommend the best course and university options for you.' },
      { title: 'Course & University Selection', desc: 'We help you choose from 100+ courses at our 20+ partner universities, matching your interests with career prospects.' },
      { title: 'UCAS Application', desc: 'We guide you through the UCAS application process, ensuring every section is completed accurately and compellingly.' },
      { title: 'Personal Statement', desc: 'Our advisers help craft a compelling personal statement that highlights your strengths and motivations.' },
      { title: 'Offer Management', desc: 'We help you navigate conditional and unconditional offers, negotiations, and confirming your chosen place.' },
      { title: 'Enrolment Support', desc: 'We prepare you for enrolment day and remain on hand to answer any questions throughout your first weeks.' },
    ],
    features: ['100% free for all students', 'Access to 20+ UK universities', 'Guaranteed unconditional offers where possible', 'Same-day applications available', 'No qualifications required for many courses'],
  },
  'student-finance': {
    icon: Banknote, color: '#16A34A',
    title: 'Student Finance Guidance',
    subtitle: 'Access up to £24,000 in student loans and grants',
    overview: 'Student finance can seem complicated, but our dedicated finance advisers make the process simple and straightforward. We ensure every eligible student accesses their full entitlement of loans and grants, covering tuition fees and living costs.',
    steps: [
      { title: 'Eligibility Assessment', desc: 'We check your eligibility for student finance, including tuition fee loans, maintenance loans, and any additional grants.' },
      { title: 'Application Submission', desc: 'We guide you through the Student Finance England (or equivalent) application step by step.' },
      { title: 'Document Support', desc: 'We help you gather and submit the required supporting documents to ensure a smooth application.' },
      { title: 'Confirmation & Receipt', desc: 'We monitor your application and help resolve any queries with the Student Loans Company.' },
      { title: 'Annual Renewal', desc: 'We remind you and assist with renewing your student finance application each academic year.' },
    ],
    features: ['Tuition fee loan: up to £9,250/year', 'Maintenance loan: up to £14,000+/year', 'Additional grants may be available', 'Repayment only after earning £27,295+/year', 'Balance written off after 30 years'],
  },
  'interview-guidance': {
    icon: Mic, color: '#7C3AED',
    title: 'Interview Guidance',
    subtitle: 'Prepare confidently for credibility and academic interviews',
    overview: 'Many students face interview requirements as part of their application or visa process. Our expert team provides comprehensive preparation for credibility interviews (required for international student visas), academic interviews, and English language test requirements.',
    steps: [
      { title: 'Interview Type Assessment', desc: 'We determine which types of interviews you may face: credibility, academic, or language tests.' },
      { title: 'Briefing & Preparation Materials', desc: 'We provide detailed briefing documents covering common questions, expected answers, and preparation strategies.' },
      { title: 'Mock Interviews', desc: 'We conduct realistic mock interviews to build your confidence and identify areas for improvement.' },
      { title: 'Feedback & Coaching', desc: 'Detailed feedback on your performance with targeted coaching to strengthen your responses.' },
      { title: 'Day-of Support', desc: 'Final briefing and encouragement before your interview to ensure you feel fully prepared.' },
    ],
    features: ['Specialist credibility interview prep', 'Mock interview sessions', 'IELTS/English guidance', 'Academic interview coaching', 'Industry-leading visa success rate'],
  },
  'personal-statement': {
    icon: PenTool, color: '#EC4899',
    title: 'Personal Statement Support',
    subtitle: 'Craft a compelling statement that secures your university place',
    overview: 'Your personal statement is one of the most important elements of your UCAS application. It is your opportunity to tell universities why you are the right candidate for their course. Our expert advisers work with you one-to-one to craft a compelling, authentic statement.',
    steps: [
      { title: 'Initial Brainstorming', desc: 'We help you identify your key strengths, experiences, and motivations through a structured conversation.' },
      { title: 'Structure Planning', desc: 'We create a detailed outline ensuring your statement flows logically and covers all essential elements.' },
      { title: 'Drafting', desc: 'You write your first draft with our guidance, focusing on authenticity and relevance to your chosen course.' },
      { title: 'Professional Review', desc: 'Our advisers provide detailed feedback on content, structure, tone, and UCAS compliance.' },
      { title: 'Final Polish', desc: 'We refine the final version to ensure it is compelling, professional, and within the 4,000-character limit.' },
    ],
    features: ['One-to-one advisory sessions', 'Multiple review rounds included', 'UCAS compliance guaranteed', 'Authentic, personalised approach', 'Suitable for all course types'],
  },
  'career-advice': {
    icon: Briefcase, color: '#F59E0B',
    title: 'Career Advice',
    subtitle: 'Choose the course that leads to the career you want',
    overview: 'Choosing the right course is one of the most important decisions you will make. Our career advisers use employment data, salary benchmarking, and industry knowledge to help you select a course that aligns with your passions and maximises your career prospects.',
    steps: [
      { title: 'Career Goals Assessment', desc: 'We explore your career interests, strengths, and long-term goals to identify suitable degree pathways.' },
      { title: 'Course Research', desc: 'We provide detailed information on employment rates, graduate salaries, and industry demand for your shortlisted courses.' },
      { title: 'University Matching', desc: 'We match you with universities that have strong industry connections and placement opportunities in your field.' },
      { title: 'Career Planning', desc: 'We help you understand the steps from graduation to your target career, including professional certifications needed.' },
    ],
    features: ['Personalised career pathway planning', 'Employment rate data by course', 'Graduate salary benchmarking', 'Industry demand analysis', 'Professional development guidance'],
  },
  'visa-xpress': {
    icon: Plane, color: '#DC2626',
    title: 'Visa Xpress',
    subtitle: 'UK\'s highest success rate for student visa applications',
    overview: "Universal Consultancy's Visa Xpress service provides end-to-end support for international students applying for a UK Student Visa. Our specialist visa team has an industry-leading success rate, achieved through meticulous document preparation and thorough credibility interview coaching.",
    steps: [
      { title: 'Document Assessment', desc: 'We conduct a thorough review of all your documents to identify any gaps or potential issues before applying.' },
      { title: 'Application Preparation', desc: 'We prepare your complete visa application, ensuring every section is accurate and well-evidenced.' },
      { title: 'Financial Evidence Guidance', desc: 'We advise on the exact financial requirements and help you present your evidence correctly.' },
      { title: 'Credibility Interview Prep', desc: 'Comprehensive coaching for the UKVI credibility interview, including mock interviews and detailed briefings.' },
      { title: 'Application Submission & Tracking', desc: 'We submit your application and monitor its progress, keeping you updated at every stage.' },
      { title: 'Post-Visa Support', desc: 'After receiving your visa, we help with travel planning, accommodation, and airport arrival support.' },
    ],
    features: ['Industry-leading visa success rate', 'Full document review included', 'Credibility interview coaching', 'Financial evidence guidance', 'Airport pickup service available'],
  },
};

export default function ServiceDetail() {
  const { id } = useParams();
  const service = SERVICES_DATA[id];

  if (!service) return <Navigate to="/services" replace />;

  const ServiceIcon = service.icon;

  return (
    <div>
      {/* Hero */}
      <section style={{ background: `linear-gradient(135deg, ${service.color}ee 0%, ${service.color}99 100%)`, padding: '4rem 0 5rem' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 20, flexWrap: 'wrap' }}>
            <div style={{ width: 64, height: 64, backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <ServiceIcon size={32} color="white" />
            </div>
            <div>
              <h1 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 900, fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#fff', lineHeight: 1.15, marginBottom: 12 }}>{service.title}</h1>
              <p style={{ color: 'rgba(255,255,255,0.9)', fontSize: '1.05rem', lineHeight: 1.65, maxWidth: 560 }}>{service.subtitle}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Overview + Features */}
      <section style={{ backgroundColor: '#fff', padding: '4rem 0' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div style={{ gridColumn: 'span 2' }}>
              <Reveal>
                <h2 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 800, fontSize: '1.4rem', color: '#0f0e17', marginBottom: 16 }}>Overview</h2>
                <p style={{ color: '#4B5563', lineHeight: 1.75, fontSize: '0.95rem', marginBottom: 32 }}>{service.overview}</p>
                <h2 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 800, fontSize: '1.4rem', color: '#0f0e17', marginBottom: 20 }}>How It Works</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {service.steps.map((step, i) => (
                    <Reveal key={i} delay={i * 0.08}>
                      <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                        <div style={{ width: 36, height: 36, borderRadius: '50%', backgroundColor: service.color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                          <span style={{ color: '#fff', fontWeight: 700, fontSize: '0.85rem', fontFamily: 'Montserrat,sans-serif' }}>{i + 1}</span>
                        </div>
                        <div>
                          <h3 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 700, color: '#0f0e17', fontSize: '0.95rem', marginBottom: 4 }}>{step.title}</h3>
                          <p style={{ color: '#4B5563', fontSize: '0.875rem', lineHeight: 1.65 }}>{step.desc}</p>
                        </div>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </Reveal>
            </div>
            <div>
              <Reveal delay={0.15}>
                <div style={{ backgroundColor: '#F8FAFC', borderRadius: 16, padding: '1.5rem', border: '1px solid #E5E7EB', position: 'sticky', top: 120 }}>
                  <h3 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 700, fontSize: '1rem', color: '#0f0e17', marginBottom: 14 }}>Key Features</h3>
                  <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 20px' }}>
                    {service.features.map((f, i) => (
                      <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: '0.875rem', color: '#374151', marginBottom: 10 }}>
                        <CheckCircle size={15} style={{ color: service.color, marginTop: 2, flexShrink: 0 }} />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <Link to="/contact">
                    <Button style={{ backgroundColor: service.color, color: '#fff', borderRadius: 10, fontFamily: 'Montserrat,sans-serif', fontWeight: 700, padding: '12px 20px', height: 'auto', fontSize: '0.9rem', width: '100%' }}>Get This Service Free</Button>
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ backgroundColor: '#6B21A8', padding: '4rem 0' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 800, color: '#fff', fontSize: 'clamp(1.4rem, 3vw, 2rem)', marginBottom: 12 }}>Ready to Get Started?</h2>
          <p style={{ color: 'rgba(196,181,253,0.9)', marginBottom: 20 }}>Our {service.title} service is completely free. Contact us today.</p>
          <Link to="/contact">
            <Button style={{ backgroundColor: '#DC2626', color: '#fff', fontFamily: 'Montserrat,sans-serif', fontWeight: 700, padding: '12px 28px', height: 'auto', borderRadius: 12 }} className="hover:bg-[#B91C1C]">Enquire Now – It\'s Free</Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
