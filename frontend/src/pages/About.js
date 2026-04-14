import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import {
  GraduationCap, Target, Eye, Users, Globe, Award,
  CheckCircle, ArrowRight, Briefcase, Scale, Languages,
  TrendingUp, Building2, Plane,
} from 'lucide-react';
import { Button } from '../components/ui/button';
import AnimatedCounter from '../components/AnimatedCounter';

/* ── reusable reveal ── */
const Reveal = ({ children, delay = 0, x = 0, y = 26 }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-70px 0px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y, x }}
      animate={inView ? { opacity: 1, y: 0, x: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
};

/* ── data ── */
const TIMELINE = [
  { year: '2015', title: 'Universal Consultancy Founded', desc: 'Established in Manchester with a mission to make higher education accessible to all, regardless of qualifications or background.', icon: Building2 },
  { year: '2016', title: 'First 100 Students Enrolled', desc: 'Successfully helped our first 100 students gain university places, laying the foundation for a trusted reputation.', icon: GraduationCap },
  { year: '2018', title: 'Expanded to London & Birmingham', desc: 'Opened new offices and expanded our university partnerships to include institutions across the UK.', icon: TrendingUp },
  { year: '2020', title: 'Launched Visa Xpress Service', desc: 'Introduced our specialist visa service to support the growing number of international students seeking UK education.', icon: Plane },
  { year: '2021', title: 'Bangladesh & India Offices', desc: 'Opened international offices in Chittagong, Bangladesh and Aligarh, India to serve our global student community.', icon: Globe },
  { year: '2024', title: '2,500+ Students & Growing', desc: 'Today we have helped over 2,500 students begin their university journey with partners at 20+ UK universities.', icon: Award },
];

const TEAM = [
  { icon: GraduationCap, name: 'British Graduates', role: 'Academic Advisers', desc: 'UK-educated graduates with first-hand knowledge of the British university system.' },
  { icon: Users, name: 'Admission Advisers', role: 'University Admissions', desc: 'Specialist advisers with direct relationships with admissions teams at 20+ UK universities.' },
  { icon: Briefcase, name: 'Student Finance Experts', role: 'Finance Guidance', desc: 'Dedicated advisers who ensure every eligible student accesses their full finance entitlement.' },
  { icon: CheckCircle, name: 'Compliance Officers', role: 'Regulatory Compliance', desc: 'Ensuring all applications meet UKVI and university regulatory requirements.' },
  { icon: Scale, name: 'Immigration Lawyers', role: 'Visa & Immigration', desc: 'Qualified lawyers specialising in UK student visa applications with an industry-leading success rate.' },
  { icon: Languages, name: 'Multilingual Consultants', role: '6 Languages Supported', desc: 'Consultants speaking English, Bengali, Urdu, Hindi, Arabic and more.' },
];

/* ─────────────────────────────────
   Timeline item – individual scroll reveal per card
───────────────────────────────── */
const TimelineCard = ({ item }) => (
  <div style={{
    backgroundColor: '#fff',
    borderRadius: 14,
    border: '1px solid #E5E7EB',
    padding: '1.1rem 1.3rem',
    boxShadow: '0 2px 10px rgba(107,33,168,0.06)',
  }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
      <div style={{ width: 28, height: 28, borderRadius: 7, backgroundColor: '#F3E8FF', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
        <item.icon size={14} style={{ color: '#6B21A8' }} />
      </div>
      <span style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 800, color: '#6B21A8', fontSize: '0.78rem', letterSpacing: '0.04em' }}>{item.year}</span>
    </div>
    <h3 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 700, color: '#0f0e17', fontSize: '0.92rem', marginBottom: 5, lineHeight: 1.3 }}>{item.title}</h3>
    <p style={{ color: '#4B5563', fontSize: '0.8rem', lineHeight: 1.65, margin: 0 }}>{item.desc}</p>
  </div>
);

const TimelineItem = ({ item, index, isLast }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-70px 0px' });
  const isLeft = index % 2 === 0;

  return (
    <div ref={ref} style={{ position: 'relative', marginBottom: 0 }}>

      {/* ─── DESKTOP: alternating grid ─── */}
      <div
        className="hidden sm:grid"
        style={{ gridTemplateColumns: '1fr 60px 1fr', gap: '0 0', alignItems: 'flex-start', marginBottom: '2rem' }}
      >
        {/* Left slot */}
        <div style={{ paddingRight: 20, paddingTop: 6 }}>
          {isLeft && (
            <motion.div
              initial={{ opacity: 0, x: -52 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <TimelineCard item={item} />
            </motion.div>
          )}
        </div>

        {/* Centre: dot + connecting line */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={inView ? { scale: 1, opacity: 1 } : {}}
            transition={{ duration: 0.38, delay: 0.12 }}
            style={{
              width: 46, height: 46, borderRadius: '50%', flexShrink: 0,
              background: 'linear-gradient(135deg, #6B21A8 0%, #7C3AED 100%)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 0 0 6px #EDE9FE',
              zIndex: 1,
            }}
          >
            <span style={{ color: '#fff', fontFamily: 'Montserrat,sans-serif', fontWeight: 800, fontSize: '0.65rem' }}>
              {item.year.slice(2)}
            </span>
          </motion.div>
          {!isLast && (
            <motion.div
              initial={{ scaleY: 0 }}
              animate={inView ? { scaleY: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.35, ease: 'linear' }}
              style={{
                width: 2, flex: 1, minHeight: 40,
                background: 'linear-gradient(to bottom, #7C3AED, #DDD6FE)',
                transformOrigin: 'top center',
              }}
            />
          )}
        </div>

        {/* Right slot */}
        <div style={{ paddingLeft: 20, paddingTop: 6 }}>
          {!isLeft && (
            <motion.div
              initial={{ opacity: 0, x: 52 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <TimelineCard item={item} />
            </motion.div>
          )}
        </div>
      </div>

      {/* ─── MOBILE: left dot + right content ─── */}
      <div className="sm:hidden flex gap-3 w-full mb-5">
        {/* Left: dot + line */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={inView ? { scale: 1, opacity: 1 } : {}}
            transition={{ duration: 0.35, delay: 0.08 }}
            style={{
              width: 36, height: 36, borderRadius: '50%',
              background: 'linear-gradient(135deg, #6B21A8, #7C3AED)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 0 0 4px #EDE9FE', flexShrink: 0,
            }}
          >
            <span style={{ color: '#fff', fontFamily: 'Montserrat,sans-serif', fontWeight: 800, fontSize: '0.6rem' }}>
              {item.year.slice(2)}
            </span>
          </motion.div>
          {!isLast && (
            <motion.div
              initial={{ scaleY: 0 }}
              animate={inView ? { scaleY: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.3, ease: 'linear' }}
              style={{
                width: 2, flex: 1, minHeight: 32,
                background: 'linear-gradient(to bottom, #7C3AED, #DDD6FE)',
                transformOrigin: 'top center', marginTop: 2,
              }}
            />
          )}
        </div>

        {/* Right: card */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          style={{ flex: 1, paddingTop: 3 }}
        >
          <TimelineCard item={item} />
        </motion.div>
      </div>
    </div>
  );
};

/* ────────────────────────────
   About Page
──────────────────────────── */
export default function About() {
  return (
    <div>

      {/* ══ HERO with background image ══ */}
      <section style={{ position: 'relative', minHeight: 420, overflow: 'hidden' }}>
        {/* BG image */}
        <img
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1600&q=80"
          alt=""
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 40%' }}
        />
        {/* Overlay */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(135deg, rgba(46,16,101,0.93) 0%, rgba(107,33,168,0.80) 50%, rgba(30,27,75,0.65) 100%)',
        }} />

        {/* Content */}
        <div style={{ position: 'relative', padding: '4.5rem 0 3.5rem' }}>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

              {/* Left: text */}
              <div>
                <Reveal y={20}>
                  <span style={{ display: 'block', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.2em', color: 'rgba(196,181,253,0.9)', fontWeight: 600, marginBottom: 14 }}>About Us</span>
                  <h1 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 900, fontSize: 'clamp(2rem, 4.5vw, 3rem)', color: '#fff', lineHeight: 1.12, marginBottom: 16 }}>
                    Your Trusted UK<br />Education Partner
                  </h1>
                  <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: 'clamp(0.9rem, 1.3vw, 1.05rem)', lineHeight: 1.7, maxWidth: 480, marginBottom: 28 }}>
                    Since 2015, Universal Consultancy has been guiding students toward their educational aspirations with a completely FREE, expert service.
                  </p>
                  {/* Trust chips */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {['Established 2015', '2,500+ Students', '100% FREE', '7 Days a Week'].map(t => (
                      <span key={t} style={{ backgroundColor: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(6px)', border: '1px solid rgba(255,255,255,0.25)', color: '#fff', borderRadius: 50, padding: '5px 14px', fontSize: '0.78rem', fontWeight: 500 }}>{t}</span>
                    ))}
                  </div>
                </Reveal>
              </div>

              {/* Right: glass metrics card (desktop) */}
              <div className="hidden lg:block">
                <Reveal delay={0.15} x={40}>
                  <div style={{ backgroundColor: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(14px)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 20, padding: '2rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                    {[
                      { value: 2500, suffix: '+', label: 'Students Helped' },
                      { value: 20, suffix: '+', label: 'Partner Universities' },
                      { value: 9, suffix: '+', label: 'Years Experience' },
                      { value: 6, suffix: '', label: 'Languages Spoken' },
                    ].map((s, i) => (
                      <div key={i} style={{ textAlign: 'center' }}>
                        <div style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 900, fontSize: 'clamp(1.6rem, 2.5vw, 2rem)', color: '#fff' }}>
                          <AnimatedCounter end={s.value} suffix={s.suffix} />
                        </div>
                        <p style={{ color: 'rgba(196,181,253,0.85)', fontSize: '0.75rem', marginTop: 4 }}>{s.label}</p>
                      </div>
                    ))}
                  </div>
                </Reveal>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ══ Mobile stats (below hero, mobile only) ══ */}
      <section className="lg:hidden" style={{ backgroundColor: '#6B21A8', padding: '1.75rem 0' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center text-white">
            {[
              { value: 2500, suffix: '+', label: 'Students Helped' },
              { value: 20, suffix: '+', label: 'Partner Universities' },
              { value: 9, suffix: '+', label: 'Years Experience' },
              { value: 6, suffix: '', label: 'Languages Spoken' },
            ].map((s, i) => (
              <div key={i}>
                <div style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 900, fontSize: '1.9rem', lineHeight: 1 }}>
                  <AnimatedCounter end={s.value} suffix={s.suffix} />
                </div>
                <p style={{ color: 'rgba(196,181,253,0.85)', fontSize: '0.75rem', marginTop: 3 }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ TIMELINE ══ */}
      <section style={{ padding: '5rem 0', backgroundColor: '#F8FAFC' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div style={{ textAlign: 'center', maxWidth: 540, margin: '0 auto 3.5rem' }}>
              <span style={{ display: 'block', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.18em', color: '#6B21A8', fontWeight: 600, marginBottom: 8 }}>Our Journey</span>
              <h2 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 800, fontSize: 'clamp(1.5rem, 2.8vw, 2rem)', color: '#0f0e17', marginBottom: 10, lineHeight: 1.2 }}>Our Story Since 2015</h2>
              <p style={{ color: '#4B5563', fontSize: '0.92rem', lineHeight: 1.65 }}>From a small Manchester office to a global education consultancy — here’s how we’ve grown.</p>
            </div>
          </Reveal>

          {/* Timeline wrapper */}
          <div style={{ maxWidth: 760, margin: '0 auto', position: 'relative' }}>
            {/* Desktop static background line */}
            <div
              className="hidden sm:block"
              style={{
                position: 'absolute',
                left: 'calc(50% - 1px)',
                top: 0, bottom: 0,
                width: 2,
                background: 'linear-gradient(to bottom, transparent, #DDD6FE 8%, #DDD6FE 92%, transparent)',
              }}
            />

            {TIMELINE.map((item, i) => (
              <TimelineItem key={i} item={item} index={i} isLast={i === TIMELINE.length - 1} />
            ))}
          </div>
        </div>
      </section>

      {/* ══ MISSION & VISION ══ */}
      <section style={{ padding: '5rem 0', backgroundColor: '#fff' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div style={{ textAlign: 'center', maxWidth: 520, margin: '0 auto 2.5rem' }}>
              <span style={{ display: 'block', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.18em', color: '#6B21A8', fontWeight: 600, marginBottom: 8 }}>What Drives Us</span>
              <h2 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 800, fontSize: 'clamp(1.5rem, 2.8vw, 2rem)', color: '#0f0e17', lineHeight: 1.2 }}>Mission & Vision</h2>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Reveal x={-40}>
              <div style={{
                background: 'linear-gradient(135deg, #6B21A8 0%, #4c1d95 100%)',
                borderRadius: 20, padding: '2.25rem', height: '100%',
              }}>
                <div style={{ width: 46, height: 46, backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 18 }}>
                  <Target size={22} style={{ color: '#fff' }} />
                </div>
                <h3 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 800, fontSize: '1.2rem', color: '#fff', marginBottom: 12 }}>Our Mission</h3>
                <p style={{ color: 'rgba(196,181,253,0.92)', lineHeight: 1.75, fontSize: '0.9rem' }}>
                  To provide exceptional, free educational counselling that empowers students from all backgrounds to access higher education in the UK. We believe no one should be denied university due to lack of qualifications, finances, or guidance.
                </p>
                <div style={{ marginTop: 22, display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {['100% FREE for every student', 'No qualification barrier', 'End-to-end support'].map(pt => (
                    <div key={pt} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <CheckCircle size={14} style={{ color: '#a78bfa', flexShrink: 0 }} />
                      <span style={{ color: 'rgba(255,255,255,0.82)', fontSize: '0.82rem' }}>{pt}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
            <Reveal x={40} delay={0.08}>
              <div style={{
                backgroundColor: '#F8FAFC',
                borderRadius: 20, padding: '2.25rem',
                border: '1px solid #E5E7EB', height: '100%',
              }}>
                <div style={{ width: 46, height: 46, backgroundColor: '#F3E8FF', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 18 }}>
                  <Eye size={22} style={{ color: '#6B21A8' }} />
                </div>
                <h3 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 800, fontSize: '1.2rem', color: '#0f0e17', marginBottom: 12 }}>Our Vision</h3>
                <p style={{ color: '#4B5563', lineHeight: 1.75, fontSize: '0.9rem' }}>
                  To be the global leader in UK higher education consultancy, recognised for transforming students’ lives through personalised guidance, multilingual support, and an unwavering commitment to accessibility. A world where every ambitious student can realise their potential.
                </p>
                <div style={{ marginTop: 22, display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {['Global leader in UK consultancy', 'Personalised student guidance', 'Multilingual, inclusive support'].map(pt => (
                    <div key={pt} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <CheckCircle size={14} style={{ color: '#6B21A8', flexShrink: 0 }} />
                      <span style={{ color: '#374151', fontSize: '0.82rem' }}>{pt}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ══ TEAM ══ */}
      <section style={{ padding: '5rem 0', backgroundColor: '#F8FAFC' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div style={{ textAlign: 'center', maxWidth: 520, margin: '0 auto 2.5rem' }}>
              <span style={{ display: 'block', fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.18em', color: '#6B21A8', fontWeight: 600, marginBottom: 8 }}>Our Team</span>
              <h2 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 800, fontSize: 'clamp(1.5rem, 2.8vw, 2rem)', color: '#0f0e17', marginBottom: 10, lineHeight: 1.2 }}>The Experts Behind Your Success</h2>
              <p style={{ color: '#4B5563', fontSize: '0.9rem', lineHeight: 1.65 }}>A diverse team of professionals dedicated to guiding you every step of the way.</p>
            </div>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {TEAM.map((member, i) => (
              <Reveal key={i} delay={i * 0.07}>
                <div
                  style={{ backgroundColor: '#fff', borderRadius: 14, padding: '1.35rem', border: '1px solid #E5E7EB', height: '100%', transition: 'transform 0.22s, box-shadow 0.22s' }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 28px rgba(107,33,168,0.1)'; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
                    <div style={{ width: 42, height: 42, backgroundColor: '#F3E8FF', borderRadius: 11, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <member.icon size={19} style={{ color: '#6B21A8' }} />
                    </div>
                    <div>
                      <h3 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 700, color: '#0f0e17', fontSize: '0.9rem', margin: 0 }}>{member.name}</h3>
                      <p style={{ color: '#7C3AED', fontSize: '0.72rem', fontWeight: 600, margin: '2px 0 0' }}>{member.role}</p>
                    </div>
                  </div>
                  <p style={{ color: '#4B5563', fontSize: '0.82rem', lineHeight: 1.65, margin: 0 }}>{member.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CTA ══ */}
      <section style={{ position: 'relative', overflow: 'hidden', backgroundColor: '#6B21A8', padding: '5rem 0' }}>
        {/* Decorative blobs */}
        <div style={{ position: 'absolute', top: -60, right: -60, width: 260, height: 260, borderRadius: '50%', backgroundColor: 'rgba(124,58,237,0.3)', filter: 'blur(60px)' }} />
        <div style={{ position: 'absolute', bottom: -40, left: -40, width: 200, height: 200, borderRadius: '50%', backgroundColor: 'rgba(220,38,38,0.15)', filter: 'blur(50px)' }} />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center" style={{ position: 'relative' }}>
          <Reveal>
            <Award size={42} style={{ color: 'rgba(196,181,253,0.65)', margin: '0 auto 18px' }} />
            <h2 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 800, fontSize: 'clamp(1.6rem, 3vw, 2.3rem)', color: '#fff', marginBottom: 14, lineHeight: 1.2 }}>Ready to Begin Your University Journey?</h2>
            <p style={{ color: 'rgba(196,181,253,0.9)', fontSize: '0.95rem', lineHeight: 1.7, maxWidth: 460, margin: '0 auto 2rem' }}>Join 2,500+ students who trusted us. Our service is completely free.</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 12 }}>
              <Link to="/contact">
                <Button style={{ backgroundColor: '#DC2626', color: '#fff', fontFamily: 'Montserrat,sans-serif', fontWeight: 700, padding: '12px 28px', height: 'auto', borderRadius: 11, fontSize: '0.92rem' }} className="hover:bg-[#B91C1C]">
                  Enquire Now
                </Button>
              </Link>
              <Link to="/courses/uk">
                <Button variant="outline" style={{ border: '2px solid rgba(255,255,255,0.75)', color: '#fff', backgroundColor: 'rgba(255,255,255,0.1)', fontFamily: 'Montserrat,sans-serif', fontWeight: 700, padding: '12px 28px', height: 'auto', borderRadius: 11, fontSize: '0.92rem' }} className="hover:bg-white/20">
                  Explore Courses <ArrowRight size={14} style={{ marginLeft: 4 }} />
                </Button>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

    </div>
  );
}
