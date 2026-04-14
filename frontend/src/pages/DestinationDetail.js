import React, { useRef } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { CheckCircle, ArrowRight, MapPin, GraduationCap, Plane } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';

const Reveal = ({ children, delay = 0 }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-50px 0px' });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 24 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
};

const DESTINATIONS_DATA = {
  'united-kingdom': {
    name: 'United Kingdom', flag: '🇬🇧',
    image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=1200&q=80',
    tagline: 'World-class education in iconic cities',
    overview: 'The United Kingdom is home to some of the world\'s most prestigious universities, with a rich academic tradition spanning hundreds of years. Studying in the UK provides students with a globally recognised qualification, exposure to cutting-edge research, and access to a diverse, multicultural environment.',
    highlights: ['Access to student loans (up to £24,000/year)', 'Post-study work visa (Graduate Route – 2 years)', 'Multicultural cities: London, Manchester, Birmingham, Leeds', '20+ university partners across England', 'NHS healthcare access during studies', 'Part-time work up to 20 hours during term time'],
    cities: [{ name: 'London', desc: 'The global capital with world-class universities and career opportunities.' }, { name: 'Manchester', desc: 'A vibrant student city with affordable living and excellent universities.' }, { name: 'Birmingham', desc: "The UK's second city with a diverse academic and cultural scene." }, { name: 'Leeds', desc: 'A thriving student hub with strong graduate employment rates.' }],
    visa: 'Most international students require a UK Student Visa. You will need a CAS number from your university, English language qualification, financial evidence, and may be required to attend a credibility interview. Our Visa Xpress team achieves an industry-leading success rate.',
    faqs: [
      { q: 'Do I need A-levels to study in the UK?', a: 'No. Universal Consultancy specialises in helping students gain entry without A-levels through Access to HE courses, HNC/HND pathways, and foundation years.' },
      { q: 'How much does it cost to study in the UK?', a: 'UK home student tuition is typically £9,250/year, covered by student loans. International students pay £12,000-£22,000/year depending on the course.' },
      { q: 'Can I work while studying?', a: 'Yes, student visa holders can work up to 20 hours per week during term time and full-time during holidays.' },
    ],
  },
  'australia': {
    name: 'Australia', flag: '🇦🇺',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=80',
    tagline: 'Quality education in a stunning natural landscape',
    overview: 'Australia is the third most popular destination for international students in the world, offering world-renowned universities, an exceptional quality of life, and excellent post-study work opportunities. Australian degrees are globally recognised and respected.',
    highlights: ['8 world-class Group of Eight universities', 'Post-study work rights up to 4 years', 'High standard of living', 'Strong and growing economy', 'Diverse and welcoming multicultural society', 'Pathway to permanent residency available'],
    cities: [{ name: 'Sydney', desc: 'Australia\'s largest city with iconic landmarks and top universities.' }, { name: 'Melbourne', desc: 'Cultural capital with excellent educational institutions and vibrant student life.' }, { name: 'Brisbane', desc: 'A rapidly growing city with world-class research universities.' }, { name: 'Perth', desc: 'A modern city offering high quality of life and affordable study.' }],
    visa: 'International students need a Student visa (subclass 500) to study in Australia. You will need a CoE (Confirmation of Enrolment), financial evidence (AUD 21,041/year), English proficiency, and Overseas Student Health Cover (OSHC).',
    faqs: [
      { q: 'How long can I stay after studying in Australia?', a: 'With the Graduate Temporary visa, you can stay 2-4 years after completing your studies, depending on your degree level and institution location.' },
      { q: 'Is English language requirement mandatory?', a: 'Yes, typically IELTS 6.0-7.0 depending on the institution and course level.' },
    ],
  },
  'canada': {
    name: 'Canada', flag: '🇨🇦',
    image: 'https://images.unsplash.com/photo-1517935706615-2717063c2225?w=1200&q=80',
    tagline: 'Inclusive education with pathways to permanent residency',
    overview: 'Canada is increasingly popular among international students for its high-quality education, affordable tuition compared to the US and UK, multicultural environment, and clear pathway to permanent residency through the Express Entry system and Provincial Nominee Programs.',
    highlights: ['Top-ranked global universities', 'Pathway to permanent residency (Express Entry)', 'Relatively affordable tuition fees', 'Bilingual (English & French) environment', 'Safe, welcoming, and inclusive society', 'Strong job market post-graduation'],
    cities: [{ name: 'Toronto', desc: 'Canada\'s largest city and financial capital with diverse universities.' }, { name: 'Vancouver', desc: 'A beautiful Pacific coast city with world-class UBC and SFU.' }, { name: 'Montreal', desc: 'A vibrant bilingual city with affordable tuition and rich culture.' }, { name: 'Ottawa', desc: 'The capital city with several excellent universities and government opportunities.' }],
    visa: 'Students need a Canadian Student Permit to study in Canada. You will need a Letter of Acceptance, proof of funds (CAD 10,000/year), a valid passport, and may need to provide biometrics and attend a visa interview.',
    faqs: [
      { q: 'Can I get permanent residency after studying in Canada?', a: 'Yes, through the Post-Graduation Work Permit and then Express Entry or Provincial Nominee Programs, international graduates can apply for permanent residency.' },
      { q: 'What is the average cost of studying in Canada?', a: 'International tuition typically ranges from CAD 15,000-35,000 per year depending on the institution and programme.' },
    ],
  },
  'europe': {
    name: 'Europe', flag: '🇪🇺',
    image: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=1200&q=80',
    tagline: 'Affordable excellence in historic European cities',
    overview: 'Europe offers an extraordinary diversity of high-quality universities, many with courses taught in English, often at significantly lower costs than UK, US or Australian alternatives. From Germany\'s free tuition to the Netherlands\' English-taught programmes, Europe is a compelling option.',
    highlights: ['Many programmes fully taught in English', 'Lower tuition fees (some countries free)', 'Rich cultural and historical experience', 'Erasmus+ exchange opportunities', 'Diverse selection of countries and cultures', 'Strong research and innovation focus'],
    cities: [{ name: 'Amsterdam', desc: 'A world-class city with many English-taught programmes at top universities.' }, { name: 'Berlin', desc: 'Germany\'s capital offering world-class education, often tuition-free.' }, { name: 'Paris', desc: 'A prestigious academic hub with Sorbonne and many elite grandes écoles.' }, { name: 'Barcelona', desc: 'A dynamic Mediterranean city with vibrant university life.' }],
    visa: 'Visa requirements vary by European country. EU/EEA students typically have free movement. Non-EU students need a student visa or residence permit for their chosen country. Our advisers can guide you through country-specific requirements.',
    faqs: [
      { q: 'Is it expensive to study in Europe?', a: 'It varies significantly by country. Germany has no tuition fees for international students at state universities. The Netherlands, Sweden and Denmark have moderate fees for non-EU students.' },
      { q: 'Do I need to speak the local language?', a: 'Not necessarily. Many European universities offer fully English-taught programmes at bachelor\'s and master\'s level.' },
    ],
  },
  'dubai': {
    name: 'Dubai', flag: '🇦🇪',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1200&q=80',
    tagline: 'UK university degrees in a global business hub',
    overview: 'Dubai is home to campuses of prestigious UK and international universities, allowing students to earn a globally recognised degree in one of the world\'s most dynamic and tax-free business environments. The Dubai International Academic City (DIFC) hosts over 70 universities.',
    highlights: ['UK university campuses (Middlesex, Heriot-Watt)', 'Tax-free study and work environment', 'Global business networking opportunities', 'UK-equivalent qualifications', 'Year-round sunshine and modern lifestyle', 'Gateway to MENA career opportunities'],
    cities: [{ name: 'Dubai City', desc: 'The main metropolitan hub with most international university campuses.' }, { name: 'Abu Dhabi', desc: 'UAE\'s capital with branches of top institutions including NYU.' }],
    visa: 'Student residence visas in Dubai are typically sponsored by your university. You will need acceptance from a Dubai-based university campus, proof of funds, and a valid passport. The process is straightforward and our team assists throughout.',
    faqs: [
      { q: 'Are Dubai degrees UK-recognised?', a: 'Yes, degrees from UK university campuses in Dubai are the same qualifications as those awarded in the UK and are globally recognised.' },
      { q: 'How much does it cost to live in Dubai as a student?', a: 'Living costs are typically AED 3,000-5,000/month (approx. £600-£1,000). Accommodation, transport and entertainment costs vary widely.' },
    ],
  },
};

export default function DestinationDetail() {
  const { id } = useParams();
  const dest = DESTINATIONS_DATA[id];

  if (!dest) return <Navigate to="/destinations" replace />;

  return (
    <div>
      {/* Hero */}
      <div style={{ position: 'relative', height: 420 }}>
        <img src={dest.image} alt={dest.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(107,33,168,0.82) 0%, rgba(107,33,168,0.5) 50%, rgba(0,0,0,0.3) 100%)' }} />
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center' }}>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
            <div style={{ fontSize: '3rem', marginBottom: 12 }}>{dest.flag}</div>
            <h1 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 900, fontSize: 'clamp(2rem, 5vw, 3.2rem)', color: '#fff', lineHeight: 1.15, marginBottom: 12 }}>Study in {dest.name}</h1>
            <p style={{ color: 'rgba(255,255,255,0.88)', fontSize: '1.05rem', maxWidth: 560, lineHeight: 1.65 }}>{dest.tagline}</p>
          </div>
        </div>
      </div>

      {/* Overview */}
      <section style={{ backgroundColor: '#fff', padding: '4rem 0' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div style={{ gridColumn: 'span 2' }}>
              <Reveal>
                <h2 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 800, fontSize: '1.5rem', color: '#0f0e17', marginBottom: 16 }}>Why Study in {dest.name}?</h2>
                <p style={{ color: '#4B5563', lineHeight: 1.75, fontSize: '0.95rem', marginBottom: 24 }}>{dest.overview}</p>
                <h3 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 700, fontSize: '1.05rem', color: '#0f0e17', marginBottom: 14 }}>Key Highlights</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '0.75rem' }}>
                  {dest.highlights.map((h, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: '0.88rem', color: '#374151' }}>
                      <CheckCircle size={16} style={{ color: '#6B21A8', marginTop: 2, flexShrink: 0 }} />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </Reveal>
            </div>
            <div>
              <Reveal delay={0.15}>
                <div style={{ backgroundColor: '#F8FAFC', borderRadius: 16, padding: '1.5rem', border: '1px solid #E5E7EB' }}>
                  <h3 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 700, fontSize: '0.95rem', color: '#0f0e17', marginBottom: 14 }}>Visa Information</h3>
                  <p style={{ color: '#4B5563', fontSize: '0.85rem', lineHeight: 1.65, marginBottom: 16 }}>{dest.visa}</p>
                  <Link to="/services/visa-xpress">
                    <Button style={{ backgroundColor: '#6B21A8', color: '#fff', borderRadius: 10, fontFamily: 'Montserrat,sans-serif', fontWeight: 600, padding: '10px 18px', height: 'auto', fontSize: '0.85rem', width: '100%', display: 'block', textAlign: 'center' }} className="hover:bg-[#5B1C8F]">Visa Xpress Service <ArrowRight size={13} /></Button>
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Cities */}
      <section style={{ backgroundColor: '#F8FAFC', padding: '4rem 0' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 800, fontSize: '1.5rem', color: '#0f0e17', marginBottom: 24, textAlign: 'center' }}>Key Study Locations</h2>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {dest.cities.map((city, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <div className="card-hover" style={{ backgroundColor: '#fff', borderRadius: 14, padding: '1.25rem', border: '1px solid #E5E7EB' }}>
                  <MapPin size={20} style={{ color: '#6B21A8', marginBottom: 10 }} />
                  <h3 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 700, color: '#0f0e17', fontSize: '0.95rem', marginBottom: 6 }}>{city.name}</h3>
                  <p style={{ color: '#4B5563', fontSize: '0.82rem', lineHeight: 1.6 }}>{city.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section style={{ backgroundColor: '#fff', padding: '4rem 0' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <h2 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 800, fontSize: '1.5rem', color: '#0f0e17', marginBottom: 24, textAlign: 'center' }}>Frequently Asked Questions</h2>
          </Reveal>
          <div style={{ maxWidth: 680, margin: '0 auto' }}>
            <Accordion type="single" collapsible>
              {dest.faqs.map((faq, i) => (
                <AccordionItem key={i} value={`faq-${i}`}>
                  <AccordionTrigger style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 600, fontSize: '0.95rem', color: '#0f0e17' }}>{faq.q}</AccordionTrigger>
                  <AccordionContent style={{ color: '#4B5563', fontSize: '0.9rem', lineHeight: 1.7 }}>{faq.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ backgroundColor: '#6B21A8', padding: '4rem 0' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 800, color: '#fff', fontSize: 'clamp(1.4rem, 3vw, 2rem)', marginBottom: 12 }}>Ready to Study in {dest.name}?</h2>
          <p style={{ color: 'rgba(196,181,253,0.9)', marginBottom: 20 }}>Our expert team will guide you through every step. Free consultation available.</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 12 }}>
            <Link to="/contact"><Button style={{ backgroundColor: '#DC2626', color: '#fff', fontFamily: 'Montserrat,sans-serif', fontWeight: 700, padding: '12px 28px', height: 'auto', borderRadius: 12 }} className="hover:bg-[#B91C1C]">Enquire Now</Button></Link>
            <Link to="/courses/international"><Button variant="outline" style={{ border: '2px solid rgba(255,255,255,0.7)', color: '#fff', backgroundColor: 'rgba(255,255,255,0.1)', fontFamily: 'Montserrat,sans-serif', fontWeight: 700, padding: '12px 28px', height: 'auto', borderRadius: 12 }} className="hover:bg-white/20">View Courses</Button></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
