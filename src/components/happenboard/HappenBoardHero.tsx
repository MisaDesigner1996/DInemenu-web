import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Play,
  Globe,
  Search,
  ShoppingBag,
  ChevronDown,
  Bot,
  UtensilsCrossed,
  LayoutTemplate,
} from 'lucide-react';
import { DineMenuIconMark } from '../DineMenuIcons';
import { ModalKind } from '../Modals';

interface HappenBoardHeroProps {
  onOpenModal: (modal: ModalKind) => void;
  onOpenTour: () => void;
  onSwitchDesign: (opt: 'option1' | 'option2' | 'option3') => void;
}

type StudioTab =
  | 'DineMenu IQ'
  | 'Marketing Hub'
  | 'Menu Engineering'
  | 'Menu Manager'
  | 'Website Builder'
  | 'Media Studio'
  | 'Reporting';

const STUDIO_TABS: {
  id: StudioTab;
  title: string;
  subtitle: string;
  metric: string;
  cards: { label: string; value: string; badge: string; img?: string }[];
}[] = [
  {
    id: 'Menu Manager',
    title: 'Your Menu Online in Minutes',
    subtitle: 'Snap a photo of your paper menu and AI builds a polished, multilingual QR menu with descriptions, prices & allergens.',
    metric: '18 tables live · EN / AR',
    cards: [
      {
        label: 'Grilled Hammour Machboos',
        value: 'BHD 9.500',
        badge: 'QR + Tablet',
        img: '/src/assets/images/bahrain_dish_machboos_1795865919038.jpg',
      },
      {
        label: 'Saffron Halloumi & Fig',
        value: 'BHD 4.800',
        badge: 'Halal · GF',
        img: '/src/assets/images/bahrain_dish_halloumi_1795865919839.jpg',
      },
      {
        label: 'Cardamom Karak Spritz',
        value: 'BHD 2.400',
        badge: 'Best Seller',
        img: '/src/assets/images/bahrain_drink_karak_1795865920081.jpg',
      },
    ],
  },
  {
    id: 'DineMenu IQ',
    title: 'Your AI Restaurant Agent',
    subtitle: 'Ask "Why did sales dip on Tuesday?" or "Which dish has the best margin?" and get answers backed by live sales data.',
    metric: 'IQ Confidence · 98%',
    cards: [
      { label: 'Tue 7–9 PM Adliya Dip', value: '-14% covers', badge: 'Add Duo Promo' },
      { label: 'Top Margin Pairing', value: '+BHD 3.20/table', badge: 'Hammour + Karak' },
      { label: 'One-Tap Execution', value: 'Active on 12 QRs', badge: 'Auto-Published' },
    ],
  },
  {
    id: 'Marketing Hub',
    title: 'AI Social Media & Ad Campaigns',
    subtitle: 'Automatically creates Instagram stories, captions, and targeted local Meta ads from your daily specials.',
    metric: '80% Agency Cost Saved',
    cards: [
      {
        label: 'Friday Brunch Reel',
        value: 'Scheduled 11 AM',
        badge: 'Instagram',
        img: '/src/assets/images/bahrain_table_qr_bistro_1795865920723.jpg',
      },
      {
        label: 'Manama Lookalike Ad',
        value: '4.6x ROAS',
        badge: 'Meta Ads',
        img: '/src/assets/images/bahrain_dish_machboos_1795865919038.jpg',
      },
      {
        label: 'Weekend Majlis SMS',
        value: '1,420 Guests',
        badge: 'Ready',
        img: '/src/assets/images/bahrain_dish_halloumi_1795865919839.jpg',
      },
    ],
  },
  {
    id: 'Menu Engineering',
    title: 'Stop Guessing. Start Knowing.',
    subtitle: 'Trained on 150M+ dining sessions for smart pricing, star-dish placement, and AI-matched combo bundles.',
    metric: '+18.5% Projected Revenue',
    cards: [
      { label: 'Star Dish: Saffron Machboos', value: 'High Margin', badge: 'Top Anchor' },
      { label: 'Smart Price Test (+6%)', value: 'Zero drop in orders', badge: '+BHD 840/mo' },
      { label: 'AI-Matched Dessert Bundle', value: '22% Attach Rate', badge: 'Live Upsell' },
    ],
  },
  {
    id: 'Website Builder',
    title: 'SEO Restaurant Website in Seconds',
    subtitle: 'Auto-synced with Google Business hours, maps, reviews, and direct zero-commission ordering.',
    metric: '99 Google SEO Score',
    cards: [
      { label: 'Google Business Sync', value: 'Hours & Photos Live', badge: 'Auto-Sync' },
      { label: 'Direct Pickup & Delivery', value: '0% Commission', badge: 'BenefitPay' },
      { label: 'Mobile Reserve & Order', value: '+34% Direct Clicks', badge: 'Active' },
    ],
  },
  {
    id: 'Media Studio',
    title: 'AI-Powered Photo Enhancer',
    subtitle: 'Transform smartphone food snapshots into crisp, studio-lit dish photography across every QR and delivery channel.',
    metric: 'Zero Photoshoot Needed',
    cards: [
      {
        label: 'Machboos Studio Fix',
        value: 'Lighting + Plating',
        badge: 'Enhanced',
        img: '/src/assets/images/bahrain_dish_machboos_1795865919038.jpg',
      },
      {
        label: 'Mezze Crisp Color',
        value: '4K Menu Ready',
        badge: 'Synced All',
        img: '/src/assets/images/bahrain_dish_halloumi_1795865919839.jpg',
      },
      {
        label: 'Karak Glass Glow',
        value: '+29% Item Taps',
        badge: 'Live',
        img: '/src/assets/images/bahrain_drink_karak_1795865920081.jpg',
      },
    ],
  },
  {
    id: 'Reporting',
    title: 'Plain-Language Morning Briefings',
    subtitle: 'Every morning, read a one-sentence summary of table scans, live views, and revenue—no complex spreadsheets.',
    metric: 'Real-Time POS Sync',
    cards: [
      { label: 'Weekly Revenue Growth', value: 'BHD 35,980', badge: '+26.5% WoW' },
      { label: 'Completed Orders', value: '645 orders', badge: '+20.4% WoW' },
      { label: 'Average Table Ticket', value: 'BHD 55.80', badge: '+8.9% WoW' },
    ],
  },
];

function StampTicket({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <div className="relative w-full max-w-[340px] lg:max-w-[288px] mx-auto bg-[#1E1E1E] text-white shadow-[0_24px_60px_rgba(0,0,0,0.28)] pointer-events-auto">
      {/* Top serrated notches */}
      <div
        aria-hidden="true"
        className="w-full h-[6px] overflow-hidden flex justify-between px-1 pointer-events-none select-none"
      >
        {Array.from({ length: 18 }).map((_, i) => (
          <span key={i} className="w-2.5 h-2.5 rounded-full bg-white shrink-0 -mt-[5px]" />
        ))}
      </div>

      {/* Left & Right serrated notches */}
      <div
        aria-hidden="true"
        className="absolute inset-y-2 left-0 w-[6px] overflow-hidden flex flex-col justify-between pointer-events-none select-none"
      >
        {Array.from({ length: 12 }).map((_, i) => (
          <span key={i} className="w-2.5 h-2.5 rounded-full bg-white shrink-0 -ml-[5px]" />
        ))}
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-y-2 right-0 w-[6px] overflow-hidden flex flex-col justify-between pointer-events-none select-none"
      >
        {Array.from({ length: 12 }).map((_, i) => (
          <span key={i} className="w-2.5 h-2.5 rounded-full bg-white shrink-0 ml-[1px]" />
        ))}
      </div>

      <div className="px-7 py-6">
        <div className="w-8 h-8 rounded-full bg-[#01A369] text-white flex items-center justify-center mb-3.5 shadow-xs">
          {icon}
        </div>
        <h3 className="font-display text-[15px] font-bold mb-2">{title}</h3>
        <p className="font-serif-editorial text-[13px] text-white/85 leading-relaxed">{desc}</p>
      </div>

      {/* Bottom serrated notches */}
      <div
        aria-hidden="true"
        className="w-full h-[6px] overflow-hidden flex justify-between px-1 pointer-events-none select-none"
      >
        {Array.from({ length: 18 }).map((_, i) => (
          <span key={i} className="w-2.5 h-2.5 rounded-full bg-white shrink-0 mt-[1px]" />
        ))}
      </div>
    </div>
  );
}

export function HappenBoardHero({
  onOpenModal,
  onOpenTour,
  onSwitchDesign,
}: HappenBoardHeroProps) {
  const [heroView, setHeroView] = useState<'Dine-in' | 'Tablet' | 'Delivery' | 'IQ'>('Dine-in');
  const [menuLang, setMenuLang] = useState<'EN' | 'AR'>('EN');
  const [activeStudioTab, setActiveStudioTab] = useState<StudioTab>('Menu Manager');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const activeStudio = STUDIO_TABS.find((t) => t.id === activeStudioTab) || STUDIO_TABS[0];

  const menuCards = {
    'Dine-in': [
      {
        label: 'MAIN',
        title: 'Grilled Bahraini Hammour',
        meta: 'BHD 9.50 · Saffron Machboos',
        img: '/src/assets/images/bahrain_dish_machboos_1795865919038.jpg',
      },
      {
        label: 'MEZZE',
        title: 'Saffron Halloumi & Fig',
        meta: 'BHD 4.80 · Halal · GF',
        img: '/src/assets/images/bahrain_dish_halloumi_1795865919839.jpg',
      },
      {
        label: 'DRINK',
        title: 'Cardamom Karak Spritz',
        meta: 'BHD 2.40 · 0% Alcohol',
        img: '/src/assets/images/bahrain_drink_karak_1795865920081.jpg',
      },
    ],
    Tablet: [
      {
        label: 'IPAD',
        title: 'Lamb Machboos Platter',
        meta: 'BHD 8.90 · AI Enhanced Photo',
        img: '/src/assets/images/bahrain_dish_machboos_1795865919038.jpg',
      },
      {
        label: 'IPAD',
        title: 'Roasted Fig & Labneh',
        meta: 'BHD 4.20 · Smart Upsell',
        img: '/src/assets/images/bahrain_dish_halloumi_1795865919839.jpg',
      },
      {
        label: 'IPAD',
        title: 'Rose & Saffron Karak',
        meta: 'BHD 1.90 · +18% Attach',
        img: '/src/assets/images/bahrain_drink_karak_1795865920081.jpg',
      },
    ],
    Delivery: [
      {
        label: '0% FEE',
        title: 'Family Machboos Box',
        meta: 'BHD 18.50 · Zero Commission',
        img: '/src/assets/images/bahrain_dish_machboos_1795865919038.jpg',
      },
      {
        label: 'PICKUP',
        title: 'Adliya Express Mezze',
        meta: 'BHD 6.20 · BenefitPay Ready',
        img: '/src/assets/images/bahrain_dish_halloumi_1795865919839.jpg',
      },
      {
        label: 'DIRECT',
        title: 'Karak & Sweets Bundle',
        meta: 'BHD 9.00 · Own Courier',
        img: '/src/assets/images/bahrain_drink_karak_1795865920081.jpg',
      },
    ],
    IQ: [
      {
        label: '+26.5%',
        title: 'Tuesday Dinner Recovery',
        meta: 'IQ Promo · +BHD 620 revenue',
        img: '/src/assets/images/bahrain_table_qr_bistro_1795865920723.jpg',
      },
      {
        label: 'STAR',
        title: 'Hammour + Karak Combo',
        meta: 'AI Bundle · 24% higher check',
        img: '/src/assets/images/bahrain_dish_machboos_1795865919038.jpg',
      },
      {
        label: 'PHOTO AI',
        title: 'Studio Mezze Upgrade',
        meta: '+29% menu clicks this week',
        img: '/src/assets/images/bahrain_dish_halloumi_1795865919839.jpg',
      },
    ],
  }[heroView];

  return (
    <>
      {/* Top Dark Announcement Utility Bar (Matching FineDine Promo + Switcher) */}
      <div className="w-full bg-[#1E1E1E] text-white text-[11px] px-3 sm:px-4 py-2">
        <div className="max-w-[1200px] mx-auto flex items-center justify-between gap-1.5 sm:gap-2">
          <div className="flex items-center gap-1.5 sm:gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMenuLang((l) => (l === 'EN' ? 'AR' : 'EN'))}
              className="inline-flex items-center gap-1 text-white/90 hover:text-white cursor-pointer shrink-0"
            >
              <Globe className="w-3.5 h-3.5 text-[#6EE7B7]" />
              <span>{menuLang}</span>
            </button>
            <span className="text-white/25">|</span>
            <div className="inline-flex items-center gap-0.5 sm:gap-1 bg-white/10 rounded-[2px] px-0.5 sm:px-1 py-0.5">
              <button
                type="button"
                onClick={() => onSwitchDesign('option1')}
                className="px-1.5 sm:px-2 py-0.5 rounded-[2px] text-[10px] font-medium text-white/75 hover:text-white cursor-pointer transition-colors whitespace-nowrap"
              >
                Opt 1
              </button>
              <button
                type="button"
                onClick={() => onSwitchDesign('option2')}
                className="px-1.5 sm:px-2 py-0.5 rounded-[2px] bg-[#01A369] text-white text-[10px] font-bold cursor-pointer whitespace-nowrap"
              >
                Opt 2
              </button>
              <button
                type="button"
                onClick={() => onSwitchDesign('option3')}
                className="px-1.5 sm:px-2 py-0.5 rounded-[2px] text-[10px] font-medium text-white/75 hover:text-white cursor-pointer transition-colors whitespace-nowrap"
              >
                Opt 3
              </button>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-2 text-white/90">
            <span className="font-semibold text-[#6EE7B7]">50% OFF Annual Plans</span>
            <span>· Try DineMenu AI free for 14 days.</span>
            <button
              type="button"
              onClick={onOpenTour}
              className="underline underline-offset-4 font-semibold text-white hover:text-[#6EE7B7] cursor-pointer"
            >
              Watch 60s demo
            </button>
          </div>

          <div className="flex items-center gap-2 sm:hidden shrink-0">
            <button
              type="button"
              onClick={onOpenTour}
              className="text-[10px] font-semibold text-[#6EE7B7] hover:text-white underline underline-offset-2 cursor-pointer whitespace-nowrap"
            >
              50% OFF · Demo
            </button>
          </div>

          <div className="hidden sm:flex items-center gap-4 text-white/90">
            <button
              type="button"
              onClick={() => onOpenModal('features')}
              className="inline-flex items-center gap-1 hover:text-white cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" />
              <span>Features</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('pricing')}
              className="inline-flex items-center gap-1 hover:text-white cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Free Trial</span>
            </button>
          </div>
        </div>
      </div>

      {/* Floating White Navigation Box inside Light Mint-Green #F3FBF7 canvas */}
      <div className="bg-[#F3FBF7] pt-3 px-3 sm:px-4 sticky top-0 z-40">
        <header className="max-w-[1160px] mx-auto bg-white/95 backdrop-blur-md border border-[#D5EDE2] rounded-[3px] shadow-[0_2px_12px_rgba(1,163,105,0.06)] px-3.5 sm:px-6 py-2.5 flex items-center justify-between gap-2 sm:gap-4">
          <a href="#" className="inline-flex items-center gap-2 shrink-0">
            <DineMenuIconMark size={24} />
            <div className="leading-[0.9] font-display font-extrabold tracking-tight text-[12px] text-[#1E1E1E] uppercase">
              <div className="text-[#01A369]">DINE</div>
              <div>MENU</div>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-6 text-[12.5px] font-medium text-[#1E1E1E]">
            <a href="#hb-suite" className="inline-flex items-center gap-1 hover:text-[#01A369] whitespace-nowrap">
              AI Suite <ChevronDown className="w-3.5 h-3.5 opacity-60" />
            </a>
            <a href="#hb-features" className="inline-flex items-center gap-1 hover:text-[#01A369] whitespace-nowrap">
              Features <ChevronDown className="w-3.5 h-3.5 opacity-60" />
            </a>
            <a href="#hb-solutions" className="inline-flex items-center gap-1 hover:text-[#01A369] whitespace-nowrap">
              Use Cases <ChevronDown className="w-3.5 h-3.5 opacity-60" />
            </a>
            <a href="#hb-stories" className="hover:text-[#01A369] whitespace-nowrap">
              Stories
            </a>
            <a href="#hb-faq" className="hover:text-[#01A369] whitespace-nowrap">
              FAQ
            </a>
            <button
              type="button"
              onClick={() => onOpenModal('pricing')}
              className="hover:text-[#01A369] cursor-pointer whitespace-nowrap"
            >
              Pricing
            </button>
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onOpenModal('contact')}
              className="hidden sm:inline-flex px-3.5 py-2 text-[12px] font-medium text-[#1E1E1E] bg-white border border-[#D5EDE2] hover:border-[#01A369] rounded-[2px] transition-colors cursor-pointer whitespace-nowrap"
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('pricing')}
              className="px-3 sm:px-4 py-2 text-[11.5px] sm:text-[12px] font-semibold text-white bg-[#01A369] hover:bg-[#017A4F] rounded-[2px] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span className="sm:hidden">Free Trial</span>
              <span className="hidden sm:inline">Start Your Free Trial</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileNavOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileNavOpen}
              className="lg:hidden w-9 h-9 rounded-[2px] bg-[#F3FBF7] border border-[#D5EDE2] flex flex-col items-center justify-center gap-1 cursor-pointer shrink-0"
            >
              <span className={`w-4 h-[1.5px] bg-[#1E1E1E] transition-transform ${mobileNavOpen ? 'rotate-45 translate-y-[5.5px]' : ''}`} />
              <span className={`w-4 h-[1.5px] bg-[#1E1E1E] transition-opacity ${mobileNavOpen ? 'opacity-0' : ''}`} />
              <span className={`w-4 h-[1.5px] bg-[#1E1E1E] transition-transform ${mobileNavOpen ? '-rotate-45 -translate-y-[5.5px]' : ''}`} />
            </button>
          </div>
        </header>

        {mobileNavOpen && (
          <div className="lg:hidden max-w-[1160px] mx-auto mt-1.5 bg-white border border-[#D5EDE2] rounded-[3px] shadow-xl p-4 flex flex-col gap-1 max-h-[calc(100vh-88px)] overflow-y-auto">
            {[
              { label: 'AI Suite', href: '#hb-suite' },
              { label: 'Features', href: '#hb-features' },
              { label: 'Use Cases', href: '#hb-solutions' },
              { label: 'Stories', href: '#hb-stories' },
              { label: 'FAQ', href: '#hb-faq' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileNavOpen(false)}
                className="py-2.5 px-2 text-sm font-semibold text-[#1E1E1E] hover:text-[#01A369] border-b border-[#ECFDF5]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileNavOpen(false);
                onOpenModal('features');
              }}
              className="py-2.5 px-2 text-left text-sm font-semibold text-[#1E1E1E] hover:text-[#01A369] border-b border-[#ECFDF5] cursor-pointer"
            >
              Explore All Capabilities
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileNavOpen(false);
                onOpenTour();
              }}
              className="py-2.5 px-2 text-left text-sm font-semibold text-[#017A4F] hover:text-[#01A369] border-b border-[#ECFDF5] cursor-pointer flex items-center gap-2"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Watch 60s Live Demo</span>
            </button>
            <div className="grid grid-cols-2 gap-2 pt-3">
              <button
                type="button"
                onClick={() => {
                  setMobileNavOpen(false);
                  onOpenModal('contact');
                }}
                className="py-2.5 rounded-[2px] border border-[#D5EDE2] text-xs font-semibold text-[#1E1E1E] cursor-pointer"
              >
                Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileNavOpen(false);
                  onOpenModal('pricing');
                }}
                className="py-2.5 rounded-[2px] bg-[#01A369] text-white text-xs font-semibold cursor-pointer"
              >
                View Pricing
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Hero Section on Light Green #F3FBF7 */}
      <section className="relative bg-gradient-to-b from-[#F3FBF7] via-[#ECFDF5]/60 to-[#F3FBF7] pt-8 sm:pt-16 pb-10 sm:pb-16 px-4">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[780px] mx-auto text-center"
        >
          <h1 className="font-display text-[34px] sm:text-[52px] md:text-[60px] font-normal tracking-[-0.035em] leading-[1.05] text-[#1E1E1E] text-balance">
            Grow Your Restaurant with{' '}
            <span className="text-[#01A369] font-semibold">DineMenu AI</span>
          </h1>

          <p className="font-serif-editorial mt-4 sm:mt-5 text-[15px] sm:text-[17.5px] text-[#4B5563] max-w-[600px] mx-auto leading-[1.45]">
            Ask questions, get all the answers you need, and take the actions to grow your restaurant—from smart QR menus and AI dish photos to menu engineering and Bahrain POS sync.
          </p>

          <div className="mt-6 sm:mt-7 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 max-w-[340px] sm:max-w-none mx-auto">
            <button
              type="button"
              onClick={() => onOpenModal('pricing')}
              className="px-6 py-3 bg-[#01A369] hover:bg-[#017A4F] text-white text-[13px] sm:text-[12.5px] font-semibold rounded-[2px] transition-colors cursor-pointer whitespace-nowrap shadow-xs"
            >
              Start Your Free Trial
            </button>
            <button
              type="button"
              onClick={onOpenTour}
              className="px-5 py-3 bg-white hover:bg-[#ECFDF5] text-[#1E1E1E] text-[13px] sm:text-[12.5px] font-semibold border border-[#D5EDE2] rounded-[2px] transition-colors cursor-pointer whitespace-nowrap"
            >
              Try the live demo
            </button>
          </div>
        </motion.div>

        {/* Executive Hero Showcase: Full-Clarity Bahrain Dining Photo + Clean Live Menu & KPI Panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="relative max-w-[1000px] mx-auto mt-7 sm:mt-10"
        >
          <div className="rounded-2xl bg-white overflow-hidden shadow-[0_32px_90px_rgba(1,84,54,0.12)] border border-[#D5EDE2] grid grid-cols-1 md:grid-cols-12">
            {/* Left Column: Crisp Full-Clarity Bahraini Dining Scene + Editorial Overlay */}
            <div className="relative md:col-span-6 min-h-[280px] sm:min-h-[450px] flex flex-col justify-between gap-8 p-4 sm:p-7">
              <img
                src="/src/assets/images/bahrain_table_qr_bistro_1795865920723.jpg"
                alt="Bahraini guests dining with a wooden QR menu stand"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
              {/* Subtle top & bottom gradient only so the sunlit room & guests stay vivid */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#082218]/92 via-[#082218]/20 to-[#082218]/35" />

              {/* Top Row: Clean Brand Lockup */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-1.5 sm:gap-2 bg-white/95 backdrop-blur-xs px-2 sm:px-3 py-1.5 rounded-[4px] shadow-sm">
                  <DineMenuIconMark size={15} />
                  <span className="font-display text-[10px] sm:text-[11px] font-extrabold tracking-tight text-[#1E1E1E]">
                    DINEMENU
                  </span>
                  <span className="text-[#D1D5DB]">|</span>
                  <img
                    src="/assets/logos/villa_mamas.png"
                    alt="Villa Mamas Bahrain"
                    referrerPolicy="no-referrer"
                    className="h-3.5 sm:h-4 w-auto object-contain brightness-0 opacity-85"
                  />
                </div>
                <span className="inline-flex items-center gap-1.5 px-2 sm:px-2.5 py-1 rounded-[3px] bg-[#082218]/80 backdrop-blur-xs text-[10px] font-semibold text-[#A7F3D0] border border-white/15 shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#34D399]" />
                  Adliya, Bahrain
                </span>
              </div>

              {/* Bottom Editorial Headline & Play CTA */}
              <div className="relative z-10 space-y-3 sm:space-y-4">
                <div>
                  <div className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-wider text-[#9CF0C8] mb-1">
                    60-Second Platform Walkthrough
                  </div>
                  <h2 className="font-display text-[20px] sm:text-[28px] font-semibold text-white tracking-tight leading-[1.12]">
                    Built for Bahrain’s busiest dining rooms.
                  </h2>
                </div>

                <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                  <button
                    type="button"
                    onClick={onOpenTour}
                    className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-[3px] bg-[#01A369] hover:bg-[#02b977] text-white text-[11.5px] sm:text-[12px] font-semibold shadow-lg transition-colors cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-white" />
                    <span>Watch 60s Tour</span>
                  </button>
                  <span className="px-2.5 sm:px-3 py-2 rounded-[3px] bg-white/95 text-[#017A4F] text-[10.5px] sm:text-[11px] font-extrabold tracking-tight shadow-sm">
                    50% OFF Annual Plans
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: Clean Light-Mint SaaS Performance + Live Interactive Menu */}
            <div className="md:col-span-6 bg-[#F4FBF7] p-3.5 sm:p-7 flex flex-col justify-between gap-3 sm:gap-4 border-t md:border-t-0 md:border-l border-[#E2F2EA]">
              {/* Top KPI Summary Card (Consistent BHD) */}
              <div className="rounded-xl bg-white p-2.5 sm:p-3.5 border border-[#D5EDE2] shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-1.5 text-[10px] sm:text-[10.5px] font-semibold text-[#017A4F] mb-2">
                  <span>DineMenu IQ · Growth</span>
                  <span className="px-2 py-0.5 rounded-[2px] bg-[#ECFDF5] text-[#01A369] font-bold whitespace-nowrap">
                    ▲ +26.5% <span className="hidden sm:inline">vs prior</span>
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                  <div className="px-2 sm:px-2.5 py-1.5 sm:py-2 rounded-md bg-[#F8FCFA] border border-[#E6F3EC] min-w-0">
                    <div className="text-[8.5px] sm:text-[9px] font-bold uppercase tracking-wider text-[#6B7280] truncate">
                      Revenue
                    </div>
                    <div className="font-display text-[11.5px] sm:text-[15px] font-extrabold text-[#1E1E1E] tabular-nums whitespace-nowrap">
                      BHD 35.9K
                    </div>
                  </div>
                  <div className="px-2 sm:px-2.5 py-1.5 sm:py-2 rounded-md bg-[#F8FCFA] border border-[#E6F3EC] min-w-0">
                    <div className="text-[8.5px] sm:text-[9px] font-bold uppercase tracking-wider text-[#6B7280] truncate">
                      Orders
                    </div>
                    <div className="font-display text-[11.5px] sm:text-[15px] font-extrabold text-[#1E1E1E] tabular-nums whitespace-nowrap">
                      645
                    </div>
                  </div>
                  <div className="px-2 sm:px-2.5 py-1.5 sm:py-2 rounded-md bg-[#F8FCFA] border border-[#E6F3EC] min-w-0">
                    <div className="text-[8.5px] sm:text-[9px] font-bold uppercase tracking-wider text-[#6B7280] truncate">
                      Avg Ticket
                    </div>
                    <div className="font-display text-[11.5px] sm:text-[15px] font-extrabold text-[#1E1E1E] tabular-nums whitespace-nowrap">
                      BHD 55.8
                    </div>
                  </div>
                </div>
              </div>

              {/* Interactive Live Menu Card */}
              <div className="rounded-xl bg-white p-3 sm:p-4 border border-[#D5EDE2] shadow-sm flex-1 flex flex-col justify-between">
                <div>
                  <div className="grid grid-cols-4 gap-1 bg-[#F3FBF7] p-1 rounded-lg mb-3 border border-[#E2F2EA]">
                    {(['Dine-in', 'Tablet', 'Delivery', 'IQ'] as const).map((tab) => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setHeroView(tab)}
                        className={`py-1.5 px-1 rounded-md text-[10px] sm:text-[10.5px] font-semibold transition-colors cursor-pointer whitespace-nowrap truncate ${
                          heroView === tab
                            ? 'bg-[#01A369] text-white shadow-2xs'
                            : 'text-[#5D5D5D] hover:text-[#1E1E1E]'
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>

                  <div className="space-y-2">
                    {menuCards.map((item) => (
                      <div
                        key={item.title}
                        className="flex items-center gap-2.5 sm:gap-3 p-2 rounded-lg bg-[#F8FCFA] border border-[#E6F3EC] hover:border-[#01A369]/40 transition-colors"
                      >
                        <img
                          src={item.img}
                          alt={item.title}
                          referrerPolicy="no-referrer"
                          className="w-10 h-10 sm:w-11 sm:h-11 rounded-md object-cover shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-1.5">
                            <span className="text-[11px] sm:text-[11.5px] font-bold text-[#1E1E1E] truncate">
                              {item.title}
                            </span>
                            <span className="text-[9px] font-bold text-[#017A4F] bg-[#D1FAE5] px-1.5 py-0.5 rounded-[2px] shrink-0">
                              {item.label}
                            </span>
                          </div>
                          <div className="text-[10px] sm:text-[10.5px] text-[#5D5D5D] truncate mt-0.5">{item.meta}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-3 pt-2.5 border-t border-[#E6F3EC] flex items-center justify-between gap-2 text-[10px] sm:text-[10.5px]">
                  <span className="font-semibold text-[#4B5563] truncate">BenefitPay &amp; Arabic RTL</span>
                  <span className="font-bold text-[#01A369] shrink-0">+24% Avg Check ✓</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* FineDine Bahrain Logo Strip + 3 Big Metrics: 150M+ | 80% | 40% */}
        <div className="max-w-[920px] mx-auto mt-9 sm:mt-14 pt-6 border-t border-[#D5EDE2] text-center">
          <div className="grid grid-cols-3 sm:flex sm:flex-wrap items-center justify-items-center sm:justify-center gap-x-4 gap-y-4 sm:gap-10 mb-6 sm:mb-7 opacity-85">
            <img
              src="/assets/logos/villa_mamas.png"
              alt="Villa Mamas Bahrain"
              referrerPolicy="no-referrer"
              className="h-6 sm:h-8 w-auto object-contain brightness-0"
            />
            <img
              src="/assets/logos/lumee.png"
              alt="Lumee Street Café"
              referrerPolicy="no-referrer"
              className="h-6 sm:h-8 w-auto object-contain"
            />
            <img
              src="/assets/logos/al_bindaira.png"
              alt="Al Bindaira Café"
              referrerPolicy="no-referrer"
              className="h-7 sm:h-9 w-auto object-contain"
            />
            <img
              src="/assets/logos/bushido.png"
              alt="Bushido by Buddha-Bar"
              referrerPolicy="no-referrer"
              className="h-4 sm:h-5 w-auto object-contain brightness-0"
            />
            <img
              src="/assets/logos/mirai.png"
              alt="Mirai Restaurant"
              referrerPolicy="no-referrer"
              className="h-6 sm:h-8 w-auto object-contain brightness-0"
            />
            <img
              src="/assets/logos/al_ghalia.png"
              alt="Al Ghalia Group"
              referrerPolicy="no-referrer"
              className="h-4 sm:h-5 w-auto object-contain brightness-0"
            />
          </div>

          <div className="grid grid-cols-3 gap-3 sm:gap-6 max-w-[620px] mx-auto">
            <div>
              <div className="font-display text-2xl sm:text-4xl font-extrabold text-[#1E1E1E] tabular-nums">
                150M+
              </div>
              <div className="text-[10.5px] sm:text-[11px] font-medium text-[#017A4F] mt-1">Diners Analyzed</div>
            </div>
            <div>
              <div className="font-display text-2xl sm:text-4xl font-extrabold text-[#1E1E1E] tabular-nums">
                80%
              </div>
              <div className="text-[10.5px] sm:text-[11px] font-medium text-[#017A4F] mt-1">Agency Costs Saved</div>
            </div>
            <div>
              <div className="font-display text-2xl sm:text-4xl font-extrabold text-[#1E1E1E] tabular-nums">
                40%
              </div>
              <div className="text-[10.5px] sm:text-[11px] font-medium text-[#017A4F] mt-1">More Sales</div>
            </div>
          </div>
        </div>
      </section>

      {/* White Scalloped Section: "Everything working together" + STICKY Pinned AI Suite + Scrolling Cards */}
      <section id="hb-suite" className="relative bg-[#F3FBF7] pt-4 pb-8 scroll-mt-20">
        {/* Top-Left Tilted Mint Sticker */}
        <div className="hidden md:block absolute left-6 xl:left-16 top-0 z-20 bg-[#A7F3D0] text-[#0A0A0A] px-5 py-3.5 -rotate-[8deg] shadow-md rounded-[2px] border border-[#01A369]/20 text-center">
          <div className="font-serif-editorial text-[11px] font-semibold leading-snug">
            Built for Bahrain
            <br />
            &amp; GCC hospitality
          </div>
        </div>

        {/* Scalloped Top Transition into Pure White Panel */}
        <div className="h-[28px] w-full hb-scalloped-edge-top" aria-hidden="true" />

        {/* White Panel Body (NO overflow-hidden so position:sticky works cleanly!) */}
        <div className="bg-white px-4 pt-6 sm:pt-8 pb-12 sm:pb-16 relative">
          <div className="max-w-[720px] mx-auto text-center mb-7 sm:mb-10">
            <h2 className="font-display text-[26px] sm:text-[40px] font-normal tracking-[-0.03em] leading-[1.1] text-[#1E1E1E]">
              Everything working together to grow your business
            </h2>
            <p className="font-serif-editorial text-[14px] sm:text-[15px] text-[#5D5D5D] mt-2.5 sm:mt-3">
              DineMenu AI collects everything your restaurant needs into one AI-powered platform.
            </p>
          </div>

          <div className="relative max-w-[960px] mx-auto">
            {/* STICKY PINNED DASHBOARD — stays centered while the 3 dark stamp cards scroll over it */}
            <div className="lg:sticky lg:top-20 z-10 max-w-[820px] mx-auto">
              <div className="rounded-xl bg-[#1E1E1E] p-2 sm:p-3.5 shadow-[0_28px_70px_rgba(1,163,105,0.14)]">
                <div className="rounded-lg bg-white overflow-hidden">
                  {/* Top Bar */}
                  <div className="px-3 sm:px-4 py-2.5 bg-[#1E1E1E] text-white flex items-center justify-between gap-2 text-[10.5px] sm:text-[11px]">
                    <div className="flex items-center gap-2 shrink-0">
                      <DineMenuIconMark size={16} />
                      <span className="font-display font-bold">DineMenu AI Studio</span>
                    </div>
                    <span className="text-[#6EE7B7] font-medium truncate text-right">{activeStudio.metric}</span>
                  </div>

                  {/* Two-Pane SaaS Workspace */}
                  <div className="grid grid-cols-12 min-h-0 sm:min-h-[300px]">
                    {/* Left Module Rail — Horizontal Scroll on Mobile */}
                    <div className="col-span-12 sm:col-span-3 bg-[#F7FCF9] border-b sm:border-b-0 sm:border-r border-[#E2F2EA] p-2 sm:p-2.5 flex sm:flex-col gap-1 overflow-x-auto no-scrollbar">
                      {STUDIO_TABS.map((t) => (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setActiveStudioTab(t.id)}
                          className={`text-left px-2.5 py-1.5 rounded-[3px] text-[10.5px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                            activeStudioTab === t.id
                              ? 'bg-[#01A369] text-white shadow-2xs'
                              : 'text-[#4B5563] hover:text-[#1E1E1E] hover:bg-white'
                          }`}
                        >
                          {t.id}
                        </button>
                      ))}
                    </div>

                    {/* Right Active Workspace Canvas */}
                    <div className="col-span-12 sm:col-span-9 p-3.5 sm:p-6 bg-white flex flex-col justify-between">
                      <div className="flex flex-wrap items-start justify-between gap-2 sm:gap-3 mb-3.5 sm:mb-5">
                        <div>
                          <h3 className="font-display text-base sm:text-lg font-bold text-[#1E1E1E]">
                            {activeStudio.title}
                          </h3>
                          <p className="font-serif-editorial text-xs text-[#5D5D5D] max-w-[460px] mt-0.5">
                            {activeStudio.subtitle}
                          </p>
                        </div>
                        <img
                          src="/assets/logos/lumee.png"
                          alt="Lumee Street Café"
                          referrerPolicy="no-referrer"
                          className="h-5 sm:h-6 w-auto object-contain"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
                        {activeStudio.cards.map((c) => (
                          <div
                            key={c.label}
                            className="rounded-lg border border-[#D5EDE2] bg-[#F8FCFA] overflow-hidden flex flex-row sm:flex-col sm:justify-between"
                          >
                            {c.img && (
                              <div className="w-20 h-auto sm:w-full sm:h-20 shrink-0 overflow-hidden">
                                <img
                                  src={c.img}
                                  alt={c.label}
                                  referrerPolicy="no-referrer"
                                  className="w-full h-full object-cover"
                                />
                              </div>
                            )}
                            <div className="p-2.5 sm:p-3 flex flex-col justify-between flex-1 gap-1.5 sm:gap-2 min-w-0">
                              <span className="inline-block self-start px-1.5 py-0.5 rounded-[2px] bg-[#D1FAE5] text-[9.5px] font-bold text-[#017A4F] uppercase tracking-wide">
                                {c.badge}
                              </span>
                              <div className="min-w-0">
                                <div className="font-display text-[11.5px] font-bold text-[#1E1E1E] leading-snug truncate sm:whitespace-normal">
                                  {c.label}
                                </div>
                                <div className="font-display text-xs font-extrabold text-[#01A369] mt-0.5 tabular-nums">
                                  {c.value}
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* SCROLLING OVERLAY LAYER: Clean Vertical/Grid Cards on Mobile & Tablet, Vertical Scroll-Over on Desktop */}
            <div className="relative z-20 mt-6 lg:-mt-[95px] pt-2 lg:pt-8 pb-4 lg:pb-8 pointer-events-auto lg:pointer-events-none">
              <div
                aria-hidden="true"
                className="hidden lg:block absolute left-1/2 top-0 bottom-0 -translate-x-1/2 border-l border-dashed border-[#CBE5D8]"
              />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:block lg:space-y-36 relative z-10">
                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="flex justify-center lg:justify-start"
                >
                  <StampTicket
                    icon={<UtensilsCrossed className="w-4 h-4" />}
                    title="Menu Manager & Engineering"
                    desc="Your menu online in minutes. Snap a paper menu and AI extracts dishes, prices, allergens, smart price elasticity, and high-margin bundles."
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="flex justify-center lg:justify-end"
                >
                  <StampTicket
                    icon={<Bot className="w-4 h-4" />}
                    title="DineMenu IQ & Marketing Hub"
                    desc="Your 24/7 AI business partner & marketing agency. Ask plain-language sales questions, create social posts, and launch ads in one click."
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="flex justify-center lg:justify-start"
                >
                  <StampTicket
                    icon={<LayoutTemplate className="w-4 h-4" />}
                    title="Website, Media Studio & Reports"
                    desc="SEO-optimized restaurant websites synced with Google Business, studio-quality AI food photos, and plain-language morning briefings."
                  />
                </motion.div>
              </div>
            </div>
          </div>

          <div className="mt-14 text-center relative z-20">
            <button
              type="button"
              onClick={() => onOpenModal('pricing')}
              className="px-6 py-2.5 bg-[#01A369] hover:bg-[#017A4F] text-white text-[12px] font-semibold rounded-[2px] transition-colors cursor-pointer"
            >
              Build My QR Menu
            </button>
            <div className="mt-2 text-[11px] font-serif-editorial text-[#5D5D5D]">
              14-day free trial · 50% OFF annual plans
            </div>
          </div>
        </div>

        {/* Scalloped Bottom Transition back into Light Green #F3FBF7 */}
        <div className="h-[28px] w-full hb-scalloped-edge-bottom" aria-hidden="true" />
      </section>
    </>
  );
}
