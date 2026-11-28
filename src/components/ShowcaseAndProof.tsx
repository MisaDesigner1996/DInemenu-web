import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { RefreshCw, Smartphone, PlusCircle, Plus, Minus, Star, ShieldCheck, Award } from 'lucide-react';
import { ActionPillButton, DineMenuIconMark } from './DineMenuIcons';

const BENEFITS = [
  {
    icon: <RefreshCw className="w-6 h-6 text-[#01A369]" />,
    title: 'Syncs with your POS in real time.',
    desc: 'Every price edit, sold-out item, and table ticket routes automatically across QR menus, tablets, and kitchen printers.',
  },
  {
    icon: <Smartphone className="w-6 h-6 text-[#01A369]" />,
    title: 'Works on every phone & tablet.',
    desc: 'Guests scan and order straight from any mobile browser—zero app download—while servers and tables run native iPad or Android menus.',
  },
  {
    icon: <PlusCircle className="w-6 h-6 text-[#01A369]" />,
    title: 'Fresh growth tools every month.',
    desc: 'From seasonal promo campaigns and CRM loyalty to AI dish imagery, your menu experience improves without extra staff effort.',
  },
];

const FAQS = [
  {
    q: 'Can I customize DineMenu without coding or design skills?',
    a: 'Yes. Upload your restaurant logo, choose your brand colors and typography, and customize layouts, dietary tags, and upsell prompts visually inside the DineMenu editor—zero code required.',
  },
  {
    q: 'Does DineMenu support Arabic RTL and English bilingual menus?',
    a: 'Yes. Guests in Bahrain and across the GCC can switch seamlessly between Arabic (RTL), English, and 30+ languages from any table QR code or tablet menu.',
  },
  {
    q: 'Which POS systems and Bahrain payment methods integrate with DineMenu?',
    a: 'DineMenu connects with Foodics, Oracle Micros, Square, Clover, Lightspeed, and Revel—and supports BenefitPay, Apple Pay, and local GCC cards for instant tableside checkout.',
  },
  {
    q: 'What is included in the 14-day free trial?',
    a: 'You get full access to unlimited menu items, table QR code generation, Arabic/English translation, smart upselling, AI dish enhancement, and analytics with no credit card required.',
  },
  {
    q: 'Do guests need to download an app to order and pay?',
    a: 'Never. Scanning your table QR code opens an instant, mobile-optimized web menu where guests can browse, customize modifiers, leave a tip, and pay in seconds.',
  },
  {
    q: 'Are there any commissions on online delivery or pickup orders?',
    a: 'Zero commissions. Keep 100% of your revenue on every direct pickup, curbside, and delivery order placed through your branded DineMenu links or takeout package QR codes.',
  },
];

const AVATARS = [
  {
    name: 'Khalid Al-Doseri — Saffron by Jena',
    src: '/src/assets/images/gulf_client_khalid_1795865592404.jpg',
  },
  {
    name: 'Noora Al-Khalifa — Villa Mamas',
    src: '/src/assets/images/gulf_client_noora_1795865592561.jpg',
  },
  {
    name: 'Yusuf Al-Muawdah — Bait Al-Nakheel',
    src: '/src/assets/images/gulf_client_yusuf_1795865593589.jpg',
  },
  {
    name: 'Fatima Al-Zayani — Manama Roastery',
    src: '/src/assets/images/gulf_client_fatima_1795865593720.jpg',
  },
  {
    name: 'Rashid Al-Sabah — Cedar Kitchen',
    src: '/src/assets/images/gulf_client_rashid_1795865594654.jpg',
  },
];

export function ShowcaseAndProof({
  onOpenContact,
  onOpenTrial,
}: {
  onOpenContact: () => void;
  onOpenTrial: () => void;
}) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [selectedDemoTab, setSelectedDemoTab] = useState<'analytics' | 'tables' | 'campaigns'>('analytics');

  return (
    <>
      {/* 3-Column Trust / Infrastructure Row */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 bg-white overflow-x-clip">
        <div className="max-w-[980px] mx-auto w-full min-w-0 flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-4 pb-2 md:grid md:grid-cols-3 md:gap-10 md:overflow-visible">
          {BENEFITS.map((b) => (
            <div
              key={b.title}
              className="w-[82vw] max-w-[290px] md:w-auto md:max-w-none snap-start shrink-0 min-w-0 space-y-3"
            >
              <div className="w-10 h-10 rounded-xl bg-[#ECFDF5] flex items-center justify-center">
                {b.icon}
              </div>
              <h3 className="font-display text-[16px] sm:text-[17px] font-bold tracking-tight text-[#0A0A0A] leading-snug">
                {b.title}
              </h3>
              <p className="text-[13px] sm:text-[13.5px] text-neutral-500 leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Full-Bleed Laptop Workspace Showcase matching Spark's MacBook overhead banner */}
      <section className="w-full py-6 sm:py-10 overflow-x-clip">
        <div className="relative w-full bg-gradient-to-b from-[#17231E] via-[#1D2D26] to-[#121A16] py-10 sm:py-24 px-4 overflow-hidden">
          {/* Subtle architectural wood/stone surface ambiance */}
          <div
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              backgroundImage:
                'radial-gradient(circle at 20% 25%, rgba(1,163,105,0.45), transparent 45%), radial-gradient(circle at 80% 75%, rgba(110,231,183,0.28), transparent 45%)',
            }}
          />

          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="relative max-w-[920px] mx-auto"
          >
            {/* Laptop Screen Frame */}
            <div className="rounded-t-[24px] bg-[#0B0D0C] p-3 sm:p-4 border border-white/15 shadow-[0_32px_90px_rgba(0,0,0,0.55)]">
              <div className="rounded-[14px] bg-white overflow-hidden">
                {/* Inside Screen Top Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 sm:px-5 py-3 border-b border-neutral-100 bg-[#FAFAFA]">
                  <div className="flex items-center gap-2 shrink-0">
                    <DineMenuIconMark size={18} />
                    <span className="font-display text-xs font-bold text-[#0A0A0A]">
                      DineMenu Studio
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar order-3 sm:order-2 w-full sm:w-auto pt-1 sm:pt-0">
                    {(['analytics', 'tables', 'campaigns'] as const).map((tab) => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setSelectedDemoTab(tab)}
                        className={`px-3 py-1 rounded-full text-[11px] font-semibold capitalize transition-colors cursor-pointer shrink-0 ${
                          selectedDemoTab === tab
                            ? 'bg-[#01A369] text-white'
                            : 'text-neutral-600 hover:bg-neutral-100'
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={onOpenTrial}
                    className="order-2 sm:order-3 px-3 py-1 rounded-full bg-[#0A0A0A] text-white text-[10.5px] font-semibold hover:bg-[#01A369] transition-colors cursor-pointer shrink-0"
                  >
                    Launch Menu
                  </button>
                </div>

                {/* Screen Main Content matching "Designing new narratives" composition */}
                <div className="grid grid-cols-1 md:grid-cols-12 min-h-0 md:min-h-[300px]">
                  {/* Left Sidebar Inspector — Horizontal Scroll Strip on Mobile */}
                  <div className="md:col-span-3 min-w-0 border-b md:border-b-0 md:border-r border-neutral-100 p-3 sm:p-4 bg-[#FCFCFC] space-y-2 md:space-y-3 text-left">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                      Menu Engineering
                    </div>
                    <div className="flex overflow-x-auto no-scrollbar gap-1.5 md:block md:space-y-1.5 text-[11px] sm:text-[11.5px] font-medium">
                      <div className="px-2.5 py-1.5 rounded-lg bg-[#ECFDF5] text-[#017A4F] font-semibold whitespace-nowrap shrink-0">
                        Top Margin Dishes
                      </div>
                      <div className="px-2.5 py-1.5 text-neutral-600 whitespace-nowrap shrink-0">Table QR Zones</div>
                      <div className="px-2.5 py-1.5 text-neutral-600 whitespace-nowrap shrink-0">Delivery &amp; Pickup</div>
                      <div className="px-2.5 py-1.5 text-neutral-600 whitespace-nowrap shrink-0">CRM Campaigns</div>
                    </div>
                  </div>

                  {/* Center Editorial Canvas */}
                  <div className="md:col-span-9 min-w-0 p-5 sm:p-10 flex flex-col justify-between bg-gradient-to-br from-white via-[#F7FCFA] to-[#ECFDF5]">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <div className="text-[11px] font-semibold text-[#01A369] mb-1">
                          {selectedDemoTab === 'analytics' && 'FineDine IQ · Live Insights'}
                          {selectedDemoTab === 'tables' && '24 Active Tables · Full Service'}
                          {selectedDemoTab === 'campaigns' && 'Happy Hour · 18% Higher Avg Check'}
                        </div>
                        <h3 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#0A0A0A] leading-[1.08]">
                          Designing new
                          <br />
                          dining experiences
                        </h3>
                      </div>

                      <div className="grid grid-cols-2 gap-3 text-left">
                        <div className="p-3 rounded-xl bg-white border border-black/6 shadow-2xs">
                          <div className="text-[10px] text-neutral-500">Avg Check Lift</div>
                          <div className="font-display text-xl font-bold text-[#01A369] tabular-nums">
                            +22.4%
                          </div>
                        </div>
                        <div className="p-3 rounded-xl bg-white border border-black/6 shadow-2xs">
                          <div className="text-[10px] text-neutral-500">Direct Orders</div>
                          <div className="font-display text-xl font-bold text-[#0A0A0A] tabular-nums">
                            0% Fee
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 sm:mt-8 flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-2.5 pb-1 sm:grid sm:grid-cols-3 sm:gap-3 sm:overflow-visible">
                      {[
                        { label: 'QR Scans Today', val: '1,284' },
                        { label: 'Active Languages', val: '12' },
                        { label: 'Table Turn Time', val: '-11 min' },
                      ].map((m) => (
                        <div
                          key={m.label}
                          className="min-w-[140px] sm:min-w-0 snap-start shrink-0 rounded-xl bg-white/90 border border-black/5 px-3.5 py-2.5"
                        >
                          <div className="text-[10px] text-neutral-500">{m.label}</div>
                          <div className="font-display text-sm font-bold text-[#0A0A0A] tabular-nums mt-0.5">
                            {m.val}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Laptop Base Lip */}
            <div className="mx-auto w-full sm:w-[104%] sm:-ml-[2%] h-3.5 sm:h-4 rounded-b-xl bg-gradient-to-b from-[#D4D8D6] to-[#9CA3AF] shadow-lg flex items-center justify-center">
              <div className="w-20 sm:w-24 h-1 rounded-full bg-black/20" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Social Proof / Rating Block */}
      <section className="py-12 sm:py-20 px-4 sm:px-6 bg-white overflow-x-clip">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-[680px] mx-auto text-center"
        >
          {/* Overlapping Avatar Cluster */}
          <div className="flex items-center justify-center -space-x-2.5 mb-5 sm:mb-6">
            {AVATARS.map((a) => (
              <img
                key={a.name}
                src={a.src}
                alt={a.name}
                referrerPolicy="no-referrer"
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border-2 border-white object-cover object-top shadow-xs bg-[#ECFDF5]"
              />
            ))}
          </div>

          <h2 className="font-display text-[26px] sm:text-[40px] font-bold tracking-[-0.03em] leading-[1.12] text-[#0A0A0A] text-balance">
            Loved by restaurants, cafes &amp; hospitality groups across Bahrain &amp; the GCC.
          </h2>

          <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-2.5 text-[15px] text-[#0A0A0A]">
            <span className="font-display text-[22px] font-extrabold tabular-nums">4.9</span>
            <div className="flex items-center gap-0.5" aria-label="4.9 out of 5 stars">
              {[0, 1, 2, 3, 4].map((i) => (
                <span
                  key={i}
                  className="w-5 h-5 rounded-[3px] bg-[#01A369] text-white flex items-center justify-center"
                >
                  <Star className="w-3.5 h-3.5 fill-white" />
                </span>
              ))}
            </div>
            <span className="text-xs font-medium text-neutral-600">
              Rated Excellent across 1,100+ Gulf venues
            </span>
          </div>

          {/* Verifiable Recognition & Trust Row */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[12px] text-neutral-500">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#0A0A0A]">
              <Award className="w-4 h-4 text-[#01A369]" />
              G2 Hospitality Leader 2026
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1.5 font-medium text-[#0A0A0A]">
              <ShieldCheck className="w-4 h-4 text-[#01A369]" />
              SOC 2 &amp; PCI-DSS Verified
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-medium text-neutral-600 tabular-nums">
              14M+ monthly QR menu scans
            </span>
          </div>
        </motion.div>
      </section>

      {/* 2-Column FAQ Section */}
      <section id="faq" className="py-12 sm:py-20 px-4 sm:px-6 bg-white overflow-x-clip">
        <div className="max-w-[980px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12">
          {/* Left Support Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 min-w-0 space-y-4 sm:space-y-5"
          >
            <p className="text-[14px] sm:text-[14.5px] font-medium text-[#0A0A0A] leading-relaxed max-w-[280px]">
              Can’t find what you’re looking for? We’re here to help! Contact us for any questions or demo inquiries.
            </p>
            <ActionPillButton label="Contact us" variant="black" onClick={onOpenContact} />
          </motion.div>

          {/* Right Accordion Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8 min-w-0"
          >
            <h2 className="font-display text-[26px] sm:text-[38px] font-bold tracking-[-0.03em] leading-[1.1] text-[#0A0A0A] mb-5 sm:mb-8 text-balance">
              Find the most common inquiries.
            </h2>

            <div className="divide-y divide-neutral-200 border-t border-b border-neutral-200">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="py-4">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-4 text-left py-1 cursor-pointer group"
                      aria-expanded={isOpen}
                    >
                      <span className="text-[14.5px] font-medium text-[#0A0A0A] group-hover:text-[#01A369] transition-colors">
                        {item.q}
                      </span>
                      <span className="text-neutral-500 group-hover:text-[#01A369] shrink-0">
                        {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.p
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                          className="mt-2.5 pr-8 text-[13.5px] text-neutral-600 leading-relaxed"
                        >
                          {item.a}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
