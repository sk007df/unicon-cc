import React, { useState, useEffect } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Clock, User, Tag, ArrowLeft, Facebook, Twitter, Link2, CheckCircle } from 'lucide-react';
import { Badge } from '../components/ui/badge';
import { Skeleton } from '../components/ui/skeleton';
import { Separator } from '../components/ui/separator';
import { toast } from 'sonner';
import axios from 'axios';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const CATEGORY_COLORS = {
  'Education Tips': '#3B82F6', 'Finance': '#16A34A', 'Visa Guide': '#7C3AED',
  'Student Life': '#F59E0B', 'Career Advice': '#EC4899', 'Application Tips': '#DC2626',
};

function formatDate(dateStr) {
  if (!dateStr) return '';
  try { return new Date(dateStr).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }); }
  catch { return ''; }
}

export default function BlogPost() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const fetchPost = async () => {
      setLoading(true);
      try {
        const { data } = await axios.get(`${API}/blog/${slug}`);
        setPost(data);
        // Fetch related posts
        const relRes = await axios.get(`${API}/blog`, { params: { category: data.category, limit: 3 } });
        setRelated((relRes.data.posts || []).filter(p => p.slug !== slug).slice(0, 3));
      } catch (e) {
        if (e.response?.status === 404) setNotFound(true);
      }
      setLoading(false);
    };
    fetchPost();
  }, [slug]);

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success('Link copied to clipboard!');
  };

  if (notFound) return <Navigate to="/blog" replace />;

  if (loading) return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <Skeleton style={{ height: 44, width: '70%', marginBottom: 16 }} />
      <Skeleton style={{ height: 360, width: '100%', marginBottom: 24 }} />
      {Array.from({ length: 8 }).map((_, i) => <Skeleton key={i} style={{ height: 16, width: i % 3 === 2 ? '75%' : '100%', marginBottom: 10 }} />)}
    </div>
  );

  if (!post) return null;

  return (
    <div>
      {/* Hero */}
      <div style={{ position: 'relative', height: 380, overflow: 'hidden' }}>
        <img src={post.image_url || 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=1200&q=80'} alt={post.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(107,33,168,0.88) 0%, rgba(107,33,168,0.55) 50%, rgba(15,14,23,0.4) 100%)' }} />
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center' }}>
          <div className="mx-auto max-w-3xl px-4 sm:px-6 w-full">
            <Link to="/blog" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'rgba(255,255,255,0.8)', fontSize: '0.8rem', marginBottom: 16, textDecoration: 'none' }}>
              <ArrowLeft size={14} /> Back to Blog
            </Link>
            <span style={{ backgroundColor: CATEGORY_COLORS[post.category] || '#6B21A8', color: '#fff', fontSize: '0.7rem', fontWeight: 700, padding: '3px 10px', borderRadius: 20, display: 'inline-block', marginBottom: 12 }}>{post.category}</span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 900, fontSize: 'clamp(1.5rem, 4vw, 2.2rem)', color: '#fff', lineHeight: 1.2, marginBottom: 14 }}
            >
              {post.title}
            </motion.h1>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, fontSize: '0.8rem', color: 'rgba(255,255,255,0.75)' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><User size={13} />{post.author}</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Calendar size={13} />{formatDate(post.created_at)}</span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}><Clock size={13} />{post.read_time}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Article Content */}
      <article data-testid="blog-post">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 py-12">
          {/* Tags */}
          {post.tags && post.tags.length > 0 && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 28 }}>
              {post.tags.map((tag, i) => (
                <span key={i} style={{ backgroundColor: '#F3E8FF', color: '#6B21A8', fontSize: '0.72rem', fontWeight: 600, padding: '3px 12px', borderRadius: 20 }}>#{tag}</span>
              ))}
            </div>
          )}

          {/* Article body */}
          <div
            className="prose"
            dangerouslySetInnerHTML={{ __html: post.content }}
            style={{ maxWidth: '100%', lineHeight: 1.75 }}
          />

          <Separator style={{ margin: '2.5rem 0' }} />

          {/* Share */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
            <span style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 600, fontSize: '0.85rem', color: '#0f0e17' }}>Share this article:</span>
            <button onClick={copyLink} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 14px', border: '1px solid #E5E7EB', borderRadius: 8, cursor: 'pointer', fontSize: '0.8rem', color: '#374151', backgroundColor: '#fff' }}>
              <Link2 size={13} /> Copy Link
            </button>
            <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 14px', border: '1px solid #E5E7EB', borderRadius: 8, cursor: 'pointer', fontSize: '0.8rem', color: '#1877F2', backgroundColor: '#fff', textDecoration: 'none' }}>
              <Facebook size={13} /> Facebook
            </a>
          </div>

          <Separator style={{ margin: '2.5rem 0' }} />

          {/* CTA */}
          <div style={{ backgroundColor: '#F3E8FF', borderRadius: 16, padding: '2rem', textAlign: 'center' }}>
            <CheckCircle size={32} style={{ color: '#6B21A8', margin: '0 auto 12px' }} />
            <h3 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 800, color: '#0f0e17', fontSize: '1.1rem', marginBottom: 8 }}>Ready to Start Your University Journey?</h3>
            <p style={{ color: '#4B5563', fontSize: '0.875rem', marginBottom: 16, lineHeight: 1.6 }}>Universal Consultancy provides 100% FREE guidance. Contact us today.</p>
            <Link to="/contact">
              <button style={{ backgroundColor: '#6B21A8', color: '#fff', fontFamily: 'Montserrat,sans-serif', fontWeight: 700, padding: '10px 24px', borderRadius: 10, border: 'none', cursor: 'pointer', fontSize: '0.875rem' }}>Enquire Now – It\'s Free</button>
            </Link>
          </div>
        </div>
      </article>

      {/* Related Posts */}
      {related.length > 0 && (
        <section style={{ backgroundColor: '#F8FAFC', padding: '4rem 0' }}>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 800, fontSize: '1.4rem', color: '#0f0e17', marginBottom: 24 }}>Related Articles</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.25rem' }}>
              {related.map((p, i) => (
                <Link key={i} to={`/blog/${p.slug}`} style={{ textDecoration: 'none' }}>
                  <div className="card-hover" style={{ backgroundColor: '#fff', borderRadius: 14, overflow: 'hidden', border: '1px solid #E5E7EB' }}>
                    <img src={p.image_url || 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=400&q=75'} alt={p.title} style={{ width: '100%', height: 160, objectFit: 'cover' }} />
                    <div style={{ padding: '1rem' }}>
                      <span style={{ backgroundColor: CATEGORY_COLORS[p.category] || '#6B21A8', color: '#fff', fontSize: '0.68rem', fontWeight: 700, padding: '2px 8px', borderRadius: 20 }}>{p.category}</span>
                      <h3 style={{ fontFamily: 'Montserrat,sans-serif', fontWeight: 700, color: '#0f0e17', fontSize: '0.9rem', marginTop: 8, lineHeight: 1.4 }}>{p.title}</h3>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
