import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { QrCode, TrendingUp, SlidersHorizontal, ArrowLeft, Search, Check, Sparkles, Globe } from 'lucide-react';
import { ActionPillButton } from './DineMenuIcons';

interface TabConfig {
  id: 'menus' | 'upsell' | 'design';
  title: string;
  icon: React.ReactNode;
  paragraphs: string[];
  venueName: string;
  venueLogo: string;
  venueLogoClass: string;
  venueArea: string;
  dishTitle: string;
  dishTitleAr: string;
  dishPrice: string;
  image: string;
  panelTitle: string;
  panelSubtitle: string;
  items: { label: string; desc: string; enabled: boolean }[];
  wheelItems: string[];
}

const TABS: TabConfig[] = [
  {
    id: 'menus',
    title: 'QR & Tablet Menus',
    icon: <QrCode className="w-5 h-5" />,
    paragraphs: [
      'Launch print-ready table QR codes grouped by dining room, majlis, or terrace—or run native iPad and Android tablet menus right at the table.',
      'Choose Quick Service tickets for counter turnarounds or Full Service open tabs that keep rounds flowing until checkout.',
    ],
    venueName: 'Al Bindaira Café',
    venueLogo: '/assets/logos/al_bindaira.png',
    venueLogoClass: 'h-7 w-auto object-contain',
    venueArea: 'Adliya & Seef · Bahrain',
    dishTitle: 'Mezze & Table QR Menu',
    dishTitleAr: 'قائمة الطعام الرقمية',
    dishPrice: 'Table 12 · Active',
    image: '/src/assets/images/bahrain_table_qr_bistro_1795865920723.jpg',
    panelTitle: 'Table Zones',
    panelSubtitle: 'Editing 18 active tables',
    items: [
      { label: 'Main Dining QR', desc: 'Open table ticket · Multi-round', enabled: true },
      { label: 'Majlis & Terrace QR', desc: 'BenefitPay & Apple Pay checkout', enabled: true },
      { label: 'iPad Table Menu', desc: 'High-res dish cards & prep times', enabled: true },
    ],
    wheelItems: ['QR Menus', 'Tablets', 'Majlis', 'POS Sync'],
  },
  {
    id: 'upsell',
    title: 'Smart Upselling',
    icon: <TrendingUp className="w-5 h-5" />,
    paragraphs: [
      'Raise average check size automatically with curated mezze add-ons, modifier prompts, and saffron karak or rose spritz pairings.',
      'Highlight high-margin chef specials and run evening campaigns without reprinting a single page.',
    ],
    venueName: 'Lumee Street Café',
    venueLogo: '/assets/logos/lumee.png',
    venueLogoClass: 'h-6 w-auto object-contain',
    venueArea: 'Al Aali & Saar · Bahrain',
    dishTitle: 'Grilled Bahraini Hammour',
    dishTitleAr: 'هامور بحريني مشوي',
    dishPrice: 'BHD 9.500',
    image: '/src/assets/images/bahrain_dish_machboos_1795865919038.jpg',
    panelTitle: 'Upsell Rules',
    panelSubtitle: '+24% avg check lift',
    items: [
      { label: 'Karak & Rose Pairings', desc: 'Shown on main course selection', enabled: true },
      { label: 'Mezze & Side Prompts', desc: 'Truffle labneh & fresh khubz', enabled: true },
      { label: 'Chef Highlight Banner', desc: 'Featured weekend specials', enabled: false },
    ],
    wheelItems: ['Pairings', 'Add-ons', 'Promos', 'Loyalty'],
  },
  {
    id: 'design',
    title: 'Live Design & Languages',
    icon: <SlidersHorizontal className="w-5 h-5" />,
    paragraphs: [
      'Customize every detail of your digital menu—from layouts and typography to brand colors, halal icons, and nutrition facts.',
      'Update prices or mark an item sold out once in your dashboard and watch changes sync across QR, tablets, and web.',
    ],
    venueName: 'Villa Mamas',
    venueLogo: '/assets/logos/villa_mamas.png',
    venueLogoClass: 'h-6 w-auto object-contain brightness-0',
    venueArea: 'Saar · Bahrain',
    dishTitle: 'Saffron Halloumi & Fig',
    dishTitleAr: 'حلوم بالزعفران والتين',
    dishPrice: 'BHD 4.800',
    image: '/src/assets/images/bahrain_dish_halloumi_1795865919839.jpg',
    panelTitle: 'Menu Styling',
    panelSubtitle: 'AR / EN / FR active',
    items: [
      { label: 'Arabic RTL & English', desc: 'Detects guest phone language', enabled: true },
      { label: 'Halal & Calorie Badges', desc: 'GF, Vegan & allergen tags', enabled: true },
      { label: 'Instant 86 Stock Sync', desc: 'Hides sold-out items live', enabled: true },
    ],
    wheelItems: ['Layouts', 'Arabic RTL', 'Colors', 'Allergens'],
  },
];

export function ToolkitSection({ onOpenFeatures }: { onOpenFeatures: () => void }) {
  const [activeTabId, setActiveTabId] = useState<'menus' | 'upsell' | 'design'>('menus');
  const [toggles, setToggles] = useState<Record<string, boolean>>({
    'Main Dining QR': true,
    'Majlis & Terrace QR': true,
    'iPad Table Menu': true,
    'Karak & Rose Pairings': true,
    'Mezze & Side Prompts': true,
    'Chef Highlight Banner': false,
    'Arabic RTL & English': true,
    'Halal & Calorie Badges': true,
    'Instant 86 Stock Sync': true,
  });
  const [activeWheelIndex, setActiveWheelIndex] = useState(0);
  const [pulseStep, setPulseStep] = useState(0);

  const activeTab = TABS.find((t) => t.id === activeTabId) || TABS[0];

  useEffect(() => {
    const interval = window.setInterval(() => {
      setPulseStep((s) => (s + 1) % 2);
    }, 2400);
    return () => window.clearInterval(interval);
  }, []);

  const handleToggle = (label: string) => {
    setToggles((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  return (
    <section id="how-it-works" className="py-12 sm:py-24 px-4 sm:px-6 bg-white overflow-x-clip">
      <div className="max-w-[1040px] mx-auto">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-[620px] mx-auto mb-10 sm:mb-16"
        >
          <h2 className="font-display text-[28px] sm:text-[46px] font-bold tracking-[-0.03em] leading-[1.08] text-[#0A0A0A] text-balance">
            The ultimate toolkit for restaurants.
          </h2>
          <p className="mt-3.5 sm:mt-4 text-[14px] sm:text-[16px] text-neutral-600 leading-relaxed">
            DineMenu gives you everything you need to launch interactive QR, tablet, and online menus—from tableside ordering to Foodics sync and upsells, all in one place.
          </p>
          <div className="mt-5 sm:mt-7 flex justify-center">
            <ActionPillButton label="How it works" variant="black" onClick={onOpenFeatures} />
          </div>
        </motion.div>

        {/* 2-Column Split: Vertical Feature Tabs + Right Animated Presentation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-12 items-center">
          {/* Left Tabs */}
          <div className="lg:col-span-5 min-w-0 space-y-4 sm:space-y-6">
            {TABS.map((tab) => {
              const isActive = tab.id === activeTabId;
              return (
                <div
                  key={tab.id}
                  className={`transition-opacity duration-200 ${
                    isActive ? 'opacity-100' : 'opacity-55 hover:opacity-85'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTabId(tab.id);
                      setActiveWheelIndex(0);
                    }}
                    className="w-full flex items-center gap-3.5 text-left py-1 cursor-pointer group"
                  >
                    <span className={isActive ? 'text-[#01A369]' : 'text-neutral-500 group-hover:text-[#01A369]'}>
                      {tab.icon}
                    </span>
                    <span className="font-display text-[17px] sm:text-[22px] font-bold tracking-tight text-[#0A0A0A]">
                      {tab.title}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className="mt-3 pl-0 sm:pl-8 space-y-3 text-[13.5px] text-neutral-600 leading-relaxed"
                      >
                        {tab.paragraphs.map((p, idx) => (
                          <p key={idx}>{p}</p>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Right Animated Presentation Showcase */}
          <div className="lg:col-span-7 min-w-0">
            <div className="relative rounded-[22px] sm:rounded-[28px] bg-gradient-to-br from-[#D1FAE5] via-[#B4F4D7] to-[#8EEAC0] p-3.5 sm:p-7 min-h-0 sm:min-h-[410px] flex flex-col sm:grid sm:grid-cols-12 gap-4 items-stretch sm:items-center overflow-hidden">
              {/* Left Animated Bahrain Restaurant Live Card */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full sm:col-span-6 rounded-2xl bg-white border border-black/8 shadow-[0_18px_40px_rgba(0,0,0,0.12)] overflow-hidden"
                >
                  {/* Real Restaurant Logo & DineMenu Logo Header */}
                  <div className="flex items-center justify-between px-3.5 py-2.5 border-b border-neutral-100 bg-[#FAFCFB]">
                    <div className="flex items-center gap-2 min-w-0">
                      <img
                        src={activeTab.venueLogo}
                        alt={activeTab.venueName}
                        referrerPolicy="no-referrer"
                        className={activeTab.venueLogoClass}
                      />
                      <span className="text-[9.5px] text-[#017A4F] font-medium truncate">
                        {activeTab.venueArea}
                      </span>
                    </div>
                    <img
                      src="/assets/aistudio/dine-menu-logo-_5__55f094a1.png"
                      alt="DineMenu"
                      referrerPolicy="no-referrer"
                      className="h-4.5 w-auto object-contain shrink-0"
                    />
                  </div>

                  {/* Real Food / Table Photo with Animated Overlay */}
                  <div className="relative h-[160px] sm:h-[168px] w-full overflow-hidden bg-[#0F172A]">
                    <motion.img
                      src={activeTab.image}
                      alt={`${activeTab.dishTitle} at ${activeTab.venueName}`}
                      referrerPolicy="no-referrer"
                      animate={{ scale: pulseStep === 1 ? 1.05 : 1 }}
                      transition={{ duration: 2.2, ease: 'easeInOut' }}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />

                    {/* Animated Live Feature Callout inside Photo */}
                    <motion.div
                      animate={{ y: pulseStep === 1 ? -3 : 0 }}
                      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute bottom-2.5 inset-x-3 flex items-end justify-between gap-2 text-white"
                    >
                      <div className="min-w-0">
                        <div className="font-display text-[13px] font-bold leading-tight truncate">
                          {activeTab.id === 'design' && pulseStep === 1
                            ? activeTab.dishTitleAr
                            : activeTab.dishTitle}
                        </div>
                        <div className="text-[10.5px] text-[#6EE7B7] font-semibold tabular-nums mt-0.5">
                          {activeTab.dishPrice}
                        </div>
                      </div>
                      <span className="px-2 py-1 rounded-md bg-white/95 text-[#0A0A0A] text-[9.5px] font-bold shrink-0 inline-flex items-center gap-1">
                        {activeTab.id === 'menus' && (
                          <>
                            <QrCode className="w-3 h-3 text-[#01A369]" />
                            <span>Scanned</span>
                          </>
                        )}
                        {activeTab.id === 'upsell' && (
                          <>
                            <Sparkles className="w-3 h-3 text-[#01A369]" />
                            <span>+Karak BHD 1.8</span>
                          </>
                        )}
                        {activeTab.id === 'design' && (
                          <>
                            <Globe className="w-3 h-3 text-[#01A369]" />
                            <span>{pulseStep === 1 ? 'العربية' : 'English'}</span>
                          </>
                        )}
                      </span>
                    </motion.div>
                  </div>

                  {/* Interactive Mode Chips below photo (clean, never obscuring anything) */}
                  <div className="p-3 bg-white flex flex-wrap items-center justify-between gap-1.5">
                    {activeTab.wheelItems.map((w, idx) => (
                      <button
                        key={w}
                        type="button"
                        onClick={() => setActiveWheelIndex(idx)}
                        className={`px-2 py-1 rounded-md text-[10px] font-semibold cursor-pointer transition-colors ${
                          activeWheelIndex === idx
                            ? 'bg-[#01A369] text-white'
                            : 'bg-neutral-100 text-neutral-600 hover:bg-[#D1FAE5]'
                        }`}
                      >
                        {w}
                      </button>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Right Crisp Inspector Window (Zero Overlap, Full Legibility) */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeTab.id}-panel`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full sm:col-span-6 rounded-2xl bg-white shadow-[0_20px_50px_rgba(0,0,0,0.12)] border border-black/5 overflow-hidden"
                >
                  <div className="flex items-center justify-between px-4 py-3 border-b border-neutral-100 bg-[#FAFAFA]">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-neutral-700">
                      <ArrowLeft className="w-3 h-3" />
                      {activeTab.venueName}
                    </span>
                    <Search className="w-3.5 h-3.5 text-neutral-400" />
                  </div>

                  <div className="p-4">
                    <div className="flex items-baseline justify-between mb-3">
                      <h3 className="font-display text-[17px] font-bold text-[#0A0A0A]">
                        {activeTab.panelTitle}
                      </h3>
                      <span className="text-[10px] font-semibold text-[#01A369]">
                        {activeTab.panelSubtitle}
                      </span>
                    </div>

                    <div className="space-y-2.5">
                      {activeTab.items.map((item) => {
                        const isOn = toggles[item.label] ?? item.enabled;
                        return (
                          <div
                            key={item.label}
                            className="flex items-center justify-between gap-3 p-2.5 rounded-xl bg-[#F8FAFC] border border-neutral-100"
                          >
                            <div className="min-w-0">
                              <div className="text-[11.5px] font-semibold text-[#0A0A0A] truncate">
                                {item.label}
                              </div>
                              <div className="text-[10px] text-neutral-500 truncate">{item.desc}</div>
                            </div>
                            <button
                              type="button"
                              role="switch"
                              aria-checked={isOn}
                              onClick={() => handleToggle(item.label)}
                              className={`w-8 h-4.5 rounded-full transition-colors p-0.5 shrink-0 cursor-pointer ${
                                isOn ? 'bg-[#01A369]' : 'bg-neutral-300'
                              }`}
                            >
                              <span
                                className={`block w-3.5 h-3.5 rounded-full bg-white shadow-xs transition-transform ${
                                  isOn ? 'translate-x-3.5' : 'translate-x-0'
                                }`}
                              />
                            </button>
                          </div>
                        );
                      })}
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-neutral-100 flex items-center justify-between text-[10.5px] text-neutral-500">
                      <span className="inline-flex items-center gap-1 text-[#017A4F] font-semibold">
                        <Check className="w-3.5 h-3.5" />
                        Live on table QR
                      </span>
                      <span>Mode: {activeTab.wheelItems[activeWheelIndex]}</span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
