import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Play, Check } from 'lucide-react';
import { HappenBoardHero } from './happenboard/HappenBoardHero';
import { HappenBoardDeepDives } from './happenboard/HappenBoardDeepDives';
import { HappenBoardBottom } from './happenboard/HappenBoardBottom';
import { ModalKind } from './Modals';

export function HappenBoardOption({
  onOpenModal,
  onSwitchDesign,
}: {
  onOpenModal: (modal: ModalKind) => void;
  onSwitchDesign: (opt: 'option1' | 'option2' | 'option3') => void;
}) {
  const [tourOpen, setTourOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F3FBF7] text-[#1E1E1E] overflow-x-clip">
      <HappenBoardHero
        onOpenModal={onOpenModal}
        onOpenTour={() => setTourOpen(true)}
        onSwitchDesign={onSwitchDesign}
      />
      <HappenBoardDeepDives onOpenModal={onOpenModal} />
      <HappenBoardBottom
        onOpenModal={onOpenModal}
        onOpenTour={() => setTourOpen(true)}
      />

      {/* Interactive 60-Second Live Tour Modal */}
      <AnimatePresence>
        {tourOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="DineMenu 60 second live tour"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-[680px] rounded-xl bg-[#F3FBF7] border border-[#1E1E1E]/20 shadow-2xl max-h-[90vh] overflow-y-auto p-5 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setTourOpen(false)}
                aria-label="Close live tour"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white border border-[#1E1E1E]/15 flex items-center justify-center text-[#1E1E1E] hover:bg-[#1E1E1E] hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#D1FAE5] text-[#017A4F] text-[11px] font-bold mb-4 rounded-[2px]">
                <Play className="w-3 h-3 fill-current" />
                <span>60-Second Interactive Walkthrough</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#1E1E1E] tracking-tight pr-8">
                How Bahraini restaurants launch in under 15 minutes
              </h3>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  {
                    step: '01 · Upload or Sync',
                    text: 'Import dishes from Foodics or upload photos once with automatic Arabic RTL translation.',
                  },
                  {
                    step: '02 · Print Table QRs',
                    text: 'Download zone-grouped QR cards for Main Dining, Majlis, and Terrace.',
                  },
                  {
                    step: '03 · Take Orders',
                    text: 'Accept BenefitPay & Apple Pay tableside with smart upsells lifting checks by 24%.',
                  },
                ].map((s) => (
                  <div
                    key={s.step}
                    className="rounded-lg bg-white p-4 border border-[#1E1E1E]/10 space-y-1.5"
                  >
                    <div className="font-display text-xs font-bold text-[#01A369]">{s.step}</div>
                    <p className="font-serif-editorial text-xs text-[#5D5D5D] leading-relaxed">
                      {s.text}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#1E1E1E]/10">
                <div className="flex items-center gap-2 text-xs text-[#5D5D5D]">
                  <Check className="w-4 h-4 text-[#01A369]" />
                  <span>14-day free trial · Zero commission</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setTourOpen(false);
                    onOpenModal('pricing');
                  }}
                  className="px-5 py-2.5 bg-[#1E1E1E] hover:bg-[#01A369] text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  Start Free 14-Day Trial →
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
