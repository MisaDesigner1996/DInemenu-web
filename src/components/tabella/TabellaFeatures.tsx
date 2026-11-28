import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import { Bot, Megaphone, TrendingUp, QrCode, Camera, Check, Sparkles } from 'lucide-react';
import { HandDrawnOval, TabellaShape } from './TabellaShapes';

interface FeatureItem {
  id: number;
  tab: string;
  shape: 'shape-1' | 'shape-2' | 'shape-4';
  title: string;
  content: string;
  mainImg: string;
  mainAlt: string;
  leftCard: { label: string; value: string; sub: string };
  rightCard: { label: string; value: string; sub: string };
}

const FEATURES: FeatureItem[] = [
  {
    id: 0,
    tab: 'DineMenu IQ',
    shape: 'shape-4',
    title: 'Your Business Partner: DineMenu IQ',
    content:
      'DineMenu IQ knows your restaurant inside out. Ask anything — “Why did sales drop on Tuesday?” or “Which dish has the worst margin?” — and execute data-backed actions in one tap.',
    mainImg: '/src/assets/images/bahrain_table_qr_bistro_1795865920723.jpg',
    mainAlt: 'DineMenu IQ live restaurant business intelligence',
    leftCard: {
      label: 'Instant Answers',
      value: '98% Confidence',
      sub: 'Backed by live POS & menu data',
    },
    rightCard: {
      label: 'One-Tap Execution',
      value: 'Auto-Published',
      sub: 'Updates promos & menu slots live',
    },
  },
  {
    id: 1,
    tab: 'Marketing Hub',
    shape: 'shape-1',
    title: 'Your AI Marketing Agency Working 24/7',
    content:
      'Automatically create Instagram reels, dish posts, captions, and targeted local Meta ad campaigns straight from your live menu — saving 80% in agency fees.',
    mainImg: '/src/assets/images/bahrain_dish_machboos_1795865919038.jpg',
    mainAlt: 'Automated restaurant social media marketing post',
    leftCard: {
      label: 'Agency Savings',
      value: '80% Cost Saved',
      sub: 'Auto-scheduled social & Meta ads',
    },
    rightCard: {
      label: 'Campaign ROAS',
      value: '4.6x Return',
      sub: 'Smart retargeting for nearby diners',
    },
  },
  {
    id: 2,
    tab: 'Menu Engineering',
    shape: 'shape-2',
    title: 'Stop Guessing. Start Knowing.',
    content:
      'Trained on a decade of restaurant data and 150M+ dining sessions for smart pricing, star-dish placement, and AI-matched upsell bundles that lift orders by +18.5%.',
    mainImg: '/src/assets/images/bahrain_dish_halloumi_1795865919839.jpg',
    mainAlt: 'AI Menu Engineering star dish performance view',
    leftCard: {
      label: 'Smart Pricing & Stars',
      value: '+18.5% Revenue',
      sub: 'Bestsellers & slow-movers mapped',
    },
    rightCard: {
      label: 'AI Upsells & Bundles',
      value: '+24% Avg Check',
      sub: 'Side & drink prompts at checkout',
    },
  },
  {
    id: 3,
    tab: 'AI Menu & Web',
    shape: 'shape-4',
    title: 'Your Menu & Website, Reimagined with AI',
    content:
      'Snap a photo of any paper menu to go live in minutes in 30+ languages (including Arabic RTL), plus launch an SEO-ready website synced with Google Business and 0% commission ordering.',
    mainImg: '/src/assets/images/bahrain_table_qr_bistro_1795865920723.jpg',
    mainAlt: 'Multilingual QR menu and SEO website ordering',
    leftCard: {
      label: 'Instant AI Setup',
      value: '30+ Languages',
      sub: 'Arabic RTL, English & allergen tags',
    },
    rightCard: {
      label: 'Direct Ordering',
      value: '0% Commission',
      sub: 'QR dine-in, tablet, pickup & delivery',
    },
  },
  {
    id: 4,
    tab: 'Photo Studio & Reports',
    shape: 'shape-2',
    title: 'Studio Dish Photos & Morning Briefings',
    content:
      'Turn everyday smartphone food photos into crisp, studio-lit visuals in one click, and wake up to plain-language morning briefings instead of confusing spreadsheets.',
    mainImg: '/src/assets/images/bahrain_drink_karak_1795865920081.jpg',
    mainAlt: 'AI Media Studio enhanced beverage photography',
    leftCard: {
      label: 'AI Photo Enhancer',
      value: '+29% Dish Taps',
      sub: 'Zero photoshoot needed · Syncs all',
    },
    rightCard: {
      label: 'Morning Briefing',
      value: '+26.5% Growth',
      sub: 'Plain-language daily POS digest',
    },
  },
];

export function TabellaFeatures() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const inView = useInView(titleRef, { once: true, amount: 0.3 });
  const [activeIdx, setActiveIdx] = useState(0);

  // Sync active tab smoothly with vertical scroll position inside the sticky track on desktop
  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el || window.innerWidth < 1024) return;
      const rect = el.getBoundingClientRect();
      const totalScrollable = el.offsetHeight - window.innerHeight;
      if (totalScrollable <= 0) return;
      const progress = Math.max(0, Math.min(0.999, -rect.top / totalScrollable));
      const idx = Math.min(FEATURES.length - 1, Math.floor(progress * FEATURES.length));
      setActiveIdx(idx);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleTabClick = (idx: number) => {
    setActiveIdx(idx);
    const el = sectionRef.current;
    if (el && window.innerWidth >= 1024) {
      const totalScrollable = el.offsetHeight - window.innerHeight;
      const targetTop =
        window.scrollY +
        el.getBoundingClientRect().top +
        (totalScrollable * (idx + 0.15)) / FEATURES.length;
      window.scrollTo({ top: targetTop, behavior: 'smooth' });
    }
  };

  const active = FEATURES[activeIdx];
  const FEATURE_ICONS = [Bot, Megaphone, TrendingUp, QrCode, Camera];

  return (
    <section
      id="tb-features"
      ref={sectionRef}
      className="relative py-12 lg:py-0 lg:h-[320vh] px-4 sm:px-8"
    >
      <div className="max-w-[1280px] mx-auto lg:sticky lg:top-24 lg:py-12">
        {/* Top Row: Left Animated Title + Right Tab Switcher */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 mb-6 sm:mb-10">
          <div className="space-y-3 sm:space-y-4 max-w-[36rem]">
            <div ref={titleRef} className="relative inline-block">
              <HandDrawnOval
                active={inView}
                strokeColor="#01A369"
                delay={0.3}
                className="absolute -left-2.5 sm:-left-4 -bottom-1.5 w-[5.5rem] sm:w-[5.8rem] h-[2.45rem] pointer-events-none"
              />
              <span className="relative z-10 font-tb text-base font-medium text-[#1A2420]">
                Features
              </span>
            </div>
            <h2 className="tb-title-h2 text-[#1A2420]">
              Built to boost orders, margins &amp; guest loyalty
            </h2>
          </div>

          {/* Pill Tab Switcher */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 -mx-2 px-2 sm:mx-0 sm:px-0">
            {FEATURES.map((feat, idx) => {
              const isSelected = activeIdx === idx;
              return (
                <button
                  key={feat.id}
                  type="button"
                  onClick={() => handleTabClick(idx)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full font-tb text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#101A16] text-white'
                      : 'bg-[#F8FCFA] text-[#1A2420]/65 hover:bg-[#1C2B25] hover:text-white border border-[#1A2420]/8'
                  }`}
                >
                  <TabellaShape
                    type={feat.shape}
                    className={`w-3.5 h-3.5 ${isSelected ? 'text-[#6FE6AF]' : 'text-current'}`}
                  />
                  <span>{feat.tab}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Ticket-Notched Sticky Feature Stage */}
        <div className="tb-clip-horizontal bg-[#ECF4F0] p-4 sm:p-10 lg:p-12 relative overflow-hidden min-h-0 sm:min-h-[460px] flex items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
            >
              {/* Left Narrative Column */}
              <div className="lg:col-span-5 space-y-5">
                <div className="flex items-center gap-2">
                  {FEATURE_ICONS.map((Icon, i) => (
                    <div
                      key={i}
                      className={`w-9 h-9 rounded-[0.65rem] flex items-center justify-center ${
                        i === activeIdx
                          ? 'bg-[#101A16] text-[#6FE6AF]'
                          : 'bg-white text-[#1A2420]/45'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                  ))}
                </div>
                <h3 className="tb-title-h4 text-[#1A2420]">{active.title}</h3>
                <p className="font-tb text-base text-[#1A2420]/75 leading-relaxed">
                  {active.content}
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-2 text-xs font-semibold text-[#017A4F]">
                  <span className="inline-flex items-center gap-1.5">
                    <Check className="w-4 h-4" /> Real-time POS sync
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4" /> Zero commission
                  </span>
                </div>
              </div>

              {/* Right Layered Image + Floating UI Cards */}
              <div className="lg:col-span-7 relative h-auto sm:h-[340px] flex flex-col sm:flex-row items-center justify-center">
                <div className="relative w-full max-w-[33rem] h-[200px] sm:h-[300px] rounded-[1.25rem] overflow-hidden shadow-lg border border-white">
                  <img
                    src={active.mainImg}
                    alt={active.mainAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Mobile 2-Column Metric Cards beneath Image (never hidden or overlapping) */}
                <div className="grid grid-cols-2 gap-2.5 w-full mt-3 sm:hidden">
                  <div className="rounded-xl bg-white p-3 border border-[#1A2420]/8 shadow-xs">
                    <div className="text-[10.5px] font-semibold text-[#01A369]">
                      {active.leftCard.label}
                    </div>
                    <div className="font-tb text-base font-bold text-[#1A2420] mt-0.5 leading-tight">
                      {active.leftCard.value}
                    </div>
                    <div className="text-[10.5px] text-[#1A2420]/60 mt-0.5 leading-snug">
                      {active.leftCard.sub}
                    </div>
                  </div>
                  <div className="rounded-xl bg-[#101A16] text-white p-3 shadow-xs">
                    <div className="text-[10.5px] font-semibold text-[#6FE6AF]">
                      {active.rightCard.label}
                    </div>
                    <div className="font-tb text-base font-bold mt-0.5 leading-tight">
                      {active.rightCard.value}
                    </div>
                    <div className="text-[10.5px] text-white/65 mt-0.5 leading-snug">
                      {active.rightCard.sub}
                    </div>
                  </div>
                </div>

                {/* Floating Left UI Card (Desktop/Tablet) */}
                <motion.div
                  initial={{ opacity: 0, x: -20, y: 12 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.1 }}
                  className="hidden sm:block absolute left-0 bottom-2 w-[14rem] rounded-2xl bg-white p-3.5 shadow-[0_20px_30px_rgba(16,26,22,0.1)] border border-[#1A2420]/8"
                >
                  <div className="text-[11px] font-semibold text-[#01A369]">
                    {active.leftCard.label}
                  </div>
                  <div className="font-tb text-lg font-bold text-[#1A2420] mt-0.5">
                    {active.leftCard.value}
                  </div>
                  <div className="text-[11px] text-[#1A2420]/60 mt-0.5">{active.leftCard.sub}</div>
                </motion.div>

                {/* Floating Right UI Card (Desktop/Tablet) */}
                <motion.div
                  initial={{ opacity: 0, x: 20, y: -12 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.18 }}
                  className="hidden sm:block absolute right-0 top-2 w-[14rem] rounded-2xl bg-[#101A16] text-white p-3.5 shadow-[0_20px_30px_rgba(16,26,22,0.18)]"
                >
                  <div className="text-[11px] font-semibold text-[#6FE6AF]">
                    {active.rightCard.label}
                  </div>
                  <div className="font-tb text-lg font-bold mt-0.5">
                    {active.rightCard.value}
                  </div>
                  <div className="text-[11px] text-white/65 mt-0.5">{active.rightCard.sub}</div>
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
