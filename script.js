/* ==========================================================================
   WEBORA Digital Agency — Master Script
   ========================================================================== */

/* REPLACE WITH REAL DETAILS */
const WEBORA_CONFIG = {
  brandName: "WEBORA",
  tagline: "Websites That Turn Visitors Into Customers",
  phone: "+91 92266 80953",
  phoneHref: "tel:+919226680953",
  whatsapp: "918329931123",
  whatsappDisplay: "+91 83299 31123",
  email: "kandekarbalu8314@gmail.com",
  city: "Kolhapur, Maharashtra, India",
  serviceAreas: "Kolhapur, Pune, Mumbai, Sangli, Satara & Pan-India",
  workingHours: "Mon – Sat, 9:30 AM – 7:00 PM IST",
  siteUrl: "  siteUrl: "https://bkandekar.github.io/WEBORA-",
  ga4Id: "",
  web3formsAccessKey: "f5af794f-7f04-4a60-bcc7-6dcc5390741c", // Web3Forms Access Key for kandekarbalu8314@gmail.com
  formEndpoint: "",       // Optional Formspree / custom JSON endpoint URL
  social: {
    facebook: "https://facebook.com/",
    instagram: "https://instagram.com/",
    linkedin: "https://linkedin.com/",
    x: "https://x.com/",
    youtube: "https://youtube.com/"
  },
  stats: {
    projectsDelivered: 120,
    clientSatisfaction: 98,
    yearsExperience: 6,
    responseHours: 2
  },
  packages: {
    starter: "₹14,999",
    business: "₹29,999",
    premium: "₹54,999"
  }
};

/* REPLACE WITH REAL DATA BEFORE LAUNCH */
const WEBORA_SAMPLE_DATA = {
  portfolio: [
    {
      id: "vedacare-dental",
      title: "VedaCare Dental Studio",
      category: "Website Design",
      categorySlug: "website-design",
      city: "Pune",
      result: "+165% appointment bookings in 90 days",
      summary: "Mobile-first clinic website with instant WhatsApp slot booking and treatment cost clarity.",
      url: "project-1.html",
      visualClass: "pv-dental",
      domain: "vedacaredental.in",
      image: "images/portfolio/vedacare-dental.webp"
    },
    {
      id: "sahyadri-spice-mart",
      title: "Sahyadri Spice Mart",
      category: "E-commerce",
      categorySlug: "ecommerce",
      city: "Kolhapur",
      result: "₹4.8L monthly online orders within 4 months",
      summary: "Fast D2C spice store with UPI checkout, pincode delivery estimator, and WhatsApp order updates.",
      url: "project-2.html",
      visualClass: "pv-spice",
      domain: "sahyadrispicemart.in",
      image: "images/portfolio/sahyadri-spice.webp"
    },
    {
      id: "apex-neet-academy",
      title: "Apex NEET Academy",
      category: "Landing Page",
      categorySlug: "landing-page",
      city: "Satara",
      result: "310+ admission enquiries in 45 days",
      summary: "High-converting campaign landing page built for scholarship test registrations.",
      url: "project-3.html",
      visualClass: "pv-academy",
      domain: "apexneetacademy.in",
      image: "images/portfolio/apex-academy.webp"
    },
    {
      id: "kaveri-pest-solutions",
      title: "Kaveri Pest Solutions",
      category: "Redesign",
      categorySlug: "redesign",
      city: "Mumbai",
      result: "3.4x more WhatsApp service calls",
      summary: "Complete speed and UX overhaul replacing a slow legacy site with local SEO service pages.",
      url: "project-4.html",
      visualClass: "pv-pest",
      domain: "kaveripest.in",
      image: "images/portfolio/kaveri-pest.webp"
    },
    {
      id: "ironpeak-fitness",
      title: "IronPeak Fitness Club",
      category: "Website Design",
      categorySlug: "website-design",
      city: "Sangli",
      result: "180+ new trial memberships in 60 days",
      summary: "Conversion-focused gym website featuring trainer schedules, plans, and 1-tap free pass booking.",
      url: "project-5.html",
      visualClass: "pv-fitness",
      domain: "ironpeakfitness.in",
      image: "images/portfolio/ironpeak-fitness.webp"
    },
    {
      id: "rasa-kitchen-catering",
      title: "Rasa Kitchen & Catering",
      category: "E-commerce",
      categorySlug: "ecommerce",
      city: "Pune",
      result: "220% growth in direct corporate orders",
      summary: "Custom online ordering and bulk catering estimator saving aggregator commissions.",
      url: "project-6.html",
      visualClass: "pv-kitchen",
      domain: "rasakitchen.in",
      image: "images/portfolio/rasa-kitchen.webp"
    }
  ],
  caseStudies: [
    {
      title: "VedaCare Dental Studio — Pune",
      challenge: "Patients struggled to find treatment fees and clinic timings on an outdated mobile page, causing high drop-offs before calling.",
      solution: "Designed a clean patient-first layout with transparent fee ranges, doctor profiles, and one-tap WhatsApp slot booking.",
      metric: "+165% Monthly Appointments",
      detail: "Page load dropped from 6.2s to 1.1s; 74% of bookings now arrive via mobile.",
      url: "project-1.html"
    },
    {
      title: "Sahyadri Spice Mart — Kolhapur",
      challenge: "Selling authentic Kolhapuri masalas only on marketplaces reduced profit margins by 28% and blocked repeat customer data.",
      solution: "Built a direct-to-consumer store with razor-sharp product pages, UPI express checkout, and combo pack upsells.",
      metric: "₹4.8L Monthly Direct Sales",
      detail: "38% repeat customer rate within 120 days with zero third-party commission.",
      url: "project-2.html"
    },
    {
      title: "Apex NEET Academy — Satara",
      challenge: "Paid social and search ads sent parents to a cluttered homepage, wasting ad spend with a 1.8% enquiry conversion rate.",
      solution: "Launched a dedicated scholarship landing page with topper proof, batch schedules, and a 3-field parent callback form.",
      metric: "310+ Admissions Leads in 45 Days",
      detail: "Cost per enquiry dropped by 54% while form conversion jumped to 8.9%.",
      url: "project-3.html"
    }
  ],
  testimonials: [
    {
      quote: "Before WEBORA redesigned our clinic site, most callers had to ask for basic timings and location. Now patients book consultations straight from WhatsApp with all details clear upfront.",
      name: "Dr. Snehal Kulkarni",
      role: "Founder, VedaCare Dental Studio",
      city: "Pune"
    },
    {
      quote: "We wanted to move our spice orders away from heavy marketplace commissions. WEBORA built a fast store that our customers in Tier-2 and metro cities easily order from on their phones.",
      name: "Rajeshwar Patil",
      role: "Director, Sahyadri Spice Mart",
      city: "Kolhapur"
    },
    {
      quote: "Our scholarship campaign finally gave us measurable returns. Every rupee spent on local ads started bringing verified parent phone numbers within the first week.",
      name: "Prof. Milind Deshmukh",
      role: "Academic Head, Apex NEET Academy",
      city: "Satara"
    },
    {
      quote: "Plain communication, realistic timelines, and zero technical headaches. Our pest control calls more than tripled in the first two months after launch.",
      name: "Vikram Shinde",
      role: "Partner, Kaveri Pest Solutions",
      city: "Mumbai"
    }
  ],
  blogPosts: [
    {
      id: "webora-post-05",
      slug: "why-whatsapp-first-lead-capture-wins-in-india",
      title: "Why WhatsApp-First Lead Capture Wins More Indian Customers",
      excerpt: "In India, buyers prefer chatting over waiting for slow email replies. Discover how structured WhatsApp flows turn casual visitors into active leads.",
      category: "Business Growth",
      categorySlug: "business-growth",
      tags: ["Business Growth", "WhatsApp", "Conversion"],
      author: "WEBORA Editorial Team",
      featuredImage: "images/blog/why-whatsapp-first-lead-capture-wins-in-india.svg",
      imageAlt: "Business website showing quick WhatsApp enquiry flow on mobile",
      publishDate: "2026-12-14",
      publishTime: "09:00",
      readingTime: "5 min read",
      featured: false
    },
    {
      id: "webora-post-04",
      slug: "direct-d2c-store-vs-marketplaces-india",
      title: "Own Online Store vs Marketplaces: What Indian Brands Should Know",
      excerpt: "Marketplaces bring initial visibility, but heavy commissions eat profits. Learn when and how to build your own direct UPI-first online store.",
      category: "E-commerce Tips",
      categorySlug: "ecommerce-tips",
      tags: ["E-commerce Tips", "D2C India", "UPI Checkout"],
      author: "WEBORA Editorial Team",
      featuredImage: "images/blog/direct-d2c-store-vs-marketplaces-india.svg",
      imageAlt: "Mobile phone showing clean online store checkout with UPI payment options",
      publishDate: "2026-12-13",
      publishTime: "09:00",
      readingTime: "6 min read",
      featured: false
    },
    {
      id: "webora-post-03",
      slug: "local-seo-checklist-for-clinics-and-coaching-institutes",
      title: "Local SEO Checklist for Indian Clinics, Gyms & Coaching Classes",
      excerpt: "Want your clinic, academy, or local service to appear when nearby customers search? Follow this step-by-step local SEO checklist.",
      category: "SEO & Digital Marketing",
      categorySlug: "seo-digital-marketing",
      tags: ["SEO & Digital Marketing", "Local SEO", "Google Business"],
      author: "WEBORA Editorial Team",
      featuredImage: "images/blog/local-seo-checklist-for-clinics-and-coaching-institutes.svg",
      imageAlt: "Local search ranking checklist for city service businesses in India",
      publishDate: "2026-12-12",
      publishTime: "09:00",
      readingTime: "6 min read",
      featured: false
    },
    {
      id: "webora-post-02",
      slug: "why-website-speed-matters-for-indian-small-businesses",
      title: "Why Website Speed Makes or Breaks Mobile Leads in India",
      excerpt: "Every extra second your website takes to load on 4G costs you real customers. Learn what slows sites down and how lean engineering fixes it.",
      category: "Website Development",
      categorySlug: "website-development",
      tags: ["Website Development", "Performance", "Mobile UX"],
      author: "WEBORA Editorial Team",
      featuredImage: "images/blog/why-website-speed-matters-for-indian-small-businesses.svg",
      imageAlt: "Comparison chart showing faster mobile page speed improving lead conversion",
      publishDate: "2026-12-11",
      publishTime: "09:00",
      readingTime: "5 min read",
      featured: false
    },
    {
      id: "webora-post-01",
      slug: "how-to-design-a-service-website-that-gets-calls",
      title: "How to Design a Local Service Website That Actually Brings Calls",
      excerpt: "Most local business websites look decent yet bring zero calls. Here is the practical page structure that converts mobile visitors into enquiries.",
      category: "Website Design",
      categorySlug: "website-design",
      tags: ["Website Design", "Lead Generation", "Small Business"],
      author: "WEBORA Editorial Team",
      featuredImage: "images/blog/how-to-design-a-service-website-that-gets-calls.svg",
      imageAlt: "Clean mobile website layout showing clear headline and call button",
      publishDate: "2026-12-10",
      publishTime: "09:00",
      readingTime: "5 min read",
      featured: true
    }
  ]
};

(function () {
  "use strict";

  const NAV_SERVICES = [
    { label: "All Services", href: "services.html" },
    { label: "Website Design", href: "website-design.html" },
    { label: "Website Development", href: "website-development.html" },
    { label: "E-commerce Website", href: "ecommerce-website.html" },
    { label: "Landing Page Design", href: "landing-page-design.html" },
    { label: "Website Redesign", href: "website-redesign.html" },
    { label: "Maintenance & Support", href: "maintenance-support.html" }
  ];

  const NAV_BLOG = [
    { label: "All Articles", href: "blog.html" },
    { label: "Website Design", href: "category-website-design.html" },
    { label: "Website Development", href: "category-website-development.html" },
    { label: "SEO & Digital Marketing", href: "category-seo-digital-marketing.html" },
    { label: "E-commerce Tips", href: "category-ecommerce-tips.html" },
    { label: "Business Growth", href: "category-business-growth.html" }
  ];

  const ICONS = {
    chevronDown: '<svg class="nav-chevron" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 7.5L10 12.5L15 7.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    menu: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" stroke-linecap="round"/></svg>',
    close: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke-linecap="round"/></svg>',
    whatsapp: '<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.86 11.86 0 0012.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.6 5.96L0 24l6.29-1.65a11.88 11.88 0 005.77 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.47-8.42zM12.07 21.8h-.01a9.86 9.86 0 01-5.03-1.38l-.36-.21-3.73.98 1-3.64-.24-.37a9.87 9.87 0 01-1.52-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 6.99 2.9a9.83 9.83 0 012.89 7c0 5.45-4.44 9.87-9.89 9.87zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.09 4.5.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z"/></svg>',
    phone: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    consult: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    arrowRight: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };

  function getLogoSvg() {
    return (
      '<svg width="138" height="32" viewBox="0 0 138 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="WEBORA">' +
      '<rect x="0" y="3" width="26" height="26" rx="6" fill="#FFC107"/>' +
      '<path d="M6.5 10.5L10.2 21.5L13 14L15.8 21.5L19.5 10.5" stroke="#0B1426" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<text x="35" y="22.5" fill="#FFFFFF" font-family="Montserrat, sans-serif" font-weight="800" font-size="18.5" letter-spacing="0.03em">WEB<tspan fill="#FFC107">ORA</tspan></text>' +
      '</svg>'
    );
  }

  function getCurrentFile() {
    const path = window.location.pathname;
    const parts = path.split("/");
    const last = parts[parts.length - 1];
    return last && last.length > 0 ? last : "index.html";
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function buildWhatsAppUrl(customText) {
    const pageTitle = document.title.split("|")[0].trim() || "WEBORA";
    const text = customText || `Hi WEBORA team, I visited your "${pageTitle}" page and would like to discuss a website for my business.`;
    return `https://wa.me/${WEBORA_CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
  }

  /* ---------- Analytics Hooks (Only active when ga4Id is set) ---------- */
  function initAnalytics() {
    const id = (WEBORA_CONFIG.ga4Id || "").trim();
    if (!id) return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", id);
    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
    document.head.appendChild(s);
  }

  function trackEvent(eventName, params) {
    if (!WEBORA_CONFIG.ga4Id || typeof window.gtag !== "function") return;
    window.gtag("event", eventName, params || {});
  }

  /* ---------- Config Sync for Static HTML Elements ---------- */
  function syncConfigPlaceholders() {
    document.querySelectorAll("[data-config]").forEach((el) => {
      const key = el.getAttribute("data-config");
      if (key === "phone") el.textContent = WEBORA_CONFIG.phone;
      if (key === "whatsapp") el.textContent = WEBORA_CONFIG.whatsappDisplay || `+${WEBORA_CONFIG.whatsapp}`;
      if (key === "email") el.textContent = WEBORA_CONFIG.email;
      if (key === "city") el.textContent = WEBORA_CONFIG.city;
      if (key === "serviceAreas") el.textContent = WEBORA_CONFIG.serviceAreas;
      if (key === "workingHours") el.textContent = WEBORA_CONFIG.workingHours;
    });
    document.querySelectorAll("[data-config-href]").forEach((el) => {
      const key = el.getAttribute("data-config-href");
      if (key === "phone") el.setAttribute("href", WEBORA_CONFIG.phoneHref);
      if (key === "email") el.setAttribute("href", `mailto:${WEBORA_CONFIG.email}`);
      if (key === "whatsapp") el.setAttribute("href", buildWhatsAppUrl());
    });
    document.querySelectorAll("[data-pkg-price]").forEach((el) => {
      const tier = el.getAttribute("data-pkg-price");
      if (WEBORA_CONFIG.packages[tier]) {
        el.textContent = WEBORA_CONFIG.packages[tier];
      }
    });
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical && WEBORA_CONFIG.siteUrl) {
      const file = getCurrentFile();
      const base = WEBORA_CONFIG.siteUrl.replace(/\/+$/, "");
      canonical.setAttribute("href", file === "index.html" ? `${base}/` : `${base}/${file}`);
    }
  }

  /* ---------- Header & Mobile Menu Injection ---------- */
  function renderHeader() {
    const mount = document.getElementById("site-header");
    if (!mount) return;
    const current = getCurrentFile();
    const isServicePage = NAV_SERVICES.some((s) => s.href === current);
    const isBlogPage = NAV_BLOG.some((b) => b.href === current) || current.startsWith("post-") || current.startsWith("category-");
    const isPortfolioPage = current === "portfolio.html" || current.startsWith("project-");

    mount.innerHTML = `
      <header class="site-header" role="banner">
        <div class="container header-inner">
          <a href="index.html" class="brand-logo" aria-label="WEBORA Home">
            ${getLogoSvg()}
          </a>

          <nav class="desktop-nav" aria-label="Primary navigation">
            <a href="index.html" class="nav-link ${current === "index.html" ? "is-active" : ""}">Home</a>

            <div class="nav-item" data-dropdown="services">
              <button type="button" class="nav-link ${isServicePage ? "is-active" : ""}" aria-expanded="false" aria-controls="dd-services">
                Services ${ICONS.chevronDown}
              </button>
              <div class="dropdown-menu" id="dd-services" role="menu">
                ${NAV_SERVICES.map((item) => `
                  <a href="${item.href}" class="dropdown-link ${current === item.href ? "is-active" : ""}" role="menuitem">${item.label}</a>
                `).join("")}
              </div>
            </div>

            <a href="portfolio.html" class="nav-link ${isPortfolioPage ? "is-active" : ""}">Portfolio</a>

            <div class="nav-item" data-dropdown="blog">
              <button type="button" class="nav-link ${isBlogPage ? "is-active" : ""}" aria-expanded="false" aria-controls="dd-blog">
                Blog ${ICONS.chevronDown}
              </button>
              <div class="dropdown-menu" id="dd-blog" role="menu">
                ${NAV_BLOG.map((item) => `
                  <a href="${item.href}" class="dropdown-link ${current === item.href ? "is-active" : ""}" role="menuitem">${item.label}</a>
                `).join("")}
              </div>
            </div>

            <a href="about.html" class="nav-link ${current === "about.html" ? "is-active" : ""}">About</a>
            <a href="contact.html" class="nav-link ${current === "contact.html" ? "is-active" : ""}">Contact</a>
          </nav>

          <button type="button" class="btn btn-primary btn-sm header-cta" data-open-modal data-cta-label="Header Consultation">
            Get Free Consultation
          </button>

          <button type="button" class="mobile-menu-toggle" id="mobile-menu-open" aria-label="Open navigation menu" aria-expanded="false" aria-controls="mobile-drawer">
            ${ICONS.menu}
          </button>
        </div>
      </header>

      <div class="mobile-drawer" id="mobile-drawer" role="dialog" aria-modal="true" aria-label="Mobile Navigation" hidden>
        <div class="mobile-drawer-top">
          <a href="index.html" class="brand-logo" aria-label="WEBORA Home">
            ${getLogoSvg()}
          </a>
          <button type="button" class="mobile-menu-toggle" id="mobile-menu-close" aria-label="Close navigation menu">
            ${ICONS.close}
          </button>
        </div>

        <div class="mobile-drawer-body">
          <div class="mobile-nav-list">
            <a href="index.html" class="mobile-nav-link ${current === "index.html" ? "is-active" : ""}">Home</a>

            <div>
              <button type="button" class="mobile-acc-btn ${isServicePage ? "is-active" : ""}" aria-expanded="false" data-mobile-acc="m-services">
                Services ${ICONS.chevronDown}
              </button>
              <div class="mobile-acc-panel" id="m-services">
                ${NAV_SERVICES.map((item) => `
                  <a href="${item.href}" class="mobile-sub-link ${current === item.href ? "is-active" : ""}">${item.label}</a>
                `).join("")}
              </div>
            </div>

            <a href="portfolio.html" class="mobile-nav-link ${isPortfolioPage ? "is-active" : ""}">Portfolio</a>

            <div>
              <button type="button" class="mobile-acc-btn ${isBlogPage ? "is-active" : ""}" aria-expanded="false" data-mobile-acc="m-blog">
                Blog ${ICONS.chevronDown}
              </button>
              <div class="mobile-acc-panel" id="m-blog">
                ${NAV_BLOG.map((item) => `
                  <a href="${item.href}" class="mobile-sub-link ${current === item.href ? "is-active" : ""}">${item.label}</a>
                `).join("")}
              </div>
            </div>

            <a href="about.html" class="mobile-nav-link ${current === "about.html" ? "is-active" : ""}">About</a>
            <a href="contact.html" class="mobile-nav-link ${current === "contact.html" ? "is-active" : ""}">Contact</a>
          </div>
        </div>

        <div class="mobile-drawer-footer">
          <button type="button" class="btn btn-primary btn-block" data-open-modal data-cta-label="Mobile Drawer Consultation">
            Get Free Consultation
          </button>
        </div>
      </div>
    `;

    bindHeaderEvents();
  }

  function bindHeaderEvents() {
    const dropdowns = document.querySelectorAll("[data-dropdown]");

    function closeAllDropdowns() {
      dropdowns.forEach((dd) => {
        dd.classList.remove("is-open");
        const btn = dd.querySelector("button");
        if (btn) btn.setAttribute("aria-expanded", "false");
      });
    }

    dropdowns.forEach((dd) => {
      const btn = dd.querySelector("button");
      if (!btn) return;
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const isOpen = dd.classList.contains("is-open");
        closeAllDropdowns();
        if (!isOpen) {
          dd.classList.add("is-open");
          btn.setAttribute("aria-expanded", "true");
        }
      });
      dd.addEventListener("mouseenter", () => {
        if (window.innerWidth >= 1024) {
          closeAllDropdowns();
          dd.classList.add("is-open");
          btn.setAttribute("aria-expanded", "true");
        }
      });
      dd.addEventListener("mouseleave", () => {
        if (window.innerWidth >= 1024) {
          dd.classList.remove("is-open");
          btn.setAttribute("aria-expanded", "false");
        }
      });
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest("[data-dropdown]")) closeAllDropdowns();
    });

    const openBtn = document.getElementById("mobile-menu-open");
    const closeBtn = document.getElementById("mobile-menu-close");
    const drawer = document.getElementById("mobile-drawer");

    function openDrawer() {
      if (!drawer) return;
      drawer.hidden = false;
      requestAnimationFrame(() => drawer.classList.add("is-open"));
      if (openBtn) openBtn.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
      if (closeBtn) closeBtn.focus();
    }

    function closeDrawer() {
      if (!drawer) return;
      drawer.classList.remove("is-open");
      if (openBtn) openBtn.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
      setTimeout(() => {
        if (!drawer.classList.contains("is-open")) drawer.hidden = true;
      }, 260);
    }

    if (openBtn) openBtn.addEventListener("click", openDrawer);
    if (closeBtn) closeBtn.addEventListener("click", closeDrawer);

    document.querySelectorAll("[data-mobile-acc]").forEach((accBtn) => {
      accBtn.addEventListener("click", () => {
        const panelId = accBtn.getAttribute("data-mobile-acc");
        const panel = document.getElementById(panelId);
        if (!panel) return;
        const expanded = accBtn.getAttribute("aria-expanded") === "true";
        accBtn.setAttribute("aria-expanded", String(!expanded));
        panel.classList.toggle("is-open", !expanded);
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeAllDropdowns();
        if (drawer && drawer.classList.contains("is-open")) {
          closeDrawer();
          if (openBtn) openBtn.focus();
        }
      }
    });

    if (drawer) {
      drawer.querySelectorAll("[data-open-modal], a").forEach((el) => {
        el.addEventListener("click", () => {
          if (drawer.classList.contains("is-open")) closeDrawer();
        });
      });
    }
  }

  /* ---------- Footer Injection ---------- */
  function renderFooter() {
    const mount = document.getElementById("site-footer");
    if (!mount) return;
    const year = new Date().getFullYear();

    mount.innerHTML = `
      <footer class="site-footer" role="contentinfo">
        <div class="container">
          <div class="footer-grid">
            <div>
              <a href="index.html" class="brand-logo" aria-label="WEBORA Home">
                ${getLogoSvg()}
              </a>
              <p style="margin-top: 14px; color: var(--muted-dark); font-size: 0.9375rem; max-width: 34ch;">
                Conversion-focused websites, online stores, and landing pages engineered to turn local and national visitors into paying customers.
              </p>
              <div class="social-row" aria-label="Social Media">
                <a class="social-link" href="${WEBORA_CONFIG.social.facebook}" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z"/></svg>
                </a>
                <a class="social-link" href="${WEBORA_CONFIG.social.instagram}" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg>
                </a>
                <a class="social-link" href="${WEBORA_CONFIG.social.linkedin}" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.94 5a2 2 0 11-4-.002 2 2 0 014 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z"/></svg>
                </a>
                <a class="social-link" href="${WEBORA_CONFIG.social.x}" target="_blank" rel="noopener noreferrer" aria-label="X">
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                </a>
                <a class="social-link" href="${WEBORA_CONFIG.social.youtube}" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.5 6.2a3 3 0 00-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 00.5 6.2 31.4 31.4 0 000 12a31.4 31.4 0 00.5 5.8 3 3 0 002.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 002.1-2.1A31.4 31.4 0 0024 12a31.4 31.4 0 00-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg>
                </a>
                <a class="social-link" href="${buildWhatsAppUrl()}" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" data-track-wa>
                  ${ICONS.whatsapp}
                </a>
              </div>
            </div>

            <div>
              <h2 class="footer-heading">Quick Links</h2>
              <ul class="footer-links">
                <li><a href="index.html">Home</a></li>
                <li><a href="services.html">Services</a></li>
                <li><a href="portfolio.html">Portfolio</a></li>
                <li><a href="about.html">About WEBORA</a></li>
                <li><a href="contact.html">Contact Us</a></li>
              </ul>
            </div>

            <div>
              <h2 class="footer-heading">Services</h2>
              <ul class="footer-links">
                <li><a href="website-design.html">Website Design</a></li>
                <li><a href="website-development.html">Website Development</a></li>
                <li><a href="ecommerce-website.html">E-commerce Website</a></li>
                <li><a href="landing-page-design.html">Landing Page Design</a></li>
                <li><a href="website-redesign.html">Website Redesign</a></li>
                <li><a href="maintenance-support.html">Maintenance & Support</a></li>
              </ul>
            </div>

            <div>
              <h2 class="footer-heading">Blog Categories</h2>
              <ul class="footer-links">
                <li><a href="blog.html">All Articles</a></li>
                <li><a href="category-website-design.html">Website Design</a></li>
                <li><a href="category-website-development.html">Website Development</a></li>
                <li><a href="category-seo-digital-marketing.html">SEO & Digital Marketing</a></li>
                <li><a href="category-ecommerce-tips.html">E-commerce Tips</a></li>
                <li><a href="category-business-growth.html">Business Growth</a></li>
              </ul>
            </div>

            <div>
              <h2 class="footer-heading">Contact Details</h2>
              <ul class="footer-links" style="margin-bottom: 18px;">
                <li><a href="${WEBORA_CONFIG.phoneHref}">Call: ${escapeHtml(WEBORA_CONFIG.phone)}</a></li>
                <li><a href="${buildWhatsAppUrl()}" target="_blank" rel="noopener noreferrer" data-track-wa>WhatsApp: ${escapeHtml(WEBORA_CONFIG.whatsappDisplay)}</a></li>
                <li><a href="mailto:${escapeHtml(WEBORA_CONFIG.email)}">${escapeHtml(WEBORA_CONFIG.email)}</a></li>
                <li style="color: var(--muted-dark); font-size: 0.9rem;">${escapeHtml(WEBORA_CONFIG.city)}</li>
                <li style="color: var(--muted-dark); font-size: 0.85rem;">${escapeHtml(WEBORA_CONFIG.workingHours)}</li>
              </ul>
              <button type="button" class="btn btn-primary btn-sm" data-open-modal data-cta-label="Footer Consultation">
                Get Free Consultation
              </button>
            </div>
          </div>

          <div class="footer-bottom">
            <p>&copy; <span id="footer-year">${year}</span> ${escapeHtml(WEBORA_CONFIG.brandName)}. All rights reserved.</p>
            <div class="footer-legal">
              <a href="privacy-policy.html">Privacy Policy</a>
              <a href="terms.html">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    `;
  }

  /* ---------- Floating WhatsApp & Mobile Sticky Bar ---------- */
  function renderFloatingWidgets() {
    if (document.getElementById("webora-floating-widgets")) return;
    const wrapper = document.createElement("div");
    wrapper.id = "webora-floating-widgets";
    const waHref = buildWhatsAppUrl();

    wrapper.innerHTML = `
      <a href="${waHref}" target="_blank" rel="noopener noreferrer" class="whatsapp-float" aria-label="Chat on WhatsApp" data-track-wa>
        ${ICONS.whatsapp}
      </a>

      <div class="mobile-sticky-bar" role="region" aria-label="Quick Contact Actions">
        <a href="${WEBORA_CONFIG.phoneHref}" class="sticky-bar-btn" aria-label="Call WEBORA">
          ${ICONS.phone} <span>Call</span>
        </a>
        <a href="${waHref}" target="_blank" rel="noopener noreferrer" class="sticky-bar-btn" aria-label="Chat on WhatsApp" data-track-wa>
          ${ICONS.whatsapp} <span>WhatsApp</span>
        </a>
        <button type="button" class="sticky-bar-btn is-primary" data-open-modal data-cta-label="Mobile Sticky Consult">
          ${ICONS.consult} <span>Consult</span>
        </button>
      </div>
    `;
    document.body.appendChild(wrapper);
  }

  /* ---------- Enquiry Modal & Form Logic ---------- */
  function getFormMarkup(prefix) {
    return `
      <form id="${prefix}-form" class="form-grid" novalidate data-webora-form>
        <input type="text" name="website_url" class="hp-field" tabindex="-1" autocomplete="off" aria-hidden="true">

        <div class="form-row-2">
          <div class="form-field">
            <label class="form-label" for="${prefix}-name">Full Name *</label>
            <input class="form-input" id="${prefix}-name" name="name" type="text" required placeholder="e.g. Rohan Deshmukh" autocomplete="name">
            <span class="field-error" id="${prefix}-name-err" role="alert"></span>
          </div>
          <div class="form-field">
            <label class="form-label" for="${prefix}-phone">Phone / WhatsApp *</label>
            <input class="form-input" id="${prefix}-phone" name="phone" type="tel" required placeholder="e.g. +91 98765 43210" autocomplete="tel">
            <span class="field-error" id="${prefix}-phone-err" role="alert"></span>
          </div>
        </div>

        <div class="form-row-2">
          <div class="form-field">
            <label class="form-label" for="${prefix}-email">Email Address *</label>
            <input class="form-input" id="${prefix}-email" name="email" type="email" required placeholder="you@business.com" autocomplete="email">
            <span class="field-error" id="${prefix}-email-err" role="alert"></span>
          </div>
          <div class="form-field">
            <label class="form-label" for="${prefix}-service">Service Required *</label>
            <select class="form-select" id="${prefix}-service" name="service" required>
              <option value="">Select a service</option>
              <option value="Website Design">Website Design</option>
              <option value="Website Development">Website Development</option>
              <option value="E-commerce Website">E-commerce Website</option>
              <option value="Landing Page Design">Landing Page Design</option>
              <option value="Website Redesign">Website Redesign</option>
              <option value="Maintenance & Support">Maintenance & Support</option>
              <option value="Free Website Audit">Free Website Audit</option>
            </select>
            <span class="field-error" id="${prefix}-service-err" role="alert"></span>
          </div>
        </div>

        <div class="form-field">
          <label class="form-label" for="${prefix}-budget">Estimated Budget (Optional)</label>
          <select class="form-select" id="${prefix}-budget" name="budget">
            <option value="">Prefer to discuss on call</option>
            <option value="₹15,000 – ₹25,000">₹15,000 – ₹25,000</option>
            <option value="₹25,000 – ₹50,000">₹25,000 – ₹50,000</option>
            <option value="₹50,000 – ₹1,00,000">₹50,000 – ₹1,00,000</option>
            <option value="₹1,00,000+">₹1,00,000+</option>
          </select>
        </div>

        <div class="form-field">
          <label class="form-label" for="${prefix}-message">Project Details *</label>
          <textarea class="form-textarea" id="${prefix}-message" name="message" required placeholder="Tell us about your business, current website (if any), and what results you want."></textarea>
          <span class="field-error" id="${prefix}-message-err" role="alert"></span>
        </div>

        <div class="form-status" id="${prefix}-status" hidden aria-live="polite"></div>

        <button type="submit" class="btn btn-primary btn-lg btn-block" data-submit-btn>
          Request Free Consultation
        </button>
      </form>
    `;
  }

  let lastFocusedTrigger = null;

  function renderEnquiryModal() {
    if (document.getElementById("webora-modal")) return;
    const modal = document.createElement("div");
    modal.id = "webora-modal";
    modal.className = "modal-backdrop";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-labelledby", "modal-title");
    modal.hidden = true;

    modal.innerHTML = `
      <div class="modal-dialog">
        <div class="modal-head">
          <div>
            <h2 id="modal-title" style="font-size: 1.5rem;">Get Your Free Consultation</h2>
            <p style="margin-top: 6px; font-size: 0.9375rem; color: var(--muted-dark);">
              Share your goals and we will reply within ${WEBORA_CONFIG.stats.responseHours} business hours with clear next steps.
            </p>
          </div>
          <button type="button" class="modal-close" id="modal-close-btn" aria-label="Close consultation form">
            ${ICONS.close}
          </button>
        </div>
        ${getFormMarkup("modal")}
      </div>
    `;
    document.body.appendChild(modal);

    const closeBtn = document.getElementById("modal-close-btn");
    closeBtn.addEventListener("click", closeEnquiryModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeEnquiryModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("is-open")) {
        closeEnquiryModal();
      }
    });
  }

  function openEnquiryModal(preselectedService, ctaLabel) {
    const modal = document.getElementById("webora-modal");
    if (!modal) return;
    lastFocusedTrigger = document.activeElement;
    modal.hidden = false;
    requestAnimationFrame(() => modal.classList.add("is-open"));
    document.body.style.overflow = "hidden";

    const dialog = modal.querySelector(".modal-dialog");
    if (dialog) dialog.scrollTop = 0;

    const modalForm = document.getElementById("modal-form");
    if (modalForm) {
      modalForm.querySelectorAll('[aria-invalid="true"]').forEach((el) => el.removeAttribute("aria-invalid"));
      modalForm.querySelectorAll(".field-error").forEach((el) => { el.textContent = ""; });
      const modalStatus = document.getElementById("modal-status");
      if (modalStatus) {
        modalStatus.hidden = true;
        modalStatus.className = "form-status";
        modalStatus.innerHTML = "";
      }
    }

    const serviceSelect = document.getElementById("modal-service");
    if (serviceSelect) {
      if (preselectedService) {
        let matched = false;
        for (let i = 0; i < serviceSelect.options.length; i++) {
          if (serviceSelect.options[i].value.toLowerCase() === preselectedService.toLowerCase()) {
            serviceSelect.selectedIndex = i;
            matched = true;
            break;
          }
        }
        if (!matched) serviceSelect.selectedIndex = 0;
      } else {
        serviceSelect.selectedIndex = 0;
      }
    }

    const nameInput = document.getElementById("modal-name");
    if (nameInput) setTimeout(() => nameInput.focus(), 60);

    trackEvent("cta_click", { label: ctaLabel || "Modal Open", service: preselectedService || "" });
  }

  function closeEnquiryModal() {
    const modal = document.getElementById("webora-modal");
    if (!modal) return;
    modal.classList.remove("is-open");
    document.body.style.overflow = "";
    setTimeout(() => {
      if (!modal.classList.contains("is-open")) modal.hidden = true;
    }, 260);
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
      lastFocusedTrigger.focus();
    }
  }

  let modalTriggersBound = false;

  function bindModalTriggers() {
    if (modalTriggersBound) return;
    modalTriggersBound = true;

    document.addEventListener("click", (e) => {
      const targetEl = e.target instanceof Element ? e.target : (e.target && e.target.parentElement);
      if (!targetEl) return;

      const trigger = targetEl.closest("[data-open-modal]");
      if (trigger) {
        e.preventDefault();
        const service = trigger.getAttribute("data-service") || "";
        const label = trigger.getAttribute("data-cta-label") || trigger.textContent.trim();
        openEnquiryModal(service, label);
      }

      const waLink = targetEl.closest("[data-track-wa]");
      if (waLink) {
        trackEvent("whatsapp_click", { page: getCurrentFile() });
      }
    });
  }

  function copyTextSafely(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      return navigator.clipboard.writeText(text).catch(() => fallbackCopyText(text));
    }
    return Promise.resolve(fallbackCopyText(text));
  }

  function fallbackCopyText(text) {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    } catch {
      // Ignore copy errors if blocked
    }
  }

  function initForms() {
    const contactMount = document.getElementById("contact-form-mount");
    if (contactMount) {
      contactMount.innerHTML = getFormMarkup("contact");
    }

    document.querySelectorAll("form[data-webora-form]").forEach((form) => {
      const prefix = form.id.replace("-form", "");
      const nameEl = document.getElementById(`${prefix}-name`);
      const phoneEl = document.getElementById(`${prefix}-phone`);
      const emailEl = document.getElementById(`${prefix}-email`);
      const serviceEl = document.getElementById(`${prefix}-service`);
      const budgetEl = document.getElementById(`${prefix}-budget`);
      const msgEl = document.getElementById(`${prefix}-message`);
      const statusEl = document.getElementById(`${prefix}-status`);
      const submitBtn = form.querySelector("[data-submit-btn]");

      const fields = [
        { el: nameEl, errId: `${prefix}-name-err`, check: (v) => v.trim().length >= 2, msg: "Please enter your full name." },
        { el: phoneEl, errId: `${prefix}-phone-err`, check: (v) => v.replace(/\D/g, "").length >= 10, msg: "Enter a valid 10-digit phone or WhatsApp number." },
        { el: emailEl, errId: `${prefix}-email-err`, check: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()), msg: "Enter a valid email address." },
        { el: serviceEl, errId: `${prefix}-service-err`, check: (v) => v.trim() !== "", msg: "Please select a service." },
        { el: msgEl, errId: `${prefix}-message-err`, check: (v) => v.trim().length >= 3, msg: "Please share a short note about your project (at least 3 characters)." }
      ];

      fields.forEach((f) => {
        if (!f.el) return;
        const evt = f.el.tagName === "SELECT" ? "change" : "input";
        f.el.addEventListener(evt, () => {
          if (f.el.getAttribute("aria-invalid") === "true" && f.check(f.el.value)) {
            f.el.removeAttribute("aria-invalid");
            const errNode = document.getElementById(f.errId);
            if (errNode) errNode.textContent = "";
            if (!form.querySelector('[aria-invalid="true"]') && statusEl && statusEl.classList.contains("is-error")) {
              statusEl.hidden = true;
              statusEl.className = "form-status";
            }
          }
        });
      });

      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const hp = form.querySelector('input[name="website_url"]');
        if (hp && hp.value.trim() !== "") return;

        let hasError = false;
        fields.forEach((f) => {
          if (!f.el) return;
          const errNode = document.getElementById(f.errId);
          const valid = f.check(f.el.value);
          if (!valid) {
            hasError = true;
            f.el.setAttribute("aria-invalid", "true");
            if (errNode) errNode.textContent = f.msg;
          } else {
            f.el.removeAttribute("aria-invalid");
            if (errNode) errNode.textContent = "";
          }
        });

        if (hasError) {
          if (statusEl) {
            statusEl.hidden = false;
            statusEl.className = "form-status is-error";
            statusEl.textContent = "Please complete the highlighted fields above before submitting.";
          }
          const firstInvalid = form.querySelector('[aria-invalid="true"]');
          if (firstInvalid) {
            firstInvalid.scrollIntoView({ behavior: "smooth", block: "center" });
            firstInvalid.focus();
          }
          return;
        }

        const payload = {
          name: nameEl.value.trim(),
          phone: phoneEl.value.trim(),
          email: emailEl.value.trim(),
          service: serviceEl.value.trim(),
          budget: budgetEl ? budgetEl.value.trim() : "",
          message: msgEl.value.trim(),
          page: window.location.href,
          submittedAt: new Date().toISOString()
        };

        const originalBtnText = submitBtn ? submitBtn.textContent : "Request Free Consultation";
        const isLightSurface = Boolean(form.closest(".section-light, .section-white"));
        const altBtnClass = isLightSurface ? "btn-outline-light" : "btn-secondary";

        const waMessage = `Hello WEBORA, I am ${payload.name}.\nPhone: ${payload.phone}\nEmail: ${payload.email}\nService: ${payload.service}${payload.budget ? `\nBudget: ${payload.budget}` : ""}\nProject Details: ${payload.message}`;
        const waFallbackUrl = buildWhatsAppUrl(waMessage);
        const web3Key = (WEBORA_CONFIG.web3formsAccessKey || "").trim();
        const customEndpoint = (WEBORA_CONFIG.formEndpoint || "").trim();

        function saveEnquiryAndRedirect(mode) {
          const savedPayload = { ...payload, deliveryMode: mode, waMessage };
          try {
            window.sessionStorage.setItem("webora_last_enquiry", JSON.stringify(savedPayload));
          } catch {
            // Ignore sessionStorage errors
          }
          try {
            window.localStorage.setItem("webora_last_enquiry", JSON.stringify(savedPayload));
          } catch {
            // Ignore localStorage errors
          }
          form.reset();
          trackEvent("form_submit", { service: payload.service, mode });
          document.body.style.overflow = "";
          window.location.href = "thank-you.html";
        }

        if (web3Key !== "" || customEndpoint !== "") {
          if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = "Submitting request...";
          }
          if (statusEl) {
            statusEl.hidden = true;
            statusEl.className = "form-status";
          }

          try {
            const targetUrl = web3Key !== "" ? "https://api.web3forms.com/submit" : customEndpoint;
            const requestBody = web3Key !== ""
              ? {
                  access_key: web3Key,
                  subject: `New WEBORA Consultation: ${payload.service} (${payload.name})`,
                  from_name: "WEBORA Website",
                  replyto: payload.email,
                  name: payload.name,
                  phone: payload.phone,
                  email: payload.email,
                  service: payload.service,
                  budget: payload.budget || "Not specified",
                  message: payload.message,
                  page: payload.page
                }
              : payload;

            const res = await fetch(targetUrl, {
              method: "POST",
              headers: { "Content-Type": "application/json", Accept: "application/json" },
              body: JSON.stringify(requestBody)
            });
            const data = await res.json().catch(() => ({}));
            if (!res.ok || (web3Key !== "" && data && data.success === false)) {
              throw new Error((data && data.message) || "Submission failed");
            }

            saveEnquiryAndRedirect(web3Key !== "" ? "web3forms" : "endpoint");
          } catch (err) {
            if (statusEl) {
              statusEl.hidden = false;
              statusEl.className = "form-status is-error";
              statusEl.innerHTML = `
                <strong>Could not submit automatically right now.</strong> Send your request directly in one tap below:
                <div class="form-status-actions">
                  <a href="${waFallbackUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-sm" data-track-wa>Send on WhatsApp</a>
                  <a href="${WEBORA_CONFIG.phoneHref}" class="btn ${altBtnClass} btn-sm">Call ${escapeHtml(WEBORA_CONFIG.phone)}</a>
                </div>
              `;
              statusEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
            }
          } finally {
            if (submitBtn) {
              submitBtn.disabled = false;
              submitBtn.textContent = originalBtnText;
            }
          }
          return;
        }

        // Static / pre-key mode: save details & redirect cleanly to thank-you.html
        saveEnquiryAndRedirect("static");
      });
    });
  }

  function initThankYouPage() {
    const titleEl = document.getElementById("ty-title");
    if (!titleEl) return;

    let saved = null;
    try {
      const raw = window.sessionStorage.getItem("webora_last_enquiry") || window.localStorage.getItem("webora_last_enquiry");
      if (raw) saved = JSON.parse(raw);
    } catch {
      saved = null;
    }

    if (!saved || !saved.name) return;

    const subtitleEl = document.getElementById("ty-subtitle");
    const summarySection = document.getElementById("ty-summary-section");
    const summaryBox = document.getElementById("ty-summary-box");
    const waBtn = document.getElementById("ty-wa-btn");
    const emailBtn = document.getElementById("ty-email-btn");
    const copyBtn = document.getElementById("ty-copy-btn");

    titleEl.textContent = `Thank You, ${saved.name}! Your Consultation Request Is Ready.`;
    if (subtitleEl) {
      subtitleEl.textContent = (saved.deliveryMode === "web3forms" || saved.deliveryMode === "endpoint")
        ? `Your details for ${saved.service} have been sent to our team. We will contact you within ${WEBORA_CONFIG.stats.responseHours} business hours—or tap WhatsApp below for an immediate chat.`
        : `Your details for ${saved.service} are prepared below. Tap WhatsApp or Email now so our team receives your enquiry immediately (reply within ${WEBORA_CONFIG.stats.responseHours} business hours).`;
    }

    const msgText = saved.waMessage || `Hello WEBORA, I am ${saved.name}.\nPhone: ${saved.phone}\nEmail: ${saved.email}\nService: ${saved.service}${saved.budget ? `\nBudget: ${saved.budget}` : ""}\nProject Details: ${saved.message}`;

    if (waBtn) waBtn.href = buildWhatsAppUrl(msgText);
    if (emailBtn) {
      emailBtn.href = `mailto:${encodeURIComponent(WEBORA_CONFIG.email)}?subject=${encodeURIComponent("Free Consultation Request - " + saved.service)}&body=${encodeURIComponent(msgText)}`;
    }
    if (copyBtn) {
      copyBtn.hidden = false;
      copyBtn.addEventListener("click", () => {
        copyTextSafely(msgText).then(() => {
          copyBtn.textContent = "Copied Summary!";
          setTimeout(() => { copyBtn.textContent = "Copy Enquiry Summary"; }, 2000);
        });
      });
    }

    if (summarySection && summaryBox) {
      summarySection.hidden = false;
      summaryBox.innerHTML = `
        <div><strong>Name:</strong> ${escapeHtml(saved.name)}</div>
        <div><strong>Phone / WhatsApp:</strong> ${escapeHtml(saved.phone)}</div>
        <div><strong>Email:</strong> ${escapeHtml(saved.email)}</div>
        <div><strong>Service Required:</strong> ${escapeHtml(saved.service)}</div>
        ${saved.budget ? `<div><strong>Estimated Budget:</strong> ${escapeHtml(saved.budget)}</div>` : ""}
        <div><strong>Project Details:</strong> ${escapeHtml(saved.message)}</div>
      `;
    }
  }

  /* ---------- FAQ Accordion ---------- */
  function initAccordions() {
    document.querySelectorAll(".faq-trigger").forEach((btn) => {
      btn.addEventListener("click", () => {
        const panelId = btn.getAttribute("aria-controls");
        const panel = document.getElementById(panelId);
        if (!panel) return;
        const expanded = btn.getAttribute("aria-expanded") === "true";

        const parentList = btn.closest(".faq-list");
        if (parentList) {
          parentList.querySelectorAll(".faq-trigger").forEach((otherBtn) => {
            if (otherBtn !== btn) {
              otherBtn.setAttribute("aria-expanded", "false");
              const otherPanel = document.getElementById(otherBtn.getAttribute("aria-controls"));
              if (otherPanel) otherPanel.classList.remove("is-open");
            }
          });
        }

        btn.setAttribute("aria-expanded", String(!expanded));
        panel.classList.toggle("is-open", !expanded);
      });
    });
  }

  /* ---------- Animated Counters & Scroll Reveals ---------- */
  function initAnimations() {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const counters = document.querySelectorAll("[data-counter]");
    counters.forEach((el) => {
      const configKey = el.getAttribute("data-stat");
      if (configKey && WEBORA_CONFIG.stats[configKey] !== undefined) {
        el.setAttribute("data-counter", String(WEBORA_CONFIG.stats[configKey]));
      }
    });

    function animateCounter(el) {
      const target = parseInt(el.getAttribute("data-counter"), 10);
      const suffix = el.getAttribute("data-suffix") || "";
      const prefix = el.getAttribute("data-prefix") || "";
      if (isNaN(target)) return;
      if (prefersReduced) {
        el.textContent = `${prefix}${target}${suffix}`;
        return;
      }
      const duration = 900;
      const start = performance.now();
      function frame(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const val = Math.round(target * eased);
        el.textContent = `${prefix}${val}${suffix}`;
        if (progress < 1) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    }

    if ("IntersectionObserver" in window && !prefersReduced) {
      const revealObs = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });

      document.querySelectorAll(".reveal").forEach((el) => revealObs.observe(el));

      const counterObs = new IntersectionObserver((entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.25 });

      counters.forEach((el) => counterObs.observe(el));
    } else {
      document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
      counters.forEach((el) => {
        const target = el.getAttribute("data-counter");
        const suffix = el.getAttribute("data-suffix") || "";
        const prefix = el.getAttribute("data-prefix") || "";
        el.textContent = `${prefix}${target}${suffix}`;
      });
    }
  }

  /* ---------- Portfolio Filtering ---------- */
  function initPortfolioFilter() {
    const grid = document.getElementById("portfolio-grid");
    const filterButtons = document.querySelectorAll("[data-portfolio-filter]");
    if (!grid || filterButtons.length === 0) return;

    function renderGrid(filterSlug) {
      const items = filterSlug === "all"
        ? WEBORA_SAMPLE_DATA.portfolio
        : WEBORA_SAMPLE_DATA.portfolio.filter((p) => p.categorySlug === filterSlug);

      if (items.length === 0) {
        grid.innerHTML = '<div class="empty-state">No projects found in this category.</div>';
        return;
      }

      grid.innerHTML = items.map((item) => `
        <article class="portfolio-card">
          <div class="portfolio-thumb">
            ${item.image
              ? `<img src="${item.image}" alt="${escapeHtml(item.title)}" loading="lazy" style="width: 100%; height: 100%; object-fit: cover;">`
              : `<div class="portfolio-visual ${item.visualClass}">
              <div class="pv-chrome">
                <span>${escapeHtml(item.domain)}</span>
                <span>${escapeHtml(item.city)}</span>
              </div>
              <div class="pv-frame">
                <div class="pv-frame-title">${escapeHtml(item.title)}</div>
                <div class="pv-frame-bar"></div>
              </div>
            </div>`
            }
            <div class="portfolio-overlay">
              <span class="overlay-cat">${escapeHtml(item.category)}</span>
              <span class="overlay-metric">${escapeHtml(item.result)}</span>
            </div>
          </div>
          <div class="portfolio-body">
            <div class="meta-line">
              <span>${escapeHtml(item.category)}</span>
              <span aria-hidden="true">·</span>
              <span>${escapeHtml(item.city)}</span>
            </div>
            <h3 class="card-title">${escapeHtml(item.title)}</h3>
            <p class="card-desc">${escapeHtml(item.summary)}</p>
            <p class="portfolio-result">${escapeHtml(item.result)}</p>
            <a href="${item.url}" class="card-link">View Case Study ${ICONS.arrowRight}</a>
          </div>
        </article>
      `).join("");
    }

    function applyFilter(slug, updateHash) {
      filterButtons.forEach((btn) => {
        const active = btn.getAttribute("data-portfolio-filter") === slug;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", String(active));
      });
      renderGrid(slug);
      if (updateHash) {
        history.replaceState(null, "", slug === "all" ? "#all" : `#filter=${slug}`);
      }
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        applyFilter(btn.getAttribute("data-portfolio-filter"), true);
      });
    });

    const hash = window.location.hash.replace("#filter=", "").replace("#", "");
    const validSlugs = ["all", "website-design", "ecommerce", "landing-page", "redesign"];
    const initial = validSlugs.includes(hash) ? hash : "all";
    applyFilter(initial, false);
  }

  /* ---------- Blog Loader (Home + Blog + Category Pages) ---------- */
  function renderBlogCard(post) {
    const thumbHtml = post.featuredImage
      ? `<img src="${escapeHtml(post.featuredImage)}" alt="${escapeHtml(post.imageAlt || post.title)}" width="640" height="360" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';">
         <div class="blog-thumb-fallback" style="display:none;"><span>${escapeHtml(post.category)}</span><strong>${escapeHtml(post.title)}</strong></div>`
      : `<div class="blog-thumb-fallback"><span>${escapeHtml(post.category)}</span><strong>${escapeHtml(post.title)}</strong></div>`;

    return `
      <article class="blog-card">
        <a href="post-${escapeHtml(post.slug)}.html" class="blog-thumb" aria-label="${escapeHtml(post.title)}">
          ${thumbHtml}
        </a>
        <div class="blog-card-body">
          <div class="meta-line">
            <span>${escapeHtml(post.category)}</span>
            <span aria-hidden="true">·</span>
            <span>${escapeHtml(post.publishDate)}</span>
            <span aria-hidden="true">·</span>
            <span>${escapeHtml(post.readingTime || "5 min read")}</span>
          </div>
          <h3 class="blog-card-title">
            <a href="post-${escapeHtml(post.slug)}.html">${escapeHtml(post.title)}</a>
          </h3>
          <p class="blog-card-excerpt">${escapeHtml(post.excerpt)}</p>
          <a href="post-${escapeHtml(post.slug)}.html" class="card-link" style="margin-top: auto;">Read Article ${ICONS.arrowRight}</a>
        </div>
      </article>
    `;
  }

  async function loadHomeBlogPosts() {
    const mount = document.getElementById("home-blog-grid");
    if (!mount) return;

    let posts = [];
    try {
      const res = await fetch("blog-index.json", { cache: "no-store" });
      if (!res.ok) throw new Error("No blog index");
      const data = await res.json();
      posts = Array.isArray(data) ? data : (data.posts || []);
    } catch (e) {
      posts = Array.isArray(WEBORA_SAMPLE_DATA.blogPosts) ? WEBORA_SAMPLE_DATA.blogPosts : [];
    }

    if (posts.length === 0) {
      posts = Array.isArray(WEBORA_SAMPLE_DATA.blogPosts) ? WEBORA_SAMPLE_DATA.blogPosts : [];
    }

    if (posts.length === 0) {
      mount.innerHTML = `
        <div class="empty-state" style="grid-column: 1 / -1;">
          <p><strong>Our editorial guides are publishing daily.</strong></p>
          <p style="margin-top: 8px;">Check the <a href="blog.html" style="text-decoration: underline;">Blog Archive</a> or request a free consultation for tailored advice.</p>
        </div>
      `;
      return;
    }

    mount.innerHTML = posts.slice(0, 3).map(renderBlogCard).join("");
  }

  async function initBlogListing() {
    const grid = document.getElementById("blog-list-grid");
    if (!grid) return;

    const searchInput = document.getElementById("blog-search-input");
    const catButtons = document.querySelectorAll("[data-blog-category]");
    const featuredMount = document.getElementById("blog-featured-mount");
    const paginationMount = document.getElementById("blog-pagination");
    const defaultCategory = grid.getAttribute("data-default-category") || "all";
    const PER_PAGE = 9;

    let allPosts = [];
    let activeCategory = defaultCategory;
    let searchTerm = "";
    let currentPage = 1;

    try {
      const res = await fetch("blog-index.json", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        allPosts = Array.isArray(data) ? data : (data.posts || []);
      }
    } catch (e) {
      allPosts = [];
    }

    if (allPosts.length === 0 && Array.isArray(WEBORA_SAMPLE_DATA.blogPosts)) {
      allPosts = WEBORA_SAMPLE_DATA.blogPosts.slice();
    }

    function render() {
      const filtered = allPosts.filter((post) => {
        const matchCat = activeCategory === "all" || post.categorySlug === activeCategory || post.category === activeCategory;
        const q = searchTerm.trim().toLowerCase();
        const matchSearch = !q ||
          (post.title || "").toLowerCase().includes(q) ||
          (post.excerpt || "").toLowerCase().includes(q) ||
          (post.category || "").toLowerCase().includes(q) ||
          (Array.isArray(post.tags) && post.tags.join(" ").toLowerCase().includes(q));
        return matchCat && matchSearch;
      });

      if (featuredMount) {
        const featured = filtered.find((p) => p.featured) || filtered[0];
        if (featured && currentPage === 1 && !searchTerm && activeCategory === "all") {
          featuredMount.innerHTML = `
            <article class="featured-post-card">
              <a href="post-${escapeHtml(featured.slug)}.html" class="blog-thumb" style="aspect-ratio: auto; min-height: 260px;">
                ${featured.featuredImage
                  ? `<img src="${escapeHtml(featured.featuredImage)}" alt="${escapeHtml(featured.imageAlt || featured.title)}" width="720" height="420" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';"><div class="blog-thumb-fallback" style="display:none;"><span>Featured Article · ${escapeHtml(featured.category)}</span><strong>${escapeHtml(featured.title)}</strong></div>`
                  : `<div class="blog-thumb-fallback"><span>Featured Article · ${escapeHtml(featured.category)}</span><strong>${escapeHtml(featured.title)}</strong></div>`}
              </a>
              <div class="blog-card-body" style="justify-content: center;">
                <div class="meta-line">
                  <span>Featured</span>
                  <span aria-hidden="true">·</span>
                  <span>${escapeHtml(featured.category)}</span>
                  <span aria-hidden="true">·</span>
                  <span>${escapeHtml(featured.publishDate)}</span>
                </div>
                <h2 style="font-size: 1.625rem; margin-bottom: 12px;">
                  <a href="post-${escapeHtml(featured.slug)}.html">${escapeHtml(featured.title)}</a>
                </h2>
                <p class="blog-card-excerpt">${escapeHtml(featured.excerpt)}</p>
                <a href="post-${escapeHtml(featured.slug)}.html" class="card-link">Read Featured Guide ${ICONS.arrowRight}</a>
              </div>
            </article>
          `;
        } else {
          featuredMount.innerHTML = "";
        }
      }

      if (filtered.length === 0) {
        grid.innerHTML = `<div class="empty-state" style="grid-column: 1 / -1;">No published articles match your filter yet. Try clearing the search or explore our services.</div>`;
        if (paginationMount) paginationMount.innerHTML = "";
        return;
      }

      const totalPages = Math.ceil(filtered.length / PER_PAGE);
      if (currentPage > totalPages) currentPage = 1;
      const start = (currentPage - 1) * PER_PAGE;
      const pageItems = filtered.slice(start, start + PER_PAGE);

      grid.innerHTML = pageItems.map(renderBlogCard).join("");

      if (paginationMount) {
        if (totalPages <= 1) {
          paginationMount.innerHTML = "";
        } else {
          let html = "";
          for (let i = 1; i <= totalPages; i++) {
            html += `<button type="button" class="page-btn ${i === currentPage ? "is-active" : ""}" data-page="${i}">${i}</button>`;
          }
          paginationMount.innerHTML = html;
          paginationMount.querySelectorAll("[data-page]").forEach((btn) => {
            btn.addEventListener("click", () => {
              currentPage = parseInt(btn.getAttribute("data-page"), 10);
              render();
              grid.scrollIntoView({ behavior: "smooth", block: "start" });
            });
          });
        }
      }
    }

    catButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.getAttribute("data-blog-category");
        currentPage = 1;
        catButtons.forEach((b) => b.classList.toggle("is-active", b === btn));
        render();
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        searchTerm = e.target.value;
        currentPage = 1;
        render();
      });
    }

    render();
  }

  /* ---------- Blog Post TOC, Smooth Scroll, Active Highlight & Share Buttons ---------- */
  function initBlogPost() {
    const content = document.getElementById("article-body");
    const tocList = document.getElementById("article-toc-list");

    if (content) {
      // Ensure consistent layout classes & order even on pre-built pages
      const articleLayout = content.closest(".article-layout");
      if (articleLayout) {
        const mainCol = content.parentElement;
        if (mainCol && !mainCol.classList.contains("article-main")) {
          mainCol.classList.add("article-main");
        }
        const aside = articleLayout.querySelector("aside");
        if (aside) {
          aside.classList.add("article-toc-sidebar");
          const sidebarCta = aside.querySelector(".toc-box > div");
          if (sidebarCta) sidebarCta.remove();
          const sidebarTitle = aside.querySelector(".toc-title");
          if (sidebarTitle) sidebarTitle.textContent = "In this article";
        }
        if (mainCol && !mainCol.querySelector(".post-cta-box")) {
          const ctaEl = document.createElement("div");
          ctaEl.className = "post-cta-box";
          ctaEl.setAttribute("aria-label", "Consultation Call to Action");
          ctaEl.innerHTML = `
            <div class="post-cta-copy">
              <span class="section-kicker" style="margin-bottom: 6px;">Free Website Audit &amp; Consultation</span>
              <h2>Need help turning your website into a steady enquiry channel?</h2>
              <p>Get a practical review of your site's speed, local SEO, and mobile lead flow with clear pricing from WEBORA.</p>
            </div>
            <div class="post-cta-actions">
              <button type="button" class="btn btn-primary btn-lg" data-open-modal data-service="Free Website Audit" data-cta-label="Post Consultation CTA">
                Get Free Consultation
              </button>
              <a href="${buildWhatsAppUrl()}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp btn-lg" data-config-href="whatsapp" data-track-wa>
                Chat on WhatsApp
              </a>
            </div>
          `;
          content.insertAdjacentElement("afterend", ctaEl);
          bindModalTriggers();
        }
      }

      // Normalize hero header order (H1 before author/date/reading time) if needed
      const heroContainer = document.querySelector(".page-hero .container");
      if (heroContainer) {
        const heroH1 = heroContainer.querySelector("h1");
        const heroMeta = heroContainer.querySelector(".meta-line");
        if (heroH1 && heroMeta && heroMeta.compareDocumentPosition(heroH1) & Node.DOCUMENT_POSITION_FOLLOWING) {
          heroContainer.insertBefore(heroH1, heroMeta);
        }
      }

      // Remove trailing bottom CTA banner if it appears after Related Articles
      const bottomBanner = document.querySelector("main > section.cta-banner");
      if (bottomBanner) bottomBanner.remove();

      const headings = Array.from(content.querySelectorAll("h2, h3"));
      const sidebar = document.getElementById("article-toc-sidebar") || (articleLayout && articleLayout.querySelector("aside"));

      if (headings.length === 0) {
        if (sidebar) sidebar.style.display = "none";
      } else {
        const tocItems = headings.map((h, idx) => {
          if (!h.id) {
            const slug = h.textContent.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
            h.id = `sec-${idx}-${slug || "section"}`;
          }
          return {
            id: h.id,
            text: h.textContent.trim(),
            isH3: h.tagName.toLowerCase() === "h3",
            el: h
          };
        });

        const linksHtml = tocItems.map((item) => (
          `<a href="#${escapeHtml(item.id)}" class="toc-link ${item.isH3 ? "is-h3" : ""}" data-toc-target="${escapeHtml(item.id)}">${escapeHtml(item.text)}</a>`
        )).join("");

        // Populate Desktop Sticky Sidebar TOC
        if (tocList) {
          tocList.innerHTML = linksHtml;
        }

        // Build & insert Mobile Collapsible TOC after featured image + first intro paragraph, before first H2
        const existingMobileToc = document.getElementById("article-toc-mobile");
        if (existingMobileToc) existingMobileToc.remove();

        const mobileToc = document.createElement("nav");
        mobileToc.className = "toc-mobile-box";
        mobileToc.id = "article-toc-mobile";
        mobileToc.setAttribute("aria-label", "In this article");
        mobileToc.innerHTML = `
          <button type="button" class="toc-mobile-toggle" aria-expanded="false" aria-controls="article-toc-mobile-panel">
            <span>In this article</span>
            <svg class="toc-mobile-chevron" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M5 7.5L10 12.5L15 7.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
          <div class="toc-mobile-panel" id="article-toc-mobile-panel" hidden>
            <div class="toc-list">${linksHtml}</div>
          </div>
        `;

        const firstH2 = content.querySelector("h2");
        const firstP = content.querySelector("p");
        if (firstP && (!firstH2 || (firstP.compareDocumentPosition(firstH2) & Node.DOCUMENT_POSITION_FOLLOWING))) {
          firstP.insertAdjacentElement("afterend", mobileToc);
        } else if (firstH2) {
          firstH2.insertAdjacentElement("beforebegin", mobileToc);
        } else {
          content.prepend(mobileToc);
        }

        const toggleBtn = mobileToc.querySelector(".toc-mobile-toggle");
        const mobilePanel = mobileToc.querySelector(".toc-mobile-panel");
        toggleBtn.addEventListener("click", () => {
          const isOpen = toggleBtn.getAttribute("aria-expanded") === "true";
          const nextState = !isOpen;
          toggleBtn.setAttribute("aria-expanded", String(nextState));
          mobileToc.classList.toggle("is-open", nextState);
          mobilePanel.hidden = !nextState;
        });

        // Active section highlight helper
        function setActiveToc(activeId) {
          document.querySelectorAll(".toc-link[data-toc-target]").forEach((link) => {
            const match = link.getAttribute("data-toc-target") === activeId;
            link.classList.toggle("is-active", match);
            if (match) {
              link.setAttribute("aria-current", "location");
            } else {
              link.removeAttribute("aria-current");
            }
          });
        }

        // Smooth scroll for TOC links
        const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        document.querySelectorAll(".toc-link[data-toc-target]").forEach((link) => {
          link.addEventListener("click", (e) => {
            const targetId = link.getAttribute("data-toc-target");
            const targetEl = document.getElementById(targetId);
            if (!targetEl) return;
            e.preventDefault();
            targetEl.scrollIntoView({
              behavior: prefersReduced ? "auto" : "smooth",
              block: "start"
            });
            if (history.replaceState) {
              history.replaceState(null, "", `#${targetId}`);
            }
            setActiveToc(targetId);
          });
        });

        // Scroll-spy for desktop sticky sidebar active section highlight
        let scrollTicking = false;
        function updateActiveOnScroll() {
          scrollTicking = false;
          const scrollThreshold = 132;
          let activeId = tocItems[0].id;

          const nearBottom = (window.innerHeight + window.scrollY) >= (document.documentElement.scrollHeight - 48);
          if (nearBottom) {
            activeId = tocItems[tocItems.length - 1].id;
          } else {
            for (let i = 0; i < tocItems.length; i++) {
              const rect = tocItems[i].el.getBoundingClientRect();
              if (rect.top <= scrollThreshold) {
                activeId = tocItems[i].id;
              } else {
                break;
              }
            }
          }
          setActiveToc(activeId);
        }

        function onScrollSpy() {
          if (!scrollTicking) {
            scrollTicking = true;
            window.requestAnimationFrame(updateActiveOnScroll);
          }
        }

        window.addEventListener("scroll", onScrollSpy, { passive: true });
        window.addEventListener("resize", onScrollSpy, { passive: true });
        updateActiveOnScroll();
      }
    }

    const pageUrl = encodeURIComponent(window.location.href);
    const pageTitle = encodeURIComponent(document.title);
    document.querySelectorAll("[data-share]").forEach((el) => {
      const net = el.getAttribute("data-share");
      if (net === "whatsapp") el.href = `https://wa.me/?text=${pageTitle}%20${pageUrl}`;
      if (net === "facebook") el.href = `https://www.facebook.com/sharer/sharer.php?u=${pageUrl}`;
      if (net === "linkedin") el.href = `https://www.linkedin.com/sharing/share-offsite/?url=${pageUrl}`;
      if (net === "x") el.href = `https://twitter.com/intent/tweet?url=${pageUrl}&text=${pageTitle}`;
    });
  }

  /* ---------- Bootstrap ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    initAnalytics();
    renderHeader();
    renderFooter();
    renderFloatingWidgets();
    renderEnquiryModal();
    syncConfigPlaceholders();
    bindModalTriggers();
    initForms();
    initAccordions();
    initAnimations();
    initPortfolioFilter();
    loadHomeBlogPosts();
    initBlogListing();
    initBlogPost();
    initThankYouPage();
  });
})();
