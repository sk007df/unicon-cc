# plan.md (Updated)

## 1) Objectives
- **Status:** V1 website + API are **delivered and working**.
- Maintain a complete multi-page, professional Universal Consultancy website with strong emphasis on:
  - **“Start University without Any Qualifications”**
  - **“100% FREE service”**
- Keep high-quality, smooth animations (Framer Motion) while maintaining performance + mobile-first responsiveness.
- Provide a FastAPI + MongoDB backend powering:
  - **Blog** (SEO-friendly list + single post)
  - **Contact submissions**
  - Read APIs for **courses**, **universities**, and **testimonials**
- Ensure brand consistency (Purple/White/Red) with Montserrat + Open Sans.
- Prepare a clear path for Phase 3 expansion (admin blog, richer filtering, hardening) if requested.

## 2) Implementation Steps

### Phase 1: Core Workflow Validation (POC) — *Not required*
- Not needed; no risky integrations.
- Validation performed during V1 implementation and end-to-end testing.

### Phase 2: V1 App Development (Frontend + Backend) — **COMPLETE**
**User stories (V1) — Delivered**
1. Prospective students immediately understand they can start university **without qualifications**.
2. Users can browse services quickly with clear next steps.
3. Users can submit an enquiry and receive confirmation.
4. Users can read helpful blog content.
5. Mobile users get fast loading + smooth animations.

**Backend (FastAPI + MongoDB) — Delivered**
- Collections implemented:
  - `blog_posts`, `contact_submissions`, `courses`, `universities`, `testimonials`
- APIs implemented and tested:
  - `GET /api/health`
  - `GET /api/blog` (pagination + optional category/search)
  - `GET /api/blog/{slug}`
  - `POST /api/blog` (admin_key-gated MVP endpoint)
  - `POST /api/contact`
  - `GET /api/courses` (filters: type/subject/city/search)
  - `GET /api/universities`
  - `GET /api/testimonials`
- Validation: Pydantic schemas, slug generation/uniqueness handling, server timestamps.

**Seed data — Delivered**
- Seeded at startup:
  - **25 courses** (UK + International)
  - **22 universities**
  - **6 blog posts**
  - **6 testimonials**

**Frontend (React) — Delivered**
- Stack: React + React Router + Framer Motion + shadcn/ui components + sonner toasts.
- Global layout:
  - Sticky header with dropdown menus + mobile sheet navigation
  - Footer includes: company reg **13428153**, social links, legal links, copyright, and **AWC Global** credit
- Pages delivered:
  1. **Home**: hero slider (3 messages), CTAs, animated counters, about snippet, why-choose-us cards, destinations grid, services overview, universities showcase, testimonials carousel, final CTA.
  2. **About**: timeline since 2015, mission/vision, team grid, impact metrics.
  3. **Courses (UK)**: searchable/filterable listing via API.
  4. **Courses (International)**: requirements + course listing + FAQs.
  5. **Destinations**: hub + detail pages (UK/AU/CA/EU/Dubai).
  6. **Services**: hub + detail pages (Application Support, Student Finance, Interview Guidance, Personal Statement, Career Advice, Visa Xpress).
  7. **Contact**: 4 offices + floating-label contact form + submission feedback.
  8. **Blog**: list with category chips + search + pagination.
  9. **Blog Post**: single article page with related posts and sharing.

**Animations (Framer Motion + CSS) — Delivered**
- Hero: slider transitions (autoplay + manual controls) with optimized visibility.
- Stats: animated counters triggered on scroll.
- Cards: hover lift/shadow micro-interactions.
- Scroll reveals: section-level entrance animations across pages.
- Forms: floating labels + success/error feedback via sonner.

**V1 Testing (end-to-end) — COMPLETE**
- Testing status: **100% pass rate**
  - Backend: **17/17** tests passed
  - Frontend: **16/16** tests passed
  - Integration: all API integrations working

### Phase 3: Feature Expansion + Hardening — **NEXT (Optional / On Request)**
**User stories (Expansion)**
1. As a content editor, I want to create/edit blog posts safely so content stays fresh.
2. As a user, I want richer course filters (city/intake/subject/level) and featured sections.
3. As a user, I want deeper university profiles (logos, key facts) to strengthen trust.
4. As an admin, I want spam protection and rate limiting for contact submissions.
5. As a user, I want stronger accessibility (keyboard flows, reduced motion toggle, ARIA).

**Planned enhancements (if requested)**
- Admin/blog management:
  - Add protected admin UI to create/edit posts OR upgrade admin API auth (JWT).
  - Draft/publish workflow, tags/categories management, image upload strategy.
- Courses:
  - Add filters for intake/level/duration; add sorting; add featured courses.
- SEO:
  - Add structured data (Organization, Article), sitemap/robots, richer meta.
- Security + reliability:
  - Contact form honeypot + basic rate limiting; better server-side validation logs.
- Accessibility:
  - Audit focus states, aria attributes, carousel keyboard controls, reduced-motion.

**Testing (round 2)**
- Regression tests for all routes/APIs.
- Lighthouse checks (performance/seo/accessibility) and fix major findings.

### Phase 4+: Optional Production Enhancements
**User stories (Optional)**
1. Newsletter subscription + lead capture.
2. CTA analytics/event tracking.
3. Faster global performance (CDN + caching).
4. Multilingual site content (i18n) + language switcher.
5. Improved media pipeline (image optimization + responsive images).

## 3) Next Actions
1. Confirm whether Phase 3 is desired now (admin blog management, more filters, SEO/structured data, spam protection).
2. If proceeding, prioritize a Phase 3 backlog (must-have vs nice-to-have) and define acceptance criteria.
3. Add production hardening items if deploying publicly:
   - CORS allowlist, environment secrets, rate limiting, logging/monitoring.
4. Optional: replace placeholder stock images with licensed/approved brand assets.

## 4) Success Criteria
- **V1 achieved:**
  - All required pages exist, are navigable, responsive, and match brand (Purple/White/Red + Montserrat/Open Sans).
  - Core value props are prominent on Home and repeated contextually across pages.
  - Animations are smooth and conversion-focused.
  - Blog is fully functional (list + detail) backed by API.
  - Contact form stores submissions in MongoDB and shows clear feedback.
  - Footer includes company registration **13428153**, social links, legal links, copyright, and **AWC Global** credit.
  - End-to-end tests passed at **100%**.
- **Phase 3 success (if started):**
  - Admin content workflow is secure and usable.
  - Enhanced filtering and SEO improvements verified via regression + Lighthouse.
  - Improved accessibility and anti-spam protections validated.