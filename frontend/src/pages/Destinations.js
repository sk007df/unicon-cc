import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, Globe, Plane } from 'lucide-react';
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

const DESTINATIONS = [
  {
    id: 'united-kingdom',
    name: 'United Kingdom',
    flag: '🇬🇧',
    image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=600&q=80',
    tagline: 'World-class education in the heart of Europe',
    highlights: ['20+ partner universities', 'Student loans available', 'Post-study work visa (2 years)', 'Multicultural student cities'],
    desc: 'The UK is home to some of the world\'s most prestigious universities. Study in iconic cities like London, Manchester, Birmingham and Leeds.',
  },
  {
    id: 'australia',
    name: 'Australia',
    flag: '🇦🇺',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80',
    tagline: 'Quality education in a stunning natural landscape',
    highlights: ['Group of Eight universities', 'Post-study work rights (2-4 years)', 'High quality of life', 'Diverse student population'],
    desc: 'Australia offers world-renowned universities, a high standard of living, and post-study work opportunities in a beautiful environment.',
  },
  {
    id: 'canada',
    name: 'Canada',
    flag: '🇨🇦',
    image: 'https://images.unsplash.com/photo-1517935706615-2717063c2225?w=600&q=80',
    tagline: 'Inclusive, multicultural education with pathways to PR',
    highlights: ['Top-ranked global universities', 'Pathway to permanent residency', 'Affordable tuition fees', 'Safe and welcoming society'],
    desc: 'Canada is an increasingly popular destination for international students, offering high-quality education and a clear pathway to permanent residency.',
  },
  {
    id: 'europe',
    name: 'Europe',
    flag: '🇪🇺',
    image: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=600&q=80',
    tagline: 'Affordable excellence across historic European cities',
    highlights: ['Many programmes taught in English', 'Lower tuition fees than UK', 'Rich cultural experience', 'Erasmus+ opportunities'],
    desc: 'Europe offers a diverse range of high-quality universities with many courses taught in English, often at significantly lower costs than UK or US alternatives.',
  },
  {
    id: 'dubai',
    name: 'Dubai',
    flag: '🇦🇪',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&q=80',
    tagline: 'UK university degrees in a tax-free global business hub',
    highlights: ['UK university campuses in Dubai', 'Tax-free study environment', 'Global business networking', 'UK-equivalent qualifications'],
    desc: 'Study at UK university campuses in Dubai and earn a UK-equivalent degree in one of the world\'s most dynamic business hubs.',
  },
];

export default function Destinations() {
  return (
    <div>
      {/* Hero */}
      <section style={{ background: 'linear-gradient(135deg, #1e1b4b 0%, #6B21A8 100%)', padding: '4rem 0 5rem' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <Plane size={40} style={{ color: 'rgba(196,181,253,0.7)', margin: '0 auto 16px' }} />
          <h1 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 900, fontSize: 'clamp(2rem, 5vw, 3.2rem)', color: '#fff', lineHeight: 1.15, marginBottom: 14 }}>Study Destinations</h1>
          <p style={{ color: 'rgba(196,181,253,0.9)', fontSize: '1.05rem', lineHeight: 1.7, maxWidth: 580, margin: '0 auto' }}>Universal Consultancy helps students study in the UK and across the globe. Explore your options.</p>
        </div>
      </section>

      {/* Destinations Grid */}
      <section style={{ padding: '5rem 0', backgroundColor: '#F8FAFC' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '1.5rem' }}>
            {DESTINATIONS.map((dest, i) => (
              <Reveal key={dest.id} delay={i * 0.1}>
                <Link to={`/destinations/${dest.id}`} style={{ textDecoration: 'none', display: 'block', height: '100%' }}>
                  <div className="card-hover" style={{ backgroundColor: '#fff', borderRadius: 20, overflow: 'hidden', border: '1px solid #E5E7EB', height: '100%', display: 'flex', flexDirection: 'column', cursor: 'pointer' }}>
                    <div style={{ position: 'relative', height: 200 }}>
                      <img src={dest.image} alt={dest.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(15,14,23,0.7) 0%, transparent 60%)' }} />
                      <div style={{ position: 'absolute', top: 16, left: 16, backgroundColor: 'rgba(255,255,255,0.18)', backdropFilter: 'blur(8px)', borderRadius: 8, padding: '4px 12px', color: '#fff', fontSize: '1.4rem' }}>{dest.flag}</div>
                      <h3 style={{ position: 'absolute', bottom: 16, left: 16, fontFamily: 'Montserrat,sans-serif', fontWeight: 800, color: '#fff', fontSize: '1.3rem' }}>{dest.name}</h3>
                    </div>
                    <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                      <p style={{ color: '#6B21A8', fontSize: '0.82rem', fontWeight: 600, marginBottom: 8 }}>{dest.tagline}</p>
                      <p style={{ color: '#4B5563', fontSize: '0.85rem', lineHeight: 1.65, marginBottom: 16, flex: 1 }}>{dest.desc}</p>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
                        {dest.highlights.map(h => (
                          <span key={h} style={{ backgroundColor: '#F3E8FF', color: '#6B21A8', fontSize: '0.7rem', fontWeight: 600, padding: '3px 10px', borderRadius: 20 }}>{h}</span>
                        ))}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#DC2626', fontSize: '0.8rem', fontWeight: 600 }}>
                        Explore {dest.name} <ArrowRight size={14} />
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
          <Globe size={40} style={{ color: 'rgba(196,181,253,0.7)', margin: '0 auto 16px' }} />
          <h2 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 800, color: '#fff', fontSize: 'clamp(1.4rem, 3vw, 2rem)', marginBottom: 12 }}>Not Sure Where to Study?</h2>
          <p style={{ color: 'rgba(196,181,253,0.9)', fontSize: '0.95rem', marginBottom: 20, maxWidth: 480, margin: '0 auto 20px' }}>Our expert consultants speak 6 languages and can help you choose the perfect destination for your goals and budget.</p>
          <Link to="/contact">
            <Button style={{ backgroundColor: '#DC2626', color: '#fff', fontFamily: 'Montserrat,sans-serif', fontWeight: 700, padding: '12px 28px', height: 'auto', borderRadius: 12, fontSize: '0.95rem' }} className="hover:bg-[#B91C1C]">Speak to an Expert</Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
