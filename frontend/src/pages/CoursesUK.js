import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { Search, Filter, MapPin, Clock, BookOpen, ChevronDown, GraduationCap, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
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

const SUBJECTS = ['All', 'Business', 'Computing', 'Health', 'Finance', 'Hospitality', 'Law', 'Engineering', 'Media', 'Psychology', 'Social Sciences', 'Education', 'Sports'];
const CITIES = ['All', 'London', 'Manchester', 'Birmingham', 'Leeds'];

const SUBJECT_COLORS = {
  Business: '#3B82F6', Computing: '#10B981', Health: '#EF4444', Finance: '#F59E0B',
  Hospitality: '#8B5CF6', Law: '#6B21A8', Engineering: '#F97316', Media: '#EC4899',
  Psychology: '#14B8A6', 'Social Sciences': '#0EA5E9', Education: '#84CC16', Sports: '#F43F5E',
};

export default function CoursesUK() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [subject, setSubject] = useState('All');
  const [city, setCity] = useState('All');

  useEffect(() => {
    const fetchCourses = async () => {
      setLoading(true);
      try {
        const params = { type: 'uk' };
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
      <section style={{ background: 'linear-gradient(135deg, #6B21A8 0%, #4c1d95 100%)', padding: '4rem 0 5rem' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <Badge style={{ backgroundColor: 'rgba(255,255,255,0.2)', color: '#fff', border: '1px solid rgba(255,255,255,0.3)', fontSize: '0.7rem', padding: '4px 12px', marginBottom: 14, display: 'inline-block' }}>For UK Home Students</Badge>
          <h1 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 900, fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#fff', lineHeight: 1.15, marginBottom: 14 }}>Courses for UK Students</h1>
          <p style={{ color: 'rgba(196,181,253,0.9)', fontSize: '1.05rem', lineHeight: 1.7, maxWidth: 560, margin: '0 auto 20px' }}>Browse 100+ courses across London, Manchester, Birmingham and Leeds. Student loans available for all courses.</p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
            <div style={{ backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 10, padding: '8px 16px', color: '#fff', fontSize: '0.85rem', fontWeight: 600 }}>Student Loan Available</div>
            <div style={{ backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 10, padding: '8px 16px', color: '#fff', fontSize: '0.85rem', fontWeight: 600 }}>No Qualifications Needed</div>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section style={{ backgroundColor: '#fff', borderBottom: '1px solid #E5E7EB', padding: '1.5rem 0', position: 'sticky', top: 96, zIndex: 30 }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3 items-center">
            <div style={{ flex: '1 1 220px', position: 'relative' }}>
              <Search size={15} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF' }} />
              <input
                data-testid="courses-search-input"
                type="text"
                placeholder="Search courses..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                style={{ width: '100%', border: '1px solid #E5E7EB', borderRadius: 10, padding: '9px 12px 9px 36px', fontSize: '0.875rem', outline: 'none' }}
                onFocus={e => { e.target.style.borderColor = '#6B21A8'; e.target.style.boxShadow = '0 0 0 3px rgba(107,33,168,0.1)'; }}
                onBlur={e => { e.target.style.borderColor = '#E5E7EB'; e.target.style.boxShadow = 'none'; }}
              />
            </div>
            <div style={{ position: 'relative' }}>
              <select
                data-testid="courses-filter-subject-select"
                value={subject}
                onChange={e => setSubject(e.target.value)}
                style={{ border: '1px solid #E5E7EB', borderRadius: 10, padding: '9px 32px 9px 12px', fontSize: '0.875rem', color: '#374151', outline: 'none', appearance: 'none', backgroundColor: '#fff', cursor: 'pointer' }}
              >
                {SUBJECTS.map(s => <option key={s} value={s}>{s === 'All' ? 'All Subjects' : s}</option>)}
              </select>
              <ChevronDown size={13} style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', color: '#6B7280', pointerEvents: 'none' }} />
            </div>
            <div style={{ position: 'relative' }}>
              <select
                data-testid="courses-filter-city-select"
                value={city}
                onChange={e => setCity(e.target.value)}
                style={{ border: '1px solid #E5E7EB', borderRadius: 10, padding: '9px 32px 9px 12px', fontSize: '0.875rem', color: '#374151', outline: 'none', appearance: 'none', backgroundColor: '#fff', cursor: 'pointer' }}
              >
                {CITIES.map(c => <option key={c} value={c}>{c === 'All' ? 'All Cities' : c}</option>)}
              </select>
              <ChevronDown size={13} style={{ position: 'absolute', right: 10, top: '50%', transform: 'translateY(-50%)', color: '#6B7280', pointerEvents: 'none' }} />
            </div>
            {(subject !== 'All' || city !== 'All' || search) && (
              <button onClick={() => { setSubject('All'); setCity('All'); setSearch(''); }} style={{ color: '#DC2626', fontSize: '0.8rem', fontWeight: 600, border: 'none', background: 'none', cursor: 'pointer', padding: '8px 4px' }}>
                Clear filters
              </button>
            )}
            <span style={{ color: '#4B5563', fontSize: '0.8rem', marginLeft: 'auto' }}>{courses.length} course{courses.length !== 1 ? 's' : ''} found</span>
          </div>
        </div>
      </section>

      {/* Results */}
      <section style={{ padding: '3rem 0', backgroundColor: '#F8FAFC', minHeight: '50vh' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.25rem' }}>
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} style={{ backgroundColor: '#fff', borderRadius: 16, padding: '1.5rem', border: '1px solid #E5E7EB', height: 240, animation: 'pulse 1.5s infinite', opacity: 0.6 }} />
              ))}
            </div>
          ) : courses.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem 0' }}>
              <BookOpen size={48} style={{ color: '#D1D5DB', margin: '0 auto 16px' }} />
              <h3 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 700, color: '#6B7280', fontSize: '1.2rem', marginBottom: 8 }}>No courses found</h3>
              <p style={{ color: '#9CA3AF', fontSize: '0.9rem' }}>Try adjusting your search or filters</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.25rem' }}>
              {courses.map((course, i) => (
                <Reveal key={i} delay={Math.min(i * 0.05, 0.4)}>
                  <div className="card-hover" style={{ backgroundColor: '#fff', borderRadius: 16, border: '1px solid #E5E7EB', overflow: 'hidden', height: '100%', display: 'flex', flexDirection: 'column' }}>
                    <div style={{ backgroundColor: SUBJECT_COLORS[course.subject] || '#6B21A8', padding: '1rem 1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ color: '#fff', fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>{course.subject}</span>
                      <Badge style={{ backgroundColor: 'rgba(255,255,255,0.25)', color: '#fff', border: 'none', fontSize: '0.68rem', padding: '2px 8px' }}>{course.level}</Badge>
                    </div>
                    <div style={{ padding: '1.25rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                      <h3 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 700, color: '#0f0e17', fontSize: '1rem', marginBottom: 8 }}>{course.title}</h3>
                      <p style={{ color: '#4B5563', fontSize: '0.82rem', lineHeight: 1.6, marginBottom: 12, flex: 1 }}>{course.description}</p>
                      <div className="grid grid-cols-2 gap-2" style={{ marginBottom: 14 }}>
                        {[
                          { icon: MapPin, value: course.city },
                          { icon: Clock, value: course.duration },
                        ].map((item, j) => (
                          <div key={j} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: '0.78rem', color: '#4B5563' }}>
                            <item.icon size={12} style={{ color: '#6B21A8', flexShrink: 0 }} />
                            <span>{item.value}</span>
                          </div>
                        ))}
                      </div>
                      <div style={{ padding: '0.75rem', backgroundColor: '#F3E8FF', borderRadius: 10, marginBottom: 12 }}>
                        <p style={{ fontSize: '0.75rem', color: '#6B21A8', fontWeight: 600, marginBottom: 2 }}>Entry Requirements</p>
                        <p style={{ fontSize: '0.75rem', color: '#4B5563' }}>{course.entry}</p>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '0.78rem', color: '#16A34A', fontWeight: 600 }}>{course.fee}</span>
                        <Link to="/contact">
                          <Button style={{ backgroundColor: '#DC2626', color: '#fff', borderRadius: 8, padding: '6px 14px', height: 'auto', fontSize: '0.78rem', fontWeight: 600 }} className="hover:bg-[#B91C1C]">Apply Now</Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Banner */}
      <section style={{ backgroundColor: '#6B21A8', padding: '3.5rem 0' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 800, color: '#fff', fontSize: 'clamp(1.4rem, 3vw, 2rem)', marginBottom: 12 }}>Can't Find Your Course? We Can Help!</h2>
          <p style={{ color: 'rgba(196,181,253,0.9)', fontSize: '0.95rem', marginBottom: 20 }}>We have 100+ courses available. Contact us for a personalised recommendation.</p>
          <Link to="/contact">
            <Button style={{ backgroundColor: '#DC2626', color: '#fff', fontFamily: 'Montserrat,sans-serif', fontWeight: 700, padding: '12px 28px', height: 'auto', borderRadius: 12, fontSize: '0.95rem' }} className="hover:bg-[#B91C1C]">Get Free Advice</Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
