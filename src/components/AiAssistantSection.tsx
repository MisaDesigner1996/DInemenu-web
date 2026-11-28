import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Globe, Sparkles, UtensilsCrossed } from 'lucide-react';
import { ActionPillButton } from './DineMenuIcons';

const AI_PROMPTS = [
  {
    id: 'translate',
    label: 'Translate menu into 5 languages',
    icon: <Globe className="w-3.5 h-3.5 text-[#01A369]" />,
    result: 'Translated 42 dishes into Spanish, French, Arabic, Italian & Japanese with regional dietary terms.',
  },
  {
    id: 'allergens',
    label: 'Extract allergens & calorie counts',
    icon: <UtensilsCrossed className="w-3.5 h-3.5 text-[#01A369]" />,
    result: 'Tagged Gluten-Free, Dairy, Nuts & kcal badges across Starters, Mains & Desserts.',
  },
  {
    id: 'pairings',
    label: 'Suggest high-margin drink pairings',
    icon: <Sparkles className="w-3.5 h-3.5 text-[#01A369]" />,
    result: 'Added Sommelier pairings to 14 mains — projected +18% beverage attachment.',
  },
];

export function AiAssistantSection({ onOpenTrial }: { onOpenTrial: () => void }) {
  const [selectedPromptId, setSelectedPromptId] = useState<string>('translate');
  const activePrompt = AI_PROMPTS.find((p) => p.id === selectedPromptId) || AI_PROMPTS[0];

  return (
    <section className="py-12 sm:py-20 px-4 sm:px-6 bg-white overflow-x-clip">
      <div className="max-w-[980px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center">
        {/* Left Visual: Restaurant Card + Overlapping Mobile AI Assistant */}
        <div className="lg:col-span-7 min-w-0 relative pb-2 sm:pb-6">
          <div className="relative w-full max-w-[440px] mx-auto lg:mx-0 rounded-2xl bg-[#F4F6F5] border border-black/8 shadow-[0_20px_50px_rgba(0,0,0,0.08)] overflow-hidden">
            {/* Browser Strip */}
            <div className="flex items-center justify-between px-4 py-2.5 bg-white border-b border-neutral-100 text-[9.5px] font-medium text-neutral-500">
              <span>LUMEE STREET CAFÉ · BAHRAIN</span>
              <span>AL AALI &amp; SAAR · AR / EN</span>
            </div>

            {/* Real Official Bahrain Restaurant Logo + DineMenu Logo */}
            <div className="px-5 pt-4 pb-5 bg-white">
              <div className="flex items-center justify-between">
                <img
                  src="/assets/logos/lumee.png"
                  alt="Lumee Street Café Bahrain"
                  referrerPolicy="no-referrer"
                  className="h-10 sm:h-11 w-auto object-contain"
                />
                <img
                  src="/assets/aistudio/dine-menu-logo-_5__55f094a1.png"
                  alt="DineMenu"
                  referrerPolicy="no-referrer"
                  className="h-7 w-auto object-contain"
                />
              </div>

              <div className="mt-4 grid grid-cols-12 gap-3 items-end">
                {/* Real Sunlit Bahrain Restaurant Table QR Photo */}
                <div className="col-span-12 sm:col-span-7 rounded-xl overflow-hidden border border-black/8 aspect-[16/10] sm:aspect-auto sm:h-[176px] relative bg-[#ECFDF5]">
                  <img
                    src="/src/assets/images/bahrain_table_qr_bistro_1795865920723.jpg"
                    alt="Lumee Street Café Bahrain table QR menu"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <div className="absolute bottom-2.5 inset-x-3 flex items-center justify-between text-[10px] font-semibold text-white">
                    <span>Lumee · Al Aali Mall</span>
                    <span className="tabular-nums text-[#6EE7B7]">BHD 8.50</span>
                  </div>
                </div>

                {/* Right Mini Description */}
                <div className="col-span-12 sm:col-span-5 space-y-1.5 sm:space-y-2 pb-1">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-neutral-700 leading-snug">
                    Bilingual QR &amp; Tablet Dining
                  </p>
                  <p className="text-[11px] sm:text-[10px] text-neutral-500 leading-relaxed">
                    Synced in real time across 24 tables in Adliya &amp; Seef.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Overlapping Mobile AI Card */}
          <div className="mt-4 sm:mt-0 sm:absolute sm:right-2 sm:bottom-0 w-full max-w-[440px] mx-auto sm:mx-0 sm:w-[228px] rounded-[22px] bg-white border border-black/10 shadow-[0_24px_60px_rgba(0,0,0,0.14)] overflow-hidden z-10">
            <div className="h-10 bg-gradient-to-r from-[#D1FAE5] via-[#A7F3D0] to-[#6EE7B7] px-3.5 flex items-center justify-between">
              <span className="text-[10px] font-bold text-[#0A0A0A]">DineMenu AI</span>
              <span className="text-[9.5px] font-semibold text-[#017A4F]">Active</span>
            </div>

            <div className="p-3.5">
              <div className="text-center mb-3">
                <div className="w-7 h-7 rounded-full bg-[#ECFDF5] text-[#01A369] mx-auto mb-1.5 flex items-center justify-center">
                  <Sparkles className="w-3.5 h-3.5" />
                </div>
                <div className="font-display text-[13px] font-bold text-[#0A0A0A]">
                  What can I help you with?
                </div>
              </div>

              <div className="space-y-1.5">
                {AI_PROMPTS.map((item) => {
                  const selected = item.id === selectedPromptId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedPromptId(item.id)}
                      className={`w-full flex items-center gap-2 px-2.5 py-2 rounded-xl border text-left text-[10.5px] font-medium transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#ECFDF5] border-[#01A369]/50 text-[#017A4F] font-semibold'
                          : 'bg-neutral-50 border-neutral-200/70 text-neutral-700 hover:bg-neutral-100'
                      }`}
                    >
                      {item.icon}
                      <span className="truncate">{item.label}</span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activePrompt.id}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-2.5 p-2.5 rounded-xl bg-[#0A0A0A] text-white text-[10px] leading-relaxed"
                >
                  {activePrompt.result}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Right Copy Block */}
        <div className="lg:col-span-5 min-w-0 text-center lg:text-left">
          <div className="text-[12px] font-semibold text-[#01A369] mb-2">
            Built-in DineMenu AI
          </div>
          <h2 className="font-display text-[28px] sm:text-[38px] font-bold tracking-[-0.03em] leading-[1.1] text-[#0A0A0A] text-balance">
            Build &amp; translate with AI, right inside DineMenu.
          </h2>
          <p className="mt-4 text-[14.5px] text-neutral-600 leading-relaxed max-w-[400px] mx-auto lg:mx-0">
            Turn everyday phone photos into studio-ready dish photography, auto-extract allergen and calorie details, and publish multilingual menus in seconds.
          </p>
          <div className="mt-6 flex justify-center lg:justify-start">
            <ActionPillButton label="Get started for free" variant="black" onClick={onOpenTrial} />
          </div>
        </div>
      </div>
    </section>
  );
}
