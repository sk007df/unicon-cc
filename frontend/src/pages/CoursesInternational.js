import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { Search, MapPin, Clock, Globe, ChevronDown, GraduationCap, CheckCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import axios from 'axios';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const Reveal = ({ children, delay = 0 }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px 0px' });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 22 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
};

const SUBJECTS = ['All', 'Business', 'Computing', 'Health', 'Finance', 'Engineering', 'Law'];
const CITIES = ['All', 'London', 'Manchester', 'Birmingham'];

const REQUIREMENTS = [
  { title: 'Academic Qualifications', desc: 'Typically a bachelor degree or equivalent international qualification. Some courses accept significant relevant work experience.' },
  { title: 'English Language', desc: 'IELTS Academic: typically 6.0–7.0 overall depending on the course. TOEFL, PTE Academic and OET are also accepted.' },
  { title: 'Financial Requirements', desc: 'Evidence of sufficient funds to cover tuition fees and living costs (minimum £1,334/month in London).' },
  { title: 'Credibility Interview', desc: 'UKVI may conduct a credibility interview. Our Visa Xpress team prepares you thoroughly for this.' },
  { title: 'Health Surcharge', desc: 'International students pay the Immigration Health Surcharge (£776/year for 2024) to access NHS services.' },
];

const FAQS = [
  { q: 'Can I work while studying in the UK?', a: 'Yes, international students on a Student visa can typically work up to 20 hours per week during term time and full-time during holidays.' },
  { q: 'What is the Post-Study Work Visa?', a: 'The Graduate Route visa allows international students who have completed a UK degree to stay and work (or look for work) for 2 years (3 years for PhD graduates).' },
  { q: 'Do I need IELTS to study in the UK?', a: 'Most universities require English language proficiency tests. However, some universities accept alternative evidence of English proficiency for applicants from certain countries.' },
  { q: 'How long does the student visa process take?', a: 'From outside the UK, student visa decisions typically take 3 weeks. We recommend applying as early as possible to avoid delays.' },
  { q: 'Can Universal Consultancy guarantee my visa?', a: 'While no service can legally guarantee a visa decision, our Visa Xpress team has an industry-leading success rate by ensuring your application is thorough and well-prepared.' },
];

export default function CoursesInternational() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [subject, setSubject] = useState('All');
  const [city, setCity] = useState('All');

  useEffect(() => {
    const fetchCourses = async () => {
      setLoading(true);
      try {
        const params = { type: 'international' };
        if (subject !== 'All') params.subject = subject;
        if (city !== 'All') params.city = city;
        if (search) params.search = search;
        const { data } = await axios.get(`${API}/courses`, { params });
        setCourses(data.courses || []);
      } catch (e) { setCourses([]); }
      setLoading(false);
    };
    const timer = setTimeout(fetchCourses, 300);
    return () => clearTimeout(timer);
  }, [subject, city, search]);

  return (
    <div>
      {/* Hero */}
      <section style={{ background: 'linear-gradient(135deg, #1e1b4b 0%, #4c1d95 100%)', padding: '4rem 0 5rem' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <Badge style={{ backgroundColor: 'rgba(255,255,255,0.15)', color: '#fff', border: '1px solid rgba(255,255,255,0.25)', fontSize: '0.7rem', padding: '4px 12px', marginBottom: 14, display: 'inline-block' }}>For International Students</Badge>
          <h1 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 900, fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#fff', lineHeight: 1.15, marginBottom: 14 }}>Courses for International Students</h1>
          <p style={{ color: 'rgba(196,181,253,0.9)', fontSize: '1.05rem', lineHeight: 1.7, maxWidth: 560, margin: '0 auto 24px' }}>Study at top UK universities. We handle your entire application, visa, and settlement process.</p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            {['Visa Support', 'Accommodation Help', 'Airport Pickup', 'English Language Support'].map(tag => (
              <div key={tag} style={{ backgroundColor: 'rgba(255,255,255,0.12)', borderRadius: 20, padding: '5px 14px', color: 'rgba(255,255,255,0.85)', fontSize: '0.78rem', fontWeight: 500 }}>{tag}</div>
            ))}
          </div>
        </div>
      </section>

      {/* Requirements */}
      <section style={{ backgroundColor: '#fff', padding: '4rem 0' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div style={{ textAlign: 'center', maxWidth: 560, margin: '0 auto 2.5rem' }}>
              <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.18em', color: '#6B21A8', fontWeight: 600 }}>Entry Requirements</span>
              <h2 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 800, fontSize: 'clamp(1.4rem, 2.5vw, 2rem)', color: '#0f0e17', marginTop: 8, lineHeight: 1.2 }}>What You'll Need to Apply</h2>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {REQUIREMENTS.map((req, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div style={{ backgroundColor: '#F8FAFC', borderRadius: 14, padding: '1.25rem', border: '1px solid #E5E7EB' }}>
                  <CheckCircle size={18} style={{ color: '#6B21A8', marginBottom: 10 }} />
                  <h3 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 700, color: '#0f0e17', fontSize: '0.95rem', marginBottom: 6 }}>{req.title}</h3>
                  <p style={{ color: '#4B5563', fontSize: '0.82rem', lineHeight: 1.65 }}>{req.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Filters + Courses */}
      <section style={{ backgroundColor: '#F8FAFC', padding: '3rem 0' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '2rem', alignItems: 'center' }}>
            <div style={{ flex: '1 1 220px', position: 'relative' }}>
              <Search size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF' }} />
              <input type="text" placeholder="Search courses..." value={search} onChange={e => setSearch(e.target.value)} style={{ width: '100%', border: '1px solid #E5E7EB', borderRadius: 10, padding: '9px 12px 9px 36px', fontSize: '0.875rem', outline: 'none', backgroundColor: '#fff' }} onFocus={e => { e.target.style.borderColor = '#6B21A8'; }} onBlur={e => { e.target.style.borderColor = '#E5E7EB'; }} />
            </div>
            <div style={{ position: 'relative' }}>
              <select value={subject} onChange={e => setSubject(e.target.value)} style={{ border: '1px solid #E5E7EB', borderRadius: 10, padding: '9px 32px 9px 12px', fontSize: '0.875rem', outline: 'none', appearance: 'none', backgroundColor: '#fff' }}>
                {SUBJECTS.map(s => <option key={s} value={s}>{s === 'All' ? 'All Subjects' : s}</option>)}
              </select>
              <ChevronDown size={13} style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', color: '#6B7280', pointerEvents: 'none' }} />
            </div>
            <div style={{ position: 'relative' }}>
              <select value={city} onChange={e => setCity(e.target.value)} style={{ border: '1px solid #E5E7EB', borderRadius: 10, padding: '9px 32px 9px 12px', fontSize: '0.875rem', outline: 'none', appearance: 'none', backgroundColor: '#fff' }}>
                {CITIES.map(c => <option key={c} value={c}>{c === 'All' ? 'All Cities' : c}</option>)}
              </select>
              <ChevronDown size={13} style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', color: '#6B7280', pointerEvents: 'none' }} />
            </div>
            <span style={{ color: '#4B5563', fontSize: '0.8rem', marginLeft: 'auto' }}>{courses.length} course{courses.length !== 1 ? 's' : ''} found</span>
          </div>

          {loading ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.25rem' }}>
              {Array.from({ length: 6 }).map((_, i) => (<div key={i} style={{ backgroundColor: '#fff', borderRadius: 16, height: 200, border: '1px solid #E5E7EB' }} />))}
            </div>
          ) : courses.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '3rem 0' }}><GraduationCap size={44} style={{ color: '#D1D5DB', margin: '0 auto 12px' }} /><p style={{ color: '#9CA3AF' }}>No courses found. Try adjusting filters.</p></div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.25rem' }}>
              {courses.map((course, i) => (
                <Reveal key={i} delay={Math.min(i * 0.05, 0.4)}>
                  <div className="card-hover" style={{ backgroundColor: '#fff', borderRadius: 16, border: '1px solid #E5E7EB', overflow: 'hidden', height: '100%', display: 'flex', flexDirection: 'column' }}>
                    <div style={{ backgroundColor: '#1e1b4b', padding: '1rem 1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ color: '#a78bfa', fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>{course.subject}</span>
                      <Badge style={{ backgroundColor: 'rgba(167,139,250,0.2)', color: '#a78bfa', border: 'none', fontSize: '0.68rem', padding: '2px 8px' }}>{course.level}</Badge>
                    </div>
                    <div style={{ padding: '1.25rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                      <h3 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 700, color: '#0f0e17', fontSize: '1rem', marginBottom: 8 }}>{course.title}</h3>
                      <p style={{ color: '#4B5563', fontSize: '0.82rem', lineHeight: 1.6, marginBottom: 12, flex: 1 }}>{course.description}</p>
                      <div style={{ display: 'flex', gap: 12, marginBottom: 12 }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: '0.78rem', color: '#4B5563' }}><MapPin size={12} style={{ color: '#6B21A8' }} />{course.city}</span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: '0.78rem', color: '#4B5563' }}><Clock size={12} style={{ color: '#6B21A8' }} />{course.duration}</span>
                      </div>
                      <div style={{ padding: '0.75rem', backgroundColor: '#F3E8FF', borderRadius: 10, marginBottom: 12 }}>
                        <p style={{ fontSize: '0.73rem', color: '#6B21A8', fontWeight: 600, marginBottom: 2 }}>Entry Requirements</p>
                        <p style={{ fontSize: '0.73rem', color: '#4B5563' }}>{course.entry}</p>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '0.78rem', color: '#374151', fontWeight: 600 }}>{course.fee}</span>
                        <Link to="/contact"><Button style={{ backgroundColor: '#6B21A8', color: '#fff', borderRadius: 8, padding: '6px 14px', height: 'auto', fontSize: '0.78rem', fontWeight: 600 }} className="hover:bg-[#5B1C8F]">Enquire Now</Button></Link>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* FAQs */}
      <section style={{ backgroundColor: '#fff', padding: '4rem 0' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div style={{ textAlign: 'center', maxWidth: 560, margin: '0 auto 2.5rem' }}>
              <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.18em', color: '#6B21A8', fontWeight: 600 }}>FAQ</span>
              <h2 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 800, fontSize: 'clamp(1.4rem, 2.5vw, 2rem)', color: '#0f0e17', marginTop: 8, lineHeight: 1.2 }}>Frequently Asked Questions</h2>
            </div>
          </Reveal>
          <div style={{ maxWidth: 720, margin: '0 auto' }}>
            <Accordion type="single" collapsible>
              {FAQS.map((faq, i) => (
                <AccordionItem key={i} value={`faq-${i}`}>
                  <AccordionTrigger style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 600, fontSize: '0.95rem', color: '#0f0e17' }}>{faq.q}</AccordionTrigger>
                  <AccordionContent style={{ color: '#4B5563', fontSize: '0.9rem', lineHeight: 1.7 }}>{faq.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>
    </div>
  );
}
