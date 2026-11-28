import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, Search, Check, ShoppingBag, Globe } from 'lucide-react';

type ButtonStyle = 'Default' | 'Solid' | 'Outline' | 'Shadow' | 'Minimal';
type MenuLang = 'EN' | 'AR' | 'FR';
type CategoryKey = 'Starters' | 'Mains' | 'Drinks';

interface DishItem {
  id: string;
  category: CategoryKey;
  price: number;
  kcal: string;
  dietary: string;
  image: string;
  names: Record<MenuLang, string>;
  descs: Record<MenuLang, string>;
}

const DISHES: DishItem[] = [
  {
    id: 'burrata',
    category: 'Starters',
    price: 4.8,
    kcal: '380 kcal',
    dietary: 'Halal · Vegetarian · GF',
    image: '/src/assets/images/bahrain_dish_halloumi_1795865919839.jpg',
    names: {
      EN: 'Saffron Halloumi & Fig Salad',
      AR: 'سلطة الحلوم بالزعفران والتين',
      FR: 'Salade Halloumi Safran & Figues',
    },
    descs: {
      EN: 'Char-grilled halloumi, Muharraq figs, roasted pistachios and pomegranate molasses.',
      AR: 'حلوم مشوي مع تين المحرق الطازج، فستق محمص ودبس الرمان.',
      FR: 'Halloumi grillé, figues de Muharraq, pistaches torréfiées et mélasse de grenade.',
    },
  },
  {
    id: 'seabass',
    category: 'Mains',
    price: 9.5,
    kcal: '540 kcal',
    dietary: 'Halal · Chef Pick',
    image: '/src/assets/images/bahrain_dish_machboos_1795865919038.jpg',
    names: {
      EN: 'Grilled Bahraini Hammour',
      AR: 'هامور بحريني مشوي مع مجبوس',
      FR: 'Mérou de Bahreïn Grillé',
    },
    descs: {
      EN: 'Fresh Gulf hammour fillet, saffron machboos rice, loomi butter and crispy onions.',
      AR: 'فيليه هامور الخليج الطازج مع أرز المجبوس بالزعفران واللومي البحريني.',
      FR: 'Filet de mérou du Golfe, riz machboos au safran et citron noir.',
    },
  },
  {
    id: 'negroni',
    category: 'Drinks',
    price: 2.4,
    kcal: '140 kcal',
    dietary: 'Signature · 0% Alcohol',
    image: '/src/assets/images/bahrain_drink_karak_1795865920081.jpg',
    names: {
      EN: 'Cardamom Karak & Rose Spritz',
      AR: 'شاي كرك بالهيل والورد',
      FR: 'Spritz Rose & Cardamome',
    },
    descs: {
      EN: 'Chilled sparkling Damascus rose, cardamom infusion and saffron karak pairing.',
      AR: 'مشروب الورد الدمشقي المنعش مع الهيل الأخضر وشاي الكرك بالزعفران.',
      FR: 'Rose de Damas pétillante, cardamome verte et thé karak au safran.',
    },
  },
];

export function HeroShowcase({ onOpenTrial }: { onOpenTrial: () => void }) {
  const [buttonStyle, setButtonStyle] = useState<ButtonStyle>('Solid');
  const [orderMode, setOrderMode] = useState<'Full Service' | 'Quick Service'>('Full Service');
  const [lang, setLang] = useState<MenuLang>('EN');
  const [activeCat, setActiveCat] = useState<'ALL' | CategoryKey>('ALL');
  const [tableCart, setTableCart] = useState<Record<string, number>>({ seabass: 1 });
  const [publishedToast, setPublishedToast] = useState(false);

  const totalItems = Object.values(tableCart).reduce((acc, n) => acc + n, 0);
  const totalAmount = DISHES.reduce((sum, d) => sum + (tableCart[d.id] || 0) * d.price, 0);

  const visibleDishes = activeCat === 'ALL' ? DISHES : DISHES.filter((d) => d.category === activeCat);
  const primaryDish =
    activeCat === 'ALL'
      ? DISHES[1]
      : visibleDishes[0] || DISHES[1];

  const getCtaButtonClass = () => {
    switch (buttonStyle) {
      case 'Solid':
        return 'bg-[#01A369] text-white hover:bg-[#017A4F] border border-transparent';
      case 'Outline':
        return 'bg-transparent text-[#01A369] border-2 border-[#01A369] hover:bg-[#01A369]/10';
      case 'Shadow':
        return 'bg-[#01A369] text-white shadow-[0_10px_24px_rgba(1,163,105,0.35)] hover:bg-[#017A4F]';
      case 'Minimal':
        return 'bg-[#ECFDF5] text-[#017A4F] border border-[#01A369]/25 hover:bg-[#D1FAE5]';
      default:
        return 'bg-[#0A0A0A] text-white hover:bg-neutral-800';
    }
  };

  const handleAddDish = (id: string) => {
    setTableCart((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  const handlePublish = () => {
    setPublishedToast(true);
    setTimeout(() => setPublishedToast(false), 2000);
  };

  return (
    <div className="relative mx-auto w-full max-w-[960px] px-4">
      <div className="relative rounded-[20px] bg-white border border-black/10 shadow-[0_30px_80px_-15px_rgba(0,0,0,0.16)] overflow-visible">
        {/* Top Restaurant Menu Navigation inside Preview */}
        <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5 px-3.5 sm:px-8 py-3 sm:py-4 border-b border-neutral-100 rounded-t-[20px] bg-[#FAFCFB]">
          <div className="order-3 sm:order-1 w-full sm:w-auto flex items-center gap-3 sm:gap-4 text-[11px] font-medium text-neutral-500 overflow-x-auto no-scrollbar pt-1 sm:pt-0 border-t border-neutral-100 sm:border-t-0">
            <button
              type="button"
              onClick={() => setActiveCat('ALL')}
              className={`hover:text-[#01A369] transition-colors cursor-pointer shrink-0 ${
                activeCat === 'ALL' ? 'text-[#01A369] font-semibold' : ''
              }`}
            >
              All
            </button>
            <button
              type="button"
              onClick={() => setActiveCat('Starters')}
              className={`hover:text-[#01A369] transition-colors cursor-pointer shrink-0 ${
                activeCat === 'Starters' ? 'text-[#01A369] font-semibold' : ''
              }`}
            >
              Starters
            </button>
            <button
              type="button"
              onClick={() => setActiveCat('Mains')}
              className={`hover:text-[#01A369] transition-colors cursor-pointer shrink-0 ${
                activeCat === 'Mains' ? 'text-[#01A369] font-semibold' : ''
              }`}
            >
              Mains
            </button>
            <button
              type="button"
              onClick={() => setActiveCat('Drinks')}
              className={`hover:text-[#01A369] transition-colors cursor-pointer shrink-0 ${
                activeCat === 'Drinks' ? 'text-[#01A369] font-semibold' : ''
              }`}
            >
              Drinks
            </button>
          </div>

          {/* Real Official Bahrain Restaurant Logo */}
          <div className="order-1 sm:order-2 inline-flex items-center gap-2 shrink-0">
            <img
              src="/assets/logos/villa_mamas.png"
              alt="Villa Mamas Bahrain"
              referrerPolicy="no-referrer"
              className="h-7 sm:h-9 w-auto object-contain brightness-0"
            />
          </div>

          <div className="order-2 sm:order-3 flex items-center gap-2 shrink-0">
            <span className="hidden sm:inline text-[11px] text-neutral-500 tabular-nums">
              Table 12 · {orderMode}
            </span>
            <button
              type="button"
              onClick={onOpenTrial}
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full border border-neutral-200 bg-white text-[10.5px] sm:text-[11px] font-semibold text-[#0A0A0A] hover:border-[#01A369] transition-colors cursor-pointer whitespace-nowrap"
            >
              <ShoppingBag className="w-3 h-3 text-[#01A369]" />
              <span className="tabular-nums">
                {totalItems} · BHD {totalAmount.toFixed(2)}
              </span>
            </button>
          </div>
        </div>

        {/* Main Hero Preview Body */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 p-4 sm:p-10 min-h-0 md:min-h-[400px] items-center bg-gradient-to-br from-[#F4FBF8] via-white to-[#ECFDF5] rounded-b-[20px]">
          {/* Left Editorial Dish Intro */}
          <div className="md:col-span-6 min-w-0 space-y-3.5 sm:space-y-4 pr-0 sm:pr-2">
            <div className="flex items-center gap-2.5">
              <img
                src="/assets/aistudio/dine-menu-logo-_5__55f094a1.png"
                alt="DineMenu"
                referrerPolicy="no-referrer"
                className="h-5 sm:h-6 w-auto object-contain"
              />
              <span className="text-[11px] font-medium text-[#017A4F] tracking-wide">
                Bahrain QR Menu · {lang}
              </span>
            </div>
            <h3 className="font-display text-2xl sm:text-[38px] font-bold tracking-tight text-[#0A0A0A] leading-[1.06]">
              Welcome to
              <br />
              Villa Mamas · Saar
            </h3>
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-0.5">
              <button
                type="button"
                onClick={() => handleAddDish(primaryDish.id)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap ${getCtaButtonClass()}`}
              >
                Order {primaryDish.category} →
              </button>
              <span className="text-[11px] sm:text-xs text-neutral-500 tabular-nums">
                {primaryDish.dietary}
              </span>
            </div>

            {/* Secondary Mini Dish Strip with Real Bahrain Dish Photography */}
            <div className="pt-3 w-full flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-3 pb-1 sm:grid sm:grid-cols-2 sm:max-w-[350px] sm:overflow-visible">
              {DISHES.slice(0, 2).map((dish) => (
                <button
                  key={dish.id}
                  type="button"
                  onClick={() => handleAddDish(dish.id)}
                  className="w-[162px] sm:w-auto snap-start shrink-0 text-left p-2.5 rounded-xl bg-white border border-neutral-200/80 hover:border-[#01A369]/60 transition-all hover:-translate-y-0.5 cursor-pointer"
                >
                  <div className="w-full h-18 mb-2 overflow-hidden rounded-lg bg-[#ECFDF5]">
                    <img
                      src={dish.image}
                      alt={dish.names[lang]}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="text-[11px] font-semibold text-[#0A0A0A] truncate">
                    {dish.names[lang]}
                  </div>
                  <div className="text-[11px] text-[#01A369] font-semibold tabular-nums mt-0.5">
                    BHD {dish.price.toFixed(2)} · + Add
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Right Featured Dish Visual with Real Restaurant Logo + DineMenu Logo Overlay */}
          <div className="md:col-span-6 min-w-0 relative md:pr-20 lg:pr-24">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${primaryDish.id}-${lang}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl bg-white p-4 border border-neutral-200/70 shadow-sm"
              >
                <div className="relative w-full aspect-[16/10] sm:aspect-auto sm:h-48 rounded-xl overflow-hidden mb-3 bg-[#ECFDF5]">
                  <img
                    src={primaryDish.image}
                    alt={primaryDish.names[lang]}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/35" />
                  <div className="absolute top-2.5 left-3 right-3 flex items-center justify-between text-white">
                    <img
                      src="/assets/logos/villa_mamas.png"
                      alt="Villa Mamas"
                      referrerPolicy="no-referrer"
                      className="h-7 w-auto object-contain drop-shadow"
                    />
                    <span className="bg-white/95 px-2 py-0.5 rounded-md">
                      <img
                        src="/assets/aistudio/dine-menu-logo-_5__55f094a1.png"
                        alt="DineMenu"
                        referrerPolicy="no-referrer"
                        className="h-4 w-auto object-contain"
                      />
                    </span>
                  </div>
                </div>

                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="font-display text-lg font-bold text-[#0A0A0A] leading-snug">
                      {primaryDish.names[lang]}
                    </h4>
                    <p className="text-xs text-neutral-500 mt-1 leading-relaxed">
                      {primaryDish.descs[lang]}
                    </p>
                  </div>
                  <span className="font-display text-sm font-bold text-[#01A369] tabular-nums shrink-0">
                    BHD {primaryDish.price.toFixed(2)}
                  </span>
                </div>
                <div className="mt-4 flex items-center justify-between pt-3 border-t border-neutral-100">
                  <span className="text-[11px] text-neutral-500 tabular-nums">
                    {primaryDish.kcal} · {primaryDish.dietary}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleAddDish(primaryDish.id)}
                    className={`px-3.5 py-1.5 rounded-full text-[11px] font-semibold transition-all cursor-pointer whitespace-nowrap ${getCtaButtonClass()}`}
                  >
                    Add to ticket
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Floating Right Inspector Panel */}
        <div className="mt-4 md:mt-0 md:absolute md:right-3 lg:-right-6 md:bottom-5 w-full md:w-[236px] lg:w-[248px] bg-white rounded-2xl border border-black/10 shadow-[0_24px_50px_rgba(0,0,0,0.14)] overflow-hidden text-left z-20">
          {/* Inspector Header */}
          <div className="flex items-center justify-between px-3.5 py-2.5 border-b border-neutral-100 bg-[#FAFAFA]">
            <button
              type="button"
              onClick={() => setActiveCat('ALL')}
              className="inline-flex items-center gap-1 text-[10px] font-bold tracking-wider text-neutral-600 uppercase cursor-pointer hover:text-[#0A0A0A]"
            >
              <ChevronLeft className="w-3 h-3" />
              Menu Styles
            </button>
            <div className="flex items-center gap-1.5 text-neutral-400">
              <button
                type="button"
                aria-label="Switch language"
                onClick={() => setLang(lang === 'EN' ? 'AR' : lang === 'AR' ? 'FR' : 'EN')}
                className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-neutral-100 text-[10px] font-semibold text-neutral-700 hover:bg-[#01A369]/15 hover:text-[#017A4F] cursor-pointer"
              >
                <Globe className="w-2.5 h-2.5" />
                {lang}
              </button>
              <Search className="w-3 h-3" />
            </div>
          </div>

          {/* Order Mode Segmented Row */}
          <div className="px-3.5 pt-3 pb-2 border-b border-neutral-100">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-semibold text-[#0A0A0A]">Order mode</span>
              <div className="flex items-center gap-1 bg-neutral-100 p-0.5 rounded-md">
                {(['Full Service', 'Quick Service'] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setOrderMode(m)}
                    className={`px-1.5 py-0.5 rounded text-[9px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      orderMode === m
                        ? 'bg-[#0A0A0A] text-white'
                        : 'text-neutral-500 hover:text-neutral-800'
                    }`}
                  >
                    {m === 'Full Service' ? 'TABLE' : 'QUICK'}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Button Style List — Horizontal Scroll Pills on Mobile, Vertical Stack on Desktop */}
          <div className="px-3.5 py-2.5">
            <div className="text-[10px] font-semibold text-neutral-400 uppercase tracking-wider mb-1.5">
              Button styles
            </div>
            <div className="flex overflow-x-auto no-scrollbar gap-1.5 pb-0.5 md:block md:space-y-1 md:pb-0">
              {(['Default', 'Solid', 'Outline', 'Shadow', 'Minimal'] as ButtonStyle[]).map((style) => {
                const active = buttonStyle === style;
                return (
                  <button
                    key={style}
                    type="button"
                    onClick={() => setButtonStyle(style)}
                    className={`shrink-0 md:w-full flex items-center justify-between gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#01A369]/10 text-[#017A4F] font-semibold'
                        : 'text-neutral-600 bg-neutral-50 md:bg-transparent hover:bg-neutral-50'
                    }`}
                  >
                    <span>{style}</span>
                    {active && <Check className="w-3.5 h-3.5 text-[#01A369]" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bottom Publish Bar */}
          <div className="flex items-center justify-between px-3.5 py-2.5 border-t border-neutral-100 bg-[#FAFAFA]">
            <button
              type="button"
              onClick={() => {
                setButtonStyle('Solid');
                setLang('EN');
                setActiveCat('ALL');
              }}
              className="text-[10px] font-semibold text-neutral-500 hover:text-[#0A0A0A] cursor-pointer"
            >
              RESET
            </button>
            <button
              type="button"
              onClick={handlePublish}
              className="px-3 py-1 rounded-md bg-[#0A0A0A] text-white text-[10px] font-bold tracking-wide hover:bg-[#01A369] transition-colors cursor-pointer"
            >
              {publishedToast ? 'SYNCED ✓' : 'PUBLISH'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
