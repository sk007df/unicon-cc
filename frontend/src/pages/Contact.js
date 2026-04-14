import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import {
  MapPin, Phone, Mail, Clock, Smartphone, Send,
  CheckCircle, Users, GraduationCap, Calendar, ArrowRight,
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { toast } from 'sonner';
import axios from 'axios';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

/* ─── animation wrapper ─────────────────────────────────── */
const Reveal = ({ children, delay = 0, y = 24 }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px 0px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
};

/* ─── data ───────────────────────────────────────────────── */
const OFFICES = [
  {
    label: 'Manchester Head Office',
    country: 'United Kingdom',
    flag: '🇬🇧',
    accent: '#6B21A8',
    address: '552A Claremont Road, Rusholme, Manchester, M14 5XL',
    email: 'info@universalconsultancy.co.uk',
    phone: '+44 (0) 161 870 9608',
    mobiles: ['+44 7487 249 126', '+44 7466 827 921', '+44 7404 834 780'],
    hours: 'Mon – Sun · 9am – 9pm',
  },
  {
    label: 'Manchester Longsight',
    country: 'United Kingdom',
    flag: '🇬🇧',
    accent: '#7C3AED',
    address: '60 Birch Hall Lane, Longsight, Manchester, M13 0XL',
    email: 'info@universalconsultancy.co.uk',
    phone: '+44 (0) 161 870 9608',
    mobiles: ['+44 7487 249 126'],
    hours: 'Mon – Sun · 9am – 9pm',
  },
  {
    label: 'Bangladesh Office',
    country: 'Bangladesh',
    flag: '🇧🇩',
    accent: '#0F766E',
    address: '5th Floor, M M Tower, 1105 CDA Avenue, G.E.C, Chittagong',
    email: 'bd@universalconsultancy.co.uk',
    phone: '+88 01841 945 801',
    mobiles: ['+88 01841 945 802', '+88 01647 581 467'],
    hours: 'Mon – Sat · 10am – 7pm (BST+6)',
  },
  {
    label: 'India Office',
    country: 'India',
    flag: '🇮🇳',
    accent: '#B45309',
    address: 'Nagla Road, Dodhpur, Aligarh',
    email: 'india@universalconsultancy.co.uk',
    phone: '+91 9045 250 994',
    mobiles: [],
    hours: 'Mon – Sat · 10am – 6pm (IST)',
  },
];

const QUICK_STATS = [
  { icon: Calendar, value: '7 Days a Week', label: 'Always available' },
  { icon: CheckCircle, value: '100% FREE', label: 'No hidden charges' },
  { icon: Users, value: '2,500+ Students', label: 'Successfully helped' },
  { icon: GraduationCap, value: '4 Global Offices', label: 'Worldwide support' },
];

/* ─── floating label input ───────────────────────────────── */
const FloatingInput = ({ id, label, type = 'text', value, onChange, required = false, testId }) => {
  const [focused, setFocused] = useState(false);
  const active = focused || (value && value.length > 0);
  return (
    <div style={{ position: 'relative', marginBottom: 18 }}>
      <input
        id={id} data-testid={testId} type={type} value={value}
        onChange={onChange} required={required}
        onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
        style={{
          width: '100%', padding: '18px 14px 6px', fontSize: '0.9rem',
          border: `1.5px solid ${focused ? '#6B21A8' : '#E5E7EB'}`,
          borderRadius: 12, outline: 'none', backgroundColor: '#fff',
          boxShadow: focused ? '0 0 0 3px rgba(107,33,168,0.09)' : 'none',
          transition: 'border-color 0.2s, box-shadow 0.2s',
        }}
      />
      <label htmlFor={id} style={{
        position: 'absolute', left: 14, pointerEvents: 'none',
        transition: 'all 0.18s cubic-bezier(0.22, 1, 0.36, 1)',
        top: active ? '5px' : '50%', transform: active ? 'none' : 'translateY(-50%)',
        fontSize: active ? '0.65rem' : '0.875rem',
        color: focused ? '#6B21A8' : '#9CA3AF', fontWeight: active ? 600 : 400,
      }}>
        {label}{required && ' *'}
      </label>
    </div>
  );
};

const FloatingTextarea = ({ id, label, value, onChange, required = false, testId }) => {
  const [focused, setFocused] = useState(false);
  const active = focused || (value && value.length > 0);
  return (
    <div style={{ position: 'relative', marginBottom: 18 }}>
      <textarea
        id={id} data-testid={testId} value={value}
        onChange={onChange} required={required} rows={5}
        onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
        style={{
          width: '100%', padding: '24px 14px 8px', fontSize: '0.9rem',
          border: `1.5px solid ${focused ? '#6B21A8' : '#E5E7EB'}`,
          borderRadius: 12, outline: 'none', resize: 'vertical', backgroundColor: '#fff',
          boxShadow: focused ? '0 0 0 3px rgba(107,33,168,0.09)' : 'none',
          transition: 'border-color 0.2s, box-shadow 0.2s',
        }}
      />
      <label htmlFor={id} style={{
        position: 'absolute', left: 14, pointerEvents: 'none',
        transition: 'all 0.18s cubic-bezier(0.22, 1, 0.36, 1)',
        top: active ? '7px' : '22px',
        fontSize: active ? '0.65rem' : '0.875rem',
        color: focused ? '#6B21A8' : '#9CA3AF', fontWeight: active ? 600 : 400,
      }}>
        {label}{required && ' *'}
      </label>
    </div>
  );
};

/* ─── office card ────────────────────────────────────────── */
const OfficeCard = ({ office, delay }) => (
  <Reveal delay={delay}>
    <div style={{
      backgroundColor: '#fff', borderRadius: 18, border: '1px solid #E5E7EB',
      overflow: 'hidden', height: '100%',
      boxShadow: '0 2px 12px rgba(0,0,0,0.05)',
      transition: 'transform 0.25s cubic-bezier(0.22,1,0.36,1), box-shadow 0.25s',
    }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 12px 32px rgba(107,33,168,0.12)'; }}
      onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 2px 12px rgba(0,0,0,0.05)'; }}
    >
      {/* Header */}
      <div style={{ background: `linear-gradient(135deg, ${office.accent} 0%, ${office.accent}cc 100%)`, padding: '1.1rem 1.2rem', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 42, height: 42, backgroundColor: 'rgba(255,255,255,0.18)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem', flexShrink: 0 }}>
          {office.flag}
        </div>
        <div>
          <h3 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 700, color: '#fff', fontSize: '0.88rem', margin: 0, lineHeight: 1.3 }}>{office.label}</h3>
          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.72rem', margin: '2px 0 0' }}>{office.country}</p>
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: '1rem 1.2rem 1.2rem', display: 'flex', flexDirection: 'column', gap: 10 }}>

        <Row icon={MapPin} color={office.accent}>
          <span style={{ fontSize: '0.78rem', color: '#4B5563', lineHeight: 1.55 }}>{office.address}</span>
        </Row>

        <div style={{ borderTop: '1px solid #F3F4F6' }} />

        <Row icon={Phone} color={office.accent}>
          <a href={`tel:${office.phone.replace(/\s/g, '')}`} style={{ fontSize: '0.82rem', color: '#374151', fontWeight: 600, textDecoration: 'none' }}
            onMouseEnter={e => e.currentTarget.style.color = office.accent}
            onMouseLeave={e => e.currentTarget.style.color = '#374151'}
          >{office.phone}</a>
        </Row>

        {office.mobiles.length > 0 && (
          <Row icon={Smartphone} color={office.accent}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              {office.mobiles.map((m, j) => (
                <a key={j} href={`tel:${m.replace(/\s/g, '')}`} style={{ fontSize: '0.78rem', color: '#4B5563', textDecoration: 'none' }}
                  onMouseEnter={e => e.currentTarget.style.color = office.accent}
                  onMouseLeave={e => e.currentTarget.style.color = '#4B5563'}
                >{m}</a>
              ))}
            </div>
          </Row>
        )}

        <Row icon={Mail} color={office.accent}>
          <a href={`mailto:${office.email}`} style={{ fontSize: '0.78rem', color: office.accent, fontWeight: 500, textDecoration: 'none', wordBreak: 'break-all' }}
            onMouseEnter={e => e.currentTarget.style.textDecoration = 'underline'}
            onMouseLeave={e => e.currentTarget.style.textDecoration = 'none'}
          >{office.email}</a>
        </Row>

        <div style={{ borderTop: '1px solid #F3F4F6' }} />

        <Row icon={Clock} color={office.accent}>
          <span style={{ fontSize: '0.76rem', color: '#6B7280', fontStyle: 'italic' }}>{office.hours}</span>
        </Row>

      </div>
    </div>
  </Reveal>
);

const Row = ({ icon: Icon, color, children }) => (
  <div style={{ display: 'flex', gap: 9, alignItems: 'flex-start' }}>
    <div style={{ width: 26, height: 26, borderRadius: 7, backgroundColor: `${color}15`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1 }}>
      <Icon size={13} style={{ color }} />
    </div>
    <div style={{ paddingTop: 3, flex: 1 }}>{children}</div>
  </div>
);

/* ─── main component ─────────────────────────────────────── */
export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '', office: 'Manchester' });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await axios.post(`${API}/contact`, form);
      setSubmitted(true);
      toast.success('Enquiry sent! We will be in touch within 24 hours.');
      setForm({ name: '', email: '', phone: '', subject: '', message: '', office: 'Manchester' });
    } catch {
      toast.error('Failed to send. Please try again or call us directly.');
    }
    setSubmitting(false);
  };

  const set = (field) => (e) => setForm(p => ({ ...p, [field]: e.target.value }));

  return (
    <div style={{ backgroundColor: '#F8FAFC' }}>

      {/* ══════════════════════════════════════════
          HERO — background image + overlay
      ══════════════════════════════════════════ */}
      <section style={{ position: 'relative', minHeight: 420, overflow: 'hidden' }}>
        {/* BG image with dark-purple fallback */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundColor: '#2e1065',
          backgroundImage: 'url(https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1600&q=80)',
          backgroundSize: 'cover', backgroundPosition: 'center 30%',
        }} />
        {/* Overlay gradient */}
        <div style={{
          position: 'absolute', inset: 0,
          background: 'linear-gradient(to right, rgba(46,16,101,0.93) 0%, rgba(107,33,168,0.80) 45%, rgba(30,27,75,0.65) 100%)',
        }} />

        {/* Content */}
        <div style={{ position: 'relative', padding: '4.5rem 0 3.5rem' }}>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

              {/* Left: headline + chips */}
              <div>
                <Badge style={{ backgroundColor: 'rgba(255,255,255,0.18)', color: '#fff', border: '1px solid rgba(255,255,255,0.3)', backdropFilter: 'blur(6px)', fontSize: '0.7rem', fontWeight: 600, padding: '4px 14px', marginBottom: '1.1rem', display: 'inline-block' }}>
                  100% FREE Service
                </Badge>
                <h1 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 900, fontSize: 'clamp(2rem, 4.5vw, 3.2rem)', color: '#fff', lineHeight: 1.15, marginBottom: '1rem' }}>
                  Get In Touch<br />With Our Team
                </h1>
                <p style={{ color: 'rgba(255,255,255,0.88)', fontSize: 'clamp(0.9rem, 1.4vw, 1.05rem)', lineHeight: 1.7, maxWidth: 480, marginBottom: '1.75rem' }}>
                  We're available 7 days a week to guide you through every step of your university journey — completely free.
                </p>

                {/* Quick-contact chips */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                  <a href="tel:+441618709608" style={{ display: 'inline-flex', alignItems: 'center', gap: 7, backgroundColor: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(6px)', border: '1px solid rgba(255,255,255,0.25)', color: '#fff', borderRadius: 50, padding: '7px 16px', fontSize: '0.8rem', fontWeight: 600, textDecoration: 'none', transition: 'background-color 0.2s' }}
                    onMouseEnter={e => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.25)'}
                    onMouseLeave={e => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.15)'}
                  >
                    <Phone size={13} /> +44 161 870 9608
                  </a>
                  <a href="mailto:info@universalconsultancy.co.uk" style={{ display: 'inline-flex', alignItems: 'center', gap: 7, backgroundColor: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(6px)', border: '1px solid rgba(255,255,255,0.25)', color: '#fff', borderRadius: 50, padding: '7px 16px', fontSize: '0.8rem', fontWeight: 600, textDecoration: 'none', transition: 'background-color 0.2s' }}
                    onMouseEnter={e => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.25)'}
                    onMouseLeave={e => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.15)'}
                  >
                    <Mail size={13} /> Email Us
                  </a>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7, backgroundColor: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(6px)', border: '1px solid rgba(255,255,255,0.25)', color: '#fff', borderRadius: 50, padding: '7px 16px', fontSize: '0.8rem', fontWeight: 600 }}>
                    <Clock size={13} /> 9am – 9pm, 7 Days
                  </div>
                </div>
              </div>

              {/* Right: floating info card (desktop only) */}
              <div className="hidden lg:block">
                <div style={{ backgroundColor: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(14px)', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 20, padding: '1.75rem' }}>
                  <p style={{ color: 'rgba(196,181,253,0.9)', fontSize: '0.7rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.14em', marginBottom: 16 }}>Manchester Head Office</p>
                  {[
                    { icon: MapPin, text: '552A Claremont Road, Rusholme, Manchester, M14 5XL' },
                    { icon: Phone, text: '+44 (0) 161 870 9608', href: 'tel:+441618709608' },
                    { icon: Smartphone, text: '+44 7487 249 126  ·  +44 7466 827 921' },
                    { icon: Mail, text: 'info@universalconsultancy.co.uk', href: 'mailto:info@universalconsultancy.co.uk' },
                    { icon: Clock, text: 'Mon – Sun  ·  9am – 9pm' },
                  ].map((row, i) => (
                    <div key={i} style={{ display: 'flex', gap: 10, marginBottom: 12, alignItems: 'flex-start' }}>
                      <row.icon size={14} style={{ color: 'rgba(196,181,253,0.85)', marginTop: 2, flexShrink: 0 }} />
                      {row.href ? (
                        <a href={row.href} style={{ color: 'rgba(255,255,255,0.88)', fontSize: '0.82rem', lineHeight: 1.5, textDecoration: 'none' }}
                          onMouseEnter={e => e.currentTarget.style.color = '#fff'}
                          onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.88)'}
                        >{row.text}</a>
                      ) : (
                        <span style={{ color: 'rgba(255,255,255,0.88)', fontSize: '0.82rem', lineHeight: 1.5 }}>{row.text}</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          TRUST BAR
      ══════════════════════════════════════════ */}
      <section style={{ backgroundColor: '#fff', borderBottom: '1px solid #E5E7EB' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {QUICK_STATS.map((s, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 38, height: 38, backgroundColor: '#F3E8FF', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <s.icon size={17} style={{ color: '#6B21A8' }} />
                </div>
                <div>
                  <p style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 700, fontSize: '0.88rem', color: '#0f0e17', margin: 0 }}>{s.value}</p>
                  <p style={{ fontSize: '0.72rem', color: '#6B7280', margin: 0 }}>{s.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          FORM + SIDE PANEL
      ══════════════════════════════════════════ */}
      <section style={{ padding: '4rem 0' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">

            {/* ── Contact Form ── */}
            <div className="lg:col-span-3">
              <Reveal>
                {/* Decorative top accent */}
                <div style={{ height: 5, borderRadius: '12px 12px 0 0', background: 'linear-gradient(90deg, #6B21A8, #7C3AED, #DC2626)' }} />
                <div style={{ backgroundColor: '#fff', borderRadius: '0 0 20px 20px', padding: 'clamp(1.5rem, 4vw, 2.5rem)', border: '1px solid #E5E7EB', borderTop: 'none', boxShadow: '0 4px 24px rgba(0,0,0,0.06)' }}>
                  <h2 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 800, fontSize: 'clamp(1.25rem, 2.5vw, 1.5rem)', color: '#0f0e17', marginBottom: 4 }}>
                    Send Us a Message
                  </h2>
                  <p style={{ color: '#6B7280', fontSize: '0.875rem', marginBottom: 28, lineHeight: 1.6 }}>
                    Fill in the form and one of our expert consultants will respond within 24 hours.
                  </p>

                  {submitted ? (
                    <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
                      <div style={{ width: 72, height: 72, backgroundColor: '#DCFCE7', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 18px' }}>
                        <CheckCircle size={34} style={{ color: '#16A34A' }} />
                      </div>
                      <h3 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 700, color: '#0f0e17', fontSize: '1.2rem', marginBottom: 10 }}>Message Sent!</h3>
                      <p style={{ color: '#4B5563', fontSize: '0.9rem', lineHeight: 1.65, maxWidth: 340, margin: '0 auto 22px' }}>
                        Thank you for reaching out. We'll be in touch within 24 hours.
                      </p>
                      <button onClick={() => setSubmitted(false)} style={{ color: '#6B21A8', fontWeight: 600, fontSize: '0.875rem', border: 'none', background: 'none', cursor: 'pointer', textDecoration: 'underline' }}>
                        Send another message
                      </button>
                    </div>
                  ) : (
                    <form data-testid="contact-form" onSubmit={handleSubmit}>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
                        <FloatingInput id="name"  label="Full Name"      value={form.name}  onChange={set('name')}  required testId="contact-form-name-input" />
                        <FloatingInput id="email" label="Email Address"  type="email" value={form.email} onChange={set('email')} required testId="contact-form-email-input" />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
                        <FloatingInput id="phone" label="Phone Number" type="tel" value={form.phone} onChange={set('phone')} testId="contact-form-phone-input" />
                        {/* Preferred Office */}
                        <div style={{ position: 'relative', marginBottom: 18 }}>
                          <select value={form.office} onChange={set('office')} style={{ width: '100%', padding: '18px 14px 6px', fontSize: '0.875rem', border: '1.5px solid #E5E7EB', borderRadius: 12, outline: 'none', appearance: 'none', backgroundColor: '#fff', color: '#374151' }}>
                            <option value="Manchester">Manchester Head Office</option>
                            <option value="Longsight">Manchester Longsight</option>
                            <option value="Bangladesh">Bangladesh Office</option>
                            <option value="India">India Office</option>
                          </select>
                          <label style={{ position: 'absolute', left: 14, top: '5px', fontSize: '0.65rem', color: '#6B21A8', fontWeight: 600, pointerEvents: 'none' }}>Preferred Office</label>
                        </div>
                      </div>
                      <FloatingInput id="subject" label="Subject" value={form.subject} onChange={set('subject')} />
                      <FloatingTextarea id="message" label="Your Message" value={form.message} onChange={set('message')} required testId="contact-form-message-textarea" />

                      <Button
                        type="submit" disabled={submitting}
                        data-testid="contact-form-submit-button"
                        style={{
                          backgroundColor: '#DC2626', color: '#fff',
                          fontFamily: 'Montserrat,sans-serif', fontWeight: 700,
                          padding: '15px 28px', height: 'auto', borderRadius: 12,
                          fontSize: '0.95rem', width: '100%',
                          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                          opacity: submitting ? 0.7 : 1, cursor: submitting ? 'not-allowed' : 'pointer',
                          boxShadow: '0 4px 14px rgba(220,38,38,0.3)',
                        }}
                        className="hover:bg-[#B91C1C]"
                      >
                        <Send size={16} />
                        {submitting ? 'Sending…' : 'Send Enquiry'}
                      </Button>

                      <p style={{ textAlign: 'center', fontSize: '0.75rem', color: '#9CA3AF', marginTop: 14 }}>
                        By submitting, you agree to our Privacy Policy. We never share your data.
                      </p>
                    </form>
                  )}
                </div>
              </Reveal>
            </div>

            {/* ── Side Info Panel ── */}
            <div className="lg:col-span-2">
              <Reveal delay={0.12}>
                <div style={{ backgroundColor: '#fff', borderRadius: 20, border: '1px solid #E5E7EB', overflow: 'hidden', boxShadow: '0 4px 24px rgba(0,0,0,0.06)', marginBottom: 20 }}>
                  {/* Purple header */}
                  <div style={{ background: 'linear-gradient(135deg, #6B21A8, #7C3AED)', padding: '1.4rem 1.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                      <div style={{ width: 36, height: 36, backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem' }}>🇬🇧</div>
                      <div>
                        <h3 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 700, color: '#fff', fontSize: '0.95rem', margin: 0 }}>Manchester Head Office</h3>
                        <p style={{ color: 'rgba(196,181,253,0.85)', fontSize: '0.73rem', margin: 0 }}>Main point of contact</p>
                      </div>
                    </div>
                  </div>
                  {/* Info rows */}
                  <div style={{ padding: '1.2rem 1.5rem' }}>
                    {[
                      { icon: MapPin, label: 'Address', value: '552A Claremont Road, Rusholme, Manchester, M14 5XL' },
                      { icon: Phone, label: 'Telephone', value: '+44 (0) 161 870 9608', href: 'tel:+441618709608' },
                      { icon: Smartphone, label: 'Mobile', value: '+44 7487 249 126  ·  +44 7466 827 921' },
                      { icon: Mail, label: 'Email', value: 'info@universalconsultancy.co.uk', href: 'mailto:info@universalconsultancy.co.uk' },
                      { icon: Clock, label: 'Hours', value: 'Mon – Sun · 9am – 9pm' },
                    ].map((row, i, arr) => (
                      <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', padding: '9px 0', borderBottom: i < arr.length - 1 ? '1px solid #F3F4F6' : 'none' }}>
                        <div style={{ width: 28, height: 28, backgroundColor: '#F3E8FF', borderRadius: 7, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 1 }}>
                          <row.icon size={13} style={{ color: '#6B21A8' }} />
                        </div>
                        <div>
                          <p style={{ fontSize: '0.65rem', color: '#9CA3AF', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 2 }}>{row.label}</p>
                          {row.href ? (
                            <a href={row.href} style={{ fontSize: '0.82rem', color: '#374151', fontWeight: 500, textDecoration: 'none', lineHeight: 1.5 }}
                              onMouseEnter={e => e.currentTarget.style.color = '#6B21A8'}
                              onMouseLeave={e => e.currentTarget.style.color = '#374151'}
                            >{row.value}</a>
                          ) : (
                            <p style={{ fontSize: '0.82rem', color: '#374151', fontWeight: 500, margin: 0, lineHeight: 1.5 }}>{row.value}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Enquire CTA card */}
                <div style={{ backgroundColor: '#6B21A8', borderRadius: 16, padding: '1.5rem', textAlign: 'center' }}>
                  <GraduationCap size={28} style={{ color: 'rgba(196,181,253,0.7)', margin: '0 auto 10px' }} />
                  <h3 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 700, color: '#fff', fontSize: '1rem', marginBottom: 8 }}>Need Immediate Help?</h3>
                  <p style={{ color: 'rgba(196,181,253,0.9)', fontSize: '0.82rem', lineHeight: 1.6, marginBottom: 14 }}>
                    Browse our courses or explore our services while we prepare your response.
                  </p>
                  <Link to="/courses/uk">
                    <Button style={{ backgroundColor: '#DC2626', color: '#fff', fontFamily: 'Montserrat,sans-serif', fontWeight: 700, padding: '10px 22px', height: 'auto', borderRadius: 10, fontSize: '0.82rem', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }} className="hover:bg-[#B91C1C]">
                      Browse Courses <ArrowRight size={14} />
                    </Button>
                  </Link>
                </div>
              </Reveal>
            </div>

          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          OFFICES GRID
      ══════════════════════════════════════════ */}
      <section style={{ padding: '0 0 5rem' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div style={{ marginBottom: '2.5rem' }}>
              <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.18em', color: '#6B21A8', fontWeight: 600, display: 'block', marginBottom: 6 }}>Global Presence</span>
              <h2 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 800, fontSize: 'clamp(1.4rem, 2.5vw, 2rem)', color: '#0f0e17', margin: 0, lineHeight: 1.2 }}>
                Our Offices Worldwide
              </h2>
              <p style={{ color: '#4B5563', fontSize: '0.9rem', marginTop: 8, maxWidth: 480 }}>
                Visit us in person or reach out to the office nearest to you.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {OFFICES.map((office, i) => (
              <OfficeCard key={i} office={office} delay={i * 0.08} />
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
