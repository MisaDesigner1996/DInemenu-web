import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Plus,
  Minus,
  Check,
  QrCode,
  Sparkles,
  CreditCard,
  Play,
  Star,
  Youtube,
  Instagram,
  Linkedin,
} from 'lucide-react';
import { DineMenuIconMark } from '../DineMenuIcons';
import { ModalKind } from '../Modals';

const PARTNER_REVIEWS = [
  {
    name: 'Khalid Al-Doseri',
    role: 'General Manager · Al Bindaira Café, Adliya',
    quote: '“Since we started using DineMenu, our sales and tips increased by 20–30%. On busy Friday nights in Manama, I honestly don’t know how we managed without it.”',
    avatar: '/src/assets/images/gulf_client_khalid_1795865592404.jpg',
  },
  {
    name: 'Noora Al-Khalifa',
    role: 'Founder · Saffron Kitchen, Seef District',
    quote: '“By using just one platform and implementing DineMenu AI, we increased our direct orders by 40% while eliminating paper reprinting completely.”',
    avatar: '/src/assets/images/gulf_client_noora_1795865592561.jpg',
  },
  {
    name: 'Yusuf Al-Mahmood',
    role: 'Operations Director · Gulf Majlis Group',
    quote: '“DineMenu boosted our dining sales and helped introduce our bilingual breakfast & Iftar menus across every branch in minutes.”',
    avatar: '/src/assets/images/gulf_client_yusuf_1795865593589.jpg',
  },
  {
    name: 'Fatima Al-Ansari',
    role: 'Managing Partner · Lumee Street Café',
    quote: '“Before DineMenu we handed out bulky menus. Now guests scan table QRs, see studio-lit dishes, and pay with BenefitPay in seconds.”',
    avatar: '/src/assets/images/gulf_client_fatima_1795865593720.jpg',
  },
];

const AUDIENCE_TABS = [
  {
    id: 'fine',
    label: 'Fine Dining & Majlis',
    venueLogo: '/assets/logos/villa_mamas.png',
    venueLogoClass: 'h-7 w-auto object-contain brightness-0',
    image: '/src/assets/images/bahrain_dish_machboos_1795865919038.jpg',
    dishName: 'Grilled Hammour Machboos',
    dishPrice: 9.5,
    title: 'Menus worthy of your dining room',
    desc: 'Present chef stories, dietary tags, and bilingual Arabic/English tasting notes in an interface that mirrors your hospitality craft.',
    bullets: [
      'Open majlis & table tabs across multiple courses',
      'iPad visual menus with AI-enhanced dish photography',
      'Instant BenefitPay & split-check settlement',
    ],
  },
  {
    id: 'cafes',
    label: 'Cafés & Bakeries',
    venueLogo: '/assets/logos/lumee.png',
    venueLogoClass: 'h-7 w-auto object-contain',
    image: '/src/assets/images/bahrain_drink_karak_1795865920081.jpg',
    dishName: 'Saffron Karak & Rose Spritz',
    dishPrice: 2.4,
    title: 'Solutions for Café & Bakery speed',
    desc: 'Let guests scan counter or patio QR codes, customize milk and sweetness modifiers, and pay before reaching the register.',
    bullets: [
      'Quick Service mode for rapid counter turnarounds',
      'AI-matched pastry & coffee pairing upsells',
      'Live 86 stock sync when morning bakes sell out',
    ],
  },
  {
    id: 'hotels',
    label: 'Hotels & Resorts',
    venueLogo: '/assets/logos/bushido.png',
    venueLogoClass: 'h-5 w-auto object-contain brightness-0',
    image: '/src/assets/images/bahrain_table_qr_bistro_1795865920723.jpg',
    dishName: 'Chef Robata Selection',
    dishPrice: 14.0,
    title: 'Seamless multilingual hotel dining',
    desc: 'International hotel guests scan once and read your menu in Arabic, English, French, Japanese, or 30+ languages.',
    bullets: [
      'Poolside, lounge & in-room dining QR tracking',
      'Oracle Micros & Foodics real-time POS sync',
      'Built-in 10% / 15% / 20% server tipping',
    ],
  },
  {
    id: 'lounges',
    label: 'Bars & Night Lounges',
    venueLogo: '/assets/logos/mirai.png',
    venueLogoClass: 'h-7 w-auto object-contain brightness-0',
    image: '/src/assets/images/bahrain_dish_halloumi_1795865919839.jpg',
    dishName: 'Saffron Halloumi & Fig',
    dishPrice: 4.8,
    title: 'An improved order & service experience',
    desc: 'Visual add-on cards prompt mezze, mocktails, and late-night bites right before guests confirm their round.',
    bullets: [
      '+24% average check lift with smart pairings',
      'Scheduled sunset, dinner & late-night menus',
      'Zero reprinting when seasonal specials change',
    ],
  },
  {
    id: 'ghost',
    label: 'Ghost Kitchens & Groups',
    venueLogo: '/assets/logos/al_ghalia.png',
    venueLogoClass: 'h-5 w-auto object-contain brightness-0',
    image: '/src/assets/images/bahrain_dish_machboos_1795865919038.jpg',
    dishName: 'Multi-Brand Group Menu',
    dishPrice: 8.5,
    title: 'Create new business opportunities',
    desc: 'Manage pricing, SEO websites, social ads, and zero-commission direct delivery links across every Bahrain & GCC brand.',
    bullets: [
      'Centralized brand templates across multiple kitchens',
      '0% commission direct pickup & delivery links',
      'Live DineMenu IQ insights across Manama & Saar',
    ],
  },
];

const FAQS = [
  {
    q: 'What is DineMenu?',
    a: 'DineMenu is an all-in-one AI restaurant growth platform combining bilingual QR & tablet menus, DineMenu IQ business analytics, AI food photography, automated social media marketing, and SEO websites.',
  },
  {
    q: 'Who is DineMenu for?',
    a: 'Restaurants, cafés, bakeries, hotels, lounges, and cloud kitchens across Bahrain and the GCC looking to raise average checks, cut marketing agency costs by 80%, and sell direct with 0% commission.',
  },
  {
    q: 'How does the AI Menu Builder work?',
    a: 'Simply snap a photo or upload your paper menu—DineMenu AI automatically extracts dishes, prices, descriptions, allergens, and translates everything into Arabic RTL and 30+ languages.',
  },
  {
    q: 'Will the AI-enhanced food photos look like real food?',
    a: 'Yes. DineMenu Media Studio preserves your exact plating and ingredients while upgrading lighting, sharpness, and color to magazine-quality standards.',
  },
  {
    q: 'Does DineMenu create a website for my restaurant?',
    a: 'Yes. DineMenu’s AI Website Builder generates an SEO-optimized restaurant website synced automatically with your Google Business hours, photos, and direct ordering.',
  },
  {
    q: 'Can DineMenu help with social media and ads?',
    a: 'Yes. Marketing Hub automatically creates Instagram stories, posts, captions, and Meta ad campaigns from your best-selling dishes and daily specials.',
  },
  {
    q: 'Can I use my own logo, brand colors, and POS?',
    a: 'Completely. Customize every color, font, and logo—and sync live with Foodics, Oracle Micros, Square, BenefitPay, and Apple Pay.',
  },
  {
    q: 'Is there a contract or setup fee? Is my data safe?',
    a: 'No contracts or setup fees—start with a 14-day free trial. All menus, payments, and guest insights are protected by bank-grade PCI-DSS & encrypted POS connections.',
  },
];

export function HappenBoardBottom({
  onOpenModal,
  onOpenTour,
}: {
  onOpenModal: (modal: ModalKind) => void;
  onOpenTour: () => void;
}) {
  const [audienceId, setAudienceId] = useState(AUDIENCE_TABS[0].id);
  const [qty, setQty] = useState(1);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const activeAudience = AUDIENCE_TABS.find((t) => t.id === audienceId) || AUDIENCE_TABS[0];

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribed(true);
  };

  return (
    <div className="bg-white">
      {/* Discover the DineMenu Difference: Stories from Our Partners */}
      <section id="hb-stories" className="py-12 sm:py-20 px-4 bg-white border-t border-[#E5F2EC] scroll-mt-20">
        <div className="max-w-[960px] mx-auto">
          <div className="text-center mb-7 sm:mb-10">
            <h2 className="font-display text-[25px] sm:text-[38px] font-normal tracking-[-0.03em] leading-[1.12] text-[#1E1E1E]">
              Discover the DineMenu Difference:{' '}
              <br className="hidden sm:inline" />
              Stories from Our Partners
            </h2>
          </div>

          {/* Featured Video Story Card (FineDine-style Split Card) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 items-center rounded-lg bg-[#F3FBF7] border border-[#D5EDE2] p-4 sm:p-6 mb-6 sm:mb-8">
            <div className="md:col-span-6 relative rounded-md overflow-hidden h-52 sm:h-64 group">
              <img
                src="/src/assets/images/bahrain_table_qr_bistro_1795865920723.jpg"
                alt="Bahrain restaurant partner video testimonial"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/25 flex items-center justify-center">
                <button
                  type="button"
                  onClick={onOpenTour}
                  aria-label="Play partner story video"
                  className="w-14 h-14 rounded-full bg-white text-[#01A369] hover:bg-[#01A369] hover:text-white flex items-center justify-center shadow-xl transition-colors cursor-pointer"
                >
                  <Play className="w-5 h-5 fill-current ml-0.5" />
                </button>
              </div>
            </div>

            <div className="md:col-span-6 space-y-4">
              <p className="font-serif-editorial text-[15px] sm:text-[16px] text-[#1E1E1E] leading-relaxed">
                “Since we started using DineMenu, our sales and tips have increased by 20–30%. On busy nights in Manama, I honestly can’t understand how we managed without DineMenu.”
              </p>
              <div className="flex items-center gap-3">
                <img
                  src="/src/assets/images/gulf_client_rashid_1795865594654.jpg"
                  alt="Rashid Al-Mulla"
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-full object-cover border border-[#01A369]/30"
                />
                <div>
                  <div className="font-display text-xs font-bold text-[#1E1E1E]">
                    Rashid Al-Mulla
                  </div>
                  <div className="text-[11px] text-[#017A4F] font-medium">
                    General Manager · Block 338 Dining Group, Bahrain
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 4 Dark Partner Review Cards — Balanced Responsive Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
            {PARTNER_REVIEWS.map((review) => (
              <div
                key={review.name}
                className="rounded-md bg-[#1E1E1E] text-white p-4 sm:p-5 flex flex-col justify-between space-y-4 shadow-sm"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-0.5 text-[#6EE7B7]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="font-serif-editorial text-[12px] text-white/85 leading-relaxed">
                    {review.quote}
                  </p>
                </div>

                <div className="flex items-center gap-2.5 pt-2 border-t border-white/10">
                  <img
                    src={review.avatar}
                    alt={review.name}
                    referrerPolicy="no-referrer"
                    className="w-8 h-8 rounded-full object-cover shrink-0 border border-white/20"
                  />
                  <div className="min-w-0">
                    <div className="font-display text-[11px] font-bold text-white truncate">
                      {review.name}
                    </div>
                    <div className="text-[9.5px] text-[#6EE7B7] truncate">{review.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Designed for Every Type of Business */}
      <section id="hb-solutions" className="py-12 sm:py-20 px-4 bg-[#F3FBF7] scroll-mt-20">
        <div className="max-w-[920px] mx-auto">
          <h2 className="font-display text-[28px] sm:text-[40px] font-normal tracking-[-0.03em] leading-[1.1] text-[#1E1E1E] text-center mb-6 sm:mb-8">
            Designed for Every
            <br />
            Type of Business
          </h2>

          {/* Tabs — Clean Centered Wrap so all 5 options are visible on mobile */}
          <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2 mb-6">
            {AUDIENCE_TABS.map((tab) => {
              const active = tab.id === audienceId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setAudienceId(tab.id);
                    setQty(1);
                  }}
                  className={`px-3 sm:px-3.5 py-2 text-[11px] sm:text-[11.5px] font-semibold transition-colors cursor-pointer rounded-[2px] whitespace-nowrap ${
                    active
                      ? 'bg-[#01A369] text-white'
                      : 'bg-white border border-[#D5EDE2] text-[#1E1E1E] hover:border-[#01A369]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Interactive Audience Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeAudience.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-center rounded-lg bg-white p-4 sm:p-8 border border-[#D5EDE2] shadow-xs"
            >
              {/* Left Interactive Dish Card */}
              <div className="lg:col-span-6 rounded-md bg-[#ECFDF5] p-4 sm:p-5 border border-[#01A369]/15">
                <div className="rounded-md bg-white p-3.5 shadow-sm border border-[#D5EDE2] max-w-[270px] mx-auto">
                  <div className="flex items-center justify-between mb-2.5">
                    <img
                      src={activeAudience.venueLogo}
                      alt={activeAudience.label}
                      referrerPolicy="no-referrer"
                      className={activeAudience.venueLogoClass}
                    />
                    <span className="text-[10px] font-bold text-[#01A369]">Live QR</span>
                  </div>
                  <div className="h-32 rounded overflow-hidden mb-3">
                    <img
                      src={activeAudience.image}
                      alt={activeAudience.dishName}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="font-display text-sm font-bold text-[#1E1E1E]">
                    {activeAudience.dishName}
                  </div>
                  <div className="text-[11px] text-[#5D5D5D] tabular-nums mb-3">
                    BHD {activeAudience.dishPrice.toFixed(2)} each
                  </div>
                  <div className="flex items-center justify-between border border-[#D5EDE2] rounded-[2px] px-2 py-1 mb-2.5 text-xs font-bold">
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      className="px-2 text-[#1E1E1E] cursor-pointer"
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span className="tabular-nums">{qty}</span>
                    <button
                      type="button"
                      onClick={() => setQty((q) => q + 1)}
                      className="px-2 text-[#1E1E1E] cursor-pointer"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenModal('pricing')}
                    className="w-full py-2 bg-[#01A369] hover:bg-[#017A4F] text-white text-[11.5px] font-semibold rounded-[2px] transition-colors cursor-pointer tabular-nums"
                  >
                    Order BHD {(activeAudience.dishPrice * qty).toFixed(2)}
                  </button>
                </div>
              </div>

              {/* Right Copy */}
              <div className="lg:col-span-6 space-y-4">
                <h3 className="font-display text-2xl font-normal text-[#1E1E1E] tracking-tight">
                  {activeAudience.title}
                </h3>
                <p className="font-serif-editorial text-[14.5px] text-[#4B5563] leading-relaxed">
                  {activeAudience.desc}
                </p>
                <ul className="space-y-2.5 pt-1">
                  {activeAudience.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-[12.5px] text-[#1E1E1E]">
                      <Check className="w-4 h-4 text-[#01A369] shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => onOpenModal('features')}
                    className="px-4 py-2 bg-white border border-[#D5EDE2] hover:border-[#01A369] rounded-[2px] text-[12px] font-semibold text-[#1E1E1E] transition-colors cursor-pointer"
                  >
                    Explore full solution
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Frequently Asked Questions (2-Col FAQ on Pure White + Light Green Cards) */}
      <section id="hb-faq" className="py-12 sm:py-16 px-4 bg-white scroll-mt-20">
        <div className="max-w-[920px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12">
          <div className="lg:col-span-5 space-y-5 sm:space-y-6">
            <h2 className="font-display text-[28px] sm:text-[38px] font-normal tracking-[-0.03em] leading-[1.08] text-[#1E1E1E]">
              Frequently Asked
              <br />
              Questions (FAQ)
            </h2>

            <div>
              <div className="font-serif-editorial text-xs text-[#5D5D5D] mb-3">
                Trusted across Bahrain
              </div>
              <div className="grid grid-cols-3 sm:flex sm:flex-wrap items-center justify-items-center sm:justify-start gap-x-4 gap-y-4 sm:gap-5">
                <img
                  src="/assets/logos/villa_mamas.png"
                  alt="Villa Mamas"
                  referrerPolicy="no-referrer"
                  className="h-7 sm:h-8 w-auto object-contain brightness-0 opacity-85"
                />
                <img
                  src="/assets/logos/lumee.png"
                  alt="Lumee"
                  referrerPolicy="no-referrer"
                  className="h-7 sm:h-8 w-auto object-contain opacity-90"
                />
                <img
                  src="/assets/logos/al_bindaira.png"
                  alt="Al Bindaira"
                  referrerPolicy="no-referrer"
                  className="h-8 sm:h-9 w-auto object-contain opacity-90"
                />
                <img
                  src="/assets/logos/bushido.png"
                  alt="Bushido"
                  referrerPolicy="no-referrer"
                  className="h-4 sm:h-5 w-auto object-contain brightness-0 opacity-85"
                />
                <img
                  src="/assets/logos/mirai.png"
                  alt="Mirai"
                  referrerPolicy="no-referrer"
                  className="h-7 sm:h-8 w-auto object-contain brightness-0 opacity-85"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() => onOpenModal('contact')}
              className="px-4 py-2 bg-[#F3FBF7] border border-[#D5EDE2] hover:border-[#01A369] rounded-[2px] text-[12px] font-semibold text-[#1E1E1E] transition-colors cursor-pointer"
            >
              Talk to our Bahrain team
            </button>
          </div>

          <div className="lg:col-span-7 space-y-2.5">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="rounded-[4px] bg-[#F3FBF7] px-5 py-3.5 border border-[#D5EDE2]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className="font-display text-[13px] font-semibold text-[#1E1E1E]">
                      {item.q}
                    </span>
                    {isOpen ? (
                      <Minus className="w-3.5 h-3.5 text-[#01A369] shrink-0" />
                    ) : (
                      <Plus className="w-3.5 h-3.5 text-[#1E1E1E] shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <p className="mt-2.5 font-serif-editorial text-[13px] text-[#4B5563] leading-relaxed">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Works With Strip on White */}
      <section id="hb-integrations" className="py-10 px-4 text-center bg-white border-t border-[#E5F2EC]">
        <div className="max-w-[780px] mx-auto">
          <div className="font-serif-editorial text-xs text-[#5D5D5D] mb-4">Works seamlessly with</div>
          <div className="flex flex-wrap items-center justify-center gap-x-6 sm:gap-x-10 gap-y-3 font-display text-base sm:text-lg font-extrabold tracking-tight text-[#1E1E1E]/85">
            <span>Foodics POS</span>
            <span>BenefitPay</span>
            <span>Oracle Micros</span>
            <span>Apple Pay</span>
            <span>Google Business</span>
          </div>
        </div>
      </section>

      {/* Dark Charcoal Horizontal 3-Step Strip */}
      <section className="relative bg-[#1E1E1E] text-white py-12 sm:py-20 px-4 overflow-x-clip">
        <div className="max-w-[1040px] mx-auto relative">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 md:gap-8 items-start">
            {[
              {
                num: '1',
                title: 'Snap or import your menu',
                desc: 'Upload a paper menu photo or sync from Foodics—AI extracts dishes, prices, allergens & Arabic RTL.',
                img: '/src/assets/images/bahrain_table_qr_bistro_1795865920723.jpg',
                icon: <QrCode className="w-4 h-4 text-white" />,
              },
              {
                num: '2',
                title: 'Enhance photos, pricing & SEO',
                desc: 'Upgrade dish snapshots into studio photography, optimize margins, and launch your SEO website.',
                img: '/src/assets/images/bahrain_dish_machboos_1795865919038.jpg',
                icon: <Sparkles className="w-4 h-4 text-white" />,
              },
              {
                num: '3',
                title: 'Publish & grow every order',
                desc: 'Place QR codes on tables, run automated Instagram ads, and accept BenefitPay with 0% commission.',
                img: '/src/assets/images/bahrain_dish_halloumi_1795865919839.jpg',
                icon: <CreditCard className="w-4 h-4 text-white" />,
              },
            ].map((step) => (
              <div key={step.num} className="space-y-4">
                <div className="relative h-32 rounded-md overflow-hidden border border-white/10">
                  <img
                    src={step.img}
                    alt={step.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover opacity-80"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/25" />
                  <div className="absolute top-3 left-3 w-8 h-8 rounded-[2px] bg-[#01A369] flex items-center justify-center shadow">
                    {step.icon}
                  </div>
                  <img
                    src="/assets/aistudio/dine-menu-logo-_5__55f094a1.png"
                    alt="DineMenu"
                    referrerPolicy="no-referrer"
                    className="absolute bottom-2.5 right-3 h-5 w-auto object-contain bg-white/95 px-2 py-0.5 rounded-[2px]"
                  />
                </div>

                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-[2px] bg-[#01A369] text-white flex items-center justify-center font-display text-xs font-bold">
                    {step.num}
                  </span>
                  <div className="flex-1 border-t border-dashed border-white/25" />
                </div>

                <div>
                  <h3 className="font-display text-sm font-bold">{step.title}</h3>
                  <p className="font-serif-editorial text-xs text-white/75 mt-1.5 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Floating Circular Mint Stamp Badge */}
          <button
            type="button"
            onClick={() => onOpenModal('pricing')}
            className="mt-10 md:mt-0 md:absolute md:right-6 md:-bottom-10 w-36 h-36 rounded-full bg-[#9CF0C8] text-[#0A0A0A] shadow-xl flex flex-col items-center justify-center text-center p-4 hover:scale-105 transition-transform cursor-pointer mx-auto border border-[#01A369]/30"
          >
            <span className="font-display text-xs font-extrabold">Try DineMenu AI</span>
            <span className="font-serif-editorial text-[10px] text-[#017A4F] mt-1 leading-tight">
              50% OFF annual plans · 14-day trial
            </span>
          </button>
        </div>
      </section>

      {/* Luminous Light-Mint CTA Card ("Discover how DineMenu can benefit your business") */}
      <section className="py-12 sm:py-20 px-4 bg-[#F3FBF7]">
        <div className="max-w-[900px] mx-auto rounded-2xl cta-mint-gradient border border-[#01A369]/20 pt-9 sm:pt-14 px-4 sm:px-12 pb-0 text-center overflow-hidden shadow-[0_24px_60px_rgba(1,163,105,0.10)]">
          <div className="max-w-[540px] mx-auto">
            <h2 className="font-display text-[26px] sm:text-[42px] font-normal tracking-[-0.03em] leading-[1.08] text-[#0A0A0A]">
              Discover how DineMenu{' '}
              <br className="hidden sm:inline" />
              can benefit your business
            </h2>
            <p className="font-serif-editorial text-[14px] sm:text-[15px] text-[#0A0A0A]/80 mt-3 leading-relaxed">
              The all-in-one AI restaurant management platform for restaurants, hotels, cafés, and hospitality groups.
            </p>
            <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 max-w-[300px] sm:max-w-none mx-auto">
              <button
                type="button"
                onClick={() => onOpenModal('pricing')}
                className="px-6 py-2.5 bg-[#01A369] hover:bg-[#017A4F] text-white text-[12.5px] sm:text-[12px] font-semibold rounded-[3px] transition-colors cursor-pointer shadow-xs"
              >
                Try for free
              </button>
              <button
                type="button"
                onClick={onOpenTour}
                className="px-5 py-2.5 bg-white hover:bg-[#F3FBF7] text-[#0A0A0A] text-[12.5px] sm:text-[12px] font-semibold border border-[#0A0A0A]/15 rounded-[3px] transition-colors cursor-pointer"
              >
                Watch 60s demo
              </button>
            </div>

            <div className="mt-5 sm:mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 text-[11px] font-semibold text-[#0A0A0A]/85">
              <span>0% commission on direct orders</span>
              <span>80% agency costs saved</span>
              <span>14-day free trial</span>
            </div>
          </div>

          {/* Clean Flush Bottom Studio Preview Card — Zero Overlap */}
          <div className="mt-7 sm:mt-10 max-w-[700px] mx-auto rounded-t-xl bg-white border-t border-x border-[#01A369]/20 shadow-[0_-8px_30px_rgba(1,84,54,0.08)] overflow-hidden text-left">
            <div className="px-3.5 sm:px-4 py-2.5 bg-[#1E1E1E] text-white flex flex-wrap items-center justify-between gap-1.5 text-[10px] sm:text-[10.5px]">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#34D399]" />
                <span className="font-display font-bold">DineMenu Live Studio · Adliya</span>
              </div>
              <span className="text-[#6EE7B7] font-semibold">BenefitPay &amp; Foodics Synced ✓</span>
            </div>

            <div className="p-3.5 sm:p-5 grid grid-cols-1 sm:grid-cols-12 gap-3.5 sm:gap-4 items-center">
              <div className="sm:col-span-7 flex items-center gap-3">
                <img
                  src="/src/assets/images/bahrain_dish_machboos_1795865919038.jpg"
                  alt="Villa Mamas Hammour Machboos"
                  referrerPolicy="no-referrer"
                  className="w-14 h-14 sm:w-16 sm:h-16 rounded-lg object-cover shrink-0 border border-[#D5EDE2]"
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <img
                      src="/assets/logos/villa_mamas.png"
                      alt="Villa Mamas"
                      referrerPolicy="no-referrer"
                      className="h-4 w-auto object-contain brightness-0 opacity-85"
                    />
                    <span className="text-[10px] font-bold text-[#01A369]">· Table 12 Live</span>
                  </div>
                  <div className="font-display text-xs sm:text-sm font-bold text-[#1E1E1E] truncate">
                    Grilled Bahraini Hammour Machboos
                  </div>
                  <div className="text-[11px] text-[#5D5D5D] truncate">
                    BHD 9.500 · Arabic RTL &amp; AI Pairing Active
                  </div>
                </div>
              </div>

              <div className="sm:col-span-5 grid grid-cols-2 sm:flex sm:justify-end items-center gap-2.5">
                <div className="px-3 py-2 rounded-md bg-[#F3FBF7] border border-[#D5EDE2]">
                  <div className="text-[9px] uppercase font-bold text-[#5D5D5D]">Sales Lift</div>
                  <div className="font-display text-sm font-extrabold text-[#01A369] tabular-nums">
                    +40%
                  </div>
                </div>
                <div className="px-3 py-2 rounded-md bg-[#ECFDF5] border border-[#01A369]/20">
                  <div className="text-[9px] uppercase font-bold text-[#017A4F]">Direct Fee</div>
                  <div className="font-display text-sm font-extrabold text-[#1E1E1E] tabular-nums">
                    0%
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Footer + Giant Bold Poster Lockup on White */}
      <footer className="pt-10 pb-12 px-4 bg-white border-t border-[#D5EDE2]">
        <div className="max-w-[1040px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 pb-10 sm:pb-14">
            {/* Left Newsletter Card */}
            <div className="lg:col-span-4 relative bg-[#F3FBF7] border border-[#D5EDE2] p-5 sm:p-6 rounded-[3px]">
              <div className="absolute right-3 -top-3 sm:-right-4 sm:-top-4 bg-[#D1FAE5] border border-[#01A369]/25 px-3 py-1.5 sm:px-3.5 sm:py-2 rotate-6 text-center shadow-xs rounded-[2px]">
                <div className="font-serif-editorial italic text-[9px] text-[#017A4F]">Analyzed</div>
                <div className="font-display text-base sm:text-lg font-bold text-[#0A0A0A] leading-none">150M+</div>
                <div className="text-[8.5px] text-[#017A4F]">diners</div>
              </div>

              <h3 className="font-display text-2xl font-normal text-[#1E1E1E] leading-tight pr-16 sm:pr-0">
                Time to
                <br />
                grow smarter
              </h3>
              <p className="font-serif-editorial text-xs text-[#4B5563] mt-2">
                Menu engineering playbooks, AI updates &amp; Bahrain hospitality guides.
              </p>

              {subscribed ? (
                <div className="mt-4 p-3 rounded-[2px] bg-[#D1FAE5] text-[#017A4F] text-xs font-semibold">
                  Subscribed! Welcome to DineMenu Bahrain.
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="mt-4 flex flex-col sm:flex-row gap-2 sm:gap-1.5">
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Your email address"
                    className="flex-1 min-w-0 px-3 py-2.5 sm:py-2 bg-white border border-[#D5EDE2] text-base sm:text-xs focus:outline-none focus:border-[#01A369] rounded-[2px]"
                  />
                  <button
                    type="submit"
                    className="px-4 sm:px-3.5 py-2.5 sm:py-2 bg-[#01A369] text-white text-xs font-semibold hover:bg-[#017A4F] transition-colors cursor-pointer shrink-0 rounded-[2px]"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>

            {/* Right 4-Column FineDine Suite Links */}
            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 text-[12px] sm:text-[11.5px] text-[#4B5563]">
              <div className="space-y-2">
                <div className="font-display font-bold text-[#1E1E1E]">DineMenu AI</div>
                <ul className="space-y-1.5">
                  <li><a href="#hb-suite" className="hover:text-[#01A369]">DineMenu IQ</a></li>
                  <li><a href="#hb-suite" className="hover:text-[#01A369]">AI Website Builder</a></li>
                  <li><a href="#hb-suite" className="hover:text-[#01A369]">AI Marketing Hub</a></li>
                  <li><a href="#hb-suite" className="hover:text-[#01A369]">Menu Engineering</a></li>
                </ul>
              </div>
              <div className="space-y-2">
                <div className="font-display font-bold text-[#1E1E1E]">Solutions</div>
                <ul className="space-y-1.5">
                  <li><a href="#hb-solutions" className="hover:text-[#01A369]">Dine-in QR Menu</a></li>
                  <li><a href="#hb-solutions" className="hover:text-[#01A369]">iPad Tablet Menu</a></li>
                  <li><a href="#hb-solutions" className="hover:text-[#01A369]">Delivery &amp; Pickup</a></li>
                  <li><a href="#hb-solutions" className="hover:text-[#01A369]">BenefitPay Checkout</a></li>
                </ul>
              </div>
              <div className="space-y-2">
                <div className="font-display font-bold text-[#1E1E1E]">Use Cases</div>
                <ul className="space-y-1.5">
                  <li><a href="#hb-solutions" className="hover:text-[#01A369]">Hotels &amp; Resorts</a></li>
                  <li><a href="#hb-solutions" className="hover:text-[#01A369]">Cafés &amp; Bakeries</a></li>
                  <li><a href="#hb-solutions" className="hover:text-[#01A369]">Fine Dining &amp; Majlis</a></li>
                  <li><a href="#hb-solutions" className="hover:text-[#01A369]">Ghost Kitchens</a></li>
                </ul>
              </div>
              <div className="space-y-2">
                <div className="font-display font-bold text-[#1E1E1E]">Resources</div>
                <ul className="space-y-1.5">
                  <li><button type="button" onClick={onOpenTour} className="hover:text-[#01A369] cursor-pointer">60s Live Demo</button></li>
                  <li><a href="#hb-faq" className="hover:text-[#01A369]">FAQ</a></li>
                  <li><button type="button" onClick={() => onOpenModal('pricing')} className="hover:text-[#01A369] cursor-pointer">Pricing</button></li>
                </ul>
                <div className="flex items-center gap-2 pt-2 text-[#1E1E1E]">
                  <Youtube className="w-3.5 h-3.5" />
                  <Instagram className="w-3.5 h-3.5" />
                  <Linkedin className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          </div>

          {/* Giant Poster Typography Lockup in DineMenu Green & Charcoal */}
          <div className="relative pt-10 pb-8 text-center">
            <div className="inline-flex items-center gap-2 mb-4">
              <DineMenuIconMark size={26} />
              <span className="font-display font-extrabold tracking-tight text-sm text-[#01A369]">
                DINEMENU
              </span>
            </div>

            <div className="relative max-w-[820px] mx-auto">
              {/* Left Emerald Sticker */}
              <div className="hidden md:block absolute -left-4 -top-4 bg-[#01A369] text-white px-4 py-2.5 -rotate-6 shadow-sm text-center rounded-[2px]">
                <div className="font-serif-editorial italic text-[10px]">The</div>
                <div className="font-display text-lg font-extrabold leading-none">BEST</div>
                <div className="font-serif-editorial italic text-[9px]">AI menu platform</div>
              </div>

              <div className="font-display text-[42px] sm:text-[96px] md:text-[116px] font-extrabold tracking-[-0.04em] leading-[0.88] text-[#1E1E1E] uppercase select-none">
                SERVE IT
                <br />
                BETTER
              </div>

              {/* Right Mint Sticker */}
              <div className="hidden md:block absolute -right-2 bottom-2 bg-[#A7F3D0] text-[#0A0A0A] px-5 py-3 rotate-[6deg] shadow-sm rounded-[2px] border border-[#01A369]/25 text-center">
                <div className="font-serif-editorial text-[10px] font-semibold leading-tight">
                  Built for Bahrain
                  <br />
                  &amp; GCC dining
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-[#D5EDE2] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#5D5D5D]">
            <span>© 2026 DineMenu · Manama, Kingdom of Bahrain</span>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="font-semibold text-[#1E1E1E] hover:text-[#01A369] cursor-pointer"
            >
              Back to top ↑
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
