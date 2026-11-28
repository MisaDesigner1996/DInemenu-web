import React, { useRef, useState } from 'react';
import { motion, AnimatePresence, useInView } from 'motion/react';
import {
  Bot,
  Megaphone,
  TrendingUp,
  QrCode,
  Globe,
  Camera,
  FileBarChart2,
  Check,
  Sparkles,
} from 'lucide-react';
import { HandDrawnOval } from './TabellaShapes';

type SuiteModuleId =
  | 'menu-manager'
  | 'dinemenu-iq'
  | 'marketing-hub'
  | 'menu-engineering'
  | 'website-builder'
  | 'media-studio'
  | 'reporting';

interface SuiteModule {
  id: SuiteModuleId;
  name: string;
  shortDesc: string;
  headline: string;
  subheadline: string;
  badge: string;
  icon: React.ReactNode;
  highlights: { title: string; metric: string; detail: string }[];
  actionLabel: string;
  executedText: string;
  previewImage?: string;
}

const SUITE_MODULES: SuiteModule[] = [
  {
    id: 'menu-manager',
    name: 'Menu Manager',
    shortDesc: 'QR & Tablet',
    headline: 'Your Menu Online in Minutes',
    subheadline:
      'Snap a photo or upload a PDF of your paper menu — AI builds a multilingual QR & tablet menu with descriptions, prices, allergens & modifiers.',
    badge: '30+ Languages · Order & Pay',
    icon: <QrCode className="w-4 h-4" />,
    previewImage: '/src/assets/images/bahrain_table_qr_bistro_1795865920723.jpg',
    highlights: [
      {
        title: 'View Only or Order & Pay',
        metric: 'Instant Switch',
        detail: 'Accept tableside checkout & tips or run visual browse menus',
      },
      {
        title: 'AI Translations & Dietary Tags',
        metric: 'EN · العربية · 30+',
        detail: 'Halal, Vegan, Gluten-Free & calorie badges auto-tagged',
      },
      {
        title: 'Live POS & Stock Sync',
        metric: '99.9% Uptime',
        detail: 'Hide sold-out items or update prices across every channel',
      },
    ],
    actionLabel: 'Publish QR & Tablet Menu',
    executedText: 'Menu published live across QR, tablet & web ✓',
  },
  {
    id: 'dinemenu-iq',
    name: 'DineMenu IQ',
    shortDesc: 'AI Agent',
    headline: 'Your Business Partner: DineMenu IQ',
    subheadline:
      'Ask anything — “Why did sales drop on Tuesday?” or “Which dish has the worst margin?” — and get straight answers backed by real sales data.',
    badge: '98% IQ Confidence',
    icon: <Bot className="w-4 h-4" />,
    highlights: [
      {
        title: '“Why did Tuesday dinner dip?”',
        metric: '-14% Covers 7–9 PM',
        detail: 'IQ recommends a Mezze + Karak midweek bundle (+18% lift)',
      },
      {
        title: '“Which dish has the best margin?”',
        metric: '74% Gross Margin',
        detail: 'Grilled Hammour Machboos pairs with Rose Karak on 38% of tabs',
      },
      {
        title: 'One-Tap Execution',
        metric: 'Auto-Applied',
        detail: 'Approve a suggestion and IQ updates promos & menu placement',
      },
    ],
    actionLabel: 'Execute IQ Recommendation',
    executedText: 'Tuesday Midweek Duo Promo activated on QR menus ✓',
  },
  {
    id: 'marketing-hub',
    name: 'Marketing Hub',
    shortDesc: '24/7 AI Ads',
    headline: 'Your AI Marketing Agency Working 24/7',
    subheadline:
      'Automatically creates Instagram posts, reels, captions, and targeted Meta ad campaigns from your menu — saving 80% in agency fees.',
    badge: '80% Agency Cost Saved',
    icon: <Megaphone className="w-4 h-4" />,
    previewImage: '/src/assets/images/bahrain_dish_machboos_1795865919038.jpg',
    highlights: [
      {
        title: 'AI-Generated Posts & Reels',
        metric: '12 Posts / Month',
        detail: 'Dish photography, bilingual captions & hashtags on autopilot',
      },
      {
        title: 'Smart Meta Ad Automation',
        metric: '4.6x Local ROAS',
        detail: 'Auto-targets local diners & retargets past guests within 8 km',
      },
      {
        title: 'One-Click Campaign Calendar',
        metric: 'Zero Agency Fees',
        detail: 'Pick an AI-recommended holiday or weekend template & publish',
      },
    ],
    actionLabel: 'Schedule Weekend Campaign',
    executedText: 'Instagram Reel & Meta Ad scheduled for Friday 11:00 AM ✓',
  },
  {
    id: 'menu-engineering',
    name: 'Menu Engineering',
    shortDesc: 'Smart Pricing',
    headline: 'Stop Guessing. Start Knowing.',
    subheadline:
      'Trained on a decade of restaurant data and 150M+ dining sessions for smart pricing, star-dish placement, and AI-matched upsell bundles.',
    badge: '+18.5% Revenue Lift',
    icon: <TrendingUp className="w-4 h-4" />,
    highlights: [
      {
        title: 'Bestsellers & Anchor Placement',
        metric: 'Stars Front & Center',
        detail: 'Ranks dishes by views, cart adds & view-to-order conversion',
      },
      {
        title: 'Smart Price Elasticity',
        metric: '+6% Safe Margin',
        detail: 'Pinpoints items that can absorb price increases with zero drop',
      },
      {
        title: 'AI-Matched Bundles & Offers',
        metric: '22% Attach Rate',
        detail: 'Suggests high-margin side & drink combos right before checkout',
      },
    ],
    actionLabel: 'Apply Star Menu Layout',
    executedText: 'High-margin Star dishes promoted to top fold ✓',
  },
  {
    id: 'website-builder',
    name: 'Website Builder',
    shortDesc: 'SEO & Google',
    headline: 'Your Restaurant Website — Built by AI',
    subheadline:
      'Launch an SEO-ready, mobile-first restaurant website synced with Google Business Profile, reviews, maps, and zero-commission direct ordering.',
    badge: '0% Direct Commission',
    icon: <Globe className="w-4 h-4" />,
    highlights: [
      {
        title: 'AI-Generated SEO Pages',
        metric: '99 Google SEO Score',
        detail: 'Structured dish schema & local keywords built automatically',
      },
      {
        title: 'Google Business Sync',
        metric: 'Hours & Maps Live',
        detail: 'Syncs opening hours, photos & live menu links in real time',
      },
      {
        title: 'Direct Pickup & Delivery',
        metric: 'Keep 100% Margin',
        detail: 'Commission-free ordering built straight into your site',
      },
    ],
    actionLabel: 'Sync Website & Google Profile',
    executedText: 'SEO website & Google Business menu link updated ✓',
  },
  {
    id: 'media-studio',
    name: 'Media Studio',
    shortDesc: 'AI Photos',
    headline: 'Your Food Photos, Enhanced with AI',
    subheadline:
      'Transform ordinary smartphone dish snapshots into studio-quality, magazine-worthy visuals across your QR, tablet, delivery & social channels.',
    badge: '+29% Dish Orders',
    icon: <Camera className="w-4 h-4" />,
    previewImage: '/src/assets/images/bahrain_dish_halloumi_1795865919839.jpg',
    highlights: [
      {
        title: 'Enhance in Seconds',
        metric: '4K Studio Lighting',
        detail: 'Fixes dim restaurant lighting, glare & plating color balance',
      },
      {
        title: 'Consistent Menu Visuals',
        metric: 'Zero Photoshoot',
        detail: 'Matches framing and appetizing texture across every dish card',
      },
      {
        title: 'One Click, Every Channel',
        metric: 'QR · Web · Delivery',
        detail: 'Updates enhanced visuals across all menus & social ads at once',
      },
    ],
    actionLabel: 'Enhance Menu Photos with AI',
    executedText: '18 dish photos upgraded to 4K studio quality ✓',
  },
  {
    id: 'reporting',
    name: 'Reporting',
    shortDesc: 'Daily Brief',
    headline: 'See Everything in Plain Language',
    subheadline:
      'Every morning, read a plain-language summary of yesterday’s scans, live diner views, orders, and revenue across dine-in, pickup & delivery.',
    badge: 'Real-Time POS Sync',
    icon: <FileBarChart2 className="w-4 h-4" />,
    highlights: [
      {
        title: 'Plain-Language Morning Brief',
        metric: '+26.5% Weekly Rev',
        detail: '“Your coffee orders were up 12% Tuesday — no messy spreadsheets”',
      },
      {
        title: 'Live Guest Funnel Views',
        metric: 'Scan → Cart → Pay',
        detail: 'Track exactly what guests browse, favorite & order in real time',
      },
      {
        title: 'Dine-In, Pickup & Delivery Unified',
        metric: '$55.80 Avg Ticket',
        detail: 'Compare multi-branch performance on one unified dashboard',
      },
    ],
    actionLabel: 'Send Morning Briefing Preview',
    executedText: 'Daily DineMenu IQ briefing delivered to inbox ✓',
  },
];

export function TabellaConstructor() {
  const titleRef = useRef<HTMLDivElement>(null);
  const inView = useInView(titleRef, { once: true, amount: 0.3 });
  const [activeId, setActiveId] = useState<SuiteModuleId>('menu-manager');
  const [actionDone, setActionDone] = useState(false);

  const active = SUITE_MODULES.find((m) => m.id === activeId) || SUITE_MODULES[0];

  const handleSelect = (id: SuiteModuleId) => {
    setActiveId(id);
    setActionDone(false);
  };

  return (
    <section id="tb-suite" className="py-6 sm:py-12 px-4 sm:px-8">
      <div className="max-w-[1280px] mx-auto">
        <div className="tb-clip-horizontal relative bg-[#ECF4F0] min-h-0 sm:min-h-[640px] p-4 sm:p-10 flex flex-col justify-between overflow-hidden">
          {/* Subtle architectural dot pattern */}
          <div
            className="absolute inset-0 pointer-events-none opacity-40"
            style={{
              backgroundImage:
                'radial-gradient(circle, rgba(26,36,32,0.16) 1px, transparent 1px)',
              backgroundSize: '26px 26px',
            }}
            aria-hidden="true"
          />

          {/* Centered Title Stack */}
          <div
            ref={titleRef}
            className="relative z-10 max-w-[44rem] mx-auto text-center pt-4 sm:pt-6"
          >
            <div className="relative inline-block">
              <HandDrawnOval
                active={inView}
                strokeColor="#01A369"
                delay={0.3}
                className="absolute -left-2.5 sm:-left-5 -bottom-2 w-[6rem] sm:w-[6.5rem] h-[2.85rem] pointer-events-none"
              />
              <span className="relative z-10 font-tb text-base font-medium text-[#1A2420]">
                AI Suite
              </span>
            </div>
            <h2 className="tb-title-h2 text-[#1A2420] mt-4 text-balance">
              Everything working together to grow your business
            </h2>
            <p className="mt-2 font-caveat text-xl text-[#017A4F]">
              Explore all 7 AI modules inside one unified restaurant platform
            </p>
          </div>

          {/* Interactive Left Module Workspace + Right 7-Module Rail (Module selector sits ABOVE stage on mobile) */}
          <div className="relative z-20 flex-1 flex flex-col-reverse lg:flex-row items-stretch justify-between gap-4 sm:gap-6 mt-5 sm:mt-7">
            {/* Left Interactive Preview Stage */}
            <div className="flex-1 rounded-[1rem] bg-white border border-[#1A2420]/8 shadow-[0_14px_40px_rgba(16,26,22,0.06)] p-4 sm:p-8 flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="flex-1 flex flex-col justify-between gap-6"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="space-y-2 max-w-[34rem]">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ECF4F0] text-[#017A4F] text-xs font-semibold">
                        {active.icon}
                        <span>{active.name}</span>
                        <span className="text-[#1A2420]/40">·</span>
                        <span>{active.badge}</span>
                      </div>
                      <h3 className="tb-title-h4 text-[#1A2420]">{active.headline}</h3>
                      <p className="font-tb text-sm sm:text-[15px] text-[#1A2420]/70 leading-relaxed">
                        {active.subheadline}
                      </p>
                    </div>

                    {active.previewImage && (
                      <div className="w-full sm:w-44 h-28 rounded-xl overflow-hidden border border-[#1A2420]/10 shrink-0">
                        <img
                          src={active.previewImage}
                          alt={active.headline}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                  </div>

                  {/* 3 Interactive Capability Cards inside Module */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {active.highlights.map((item) => (
                      <div
                        key={item.title}
                        className="rounded-xl bg-[#F8FCFA] border border-[#1A2420]/8 p-4 flex flex-col justify-between gap-2"
                      >
                        <div>
                          <div className="text-[11px] font-semibold text-[#01A369]">
                            {item.metric}
                          </div>
                          <div className="font-tb text-sm font-bold text-[#1A2420] mt-0.5">
                            {item.title}
                          </div>
                        </div>
                        <p className="font-tb text-xs text-[#1A2420]/65 leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Action Bar */}
                  <div className="pt-3 border-t border-[#ECF4F0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#017A4F]">
                      <Sparkles className="w-4 h-4 shrink-0" />
                      <span>{actionDone ? active.executedText : 'Synced across QR, tablets, website & POS'}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => setActionDone(true)}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#101A16] hover:bg-[#01A369] text-white font-tb text-xs font-semibold transition-colors cursor-pointer shrink-0"
                    >
                      {actionDone ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#6FE6AF]" />
                          <span>Applied Live</span>
                        </>
                      ) : (
                        <span>{active.actionLabel}</span>
                      )}
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right 7-Module Selector Rail (Horizontal Scroll Strip on Mobile) */}
            <div className="lg:w-[17.5rem] shrink-0 w-full rounded-[0.85rem] bg-[#F8FCFA] p-3.5 sm:p-5 shadow-[0_12px_36px_rgba(16,26,22,0.06)] border border-[#1A2420]/8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2.5 sm:mb-3">
                  <span className="font-tb text-xs font-bold uppercase tracking-wide text-[#1A2420]">
                    7 AI Modules
                  </span>
                  <span className="text-[11px] font-medium text-[#017A4F]">Tap to preview</span>
                </div>

                <div className="flex overflow-x-auto no-scrollbar gap-2 pb-1 -mx-1 px-1 lg:mx-0 lg:px-0 lg:pb-0 lg:grid lg:grid-cols-1">
                  {SUITE_MODULES.map((mod) => {
                    const isSelected = mod.id === activeId;
                    return (
                      <button
                        key={mod.id}
                        type="button"
                        onClick={() => handleSelect(mod.id)}
                        className={`shrink-0 lg:shrink lg:w-full rounded-[0.6rem] px-3 py-2 sm:py-2.5 flex items-center justify-between gap-2 text-left transition-colors cursor-pointer border whitespace-nowrap ${
                          isSelected
                            ? 'bg-[#101A16] text-white border-[#101A16]'
                            : 'bg-[#ECF4F0] hover:bg-[#6FE6AF]/35 text-[#1A2420] border-transparent'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span
                            className={`shrink-0 ${
                              isSelected ? 'text-[#6FE6AF]' : 'text-[#017A4F]'
                            }`}
                          >
                            {mod.icon}
                          </span>
                          <span className="font-tb text-xs font-semibold truncate">
                            {mod.name}
                          </span>
                        </div>
                        <span
                          className={`hidden lg:inline text-[10px] shrink-0 ${
                            isSelected ? 'text-white/70' : 'text-[#1A2420]/55'
                          }`}
                        >
                          {mod.shortDesc}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
