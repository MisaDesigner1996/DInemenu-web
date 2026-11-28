import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, ChevronLeft, ChevronRight, ArrowUp, Check } from 'lucide-react';
import { ActionPillButton } from './DineMenuIcons';

const DIETARY_FILTERS = [
  { key: 'All', count: 24, items: 'Saffron Halloumi · Grilled Hammour · Cardamom Karak' },
  { key: 'Halal', count: 24, items: 'Lamb Machboos · Chicken Tikka · Grilled Hammour' },
  { key: 'GF', count: 11, items: 'Saffron Halloumi · Grilled Sea Bass · Date Salad' },
  { key: 'Vegan', count: 8, items: 'Hummus Beiruti · Roasted Eggplant · Tahini Salad' },
];

const REVIEWS = [
  {
    quote: '“Average table check jumped 24% in Muharraq with bilingual Arabic & English pairings.”',
    author: 'Khalid Al-Doseri',
    venue: 'Saffron by Jena',
  },
  {
    quote: '“Guests scan, order in Arabic or English, and pay via BenefitPay in 15 seconds.”',
    author: 'Noora Al-Khalifa',
    venue: 'Villa Mamas · Saar',
  },
  {
    quote: '“We saved BHD 1,650/month moving repeat takeout to zero-commission DineMenu links.”',
    author: 'Yusuf Al-Muawdah',
    venue: 'Bait Al-Nakheel · Adliya',
  },
];

const DELIVERY_PHRASES = [
  'Keep 100% of every online order',
  'Zero commission pickup & delivery',
  'Direct QR takeout across Bahrain',
];

export function BentoFeaturesSection({ onBrowseAll }: { onBrowseAll: () => void }) {
  const [dietFilter, setDietFilter] = useState('All');
  const [reviewIdx, setReviewIdx] = useState(0);
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [upsellSlide, setUpsellSlide] = useState<0 | 1>(0);
  const [isSoldOut, setIsSoldOut] = useState(false);
  const [tipPct, setTipPct] = useState<10 | 15 | 20>(15);
  const [paidFlash, setPaidFlash] = useState(false);

  const activeDietary = DIETARY_FILTERS.find((d) => d.key === dietFilter) || DIETARY_FILTERS[0];

  const handlePayClick = () => {
    setPaidFlash(true);
    setTimeout(() => setPaidFlash(false), 1600);
  };

  return (
    <section id="features" className="py-12 sm:py-20 px-4 sm:px-6 bg-white overflow-x-clip">
      <div className="max-w-[1040px] mx-auto">
        {/* Big Gradient Statement Headline matching Spark's "One tool. 100+ ways to build better." */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-[780px] mx-auto mb-9 sm:mb-14"
        >
          <h2 className="font-display text-[36px] sm:text-[68px] md:text-[78px] font-extrabold tracking-[-0.04em] leading-[0.95] mint-text-gradient select-none text-balance">
            One platform.
            <br />
            50+ ways to
            <br />
            grow every check.
          </h2>
          <p className="mt-4 sm:mt-6 text-[14px] sm:text-[15.5px] text-neutral-600 max-w-[440px] mx-auto leading-relaxed">
            An ever-growing collection of digital dining tools built for Bahrain &amp; GCC hospitality. New features every month.
          </p>
          <div className="mt-5 sm:mt-7 flex justify-center">
            <ActionPillButton label="Browse all features" variant="black" onClick={onBrowseAll} />
          </div>
        </motion.div>

        {/* 3x3 Feature Bento Grid — Clean Bounded Horizontal Swipe Carousel on Mobile */}
        <div className="w-full min-w-0 flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-3.5 pb-3 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible">
          {/* Card 1: Dietary & Allergen Filter (Interactive Tabs) */}
          <div className="flex flex-col w-[82vw] max-w-[300px] md:w-auto md:max-w-none snap-start shrink-0 min-w-0">
            <div className="h-[190px] sm:h-[220px] rounded-[20px] bg-[#F4F5F6] p-4 sm:p-5 flex flex-col items-center justify-center overflow-hidden border border-black/[0.04]">
              <div className="w-full min-w-0 bg-white rounded-full px-2 py-1.5 sm:px-2.5 sm:py-2 shadow-xs border border-black/5 flex items-center justify-between gap-1 overflow-x-auto no-scrollbar">
                {DIETARY_FILTERS.map((f) => {
                  const active = f.key === dietFilter;
                  return (
                    <button
                      key={f.key}
                      type="button"
                      onClick={() => setDietFilter(f.key)}
                      className={`px-2 py-1 rounded-full text-[10px] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#0A0A0A] text-white'
                          : 'text-neutral-600 hover:bg-neutral-100'
                      }`}
                    >
                      {f.key} <span className="opacity-65 tabular-nums">{f.count}</span>
                    </button>
                  );
                })}
                <span className="w-5.5 h-5.5 sm:w-6 sm:h-6 rounded-full bg-neutral-100 text-neutral-600 flex items-center justify-center shrink-0">
                  <Search className="w-3 h-3" />
                </span>
              </div>
              <div className="mt-3 text-[11px] text-neutral-500 text-center px-1 line-clamp-1 w-full">
                {activeDietary.items}
              </div>
            </div>
            <div className="mt-3.5 px-1">
              <h3 className="font-display text-[15px] font-bold text-[#0A0A0A]">
                Dietary &amp; Allergen Filter
              </h3>
              <p className="mt-1 text-[13px] text-neutral-500 leading-snug">
                Let guests filter dishes by halal, vegan, gluten-free, or allergen tags instantly.
              </p>
            </div>
          </div>

          {/* Card 2: POS & Printer Integrations (Scrolling Logo Carousel) */}
          <div className="flex flex-col w-[82vw] max-w-[300px] md:w-auto md:max-w-none snap-start shrink-0 min-w-0">
            <div className="h-[190px] sm:h-[220px] rounded-[20px] bg-[#F4F5F6] py-5 flex items-center overflow-hidden border border-black/[0.04] relative">
              <div className="flex items-center gap-8 animate-marquee whitespace-nowrap px-4">
                {[
                  'Foodics',
                  'BenefitPay',
                  'Oracle Micros',
                  'Square',
                  'Lightspeed',
                  'Clover',
                  'Foodics',
                  'BenefitPay',
                  'Oracle Micros',
                  'Square',
                  'Lightspeed',
                  'Clover',
                ].map((pos, idx) => (
                  <span
                    key={`${pos}-${idx}`}
                    className="font-display text-[19px] font-bold tracking-tight text-[#0A0A0A]/85 px-4 py-2 rounded-xl bg-white border border-black/5 shadow-2xs shrink-0"
                  >
                    {pos}
                  </span>
                ))}
              </div>
            </div>
            <div className="mt-3.5 px-1">
              <h3 className="font-display text-[15px] font-bold text-[#0A0A0A]">
                Foodics, BenefitPay &amp; POS
              </h3>
              <p className="mt-1 text-[13px] text-neutral-500 leading-snug">
                Route QR &amp; tablet orders straight to your kitchen printers and GCC POS.
              </p>
            </div>
          </div>

          {/* Card 3: Multi-Language Menu Navigation (Mega Menu) */}
          <div className="flex flex-col w-[82vw] max-w-[300px] md:w-auto md:max-w-none snap-start shrink-0 min-w-0">
            <div className="h-[190px] sm:h-[220px] rounded-[20px] bg-[#F4F5F6] p-5 flex items-center justify-center overflow-hidden border border-black/[0.04]">
              <div className="w-full rounded-xl bg-white border border-black/6 shadow-sm overflow-hidden">
                <div className="px-3.5 py-2 bg-[#D1FAE5]/65 border-b border-[#01A369]/15 flex items-center justify-between text-[10px] font-bold text-[#0A0A0A]">
                  <span className="text-[#017A4F]">DINEMENU</span>
                  <span className="text-neutral-600">EN · العربية · FR</span>
                </div>
                <div className="p-3.5 grid grid-cols-3 gap-2 text-[10px]">
                  <div>
                    <div className="font-bold text-[#0A0A0A] mb-1">Mezze</div>
                    <div className="text-neutral-500 space-y-0.5">
                      <div>Halloumi</div>
                      <div>Hummus</div>
                    </div>
                  </div>
                  <div>
                    <div className="font-bold text-[#0A0A0A] mb-1">Mains</div>
                    <div className="text-neutral-500 space-y-0.5">
                      <div>Hammour</div>
                      <div>Machboos</div>
                    </div>
                  </div>
                  <div>
                    <div className="font-bold text-[#01A369] mb-1">Drinks</div>
                    <div className="text-neutral-500 space-y-0.5">
                      <div>Rose Spritz</div>
                      <div>Karak Tea</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-3.5 px-1">
              <h3 className="font-display text-[15px] font-bold text-[#0A0A0A]">
                Arabic RTL &amp; Multi-Language
              </h3>
              <p className="mt-1 text-[13px] text-neutral-500 leading-snug">
                Switch seamlessly between Arabic, English, and 30+ guest languages.
              </p>
            </div>
          </div>

          {/* Card 4: Guest Feedback & Reviews (Testimonial Slider) */}
          <div className="flex flex-col w-[82vw] max-w-[300px] md:w-auto md:max-w-none snap-start shrink-0 min-w-0">
            <div className="h-[190px] sm:h-[220px] rounded-[20px] bg-[#F4F5F6] p-5 flex flex-col justify-between overflow-hidden border border-black/[0.04]">
              <div className="bg-white rounded-xl p-4 border border-black/5 shadow-2xs my-auto">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[#01A369] text-[12px] tracking-widest">★★★★★</span>
                  <span className="text-[10px] font-medium text-neutral-400 tabular-nums">
                    {reviewIdx + 1} / {REVIEWS.length}
                  </span>
                </div>
                <p className="text-[11.5px] text-[#0A0A0A] font-medium leading-snug">
                  {REVIEWS[reviewIdx].quote}
                </p>
                <div className="mt-2.5 text-[10.5px] text-neutral-500">
                  <span className="font-semibold text-[#0A0A0A]">{REVIEWS[reviewIdx].author}</span>
                  <span className="mx-1.5">·</span>
                  <span>{REVIEWS[reviewIdx].venue}</span>
                </div>
              </div>
              <div className="flex items-center justify-center gap-2 pt-2">
                <button
                  type="button"
                  aria-label="Previous review"
                  onClick={() => setReviewIdx((i) => (i - 1 + REVIEWS.length) % REVIEWS.length)}
                  className="w-6 h-6 rounded-full bg-white border border-black/10 flex items-center justify-center text-neutral-600 hover:border-[#01A369] hover:text-[#01A369] cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  aria-label="Next review"
                  onClick={() => setReviewIdx((i) => (i + 1) % REVIEWS.length)}
                  className="w-6 h-6 rounded-full bg-white border border-black/10 flex items-center justify-center text-neutral-600 hover:border-[#01A369] hover:text-[#01A369] cursor-pointer"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
            <div className="mt-3.5 px-1">
              <h3 className="font-display text-[15px] font-bold text-[#0A0A0A]">
                Guest Feedback Slider
              </h3>
              <p className="mt-1 text-[13px] text-neutral-500 leading-snug">
                Capture private table ratings before guests leave and showcase top reviews.
              </p>
            </div>
          </div>

          {/* Card 5: Zero-Commission Delivery (Word Loop Effect card) */}
          <div className="flex flex-col w-[82vw] max-w-[300px] md:w-auto md:max-w-none snap-start shrink-0 min-w-0">
            <button
              type="button"
              onClick={() => setPhraseIdx((p) => (p + 1) % DELIVERY_PHRASES.length)}
              className="h-[190px] sm:h-[220px] rounded-[20px] bg-[#F4F5F6] p-6 flex flex-col items-center justify-center text-center overflow-hidden border border-black/[0.04] hover:border-[#01A369]/40 transition-colors cursor-pointer group"
            >
              <div className="font-display text-[24px] font-bold tracking-tight leading-tight text-[#0A0A0A] group-hover:text-[#017A4F] transition-colors text-balance">
                {DELIVERY_PHRASES[phraseIdx]}
              </div>
              <span className="mt-3 text-[11px] font-semibold text-[#01A369]">
                Click to preview offer rotation →
              </span>
            </button>
            <div className="mt-3.5 px-1">
              <h3 className="font-display text-[15px] font-bold text-[#0A0A0A]">
                Zero-Commission Delivery
              </h3>
              <p className="mt-1 text-[13px] text-neutral-500 leading-snug">
                Accept direct pickup and delivery orders from your link, bio, or takeout QR.
              </p>
            </div>
          </div>

          {/* Card 6: Smart Upsells & Pairings (Lists & Carousel Styles) */}
          <div className="flex flex-col w-[82vw] max-w-[300px] md:w-auto md:max-w-none snap-start shrink-0 min-w-0">
            <div className="h-[190px] sm:h-[220px] rounded-[20px] bg-[#F4F5F6] p-5 flex flex-col justify-between overflow-hidden border border-black/[0.04]">
              <div className="grid grid-cols-2 gap-3 my-auto">
                <div className="rounded-xl bg-[#0A0A0A] text-white p-3.5 flex flex-col justify-between h-[128px]">
                  <div className="text-[9.5px] font-semibold text-[#6EE7B7]">
                    {upsellSlide === 0 ? 'SIDE PAIRING' : 'DESSERT PAIRING'}
                  </div>
                  <div>
                    <div className="font-display text-[13px] font-bold leading-tight">
                      {upsellSlide === 0 ? 'Truffle Labneh' : 'Warm Date Pudding'}
                    </div>
                    <div className="text-[11px] text-neutral-300 mt-1 tabular-nums">
                      {upsellSlide === 0 ? '+ BHD 2.40' : '+ BHD 3.20'}
                    </div>
                  </div>
                </div>
                <div className="rounded-xl bg-white border border-black/8 p-3.5 flex flex-col justify-between h-[128px]">
                  <div className="text-[9.5px] font-semibold text-[#01A369]">
                    {upsellSlide === 0 ? 'DRINK UPSELL' : 'TRADITIONAL'}
                  </div>
                  <div>
                    <div className="font-display text-[13px] font-bold text-[#0A0A0A] leading-tight">
                      {upsellSlide === 0 ? 'Saffron Karak' : 'Arabic Qahwa Pot'}
                    </div>
                    <div className="text-[11px] text-[#01A369] font-semibold mt-1 tabular-nums">
                      {upsellSlide === 0 ? '+ BHD 1.80' : '+ BHD 2.90'}
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-center gap-1.5 pt-2">
                {[0, 1].map((dot) => (
                  <button
                    key={dot}
                    type="button"
                    aria-label={`Show pairing set ${dot + 1}`}
                    onClick={() => setUpsellSlide(dot as 0 | 1)}
                    className={`w-2 h-2 rounded-full transition-colors cursor-pointer ${
                      upsellSlide === dot ? 'bg-[#01A369]' : 'bg-neutral-300'
                    }`}
                  />
                ))}
              </div>
            </div>
            <div className="mt-3.5 px-1">
              <h3 className="font-display text-[15px] font-bold text-[#0A0A0A]">
                Smart Upsells &amp; Pairings
              </h3>
              <p className="mt-1 text-[13px] text-neutral-500 leading-snug">
                Prompt complementary drinks, mezze, and desserts right before checkout.
              </p>
            </div>
          </div>

          {/* Card 7: Quick & Full Service Modes (Mint Accent Box) */}
          <div className="flex flex-col w-[82vw] max-w-[300px] md:w-auto md:max-w-none snap-start shrink-0 min-w-0">
            <div className="h-[190px] sm:h-[220px] rounded-[20px] bg-gradient-to-br from-[#A7F3D0] to-[#6EE7B7] p-6 flex items-center justify-center overflow-hidden">
              <div className="w-full max-w-[210px] rounded-xl bg-white/95 shadow-sm px-4 py-4 text-center">
                <div className="font-display text-[16px] font-bold text-[#0A0A0A] leading-tight">
                  Open Majlis
                  <br />
                  Ticket Sync
                </div>
                <div className="mt-2 text-[10.5px] font-medium text-[#017A4F] tabular-nums">
                  Table 04 · 3 rounds · Open
                </div>
              </div>
            </div>
            <div className="mt-3.5 px-1">
              <h3 className="font-display text-[15px] font-bold text-[#0A0A0A]">
                Quick &amp; Full Service Modes
              </h3>
              <p className="mt-1 text-[13px] text-neutral-500 leading-snug">
                Run instant counter tickets or keep multi-round majlis and table tabs open.
              </p>
            </div>
          </div>

          {/* Card 8: Instant Price & Stock Sync */}
          <div className="flex flex-col w-[82vw] max-w-[300px] md:w-auto md:max-w-none snap-start shrink-0 min-w-0">
            <div className="h-[190px] sm:h-[220px] rounded-[20px] bg-[#F4F5F6] p-5 flex flex-col items-center justify-center overflow-hidden border border-black/[0.04]">
              <div className="w-full max-w-[230px] rounded-xl bg-white border border-black/6 shadow-sm p-3.5">
                <div className="flex items-center justify-between text-[11px] font-semibold text-[#0A0A0A]">
                  <span>Lamb Machboos</span>
                  <span className="tabular-nums text-[#01A369]">BHD 8.50</span>
                </div>
                <div className="mt-3 flex items-center justify-between pt-2.5 border-t border-neutral-100">
                  <span className="text-[10.5px] font-medium text-neutral-500">
                    {isSoldOut ? 'Status: Sold Out (Hidden)' : 'Status: Available on QR'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsSoldOut((v) => !v)}
                    className={`px-2.5 py-1 rounded-md text-[10px] font-bold transition-colors cursor-pointer ${
                      isSoldOut
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-[#ECFDF5] text-[#017A4F]'
                    }`}
                  >
                    {isSoldOut ? '86’d' : 'In Stock'}
                  </button>
                </div>
              </div>
            </div>
            <div className="mt-3.5 px-1">
              <h3 className="font-display text-[15px] font-bold text-[#0A0A0A]">
                Instant Price &amp; Stock Sync
              </h3>
              <p className="mt-1 text-[13px] text-neutral-500 leading-snug">
                Hide sold-out dishes or update seasonal pricing across every menu in one click.
              </p>
            </div>
          </div>

          {/* Card 9: Tableside Pay & BenefitPay */}
          <div className="flex flex-col w-[82vw] max-w-[300px] md:w-auto md:max-w-none snap-start shrink-0 min-w-0">
            <div className="relative h-[190px] sm:h-[220px] rounded-[20px] bg-gradient-to-br from-[#A7F3D0] to-[#6EE7B7] p-6 flex flex-col items-center justify-center overflow-hidden">
              <div className="w-full max-w-[215px] rounded-xl bg-white/95 shadow-sm p-3.5 text-center">
                <div className="font-display text-[16px] font-bold text-[#0A0A0A]">
                  BenefitPay &amp; Apple Pay
                </div>
                <div className="mt-2.5 flex items-center justify-center gap-1.5">
                  {([10, 15, 20] as const).map((pct) => (
                    <button
                      key={pct}
                      type="button"
                      onClick={() => setTipPct(pct)}
                      className={`px-2.5 py-1 rounded-md text-[10.5px] font-bold tabular-nums cursor-pointer transition-colors ${
                        tipPct === pct
                          ? 'bg-[#01A369] text-white'
                          : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                      }`}
                    >
                      {pct}%
                    </button>
                  ))}
                </div>
              </div>
              <button
                type="button"
                onClick={handlePayClick}
                className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0A0A0A] text-white text-[10px] font-bold tracking-wide hover:bg-[#017A4F] transition-colors cursor-pointer"
              >
                {paidFlash ? (
                  <>
                    <Check className="w-3 h-3 text-[#6EE7B7]" />
                    <span>PAID · {tipPct}% TIP</span>
                  </>
                ) : (
                  <>
                    <ArrowUp className="w-3 h-3" />
                    <span>FAST CHECKOUT</span>
                  </>
                )}
              </button>
            </div>
            <div className="mt-3.5 px-1">
              <h3 className="font-display text-[15px] font-bold text-[#0A0A0A]">
                Tableside BenefitPay &amp; Tips
              </h3>
              <p className="mt-1 text-[13px] text-neutral-500 leading-snug">
                Fast mobile checkout with BenefitPay, Apple Pay, cards, and built-in tipping.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
