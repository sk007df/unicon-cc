import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { Search, Calendar, Clock, ChevronLeft, ChevronRight, Tag } from 'lucide-react';
import { Badge } from '../components/ui/badge';
import { Skeleton } from '../components/ui/skeleton';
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

const CATEGORIES = ['All', 'Education Tips', 'Finance', 'Visa Guide', 'Student Life', 'Career Advice', 'Application Tips'];

const CATEGORY_COLORS = {
  'Education Tips': '#3B82F6', 'Finance': '#16A34A', 'Visa Guide': '#7C3AED',
  'Student Life': '#F59E0B', 'Career Advice': '#EC4899', 'Application Tips': '#DC2626',
};

function formatDate(dateStr) {
  if (!dateStr) return '';
  try {
    return new Date(dateStr).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  } catch { return ''; }
}

export default function Blog() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      try {
        const params = { page, limit: 9 };
        if (category !== 'All') params.category = category;
        if (search) params.search = search;
        const { data } = await axios.get(`${API}/blog`, { params });
        setPosts(data.posts || []);
        setTotalPages(data.pages || 1);
        setTotal(data.total || 0);
      } catch { setPosts([]); }
      setLoading(false);
    };
    const timer = setTimeout(fetchPosts, 300);
    return () => clearTimeout(timer);
  }, [search, category, page]);

  const handleCategoryChange = (cat) => { setCategory(cat); setPage(1); };
  const handleSearch = (e) => { setSearch(e.target.value); setPage(1); };

  return (
    <div>
      {/* Hero */}
      <section style={{ background: 'linear-gradient(135deg, #1e1b4b 0%, #6B21A8 100%)', padding: '4rem 0 5rem' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.18em', color: 'rgba(196,181,253,1)', fontWeight: 600, display: 'block', marginBottom: 12 }}>Insights & Guides</span>
          <h1 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 900, fontSize: 'clamp(2rem, 5vw, 3.2rem)', color: '#fff', lineHeight: 1.15, marginBottom: 14 }}>Blog & Resources</h1>
          <p style={{ color: 'rgba(196,181,253,0.9)', fontSize: '1.05rem', lineHeight: 1.7, maxWidth: 520, margin: '0 auto 24px' }}>Expert advice, study tips, visa guides and student success stories.</p>
          <div style={{ position: 'relative', maxWidth: 480, margin: '0 auto' }}>
            <Search size={16} style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', color: '#9CA3AF' }} />
            <input
              data-testid="blog-search-input"
              type="text"
              placeholder="Search articles..."
              value={search}
              onChange={handleSearch}
              style={{ width: '100%', borderRadius: 12, border: 'none', padding: '13px 16px 13px 44px', fontSize: '0.9rem', outline: 'none', boxShadow: '0 4px 16px rgba(0,0,0,0.15)' }}
            />
          </div>
        </div>
      </section>

      {/* Categories */}
      <section style={{ backgroundColor: '#fff', borderBottom: '1px solid #E5E7EB', padding: '1rem 0', position: 'sticky', top: 96, zIndex: 20 }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 4 }}>
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                style={{
                  padding: '6px 16px', borderRadius: 20, border: 'none', cursor: 'pointer', whiteSpace: 'nowrap',
                  fontSize: '0.8rem', fontWeight: 600, fontFamily: 'Montserrat,sans-serif',
                  backgroundColor: category === cat ? '#6B21A8' : '#F3E8FF',
                  color: category === cat ? '#fff' : '#6B21A8',
                  transition: 'all 0.2s',
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section style={{ padding: '3rem 0', backgroundColor: '#F8FAFC', minHeight: '60vh' }}>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {total > 0 && <p style={{ color: '#4B5563', fontSize: '0.85rem', marginBottom: '1.5rem' }}>{total} article{total !== 1 ? 's' : ''} found</p>}

          {loading ? (
            <div data-testid="blog-list" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} style={{ backgroundColor: '#fff', borderRadius: 16, overflow: 'hidden', border: '1px solid #E5E7EB' }}>
                  <Skeleton style={{ height: 200, width: '100%' }} />
                  <div style={{ padding: '1.25rem' }}>
                    <Skeleton style={{ height: 18, width: '60%', marginBottom: 12 }} />
                    <Skeleton style={{ height: 14, width: '100%', marginBottom: 8 }} />
                    <Skeleton style={{ height: 14, width: '80%' }} />
                  </div>
                </div>
              ))}
            </div>
          ) : posts.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem 0' }}>
              <Tag size={48} style={{ color: '#D1D5DB', margin: '0 auto 16px' }} />
              <h3 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 700, color: '#6B7280', fontSize: '1.2rem', marginBottom: 8 }}>No articles found</h3>
              <p style={{ color: '#9CA3AF', fontSize: '0.9rem' }}>Try a different search or category</p>
            </div>
          ) : (
            <div data-testid="blog-list" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
              {posts.map((post, i) => (
                <Reveal key={post.id || i} delay={Math.min(i * 0.06, 0.4)}>
                  <Link to={`/blog/${post.slug}`} style={{ textDecoration: 'none', display: 'block', height: '100%' }}>
                    <div className="card-hover" style={{ backgroundColor: '#fff', borderRadius: 16, overflow: 'hidden', border: '1px solid #E5E7EB', height: '100%', display: 'flex', flexDirection: 'column' }}>
                      <div style={{ position: 'relative', height: 200, overflow: 'hidden' }}>
                        <img
                          src={post.image_url || 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600&q=75'}
                          alt={post.title}
                          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s' }}
                        />
                        <div style={{ position: 'absolute', top: 12, left: 12 }}>
                          <span style={{ backgroundColor: CATEGORY_COLORS[post.category] || '#6B21A8', color: '#fff', fontSize: '0.7rem', fontWeight: 700, padding: '3px 10px', borderRadius: 20 }}>{post.category}</span>
                        </div>
                      </div>
                      <div style={{ padding: '1.25rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                        <h3 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 700, color: '#0f0e17', fontSize: '0.95rem', lineHeight: 1.4, marginBottom: 8, flex: 1 }}>{post.title}</h3>
                        <p className="line-clamp-2" style={{ color: '#4B5563', fontSize: '0.82rem', lineHeight: 1.6, marginBottom: 14 }}>{post.excerpt}</p>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.75rem', color: '#9CA3AF' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                            <Calendar size={11} />
                            <span>{formatDate(post.created_at)}</span>
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                            <Clock size={11} />
                            <span>{post.read_time}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 8, marginTop: '3rem' }}>
              <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} style={{ width: 36, height: 36, borderRadius: '50%', border: '1px solid #E5E7EB', backgroundColor: '#fff', cursor: page === 1 ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: page === 1 ? 0.5 : 1 }}>
                <ChevronLeft size={15} />
              </button>
              {Array.from({ length: totalPages }, (_, i) => (
                <button key={i} onClick={() => setPage(i + 1)} style={{ width: 36, height: 36, borderRadius: '50%', border: `1px solid ${page === i + 1 ? '#6B21A8' : '#E5E7EB'}`, backgroundColor: page === i + 1 ? '#6B21A8' : '#fff', color: page === i + 1 ? '#fff' : '#374151', cursor: 'pointer', fontSize: '0.85rem', fontWeight: 600 }}>
                  {i + 1}
                </button>
              ))}
              <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} style={{ width: 36, height: 36, borderRadius: '50%', border: '1px solid #E5E7EB', backgroundColor: '#fff', cursor: page === totalPages ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: page === totalPages ? 0.5 : 1 }}>
                <ChevronRight size={15} />
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
