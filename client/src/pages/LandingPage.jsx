// src/pages/LandingPage.jsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../auth/firebase";
import { useAuth } from "../auth/useAuth";
import { fmt } from "../utils/formatters";
const API = import.meta.env.VITE_API_URL || "http://localhost:5000";

const CATEGORIES = [
  {
    title: "Home Gym Hardware",
    desc: "Professional-grade equipment, curated for your space.",
    tag: "EQUIPMENT",
    bg: "bg-stone-900", text: "text-white", sub: "text-stone-400",
    btn: "border-stone-600 text-stone-300 hover:bg-stone-800",
    filter: "Equipment",
  },
  {
    title: "Certified Nutrition",
    desc: "100% authenticated supplements, sourced direct.",
    tag: "NUTRITION",
    bg: "bg-stone-100", text: "text-stone-900", sub: "text-stone-500",
    btn: "border-stone-300 text-stone-700 hover:bg-stone-200",
    filter: "Nutrition",
  },
  {
    title: "Digital Coaching",
    desc: "Personalized plans built around your goals.",
    tag: "PROGRAMS",
    bg: "bg-stone-200", text: "text-stone-900", sub: "text-stone-500",
    btn: "border-stone-400 text-stone-700 hover:bg-stone-300",
    filter: "Programs",
  },
];

const PROGRAMS = [
  { name: "Weight Loss", duration: "12 Weeks", desc: "Caloric-deficit nutrition + cardio-focused programming", level: "Beginner to Intermediate" },
  { name: "Muscle Building", duration: "16 Weeks", desc: "Progressive overload training + protein-optimized meal plans", level: "Intermediate to Advanced" },
  { name: "Mobility & Recovery", duration: "8 Weeks", desc: "Flexibility-first programming, ideal for desk workers", level: "All Levels" },
];

const TESTIMONIALS = [
  { quote: "FitMart replaced three different subscriptions for me. Equipment, nutrition and coaching — finally in one place.", name: "Aditya P.", role: "Home Gym Enthusiast" },
  { quote: "The authenticity guarantee is real. I've never doubted a single supplement I've ordered here.", name: "Ananya D.", role: "Fitness Coach" },
  { quote: "Set up a complete home gym through FitMart. The setup guide that came with it was genuinely useful.", name: "Sahil J.", role: "Recreational Athlete" },
];

export default function LandingPage() {
  const navigate = useNavigate();
  const [scrollY, setScrollY] = useState(0);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [visible, setVisible] = useState(false);

  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [backendError, setBackendError] = useState(false);

  useEffect(() => {
    document.title = "FitMart - Fitness & Nutrition Store";
  }, []);

  useEffect(() => {
    setTimeout(() => setVisible(true), 100);
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setActiveTestimonial(p => (p + 1) % TESTIMONIALS.length), 4000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    (async () => {
      setLoadingProducts(true);
      setBackendError(false);
      try {
        const res = await fetch(`${API}/api/products?all=true`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setProducts(data.map(p => ({ ...p, id: p.productId || p.id })));
      } catch (err) {
        console.error("Error loading products:", err);
        setBackendError(true);
        setProducts([]);
      } finally {
        setLoadingProducts(false);
      }
    })();
  }, []);

  const navOpaque = scrollY > 60;

  return (
    <div className="min-h-screen bg-white font-['DM_Sans',sans-serif] overflow-x-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=DM+Serif+Display:ital@0;1&display=swap');
        .fade-up { opacity:0; transform:translateY(28px); transition:opacity .7s ease,transform .7s ease; }
        .fade-up.visible { opacity:1; transform:translateY(0); }
        .delay-1 { transition-delay:.1s; }
        .delay-2 { transition-delay:.25s; }
        .delay-3 { transition-delay:.4s; }
        .delay-4 { transition-delay:.55s; }
        .hero-line { overflow:hidden; }
        .slide-up { display:inline-block; transform:translateY(100%); transition:transform .8s cubic-bezier(.16,1,.3,1); }
        .slide-up.visible { transform:translateY(0); }
        .cat-card { transition:transform .35s ease,box-shadow .35s ease; }
        @media(hover:hover){ .cat-card:hover { transform:translateY(-4px); box-shadow:0 20px 40px rgba(0,0,0,.1); } }
        .testimonial-enter { animation:tFadeIn .6s ease forwards; }
        @keyframes tFadeIn { from{opacity:0;transform:translateY(10px)} to{opacity:1;transform:translateY(0)} }
      `}</style>

      {/* ── NAVBAR ── */}
      <LandingNav isOpaque={navOpaque} />

      {/* ── HERO ── */}
      <section className="min-h-screen flex flex-col justify-center pt-16 bg-stone-50 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: "linear-gradient(#000 1px,transparent 1px),linear-gradient(90deg,#000 1px,transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-24 relative z-10 w-full">
          <div className="max-w-4xl">

            {/* Badge */}
            <div className={`fade-up ${visible ? "visible" : ""} delay-1 mb-5 sm:mb-6`}>
              <span className="inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase
                               text-stone-500 border border-stone-200 px-3 py-1.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-stone-400 animate-pulse" />
                Fitness Marketplace for Everyone
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-['DM_Serif_Display'] text-[2.4rem] sm:text-6xl md:text-7xl lg:text-8xl
                           text-stone-900 leading-[1.05] mb-5 sm:mb-6 tracking-tight">
              <div className="hero-line">
                <span className={`slide-up ${visible ? "visible" : ""} delay-1`}>
                  Everything fitness.
                </span>
              </div>
              <div className="hero-line">
                <span className={`slide-up ${visible ? "visible" : ""} delay-2`}>
                  Nothing <em className="not-italic text-stone-400">extra.</em>
                </span>
              </div>
            </h1>

            {/* Subheading */}
            <p className={`fade-up ${visible ? "visible" : ""} delay-3 text-base sm:text-lg text-stone-500
                           max-w-xl leading-relaxed mb-8 sm:mb-10`}>
              Curated equipment, verified nutrition, and digital coaching — built for people
              who take their health seriously.
            </p>

            {/* CTA buttons */}
            <div className={`fade-up ${visible ? "visible" : ""} delay-4
                             flex flex-col sm:flex-row gap-3`}>
              <button
                onClick={() => navigate(auth.currentUser ? "/home" : "/auth")}
                className="bg-stone-900 text-white text-sm px-8 py-3.5 rounded-full
                           hover:bg-stone-700 transition-colors w-full sm:w-auto text-center
                           min-h-12 active:scale-[0.98]"
              >
                Start Shopping
              </button>
              <a href="#categories" className="rounded-full border border-stone-300 px-8 py-3.5 text-sm text-stone-800 hover:bg-white">
                Shop by category
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── CATEGORIES ── */}
      <section id="categories" className="py-12 sm:py-24 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="mb-10 sm:mb-14">
            <p className="text-xs tracking-[0.2em] uppercase text-stone-400 mb-3">What We Offer</p>
            <h2 className="font-['DM_Serif_Display'] text-3xl sm:text-4xl md:text-5xl text-stone-900">
              Shop by category
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {CATEGORIES.map((c, i) => (
              <div
                key={i}
                className={`cat-card rounded-2xl p-6 sm:p-8 md:p-10 flex flex-col justify-between
                              min-h-56 sm:min-h-64 md:min-h-72 cursor-pointer ${c.bg}`}
                onClick={() => navigate("/home", { state: { category: c.filter } })}
              >
                <div>
                  <span className={`text-[10px] tracking-[0.2em] uppercase font-medium
                                      ${c.sub} mb-3 sm:mb-4 block`}>
                    {c.tag}
                  </span>
                  <h3 className={`font-['DM_Serif_Display'] text-2xl md:text-3xl ${c.text}
                                    leading-snug mb-2 sm:mb-3`}>
                    {c.title}
                  </h3>
                  <p className={`text-sm leading-relaxed ${c.sub}`}>{c.desc}</p>
                </div>
                <button
                  className={`mt-6 sm:mt-8 self-start text-xs border px-5 py-2.5 rounded-full
                                transition-colors ${c.btn} min-h-10 active:scale-[0.97]`}
                  onClick={e => {
                    e.stopPropagation();
                    navigate("/home", { state: { category: c.filter } });
                  }}
                >
                  Browse →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* ── FEATURED PRODUCTS (first 4) ── */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="mb-6 sm:mb-8">
            <p className="text-xs tracking-[0.2em] uppercase text-stone-400 mb-2">Featured</p>
            <h2 className="font-['DM_Serif_Display'] text-2xl sm:text-3xl md:text-4xl text-stone-900">
              Popular products
            </h2>
          </div>

          {loadingProducts ? (
            <div className="text-center py-12 text-stone-400">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-4
                              border-stone-300 border-t-stone-900 mb-4" />
              <p className="text-sm">Loading products...</p>
            </div>
          ) : backendError ? (
            <div className="text-center py-12 text-stone-400">
              <p className="text-3xl mb-2">🔌</p>
              <p className="text-sm mb-1">Cannot connect to the server</p>
              <p className="text-xs">Make sure the backend is running on port 5000</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
              {products.slice(0, 4).map((p) => (
                <div key={p.productId || p.id}
                  onClick={() => navigate(`/product/${p.productId || p.id}`)}
                  className="bg-white border border-stone-100 rounded-2xl overflow-hidden cursor-pointer hover:shadow-lg transition-all duration-200">
                  <div className="relative bg-stone-100 aspect-square flex items-center justify-center overflow-hidden">
                    {p.image ? (
                      <img src={p.image} alt={p.name} className="w-full h-full object-cover" onError={e => { e.currentTarget.onerror = null; e.currentTarget.style.display = 'none'; }} />
                    ) : (
                      <div className="text-4xl opacity-20 select-none">
                        {p.category === "Nutrition" ? "🧴" : p.category === "Wearables" ? "⌚" : "🏋️"}
                      </div>
                    )}
                  </div>
                  <div className="p-3 text-left">
                    <p className="text-[10px] text-stone-400 mb-1 truncate">{p.brand}</p>
                    <h3 className="text-sm font-medium text-stone-900 mb-1 line-clamp-2">{p.name}</h3>
                    <div className="text-sm font-semibold text-stone-900">{fmt(p.price)}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── PROGRAMS ── */}
      <section id="programs" className="py-16 sm:py-24 bg-stone-50 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="mb-10 sm:mb-14">
            <p className="text-xs tracking-[0.2em] uppercase text-stone-400 mb-3">Digital Coaching</p>
            <h2 className="font-['DM_Serif_Display'] text-3xl sm:text-4xl md:text-5xl text-stone-900">
              Our programs
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {PROGRAMS.map((program, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-6 sm:p-8 border border-stone-200 hover:shadow-lg
                           transition-all cursor-pointer active:scale-[0.99]"
                onClick={() => navigate(auth.currentUser ? "/home" : "/auth")}
              >
                <span className="text-[10px] tracking-[0.2em] uppercase text-stone-400 mb-3 block">
                  {program.level}
                </span>
                <h3 className="font-['DM_Serif_Display'] text-2xl text-stone-900 mb-2">
                  {program.name}
                </h3>
                <p className="text-sm text-stone-500 mb-3 sm:mb-4">{program.duration}</p>
                <p className="text-sm text-stone-600 leading-relaxed mb-5 sm:mb-6">{program.desc}</p>
                <button className="text-xs border border-stone-300 text-stone-700 px-5 py-2.5
                                     rounded-full hover:bg-stone-900 hover:text-white hover:border-stone-900
                                     transition-all min-h-10 active:scale-[0.97]">
                  Learn More →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURE STRIP ── */}
      <section className="py-14 sm:py-20 bg-stone-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12
                            divide-y divide-stone-800 md:divide-y-0 md:divide-x md:divide-stone-800">
            {[
              { icon: "✓", title: "100% Genuine Products", desc: "Premium products sourced from trusted brands with verified quality and authenticity." },
              { icon: "⚡︎", title: "Fast & Reliable Delivery", desc: "Quick order processing with reliable delivery and real-time shipment updates." },
              { icon: "◎", title: "Fitness Made Simple", desc: "Discover the right supplements, fitness essentials, and guidance to support your goals." },
            ].map((f, i) => (
              <div key={i} className={`flex flex-col gap-3 ${i > 0 ? "pt-8 md:pt-0 md:pl-12" : ""}`}>
                <span className="text-stone-400 text-lg">{f.icon}</span>
                <h3 className="font-['DM_Serif_Display'] text-xl">{f.title}</h3>
                <p className="text-sm text-stone-400 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" aria-labelledby="about-title" className="scroll-mt-16 bg-white py-14 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-9 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-10">
          <div>
            <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-stone-600">
              <span className="h-0.5 w-8 bg-orange-600" /> About FitMart
            </p>
            <h2 id="about-title" className="max-w-lg font-['DM_Serif_Display'] text-4xl leading-[1.08] tracking-tight text-stone-900 sm:text-5xl xl:text-6xl">
              Fitness essentials for every goal
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-stone-600 sm:text-lg">
              Whether you're starting a fitness routine or upgrading your home gym, you can
              use FitMart to compare equipment, shop for supplements, and find coaching
              that fits your goals.
            </p>
            <dl className="mt-8 grid max-w-md grid-cols-2 divide-x divide-stone-200 border-t border-stone-200 pt-6">
              {[
                { label: "Founded", value: "2026" },
                { label: "Happy Customers", value: "10+" },
              ].map(({ label, value }) => (
                <div key={label} className="flex flex-col-reverse gap-1 last:pl-6 sm:last:pl-10">
                  <dt className="text-sm text-stone-600">{label}</dt>
                  <dd className="font-['DM_Serif_Display'] text-3xl text-stone-900 sm:text-4xl">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <img src="/fitness-studio.svg" width="640" height="520" loading="lazy" alt="Illustration of fitness equipment in a studio"
            className="w-full rounded-3xl" />
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-16 sm:py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-2xl mx-auto text-center">
            <p className="text-xs tracking-[0.2em] uppercase text-stone-400 mb-8 sm:mb-10">
              Sample customer reviews
            </p>
            <div key={activeTestimonial} className="testimonial-enter">
              <blockquote className="font-['DM_Serif_Display'] text-xl sm:text-2xl md:text-3xl
                                       text-stone-800 leading-relaxed mb-6 sm:mb-8">
                "{TESTIMONIALS[activeTestimonial].quote}"
              </blockquote>
              <p className="text-sm font-medium text-stone-900">
                {TESTIMONIALS[activeTestimonial].name}
              </p>
              <p className="text-xs text-stone-400 mt-1">
                {TESTIMONIALS[activeTestimonial].role}
              </p>
            </div>

            <div className="flex justify-center items-center gap-2 mt-8 sm:mt-10">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveTestimonial(i)}
                  className={`h-1.5 rounded-full transition-all
                      ${i === activeTestimonial ? "bg-stone-900 w-5" : "bg-stone-200 w-1.5"}`}
                  style={{ minWidth: "6px", minHeight: "24px", display: "flex", alignItems: "center" }}
                  aria-label={`Testimonial ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── PLANS TEASER ── */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="text-center mb-10 sm:mb-14">
            <p className="text-xs tracking-[0.2em] uppercase text-stone-400 mb-3">Membership Plans</p>
            <h2 className="font-['DM_Serif_Display'] text-3xl sm:text-4xl md:text-5xl text-stone-900">
              Choose your level
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 max-w-4xl mx-auto">
            {[
              { name: "Freemium", price: 0, perks: ["Store access", "Public workout blogs", "Product reviews"], cta: "Start Free" },
              { name: "Pro", price: 499, perks: ["Personalized nutrition plans", "5% discount on all products", "Priority support"], cta: "Go Pro", highlight: true },
              { name: "Elite", price: 1499, perks: ["1-on-1 digital coaching", "Early access to drops", "Biometric data sync"], cta: "Go Elite" },
            ].map((plan, i) => (
              <div
                key={i}
                className={`rounded-2xl p-6 sm:p-8 flex flex-col gap-4 sm:gap-5 cursor-pointer
                              transition-all hover:shadow-lg active:scale-[0.99]
                              ${plan.highlight
                    ? "bg-stone-900 text-white hover:bg-stone-800"
                    : "bg-white border border-stone-200 hover:border-stone-300"
                  }`}
                onClick={() => navigate(auth.currentUser ? "/home" : "/auth")}
              >
                <div>
                  <p className="text-xs tracking-widest uppercase text-stone-400">{plan.name}</p>
                  <div className="flex items-baseline gap-1 mt-2">
                    <span className={`font-['DM_Serif_Display'] text-4xl
                                        ${plan.highlight ? "text-white" : "text-stone-900"}`}>
                      {fmt(plan.price)}
                    </span>
                    {plan.price !== 0 && (
                      <span className="text-xs text-stone-400">/mo</span>
                    )}
                  </div>
                </div>
                <ul className="flex flex-col gap-2 sm:gap-2.5 flex-1">
                  {plan.perks.map((p, j) => (
                    <li key={j} className={`text-sm flex items-start gap-2
                                              ${plan.highlight ? "text-stone-300" : "text-stone-600"}`}>
                      <span className="mt-0.5 text-stone-400 shrink-0">─</span>{p}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={e => { e.stopPropagation(); navigate(auth.currentUser ? "/home" : "/auth"); }}
                  className={`text-sm py-3 rounded-full transition-colors min-h-11
                                ${plan.highlight
                      ? "bg-white text-stone-900 hover:bg-stone-100"
                      : "border border-stone-300 text-stone-700 hover:bg-stone-50"
                    }`}
                >
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="py-20 sm:py-32 bg-stone-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 text-center">
          <p className="text-xs tracking-[0.2em] uppercase text-stone-500 mb-4 sm:mb-5">
            Get Started Today
          </p>
          <h2 className="font-['DM_Serif_Display'] text-3xl sm:text-4xl md:text-6xl text-white
                           max-w-2xl mx-auto leading-tight mb-7 sm:mb-8">
            Your fitness journey starts with one decision.
          </h2>
          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
            <button
              onClick={() => navigate(auth.currentUser ? "/home" : "/auth")}
              className="bg-white text-stone-900 text-sm px-8 sm:px-10 py-4 rounded-full
                           hover:bg-stone-100 transition-colors min-h-12 w-full sm:w-auto
                           active:scale-[0.98]"
            >
              Create your account →
            </button>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <LandingFooter />
    </div>
  );
}

function LandingNav({ isOpaque }) {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();
  const textColor = "text-stone-900";
  const bgClass = isOpaque
    ? "bg-white/95 backdrop-blur-sm border-b border-stone-200 shadow-sm"
    : "bg-transparent";

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ${bgClass}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-14 sm:h-16
                      flex items-center justify-between gap-3">

        {/* Brand */}
        <span
          className={`font-['DM_Serif_Display'] text-lg sm:text-xl tracking-tight cursor-pointer
                       transition-colors ${textColor}`}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          FitMart
        </span>

        {/* Right */}
        <div className="flex items-center gap-2">
          <a href="#about" className="rounded-full px-3 py-2 text-sm text-stone-700 hover:bg-stone-100">About</a>
          {/* Get Started */}
          <button
            onClick={() => { if (!authLoading) navigate(user ? "/home" : "/auth"); }}
            disabled={authLoading}
            className={`text-xs sm:text-sm px-4 sm:px-5 py-2 rounded-full transition-colors
                           min-h-9 active:scale-[0.97] ${authLoading ? 'opacity-60 pointer-events-none' : ''}
                           bg-stone-900 text-white hover:bg-stone-700`}
          >
            {authLoading ? '...' : 'Get Started'}
          </button>
        </div>
      </div>
    </nav>
  );
}

function LandingFooter() {
  return (
    <footer className="bg-stone-950 text-white">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 py-12 sm:flex-row sm:px-6 lg:px-10">
        <div>
          <p className="font-['DM_Serif_Display'] text-2xl">FitMart</p>
          <p className="mt-2 max-w-xs text-sm text-stone-400">
            A fitness marketplace for everyone, from first workouts to personal bests.
          </p>
          <p className="mt-4 text-xs text-stone-400">
            © {new Date().getFullYear()} FitMart · Based on the original work by Pranav Rewale
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap items-start gap-5 text-sm text-stone-300">
          <a href="#categories" className="hover:text-white">Shop by category</a>
          <a href="#programs" className="hover:text-white">Programs</a>
          <a href="#about" className="hover:text-white">About FitMart</a>
        </nav>
      </div>
    </footer>
  );
}
