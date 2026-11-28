import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Check, Search } from 'lucide-react';

export type ModalKind = 'pricing' | 'features' | 'contact' | null;

const PLANS = [
  {
    name: 'Starter',
    monthly: 19,
    annual: 15,
    desc: 'Foundational QR dine-in menus for cafes and single venues.',
    bullets: [
      'Unlimited menu items & categories',
      'Printable table QR codes by area',
      'Allergen, dietary & calorie badges',
      'Instant price & sold-out updates',
    ],
  },
  {
    name: 'Growth',
    monthly: 44,
    annual: 35,
    popular: true,
    desc: 'Direct table ordering, iPad menus & multi-venue controls.',
    bullets: [
      'Everything in Starter + Tablet App',
      'Quick & Full Service order modes',
      'Zero-commission pickup & delivery',
      'Smart upselling & drink pairings',
    ],
  },
  {
    name: 'Premium',
    monthly: 85,
    annual: 68,
    desc: 'Full DineMenu AI suite, CRM campaigns & POS integrations.',
    bullets: [
      'Everything in Growth + POS sync',
      'DineMenu AI photo & translation hub',
      'Guest CRM, promos & loyalty segments',
      'Live analytics & menu engineering',
    ],
  },
];

const ALL_FEATURES = [
  { cat: 'QR & Ordering', title: 'Quick Service & Full Service Modes', desc: 'Send separate counter tickets or keep multi-round majlis and dine-in tabs open until close.' },
  { cat: 'QR & Ordering', title: 'Zone-Based Table QR Codes', desc: 'Generate print-ready QR codes organized by Main Hall, Majlis, Terrace, or Rooftop.' },
  { cat: 'QR & Ordering', title: 'BenefitPay, Apple Pay & Tipping', desc: 'Fast mobile checkout with BenefitPay, Apple Pay, split bills, and 10/15/20% tip presets.' },
  { cat: 'Tablet Menu', title: 'iPad & Android Tablet App', desc: 'Rich visual menus with video previews, preparation times, and server-assisted ordering.' },
  { cat: 'Tablet Menu', title: 'Halal, Dietary & Allergen Tags', desc: 'Clear calorie counts, nutrition facts, and halal, vegan, or gluten-free filters.' },
  { cat: 'Delivery & Pickup', title: 'Zero-Commission Direct Ordering', desc: 'Accept takeout and delivery via custom menu links, Instagram bios, or bag QR stickers.' },
  { cat: 'DineMenu AI', title: 'AI Dish Photography Studio', desc: 'Upgrade basic smartphone dish photos into clean, studio-grade menu visuals.' },
  { cat: 'DineMenu AI', title: 'Arabic RTL & 30+ Languages', desc: 'Automatically display menus in Arabic (RTL), English, or each guest’s preferred language.' },
  { cat: 'Growth & POS', title: 'Foodics, Micros & Printer Sync', desc: 'Connects with Foodics, Oracle Micros, Square, Clover, Lightspeed, and Revel.' },
  { cat: 'Growth & POS', title: 'Promo Campaigns & CRM Insights', desc: 'Run seasonal offers, capture guest opt-ins, and track high-margin dish performance.' },
];

export function Modals({
  activeModal,
  promoApplied,
  onTogglePromo,
  onClose,
}: {
  activeModal: ModalKind;
  promoApplied: boolean;
  onTogglePromo: () => void;
  onClose: () => void;
}) {
  const [annual, setAnnual] = useState(true);
  const [selectedPlan, setSelectedPlan] = useState<string>('Growth');
  const [trialEmail, setTrialEmail] = useState('');
  const [venueName, setVenueName] = useState('');
  const [trialSubmitted, setTrialSubmitted] = useState(false);

  const [featureQuery, setFeatureQuery] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMsg, setContactMsg] = useState('');
  const [contactSent, setContactSent] = useState(false);

  const filteredFeatures = ALL_FEATURES.filter(
    (f) =>
      f.title.toLowerCase().includes(featureQuery.toLowerCase()) ||
      f.cat.toLowerCase().includes(featureQuery.toLowerCase()) ||
      f.desc.toLowerCase().includes(featureQuery.toLowerCase())
  );

  const handleTrialSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trialEmail.trim() || !venueName.trim()) return;
    setTrialSubmitted(true);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactEmail.trim() || !contactMsg.trim()) return;
    setContactSent(true);
  };

  return (
    <AnimatePresence>
      {activeModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-[920px] rounded-[24px] bg-white border border-black/10 shadow-[0_32px_90px_rgba(0,0,0,0.22)] p-5 sm:p-8 max-h-[90vh] overflow-y-auto"
          >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-neutral-700 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {activeModal === 'pricing' && (
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pr-10 mb-6">
              <div>
                <div className="flex items-center gap-2.5 mb-2">
                  <img
                    src="/assets/aistudio/dine-menu-logo-_5__55f094a1.png"
                    alt="DineMenu Logo"
                    referrerPolicy="no-referrer"
                    className="h-8 w-auto object-contain"
                  />
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0A0A0A]">
                  Start your 14-day free trial
                </h2>
                <p className="text-sm text-neutral-600 mt-1">
                  Full access to QR, tablet, and online menus. No credit card required.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex items-center p-1 rounded-full bg-neutral-100">
                  <button
                    type="button"
                    onClick={() => setAnnual(true)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                      annual ? 'bg-[#0A0A0A] text-white' : 'text-neutral-600'
                    }`}
                  >
                    Annual
                  </button>
                  <button
                    type="button"
                    onClick={() => setAnnual(false)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                      !annual ? 'bg-[#0A0A0A] text-white' : 'text-neutral-600'
                    }`}
                  >
                    Monthly
                  </button>
                </div>

                <button
                  type="button"
                  onClick={onTogglePromo}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                    promoApplied
                      ? 'bg-[#ECFDF5] border-[#01A369] text-[#017A4F]'
                      : 'bg-white border-neutral-200 text-neutral-700 hover:border-[#01A369]'
                  }`}
                >
                  {promoApplied ? 'Code DINEMENU25 (-25%) ✓' : 'Apply DINEMENU25 (-25%)'}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              {PLANS.map((plan) => {
                const rawPrice = annual ? plan.annual : plan.monthly;
                const finalPrice = promoApplied ? Math.round(rawPrice * 0.75) : rawPrice;
                const isSelected = selectedPlan === plan.name;
                return (
                  <div
                    key={plan.name}
                    onClick={() => setSelectedPlan(plan.name)}
                    className={`rounded-2xl p-5 border transition-all cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? 'border-[#01A369] bg-[#F5FCF9] shadow-sm'
                        : 'border-neutral-200 bg-white hover:border-neutral-300'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <h3 className="font-display text-lg font-bold text-[#0A0A0A]">
                          {plan.name}
                        </h3>
                        {plan.popular && (
                          <span className="text-[11px] font-semibold text-[#01A369]">
                            Most popular
                          </span>
                        )}
                      </div>
                      <div className="mt-2 flex items-baseline gap-1.5">
                        <span className="font-display text-3xl font-extrabold text-[#0A0A0A] tabular-nums">
                          ${finalPrice}
                        </span>
                        <span className="text-xs text-neutral-500">/ mo per venue</span>
                      </div>
                      <p className="mt-2 text-xs text-neutral-600 leading-relaxed">{plan.desc}</p>
                      <ul className="mt-4 space-y-2">
                        {plan.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2 text-xs text-neutral-700">
                            <Check className="w-3.5 h-3.5 text-[#01A369] shrink-0 mt-0.5" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>

            {trialSubmitted ? (
              <div className="rounded-2xl bg-[#ECFDF5] border border-[#01A369]/30 p-5 text-center">
                <div className="font-display text-lg font-bold text-[#017A4F]">
                  Your 14-day {selectedPlan} workspace for {venueName} is ready
                </div>
                <p className="text-xs text-neutral-700 mt-1">
                  We sent your setup link and printable table QR starter kit to {trialEmail}.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleTrialSubmit}
                className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-[#F4F5F6]"
              >
                <input
                  type="text"
                  required
                  value={venueName}
                  onChange={(e) => setVenueName(e.target.value)}
                  placeholder="Restaurant or cafe name"
                  className="px-3.5 py-2.5 rounded-xl bg-white border border-neutral-200 text-base sm:text-sm focus:outline-none focus:border-[#01A369]"
                />
                <input
                  type="email"
                  required
                  value={trialEmail}
                  onChange={(e) => setTrialEmail(e.target.value)}
                  placeholder="Work email address"
                  className="px-3.5 py-2.5 rounded-xl bg-white border border-neutral-200 text-base sm:text-sm focus:outline-none focus:border-[#01A369]"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#01A369] hover:bg-[#017A4F] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Start {selectedPlan} Trial →
                </button>
              </form>
            )}
          </div>
        )}

        {activeModal === 'features' && (
          <div>
            <div className="pr-10 mb-5">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0A0A0A]">
                All DineMenu Capabilities
              </h2>
              <p className="text-sm text-neutral-600 mt-1">
                Everything built to streamline dining rooms and grow check sizes.
              </p>
              <div className="relative mt-4">
                <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={featureQuery}
                  onChange={(e) => setFeatureQuery(e.target.value)}
                  placeholder="Filter features (e.g. QR, POS, AI, Tablet, Tipping)..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#F4F5F6] border border-transparent focus:border-[#01A369] focus:bg-white text-base sm:text-sm focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {filteredFeatures.map((feat) => (
                <div
                  key={feat.title}
                  className="p-4 rounded-2xl bg-[#F7F8F9] border border-black/5"
                >
                  <div className="text-[11px] font-semibold text-[#01A369] mb-1">
                    {feat.cat}
                  </div>
                  <h3 className="font-display text-[15px] font-bold text-[#0A0A0A]">
                    {feat.title}
                  </h3>
                  <p className="text-xs text-neutral-600 mt-1 leading-relaxed">{feat.desc}</p>
                </div>
              ))}
              {filteredFeatures.length === 0 && (
                <div className="col-span-full py-10 text-center text-sm text-neutral-500">
                  No features match “{featureQuery}”. Try searching POS, QR, or AI.
                </div>
              )}
            </div>
          </div>
        )}

        {activeModal === 'contact' && (
          <div className="max-w-[520px] mx-auto py-2">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0A0A0A]">
              Talk with our hospitality team
            </h2>
            <p className="text-sm text-neutral-600 mt-1 mb-6">
              Need custom POS integration, multi-location onboarding, or a guided walkthrough?
            </p>
            {contactSent ? (
              <div className="rounded-2xl bg-[#ECFDF5] border border-[#01A369]/30 p-6 text-center">
                <div className="font-display text-lg font-bold text-[#017A4F]">
                  Inquiry received
                </div>
                <p className="text-sm text-neutral-700 mt-1">
                  A DineMenu specialist will reply to {contactEmail} within 1 business day.
                </p>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
                    Work Email
                  </label>
                  <input
                    type="email"
                    required
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder="owner@yourrestaurant.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-base sm:text-sm focus:outline-none focus:border-[#01A369]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 mb-1.5">
                    Tell us about your venue &amp; POS
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={contactMsg}
                    onChange={(e) => setContactMsg(e.target.value)}
                    placeholder="Number of tables, locations, or POS system (Square, Clover, Toast, Micros...)"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-200 text-base sm:text-sm focus:outline-none focus:border-[#01A369]"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-[#0A0A0A] hover:bg-[#01A369] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  Send Inquiry →
                </button>
              </form>
            )}
          </div>
        )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
