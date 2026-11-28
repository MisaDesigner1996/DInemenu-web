import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Bot, Sparkles, Camera, Check } from 'lucide-react';
import { ModalKind } from '../Modals';

const IQ_PROMPTS = [
  {
    q: 'Why did sales dip on Tuesday?',
    answer: 'Adliya dine-in covers dropped 14% between 7–9 PM. Launching a Saffron Mezze + Karak duo lifts midweek checks by +18%.',
    action: 'Publish Tuesday Duo Promo',
  },
  {
    q: 'Which dish has the best margin?',
    answer: 'Grilled Hammour Machboos holds a 74% gross margin and pairs with Rose Karak on 38% of high-value tables.',
    action: 'Feature at Top of QR Menu',
  },
  {
    q: 'Create a weekend Instagram campaign',
    answer: 'Drafted 3 bilingual reels & Meta lookalike ads targeting Manama diners within 8 km—saving ~BHD 450/mo in agency fees.',
    action: 'Approve & Schedule Campaign',
  },
];

export function HappenBoardDeepDives({
  onOpenModal,
}: {
  onOpenModal: (modal: ModalKind) => void;
}) {
  const [iqIndex, setIqIndex] = useState(0);
  const [iqApplied, setIqApplied] = useState(false);
  const [splitPct, setSplitPct] = useState(52);
  const [selectedLang, setSelectedLang] = useState<'EN' | 'AR'>('EN');

  const activeIq = IQ_PROMPTS[iqIndex];

  return (
    <section id="hb-features" className="bg-[#F3FBF7] py-12 sm:py-16 px-4 space-y-14 sm:space-y-24 overflow-x-clip scroll-mt-20">
      {/* Deep Dive 1: DineMenu IQ — Your AI Restaurant Agent */}
      <div className="max-w-[960px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-4"
          >
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] bg-[#D1FAE5] text-[#017A4F] text-[10.5px] font-bold uppercase tracking-wider">
              <Bot className="w-3.5 h-3.5" />
              <span>Your AI Restaurant Agent</span>
            </div>
            <h2 className="font-display text-[28px] sm:text-[34px] font-normal tracking-[-0.03em] leading-[1.12] text-[#1E1E1E]">
              Your Business Partner: DineMenu IQ
            </h2>
            <p className="font-serif-editorial text-[14.5px] text-[#4B5563] leading-relaxed">
              DineMenu IQ knows your restaurant inside out. Ask it anything — “Why did sales drop on Tuesday?” or “Which dish has the worst margin?” — and get a straight answer in seconds.
            </p>
            <button
              type="button"
              onClick={() => onOpenModal('features')}
              className="px-4 py-2 bg-[#01A369] hover:bg-[#017A4F] text-white rounded-[2px] text-[12px] font-semibold transition-colors cursor-pointer"
            >
              Meet DineMenu IQ
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 relative"
          >
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -right-10 -top-10 w-[340px] h-[340px] rounded-full bg-[#D1FAE5]/70 pointer-events-none"
            />
            <div className="relative rounded-xl bg-white p-4 sm:p-6 border border-[#D5EDE2] shadow-[0_14px_40px_rgba(1,163,105,0.08)] space-y-4">
              <div className="flex items-center justify-between gap-2 border-b border-[#E5F2EC] pb-3">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-6 h-6 rounded-full bg-[#01A369] text-white flex items-center justify-center shrink-0">
                    <Bot className="w-3.5 h-3.5" />
                  </span>
                  <span className="font-display text-xs font-bold text-[#1E1E1E] truncate">
                    DineMenu IQ · Live Advisor
                  </span>
                </div>
                <img
                  src="/assets/logos/al_bindaira.png"
                  alt="Al Bindaira Bahrain"
                  referrerPolicy="no-referrer"
                  className="h-5 sm:h-6 w-auto object-contain shrink-0"
                />
              </div>

              <div className="flex flex-wrap gap-1.5">
                {IQ_PROMPTS.map((item, idx) => (
                  <button
                    key={item.q}
                    type="button"
                    onClick={() => {
                      setIqIndex(idx);
                      setIqApplied(false);
                    }}
                    className={`px-2.5 py-1.5 sm:py-1 rounded-[2px] text-[11px] sm:text-[10.5px] font-semibold text-left transition-colors cursor-pointer ${
                      iqIndex === idx
                        ? 'bg-[#01A369] text-white'
                        : 'bg-[#F3FBF7] text-[#1E1E1E] border border-[#D5EDE2] hover:border-[#01A369]'
                    }`}
                  >
                    {item.q}
                  </button>
                ))}
              </div>

              <div className="rounded-lg bg-[#ECFDF5] border border-[#01A369]/20 p-3.5 sm:p-4 space-y-3">
                <p className="font-serif-editorial text-[13px] text-[#1E1E1E] leading-relaxed">
                  {activeIq.answer}
                </p>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-2.5 border-t border-[#01A369]/15">
                  <span className="text-[10.5px] font-semibold text-[#017A4F]">
                    Backed by real Bahrain POS data
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setIqApplied(true);
                      setTimeout(() => setIqApplied(false), 1800);
                    }}
                    className="w-full sm:w-auto justify-center px-3.5 py-2 sm:py-1.5 rounded-[2px] bg-[#1E1E1E] hover:bg-[#01A369] text-white text-[11px] sm:text-[10.5px] font-bold transition-colors cursor-pointer flex items-center gap-1 shrink-0"
                  >
                    {iqApplied ? (
                      <>
                        <Check className="w-3 h-3 text-[#6EE7B7]" />
                        <span>Executed ✓</span>
                      </>
                    ) : (
                      <span>{activeIq.action}</span>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-5 sm:mt-7 grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
          {[
            {
              title: 'Instant Business Insights',
              desc: 'Ask questions in plain English or Arabic and get answers backed by your real sales data.',
            },
            {
              title: 'Proactive Suggestions',
              desc: 'IQ surfaces missed upsell windows, underperforming items, and untapped guest segments.',
            },
            {
              title: 'One-Tap Execution',
              desc: 'Approve a suggestion and IQ updates your menu, schedules a campaign, or pushes a promo automatically.',
            },
          ].map((box) => (
            <div
              key={box.title}
              className="rounded-[4px] bg-white p-4 sm:p-5 border border-[#D5EDE2] shadow-2xs"
            >
              <h3 className="font-display text-[13px] font-bold text-[#1E1E1E]">{box.title}</h3>
              <p className="font-serif-editorial text-[13px] text-[#4B5563] mt-1.5 leading-relaxed">
                {box.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Deep Dive 2: AI Marketing Hub & Menu Engineering (Stop Guessing. Start Knowing.) */}
      <div className="max-w-[960px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 order-2 lg:order-1 relative"
          >
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -left-10 -top-8 w-[320px] h-[320px] rounded-full bg-[#D1FAE5]/70 pointer-events-none"
            />
            <div className="relative rounded-xl bg-white p-4 sm:p-6 border border-[#D5EDE2] shadow-[0_14px_40px_rgba(1,163,105,0.08)] space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-display text-xs font-bold text-[#1E1E1E]">
                  Menu Engineering &amp; AI Social Studio
                </span>
                <span className="px-2.5 py-0.5 rounded-[2px] bg-[#ECFDF5] text-[#017A4F] text-[10px] font-bold shrink-0">
                  +18.5% Monthly Revenue
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-lg bg-[#F8FCFA] border border-[#D5EDE2] p-3.5 space-y-2">
                  <div className="text-[10px] font-bold uppercase text-[#01A369]">
                    Smart Pricing &amp; Placement
                  </div>
                  {[
                    { dish: 'Saffron Hammour', tag: 'Star · Top Slot', lift: '+BHD 1.00' },
                    { dish: 'Halloumi & Fig Mezze', tag: 'High Margin', lift: '+22% orders' },
                    { dish: 'Karak Pairing Combo', tag: 'AI Bundle', lift: '+BHD 2.40' },
                  ].map((row) => (
                    <div
                      key={row.dish}
                      className="flex items-center justify-between gap-2 text-[11px] bg-white px-2.5 py-1.5 rounded border border-[#E2F2EA]"
                    >
                      <div className="min-w-0">
                        <div className="font-bold text-[#1E1E1E] truncate">{row.dish}</div>
                        <div className="text-[9.5px] text-[#5D5D5D] truncate">{row.tag}</div>
                      </div>
                      <span className="font-bold text-[#01A369] tabular-nums shrink-0">{row.lift}</span>
                    </div>
                  ))}
                </div>

                <div className="rounded-lg bg-[#ECFDF5] border border-[#01A369]/20 p-3.5 flex flex-col justify-between">
                  <div>
                    <div className="text-[10px] font-bold uppercase text-[#017A4F] mb-2">
                      Auto-Generated Social Post
                    </div>
                    <img
                      src="/src/assets/images/bahrain_dish_machboos_1795865919038.jpg"
                      alt="Bahraini Hammour Machboos social post preview"
                      referrerPolicy="no-referrer"
                      className="w-full h-24 object-cover rounded mb-2"
                    />
                    <div className="font-display text-[11px] font-bold text-[#1E1E1E]">
                      “Fresh Adliya Saffron Machboos — Order tableside or direct!”
                    </div>
                  </div>
                  <div className="mt-2 flex items-center justify-between text-[10px] text-[#017A4F] font-semibold">
                    <span>Instagram · Meta Ads</span>
                    <span>Scheduled ✓</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 order-1 lg:order-2 space-y-4"
          >
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] bg-[#D1FAE5] text-[#017A4F] text-[10.5px] font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>10 Years of Data · 150M+ Diners</span>
            </div>
            <h2 className="font-display text-[28px] sm:text-[34px] font-normal tracking-[-0.03em] leading-[1.12] text-[#1E1E1E]">
              Stop Guessing. Start Knowing. Your 24/7 AI marketing &amp; menu engine.
            </h2>
            <p className="font-serif-editorial text-[14.5px] text-[#4B5563] leading-relaxed">
              DineMenu’s Menu Engineering &amp; Marketing Hub creates automated social posts, Meta ad campaigns, smart pricing, and high-margin bundles—saving up to 80% in agency fees.
            </p>
            <button
              type="button"
              onClick={() => onOpenModal('features')}
              className="px-4 py-2 bg-[#01A369] hover:bg-[#017A4F] text-white rounded-[2px] text-[12px] font-semibold transition-colors cursor-pointer"
            >
              See How It Works
            </button>
          </motion.div>
        </div>

        <div className="mt-5 sm:mt-7 grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
          {[
            {
              title: 'Smart Pricing & Placement',
              desc: 'Know which items absorb price increases without losing orders, and move high-margin dishes where eyes land first.',
            },
            {
              title: 'AI-Generated Posts & Ads',
              desc: 'Automatically produces Instagram images, videos, bilingual captions, and retargeting Meta ads from your daily specials.',
            },
            {
              title: 'AI-Matched Bundles & Offers',
              desc: 'Increase average basket size with smart combo prompts tailored to what your Bahrain guests already order together.',
            },
          ].map((box) => (
            <div
              key={box.title}
              className="rounded-[4px] bg-white p-4 sm:p-5 border border-[#D5EDE2] shadow-2xs"
            >
              <h3 className="font-display text-[13px] font-bold text-[#1E1E1E]">{box.title}</h3>
              <p className="font-serif-editorial text-[13px] text-[#4B5563] mt-1.5 leading-relaxed">
                {box.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Deep Dive 3: AI Food Photo Enhancer, Menu Reimagined & Website Builder */}
      <div className="max-w-[960px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-4"
          >
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-[2px] bg-[#D1FAE5] text-[#017A4F] text-[10.5px] font-bold uppercase tracking-wider">
              <Camera className="w-3.5 h-3.5" />
              <span>AI Photo Enhancer &amp; Website Builder</span>
            </div>
            <h2 className="font-display text-[28px] sm:text-[34px] font-normal tracking-[-0.03em] leading-[1.12] text-[#1E1E1E]">
              Your menu, website &amp; food photos—enhanced with AI in seconds.
            </h2>
            <p className="font-serif-editorial text-[14.5px] text-[#4B5563] leading-relaxed">
              Turn ordinary phone dish photos into magazine-worthy visuals, build an SEO-ready website synced with Google Business, and read plain-language daily performance summaries.
            </p>
            <button
              type="button"
              onClick={() => onOpenModal('pricing')}
              className="px-4 py-2 bg-[#01A369] hover:bg-[#017A4F] text-white rounded-[2px] text-[12px] font-semibold transition-colors cursor-pointer"
            >
              Enhance Menu &amp; Photos with AI
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 relative"
          >
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -right-10 -top-8 w-[320px] h-[320px] rounded-full bg-[#D1FAE5]/70 pointer-events-none"
            />
            <div className="relative rounded-xl bg-white p-4 sm:p-5 border border-[#D5EDE2] shadow-[0_14px_40px_rgba(1,163,105,0.08)] grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
              <div className="sm:col-span-6 relative h-56 rounded-lg overflow-hidden border border-[#D5EDE2] select-none">
                {/* Base Layer: Raw Phone Snapshot (Before) */}
                <img
                  src="/src/assets/images/bahrain_dish_halloumi_1795865919839.jpg"
                  alt="Before AI enhancement"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover brightness-[0.82] contrast-[0.85] saturate-[0.72]"
                />
                {/* Top Layer: Studio Enhanced clipped to right of slider */}
                <img
                  src="/src/assets/images/bahrain_dish_halloumi_1795865919839.jpg"
                  alt="Saffron Halloumi AI studio enhanced"
                  referrerPolicy="no-referrer"
                  style={{ clipPath: `inset(0 0 0 ${splitPct}%)` }}
                  className="absolute inset-0 w-full h-full object-cover brightness-[1.08] contrast-[1.12] saturate-[1.22]"
                />
                {/* Divider Line & Handle */}
                <div
                  aria-hidden="true"
                  style={{ left: `${splitPct}%` }}
                  className="absolute inset-y-0 w-0.5 bg-white shadow-[0_0_8px_rgba(0,0,0,0.45)] pointer-events-none"
                >
                  <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white text-[#1E1E1E] text-[9px] font-extrabold flex items-center justify-center shadow-md border border-[#01A369]">
                    ↔
                  </div>
                </div>
                <span className="absolute bottom-2.5 left-2.5 px-2 py-0.5 rounded-[2px] bg-[#1E1E1E]/85 text-white text-[9.5px] font-bold pointer-events-none">
                  Before
                </span>
                <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-[2px] bg-[#01A369] text-white text-[9.5px] font-bold pointer-events-none">
                  Enhanced ✨
                </span>
                <input
                  type="range"
                  min={15}
                  max={85}
                  value={splitPct}
                  onChange={(e) => setSplitPct(Number(e.target.value))}
                  aria-label="Compare before and enhanced dish photo"
                  className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize touch-pan-y"
                />
              </div>

              <div className="sm:col-span-6 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-display text-sm font-bold text-[#1E1E1E]">
                    {selectedLang === 'EN' ? 'Bilingual Menu & SEO' : 'القائمة والموقع الذكي'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedLang((l) => (l === 'EN' ? 'AR' : 'EN'))}
                    className="px-2 py-0.5 rounded-[2px] bg-[#ECFDF5] border border-[#01A369]/25 text-[#017A4F] text-[10px] font-bold cursor-pointer"
                  >
                    {selectedLang === 'EN' ? 'العربية' : 'English'}
                  </button>
                </div>
                <p className="font-serif-editorial text-[12px] text-[#4B5563]">
                  {selectedLang === 'EN'
                    ? 'Studio-lit dish photos synced instantly across QR menus, tablet menus, Google Business, and your SEO website.'
                    : 'صور أطباق احترافية متزامنة فوراً عبر قوائم QR والأجهزة اللوحية وموقع المطعم.'}
                </p>
                <div className="rounded bg-[#F3FBF7] border border-[#D5EDE2] p-2.5 text-[11px] flex items-center justify-between">
                  <span className="font-semibold text-[#1E1E1E]">Daily Morning Report</span>
                  <span className="font-bold text-[#01A369]">+12% Tue Scans ✓</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-5 sm:mt-7 grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
          {[
            {
              title: 'Create & Translate in Seconds',
              desc: 'Upload any paper menu—AI extracts items, prices, calories, and Arabic RTL in 30+ languages.',
            },
            {
              title: 'Studio-Quality Food Photos',
              desc: 'Zero photoshoot needed. Smartphone snapshots become crisp visuals that lift guest appetite and orders.',
            },
            {
              title: 'SEO Website & Google Sync',
              desc: 'Auto-built restaurant website synced with Google Business hours, photos, maps, and BenefitPay ordering.',
            },
          ].map((box) => (
            <div
              key={box.title}
              className="rounded-[4px] bg-white p-4 sm:p-5 border border-[#D5EDE2] shadow-2xs"
            >
              <h3 className="font-display text-[13px] font-bold text-[#1E1E1E]">{box.title}</h3>
              <p className="font-serif-editorial text-[13px] text-[#4B5563] mt-1.5 leading-relaxed">
                {box.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 5 Tilted Metric Stickers Row — Clean 2-Col Mobile Grid + Centered Desktop Cluster */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-[920px] mx-auto pt-2 pb-3 px-1 grid grid-cols-2 sm:flex sm:flex-wrap sm:items-center sm:justify-center gap-3 sm:gap-5"
      >
        <div className="bg-white border border-[#D5EDE2] px-4 sm:px-6 py-3.5 sm:py-4 text-center -rotate-1 sm:-rotate-6 shadow-xs rounded-[2px]">
          <div className="font-display text-2xl sm:text-3xl font-bold text-[#1E1E1E] tabular-nums">150M+</div>
          <div className="font-serif-editorial italic text-[11px] text-[#5D5D5D]">diners analyzed</div>
        </div>

        <div className="bg-[#A7F3D0] px-4 sm:px-6 py-3.5 sm:py-4 text-center rotate-1 sm:-rotate-2 shadow-xs rounded-[2px] border border-[#01A369]/20">
          <div className="font-display text-2xl sm:text-3xl font-bold text-[#0A0A0A] tabular-nums">80%</div>
          <div className="font-serif-editorial italic text-[11px] text-[#017A4F]">agency costs saved</div>
        </div>

        <div className="bg-[#ECFDF5] border border-[#01A369]/25 px-4 sm:px-7 py-3.5 sm:py-5 text-center -rotate-1 sm:rotate-0 shadow-xs rounded-[2px]">
          <div className="font-display text-2xl sm:text-3xl font-bold text-[#017A4F] tabular-nums">40%</div>
          <div className="font-serif-editorial italic text-[11px] text-[#017A4F]">more sales</div>
        </div>

        <div className="bg-[#01A369] text-white px-4 sm:px-6 py-3.5 sm:py-4 text-center rotate-1 sm:rotate-6 shadow-xs rounded-[2px]">
          <div className="font-display text-2xl sm:text-3xl font-bold tabular-nums">+24%</div>
          <div className="font-serif-editorial italic text-[11px] text-[#D1FAE5]">avg check lift</div>
        </div>

        <div className="col-span-2 sm:col-span-1 bg-[#1E1E1E] text-white px-6 py-3.5 sm:py-4 text-center sm:-rotate-3 shadow-md rounded-[2px]">
          <div className="font-display text-2xl sm:text-3xl font-bold tabular-nums">0%</div>
          <div className="font-serif-editorial italic text-[11px] text-white/80">direct commission</div>
        </div>
      </motion.div>
    </section>
  );
}
