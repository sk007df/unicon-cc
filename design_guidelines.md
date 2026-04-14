{
  "brand": {
    "name": "Universal Consultancy",
    "tagline": "Your Study, Your Future, Our Priority",
    "positioning": [
      "Professional + trustworthy (academic rigor)",
      "Highly approachable (student-centric)",
      "Conversion-first (Apply/Enquire/Get in touch)",
      "Hopeful + empowering (non-traditional entry pathways)"
    ],
    "usp_headline_rule": "The phrase 'Start University without Any Qualifications' must appear above-the-fold on Home hero (slide 1) and again as a section headline within first 2 scrolls."
  },

  "design_personality": {
    "style_fusion": [
      "Swiss-style clarity (grid, typography discipline)",
      "Bento + editorial sections (modular cards, strong hierarchy)",
      "Soft glass accents (only on large surfaces; no heavy gradients)",
      "Premium motion (Framer Motion scroll reveals + parallax layers)"
    ],
    "visual_metaphors": [
      "Pathways / steps / bridges (students progressing)",
      "UK map pins + campus silhouettes",
      "Document/application motifs (forms, checkmarks)"
    ]
  },

  "typography": {
    "fonts": {
      "heading": {
        "family": "Montserrat",
        "weights": [600, 700, 800],
        "usage": ["H1/H2/H3", "nav labels", "CTA labels"]
      },
      "body": {
        "family": "Open Sans",
        "weights": [400, 500, 600],
        "usage": ["paragraphs", "form labels", "helper text", "blog content"]
      }
    },
    "scale_tailwind": {
      "h1": "text-4xl sm:text-5xl lg:text-6xl tracking-tight",
      "h2": "text-base md:text-lg font-semibold",
      "h3": "text-xl sm:text-2xl font-semibold",
      "body": "text-sm sm:text-base leading-relaxed",
      "small": "text-xs sm:text-sm",
      "eyebrow": "text-xs uppercase tracking-[0.18em]"
    },
    "type_rules": [
      "Never center-align long paragraphs; use left alignment for readability.",
      "Use Montserrat only for headings/labels; keep body in Open Sans to avoid visual fatigue.",
      "Blog article: max-w-prose (65–75ch) with generous line-height (leading-7 on md+)."
    ]
  },

  "color_system": {
    "palette": {
      "purple_primary": "#6B21A8",
      "purple_secondary": "#7C3AED",
      "white": "#FFFFFF",
      "cta_red": "#DC2626",
      "ink": "#0B0B12",
      "slate": "#111827",
      "muted_text": "#4B5563",
      "border": "#E5E7EB",
      "surface": "#F8FAFC",
      "success": "#16A34A",
      "warning": "#F59E0B",
      "info": "#2563EB"
    },
    "semantic_tokens_hsl_for_shadcn": {
      "note": "Update /app/frontend/src/index.css :root tokens to match brand. Keep backgrounds light; use purple for primary and red for destructive/CTA emphasis.",
      "tokens": {
        "--background": "0 0% 100%",
        "--foreground": "240 20% 6%",
        "--card": "0 0% 100%",
        "--card-foreground": "240 20% 6%",
        "--popover": "0 0% 100%",
        "--popover-foreground": "240 20% 6%",
        "--primary": "270 67% 40%",
        "--primary-foreground": "0 0% 100%",
        "--secondary": "220 14% 96%",
        "--secondary-foreground": "240 20% 10%",
        "--muted": "220 14% 96%",
        "--muted-foreground": "220 9% 40%",
        "--accent": "270 67% 96%",
        "--accent-foreground": "270 67% 22%",
        "--destructive": "0 74% 50%",
        "--destructive-foreground": "0 0% 100%",
        "--border": "220 13% 90%",
        "--input": "220 13% 90%",
        "--ring": "270 67% 40%",
        "--radius": "0.75rem"
      }
    },
    "gradient_policy": {
      "allowed": [
        "Hero background only (max 20% viewport)",
        "Large section background accents (not behind long text)",
        "Decorative blobs/overlays"
      ],
      "recommended_gradients": [
        {
          "name": "Hero Aurora (light, readable)",
          "css": "radial-gradient(900px circle at 15% 10%, rgba(124,58,237,0.18), transparent 55%), radial-gradient(700px circle at 85% 20%, rgba(107,33,168,0.14), transparent 60%), radial-gradient(600px circle at 70% 85%, rgba(220,38,38,0.10), transparent 55%)"
        }
      ],
      "restrictions": [
        "Never use dark/saturated gradient combos (e.g., purple/pink) on UI elements.",
        "Never apply gradients to text-heavy content.",
        "Never use gradients on small UI elements (<100px width).",
        "Never stack multiple gradient layers in the same viewport.",
        "If gradient area exceeds 20% of viewport OR affects readability, use solid colors."
      ]
    }
  },

  "layout_and_grid": {
    "container": {
      "pattern": "Mobile-first; use a consistent container with generous padding.",
      "tailwind": "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8"
    },
    "section_spacing": {
      "default": "py-14 sm:py-18 lg:py-24",
      "dense": "py-10 sm:py-12",
      "hero": "pt-20 sm:pt-24 lg:pt-28 pb-10 sm:pb-14"
    },
    "grids": {
      "bento": "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12",
      "cards_3": "grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3",
      "cards_4": "grid grid-cols-2 gap-4 sm:grid-cols-4",
      "destinations": "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
    }
  },

  "components": {
    "shadcn_primary_components": {
      "button": "/app/frontend/src/components/ui/button.jsx",
      "card": "/app/frontend/src/components/ui/card.jsx",
      "navigation_menu": "/app/frontend/src/components/ui/navigation-menu.jsx",
      "dropdown_menu": "/app/frontend/src/components/ui/dropdown-menu.jsx",
      "sheet_mobile_nav": "/app/frontend/src/components/ui/sheet.jsx",
      "accordion": "/app/frontend/src/components/ui/accordion.jsx",
      "tabs": "/app/frontend/src/components/ui/tabs.jsx",
      "carousel": "/app/frontend/src/components/ui/carousel.jsx",
      "form": "/app/frontend/src/components/ui/form.jsx",
      "input": "/app/frontend/src/components/ui/input.jsx",
      "textarea": "/app/frontend/src/components/ui/textarea.jsx",
      "select": "/app/frontend/src/components/ui/select.jsx",
      "badge": "/app/frontend/src/components/ui/badge.jsx",
      "pagination": "/app/frontend/src/components/ui/pagination.jsx",
      "sonner_toasts": "/app/frontend/src/components/ui/sonner.jsx",
      "dialog": "/app/frontend/src/components/ui/dialog.jsx",
      "tooltip": "/app/frontend/src/components/ui/tooltip.jsx",
      "separator": "/app/frontend/src/components/ui/separator.jsx",
      "skeleton": "/app/frontend/src/components/ui/skeleton.jsx"
    },
    "component_variants_and_classes": {
      "primary_cta_button": {
        "base": "bg-[var(--uc-purple)] text-white shadow-sm",
        "hover": "hover:bg-[#5B1C8F]",
        "focus": "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[hsl(var(--ring))] focus-visible:ring-offset-2",
        "active": "active:scale-[0.98]",
        "radius": "rounded-xl",
        "transition_rule": "Use transition-colors and shadow only; never transition: all.",
        "tailwind": "rounded-xl bg-[#6B21A8] text-white px-5 py-3 text-sm font-semibold tracking-tight shadow-sm transition-colors hover:bg-[#5B1C8F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] focus-visible:ring-offset-2 active:scale-[0.98]"
      },
      "red_emphasis_cta": {
        "usage": "Apply Now / Enquire Now buttons and key inline emphasis.",
        "tailwind": "rounded-xl bg-[#DC2626] text-white px-5 py-3 text-sm font-semibold shadow-sm transition-colors hover:bg-[#B91C1C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626] focus-visible:ring-offset-2 active:scale-[0.98]"
      },
      "secondary_button": {
        "tailwind": "rounded-xl border border-slate-200 bg-white text-slate-900 px-5 py-3 text-sm font-semibold shadow-sm transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] focus-visible:ring-offset-2"
      },
      "ghost_button": {
        "tailwind": "rounded-xl bg-transparent text-[#6B21A8] px-4 py-2 text-sm font-semibold transition-colors hover:bg-purple-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C3AED] focus-visible:ring-offset-2"
      },
      "glass_card_large": {
        "usage": "Hero overlay panels, featured university highlight, testimonial spotlight.",
        "tailwind": "rounded-2xl border border-white/60 bg-white/70 backdrop-blur-md shadow-[0_10px_30px_rgba(17,24,39,0.10)]"
      },
      "standard_card": {
        "tailwind": "rounded-2xl border border-slate-200 bg-white shadow-sm"
      },
      "section_header": {
        "pattern": "Eyebrow + H2 + supporting paragraph + optional CTA.",
        "eyebrow": "text-xs uppercase tracking-[0.18em] text-[#6B21A8]",
        "title": "font-[Montserrat] text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900",
        "desc": "mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-slate-600"
      }
    },
    "page_level_components_to_build": [
      {
        "name": "StickyNav",
        "notes": "Sticky, blur-on-scroll, dropdowns for Courses/Services/Destinations, mobile Sheet menu.",
        "use": ["navigation-menu", "dropdown-menu", "sheet", "button"],
        "data_testids": [
          "site-header",
          "nav-apply-now-button",
          "nav-enquire-now-button",
          "nav-mobile-open-button",
          "nav-services-dropdown",
          "nav-courses-dropdown"
        ]
      },
      {
        "name": "HeroSlider",
        "notes": "3 slides with parallax layers + text reveal + CTA cluster. Must support reduced-motion and keyboard navigation.",
        "use": ["carousel", "button", "badge"],
        "data_testids": [
          "home-hero-slider",
          "home-hero-slide-1",
          "home-hero-slide-2",
          "home-hero-slide-3",
          "home-hero-apply-now-button",
          "home-hero-explore-courses-button"
        ]
      },
      {
        "name": "StatsCounters",
        "notes": "Animated counters triggered on scroll (IntersectionObserver).",
        "use": ["card"],
        "data_testids": [
          "stats-counters",
          "stats-universities",
          "stats-courses",
          "stats-years",
          "stats-students"
        ]
      },
      {
        "name": "WhyChooseCards",
        "notes": "Animated cards with icon + headline + proof point; hover lift + subtle glow.",
        "use": ["card", "tooltip"],
        "data_testids": ["why-choose-universal-section"]
      },
      {
        "name": "DestinationsGrid",
        "notes": "London/Manchester/Birmingham/Leeds cards with image + quick facts.",
        "use": ["card", "badge"],
        "data_testids": ["top-study-destinations-grid"]
      },
      {
        "name": "ServicesOverview",
        "notes": "Hover-effect cards linking to service sub-pages.",
        "use": ["card", "button"],
        "data_testids": ["services-overview"]
      },
      {
        "name": "FeaturedUniversities",
        "notes": "Logo wall + spotlight carousel (optional).",
        "use": ["carousel", "card"],
        "data_testids": ["featured-universities"]
      },
      {
        "name": "TestimonialsCarousel",
        "notes": "Animated carousel with avatars, star rating, quote marks; pause on hover.",
        "use": ["carousel", "avatar", "card"],
        "data_testids": ["testimonials-carousel"]
      },
      {
        "name": "ContactFormFloatingLabels",
        "notes": "Floating labels, validation, toast feedback via sonner.",
        "use": ["form", "input", "textarea", "select", "button", "sonner"],
        "data_testids": [
          "contact-form",
          "contact-form-submit-button",
          "contact-form-name-input",
          "contact-form-email-input",
          "contact-form-phone-input",
          "contact-form-message-textarea"
        ]
      },
      {
        "name": "BlogList",
        "notes": "SEO-friendly cards, category filter, pagination.",
        "use": ["card", "badge", "pagination", "skeleton"],
        "data_testids": ["blog-list"]
      },
      {
        "name": "BlogPost",
        "notes": "Readable article layout, TOC (optional), share buttons.",
        "use": ["separator", "badge"],
        "data_testids": ["blog-post"]
      },
      {
        "name": "SiteFooter",
        "notes": "Must include Company Reg 13428153, social links, copyright, design credit.",
        "use": ["separator"],
        "data_testids": ["site-footer"]
      }
    ]
  },

  "motion_and_microinteractions": {
    "library": {
      "required": "framer-motion",
      "patterns": [
        "Scroll-triggered reveals (whileInView) for section headers and cards",
        "Parallax hero layers (useTransform + useScroll)",
        "Staggered children for bento grids",
        "Reduced motion support (useReducedMotion)"
      ]
    },
    "motion_tokens": {
      "durations_ms": {
        "fast": 160,
        "base": 240,
        "slow": 420
      },
      "easing": {
        "standard": "[0.22, 1, 0.36, 1]",
        "emphasized": "[0.16, 1, 0.3, 1]"
      }
    },
    "recommended_animations": {
      "hero_text_reveal": "Split headline into lines; animate y: 18->0 and opacity 0->1 with stagger 0.06.",
      "card_hover": "On hover: y:-4, shadow increases, border shifts to purple-200; keep transform transitions only on hover state.",
      "nav_scroll": "Sticky header adds backdrop-blur + subtle border when scrolled 8px.",
      "counters": "Count up once when 40% visible; use requestAnimationFrame for smoothness; respect reduced motion (jump to final).",
      "carousel": "Autoplay with pause on hover/focus; add progress indicator dots."
    },
    "reduced_motion": {
      "rule": "If prefers-reduced-motion: reduce, disable parallax and autoplay; keep simple fades only.",
      "implementation_hint_js": "const shouldReduceMotion = useReducedMotion(); if (shouldReduceMotion) { duration=0; autoplay=false; parallax=0; }"
    }
  },

  "imagery": {
    "note": "Image selector tool failed (no providers available). Use these sources and rules; main agent should replace with licensed assets.",
    "sources": [
      "Pexels / Unsplash (licensed)",
      "UK university/campus stock libraries",
      "Custom photography if available"
    ],
    "image_urls": [
      {
        "category": "hero_slider",
        "description": "3 wide images: diverse students on campus, UK landmark + students, graduation/celebration moment. Add purple overlay for brand consistency.",
        "urls": [
          "https://images.unsplash.com/photo-1523050854058-8df90110c9f1",
          "https://images.unsplash.com/photo-1523240795612-9a054b0db644",
          "https://images.unsplash.com/photo-1469474968028-56623f02e42e"
        ]
      },
      {
        "category": "destinations",
        "description": "City imagery for London/Manchester/Birmingham/Leeds cards.",
        "urls": [
          "https://images.unsplash.com/photo-1469474968028-56623f02e42e",
          "https://images.unsplash.com/photo-1505761671935-60b3a7427bad",
          "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb",
          "https://images.unsplash.com/photo-1504384308090-c894fdcc538d"
        ]
      },
      {
        "category": "testimonials",
        "description": "Avatar headshots (diverse). Prefer consistent lighting; crop to square.",
        "urls": [
          "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
          "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
          "https://images.unsplash.com/photo-1524504388940-b1c1722653e1"
        ]
      },
      {
        "category": "blog",
        "description": "Editorial images: notebooks, campus life, study scenes.",
        "urls": [
          "https://images.unsplash.com/photo-1455390582262-044cdead277a",
          "https://images.unsplash.com/photo-1491841550275-ad7854e35ca6",
          "https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
        ]
      }
    ],
    "image_treatment": {
      "rules": [
        "Always apply a subtle purple overlay on hero images: bg-gradient-to-b from-purple-950/40 via-purple-950/20 to-white/0 (keep within gradient restrictions).",
        "Use aspect-ratio utilities to keep consistent crops.",
        "Avoid busy backgrounds behind text; add scrim panels (glass_card_large)."
      ]
    }
  },

  "page_blueprints": {
    "home": {
      "sections_order": [
        "StickyNav",
        "HeroSlider",
        "StatsCounters",
        "AboutSnippet (2-col: copy + image)",
        "WhyChooseCards",
        "TopStudyDestinations",
        "ServicesOverview",
        "FeaturedUniversities",
        "TestimonialsCarousel",
        "FinalCTA band (Apply/Enquire)",
        "SiteFooter"
      ]
    },
    "about": {
      "sections_order": [
        "Hero (static, no slider)",
        "History since 2015 timeline (accordion or vertical steps)",
        "Mission/Vision bento",
        "Team grid",
        "Animated metrics",
        "CTA"
      ]
    },
    "courses": {
      "uk_students": {
        "layout": "Filter bar (sticky on md+) + results grid",
        "filters": ["Subject", "Level", "City", "Intake"],
        "components": ["input", "select", "tabs", "badge", "pagination"]
      },
      "international_students": {
        "layout": "Intro + requirements + course list + FAQs",
        "components": ["accordion", "tabs", "card"]
      }
    },
    "destinations_hub": {
      "layout": "Hub page with 5 destination cards; each sub-page uses hero + highlights + FAQs + CTA.",
      "subpages": ["UK", "Australia", "Canada", "Europe", "Dubai"]
    },
    "services_hub": {
      "layout": "Hub page with 6 service cards; each sub-page uses steps + proof + CTA.",
      "subpages": [
        "Application Support",
        "Student Finance",
        "Interview Guidance",
        "Personal Statement",
        "Career Advice",
        "Visa Xpress"
      ]
    },
    "contact": {
      "layout": "Two-column: offices list + form; on mobile stack with form first.",
      "offices": ["Manchester Head", "Longsight", "Bangladesh", "India"]
    },
    "blog": {
      "layout": "List with category chips + search; detail page with readable typography and related posts."
    }
  },

  "accessibility": {
    "wcag": [
      "Maintain AA contrast for text on purple/red backgrounds.",
      "Visible focus rings on all interactive elements.",
      "Keyboard navigable nav dropdowns and carousels.",
      "Reduced motion support for parallax/autoplay."
    ],
    "forms": [
      "Always pair floating labels with aria-label/aria-labelledby.",
      "Inline error text must be programmatically associated (aria-describedby).",
      "Use sonner toast for submission success/failure plus inline field errors."
    ]
  },

  "libraries_and_integrations": {
    "required": [
      {
        "name": "framer-motion",
        "install": "npm i framer-motion",
        "usage": "Use motion.div, AnimatePresence, useScroll/useTransform for parallax; useReducedMotion for accessibility."
      },
      {
        "name": "react-router-dom",
        "install": "npm i react-router-dom",
        "usage": "Multi-page routing for Home/About/Courses/Destinations/Services/Contact/Blog."
      },
      {
        "name": "lucide-react",
        "install": "npm i lucide-react",
        "usage": "Modern icons (no emoji)."
      }
    ],
    "optional_enhancements": [
      {
        "name": "react-intersection-observer",
        "install": "npm i react-intersection-observer",
        "usage": "Simplify scroll-triggered counters/reveals."
      },
      {
        "name": "embla-carousel-autoplay",
        "install": "npm i embla-carousel-autoplay",
        "usage": "Autoplay for shadcn carousel; pause on hover/focus; disable on reduced motion."
      }
    ]
  },

  "testing_attributes": {
    "rule": "All interactive and key informational elements MUST include data-testid (kebab-case, role-based).",
    "examples": [
      "data-testid=\"home-hero-apply-now-button\"",
      "data-testid=\"courses-filter-subject-select\"",
      "data-testid=\"blog-search-input\"",
      "data-testid=\"testimonial-carousel-next-button\""
    ]
  },

  "instructions_to_main_agent": [
    "Replace CRA default App.css styles; do not center the app container.",
    "Update /app/frontend/src/index.css tokens to match the semantic_tokens_hsl_for_shadcn section; keep light background.",
    "Implement pages with React Router; each page uses consistent SectionHeader pattern and container spacing.",
    "Use shadcn components from /app/frontend/src/components/ui only (no raw HTML dropdowns/toasts).",
    "Hero slider + testimonials must be built with shadcn carousel; add embla-carousel-autoplay for autoplay.",
    "Implement Framer Motion motion primitives with reduced-motion support; avoid universal transitions.",
    "Every CTA/button/input/link/menu item must include data-testid.",
    "Use lucide-react icons; keep icons flat and consistent stroke width (1.75–2).",
    "Footer must include: Company Reg 13428153; Social links (Facebook, Instagram, WhatsApp); Copyright © 2023 Universal Consultancy Global; Design by AWC Global."
  ],

  "General UI UX Design Guidelines": "- You must **not** apply universal transition. Eg: `transition: all`. This results in breaking transforms. Always add transitions for specific interactive elements like button, input excluding transforms\n    - You must **not** center align the app container, ie do not add `.App { text-align: center; }` in the css file. This disrupts the human natural reading flow of text\n   - NEVER: use AI assistant Emoji characters like`🤖🧠💭💡🔮🎯📚🎭🎬🎪🎉🎊🎁🎀🎂🍰🎈🎨🎰💰💵💳🏦💎🪙💸🤑📊📈📉💹🔢🏆🥇 etc for icons. Always use **FontAwesome cdn** or **lucid-react** library already installed in the package.json\n\n **GRADIENT RESTRICTION RULE**\nNEVER use dark/saturated gradient combos (e.g., purple/pink) on any UI element.  Prohibited gradients: blue-500 to purple 600, purple 500 to pink-500, green-500 to blue-500, red to pink etc\nNEVER use dark gradients for logo, testimonial, footer etc\nNEVER let gradients cover more than 20% of the viewport.\nNEVER apply gradients to text-heavy content or reading areas.\nNEVER use gradients on small UI elements (<100px width).\nNEVER stack multiple gradient layers in the same viewport.\n\n**ENFORCEMENT RULE:**\n    • Id gradient area exceeds 20% of viewport OR affects readability, **THEN** use solid colors\n\n**How and where to use:**\n   • Section backgrounds (not content backgrounds)\n   • Hero section header content. Eg: dark to light to dark color\n   • Decorative overlays and accent elements only\n   • Hero section with 2-3 mild color\n   • Gradients creation can be done for any angle say horizontal, vertical or diagonal\n\n- For AI chat, voice application, **do not use purple color. Use color like light green, ocean blue, peach orange etc**\n\n</Font Guidelines>\n\n- Every interaction needs micro-animations - hover states, transitions, parallax effects, and entrance animations. Static = dead. \n   \n- Use 2-3x more spacing than feels comfortable. Cramped designs look cheap.\n\n- Subtle grain textures, noise overlays, custom cursors, selection states, and loading animations: separates good from extraordinary.\n   \n- Before generating UI, infer the visual style from the problem statement (palette, contrast, mood, motion) and immediately instantiate it by setting global design tokens (primary, secondary/accent, background, foreground, ring, state colors), rather than relying on any library defaults. Don't make the background dark as a default step, always understand problem first and define colors accordingly\n    Eg: - if it implies playful/energetic, choose a colorful scheme\n           - if it implies monochrome/minimal, choose a black–white/neutral scheme\n\n**Component Reuse:**\n\t- Prioritize using pre-existing components from src/components/ui when applicable\n\t- Create new components that match the style and conventions of existing components when needed\n\t- Examine existing components to understand the project's component patterns before creating new ones\n\n**IMPORTANT**: Do not use HTML based component like dropdown, calendar, toast etc. You **MUST** always use `/app/frontend/src/components/ui/ ` only as a primary components as these are modern and stylish component\n\n**Best Practices:**\n\t- Use Shadcn/UI as the primary component library for consistency and accessibility\n\t- Import path: ./components/[component-name]\n\n**Export Conventions:**\n\t- Components MUST use named exports (export const ComponentName = ...)\n\t- Pages MUST use default exports (export default function PageName() {...})\n\n**Toasts:**\n  - Use `sonner` for toasts\"\n  - Sonner component are located in `/app/src/components/ui/sonner.tsx`\n\nUse 2–4 color gradients, subtle textures/noise overlays, or CSS-based noise to avoid flat visuals."
}
