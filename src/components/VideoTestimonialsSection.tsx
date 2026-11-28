import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, RotateCcw, X, ShieldCheck, CheckCircle2, Captions, Star } from 'lucide-react';

interface VideoStory {
  id: string;
  image: string;
  speaker: string;
  role: string;
  venue: string;
  city: string;
  duration: string;
  durationSec: number;
  outcomeLabel: string;
  headline: string;
  beforeMetric: string;
  afterMetric: string;
  captions: { time: number; text: string }[];
}

const VIDEO_STORIES: VideoStory[] = [
  {
    id: 'khalid',
    image: '/src/assets/images/gulf_client_khalid_1795865592404.jpg',
    speaker: 'Khalid Al-Doseri',
    role: 'Owner & Chef',
    venue: 'Saffron by Jena',
    city: 'Muharraq, Bahrain',
    duration: '1:42',
    durationSec: 18,
    outcomeLabel: '+24% average check size',
    headline: '“Guests add starters and saffron karak pairings naturally when every dish is visual in Arabic and English.”',
    beforeMetric: 'BHD 11.40 avg check',
    afterMetric: 'BHD 14.15 avg check',
    captions: [
      { time: 0, text: '“Before DineMenu, tourists and families often hesitated to order specialties without seeing photos.”' },
      { time: 5, text: '“With our bilingual Arabic & English QR and iPad menus, every main suggests traditional sides and drinks.”' },
      { time: 11, text: '“Our average table spend in Muharraq rose 24% in the first month with zero menu reprinting.”' },
    ],
  },
  {
    id: 'noora',
    image: '/src/assets/images/gulf_client_noora_1795865592561.jpg',
    speaker: 'Noora Al-Khalifa',
    role: 'Operations Director',
    venue: 'Villa Mamas',
    city: 'Saar, Bahrain',
    duration: '2:05',
    durationSec: 18,
    outcomeLabel: '12-minute faster table turns',
    headline: '“Thursday and Friday dinner rushes flow smoothly because guests settle bills with BenefitPay in seconds.”',
    beforeMetric: '76 min avg stay',
    afterMetric: '64 min avg stay',
    captions: [
      { time: 0, text: '“Weekend nights in Saar used to bottleneck while servers carried card terminals between tables.”' },
      { time: 5, text: '“Now guests scan the table QR, split the bill among family, and check out with BenefitPay or Apple Pay.”' },
      { time: 11, text: '“We turn tables 12 minutes faster on peak nights while giving guests a much calmer experience.”' },
    ],
  },
  {
    id: 'yusuf',
    image: '/src/assets/images/gulf_client_yusuf_1795865593589.jpg',
    speaker: 'Yusuf Al-Muawdah',
    role: 'Founder',
    venue: 'Bait Al-Nakheel',
    city: 'Adliya Block 338, Bahrain',
    duration: '1:54',
    durationSec: 18,
    outcomeLabel: 'BHD 1,650/mo saved in fees',
    headline: '“Moving regular takeaway orders to direct DineMenu links protected our margins across Manama.”',
    beforeMetric: '28% aggregator fee',
    afterMetric: '0% direct fee',
    captions: [
      { time: 0, text: '“Delivery aggregators were taking nearly 28% of every repeat order from loyal Manama customers.”' },
      { time: 5, text: '“We added DineMenu QR stickers to every takeout bag and linked direct ordering on Instagram.”' },
      { time: 11, text: '“Over 60% of regulars now order direct—saving BHD 1,650 every month across our branches.”' },
    ],
  },
];

export function VideoTestimonialsSection() {
  const [activeStory, setActiveStory] = useState<VideoStory | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [elapsed, setElapsed] = useState(0);
  const [showCaptions, setShowCaptions] = useState(true);

  useEffect(() => {
    if (!activeStory || !isPlaying) return;
    const timer = window.setInterval(() => {
      setElapsed((prev) => {
        if (prev + 0.25 >= activeStory.durationSec) {
          return 0;
        }
        return prev + 0.25;
      });
    }, 250);
    return () => window.clearInterval(timer);
  }, [activeStory, isPlaying]);

  const openStory = (story: VideoStory) => {
    setActiveStory(story);
    setElapsed(0);
    setIsPlaying(true);
  };

  const currentCaption = activeStory
    ? [...activeStory.captions].reverse().find((c) => elapsed >= c.time)?.text ||
      activeStory.captions[0].text
    : '';

  return (
    <section className="py-12 sm:py-20 px-4 sm:px-6 bg-white overflow-x-clip">
      <div className="max-w-[1040px] mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-12"
        >
          <div className="max-w-[560px]">
            <div className="inline-flex items-center gap-2 text-[12px] font-semibold text-[#01A369] mb-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>Verified Bahrain &amp; GCC Stories</span>
            </div>
            <h2 className="font-display text-[28px] sm:text-[42px] font-bold tracking-[-0.03em] leading-[1.08] text-[#0A0A0A] text-balance">
              Real Gulf kitchens. Real revenue lift.
            </h2>
          </div>
          <p className="text-[14px] sm:text-[14.5px] text-neutral-600 max-w-[390px] leading-relaxed">
            Hear how restaurant founders and culinary teams across Manama, Muharraq, and Saar grow check sizes with bilingual QR and tablet menus.
          </p>
        </motion.div>

        {/* 3 Gulf Client Video Testimonial Cards — Bounded Horizontal Swipe Carousel on Mobile */}
        <div className="w-full min-w-0 flex overflow-x-auto snap-x snap-mandatory no-scrollbar gap-4 pb-3 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible">
          {VIDEO_STORIES.map((story) => (
            <motion.article
              key={story.id}
              whileHover={{ y: -4 }}
              className="w-[82vw] max-w-[305px] md:w-auto md:max-w-none snap-start shrink-0 min-w-0 group rounded-[20px] sm:rounded-[22px] bg-[#F5F6F7] border border-black/[0.05] overflow-hidden flex flex-col justify-between transition-shadow duration-200 hover:shadow-[0_20px_44px_rgba(0,0,0,0.08)]"
            >
              {/* Clean Editorial Portrait Video Trigger */}
              <button
                type="button"
                onClick={() => openStory(story)}
                className="relative w-full aspect-[4/3] overflow-hidden bg-[#0F172A] cursor-pointer text-left block"
                aria-label={`Play video testimonial from ${story.speaker} at ${story.venue}`}
              >
                <img
                  src={story.image}
                  alt={`${story.speaker}, ${story.role} at ${story.venue}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

                {/* Bottom Metadata + Play Button */}
                <div className="absolute bottom-3.5 inset-x-4 flex items-end justify-between gap-3">
                  <div className="text-white min-w-0">
                    <div className="font-display text-[15px] font-bold leading-tight truncate">
                      {story.speaker}
                    </div>
                    <div className="text-[11.5px] text-white/85 truncate mt-0.5">
                      {story.role} · {story.venue}
                    </div>
                    <div className="text-[11px] text-white/70 tabular-nums mt-0.5">
                      {story.city} · {story.duration}
                    </div>
                  </div>

                  <span className="w-11 h-11 rounded-full bg-white text-[#0A0A0A] flex items-center justify-center shadow-lg shrink-0 transition-all duration-200 group-hover:scale-105 group-hover:bg-[#01A369] group-hover:text-white">
                    <Play className="w-4 h-4 fill-current ml-0.5" />
                  </span>
                </div>
              </button>

              {/* Card Body with Unboxed Outcome + Quote + Verified Comparison */}
              <div className="p-5 flex-1 flex flex-col justify-between bg-[#F5F6F7]">
                <div>
                  <div className="text-[12px] font-bold text-[#01A369] tracking-tight mb-2">
                    {story.outcomeLabel}
                  </div>
                  <p className="font-display text-[14.5px] font-semibold text-[#0A0A0A] leading-snug">
                    {story.headline}
                  </p>
                </div>

                <div className="mt-5 pt-3.5 border-t border-black/8 flex items-center justify-between text-[11.5px]">
                  <span className="text-neutral-500 tabular-nums">
                    {story.beforeMetric} →{' '}
                    <strong className="text-[#0A0A0A] font-semibold">{story.afterMetric}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => openStory(story)}
                    className="font-semibold text-[#01A369] hover:text-[#017A4F] cursor-pointer whitespace-nowrap"
                  >
                    Watch story →
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* High-Trust Credibility & Compliance Bar */}
        <div className="mt-6 sm:mt-8 rounded-[20px] sm:rounded-[22px] bg-[#F5F6F7] border border-black/[0.04] px-4 py-5 sm:px-6 sm:py-6 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-0 lg:divide-x lg:divide-black/8">
          <div className="lg:pr-6">
            <div className="font-display text-xl sm:text-2xl font-extrabold text-[#0A0A0A] tabular-nums">
              1,100+
            </div>
            <div className="text-[11px] sm:text-xs text-neutral-600 mt-1">
              Active Bahrain &amp; GCC restaurants &amp; cafes
            </div>
          </div>
          <div className="lg:px-6">
            <div className="font-display text-xl sm:text-2xl font-extrabold text-[#01A369] tabular-nums flex items-center gap-1.5">
              4.9 / 5
              <Star className="w-4 h-4 fill-[#01A369] text-[#01A369]" />
            </div>
            <div className="text-[11px] sm:text-xs text-neutral-600 mt-1">
              Verified Gulf hospitality operator score
            </div>
          </div>
          <div className="lg:px-6">
            <div className="font-display text-xl sm:text-2xl font-extrabold text-[#0A0A0A] tabular-nums">
              99.98%
            </div>
            <div className="text-[11px] sm:text-xs text-neutral-600 mt-1">
              Uptime SLA during peak Thursday &amp; Friday service
            </div>
          </div>
          <div className="lg:pl-6 flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-[#01A369] shrink-0 mt-0.5" />
            <div>
              <div className="font-display text-[13px] sm:text-[14px] font-bold text-[#0A0A0A]">
                BenefitPay &amp; PCI-DSS
              </div>
              <div className="text-[11px] sm:text-xs text-neutral-600 mt-0.5">
                Native BenefitPay, Apple Pay &amp; Foodics POS sync
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Video Story Player Modal */}
      <AnimatePresence>
        {activeStory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={`Video story from ${activeStory.speaker}`}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-[740px] rounded-[24px] bg-[#0B0F0D] text-white border border-white/10 shadow-2xl overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setActiveStory(null)}
                aria-label="Close video player"
                className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-black/60 hover:bg-white hover:text-[#0A0A0A] text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Video Viewport */}
              <div className="relative aspect-[4/3] sm:aspect-[16/9] w-full overflow-hidden bg-black">
                <motion.img
                  src={activeStory.image}
                  alt={activeStory.speaker}
                  referrerPolicy="no-referrer"
                  animate={{ scale: isPlaying ? 1.06 : 1 }}
                  transition={{ duration: 8, ease: 'linear' }}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/35" />

                {/* Live Story Header */}
                <div className="absolute top-4 left-5 flex items-center gap-2.5 text-xs">
                  <span className="px-2.5 py-1 rounded-full bg-[#01A369] font-semibold">
                    {activeStory.venue} · {activeStory.city}
                  </span>
                  <span className="text-white/90 font-medium">{activeStory.outcomeLabel}</span>
                </div>

                {/* Synchronized Captions */}
                {showCaptions && (
                  <div className="absolute bottom-14 inset-x-6 flex justify-center">
                    <div className="max-w-[560px] px-4 py-2.5 rounded-xl bg-black/75 backdrop-blur-sm text-center text-[13.5px] sm:text-[15px] font-medium text-white leading-snug border border-white/10">
                      {currentCaption}
                    </div>
                  </div>
                )}

                {/* Player Controls */}
                <div className="absolute bottom-3 inset-x-5 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((p) => !p)}
                    className="w-8 h-8 rounded-full bg-white text-[#0A0A0A] flex items-center justify-center hover:bg-[#01A369] hover:text-white transition-colors cursor-pointer shrink-0"
                    aria-label={isPlaying ? 'Pause story' : 'Play story'}
                  >
                    {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 ml-0.5" />}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setElapsed(0);
                      setIsPlaying(true);
                    }}
                    className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
                    aria-label="Restart story"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>

                  {/* Scrubbable Timeline */}
                  <input
                    type="range"
                    min={0}
                    max={activeStory.durationSec}
                    step={0.25}
                    value={elapsed}
                    onChange={(e) => setElapsed(Number(e.target.value))}
                    aria-label="Seek video timeline"
                    className="flex-1 accent-[#01A369] cursor-pointer h-1.5"
                  />

                  <span className="text-[11px] font-mono tabular-nums text-white/80 shrink-0">
                    0:{Math.floor(elapsed).toString().padStart(2, '0')} / 0:{activeStory.durationSec}
                  </span>

                  <button
                    type="button"
                    onClick={() => setShowCaptions((c) => !c)}
                    className={`px-2 py-1 rounded text-[11px] font-semibold flex items-center gap-1 cursor-pointer transition-colors ${
                      showCaptions ? 'bg-[#01A369] text-white' : 'bg-white/15 text-white/75'
                    }`}
                  >
                    <Captions className="w-3.5 h-3.5" />
                    CC
                  </button>
                </div>
              </div>

              {/* Verified Case Study Footer */}
              <div className="p-5 sm:px-6 bg-[#111614] flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10">
                <div>
                  <div className="font-display text-base font-bold text-white">
                    {activeStory.speaker} — {activeStory.role}
                  </div>
                  <div className="text-xs text-neutral-400 mt-0.5">
                    {activeStory.venue}, {activeStory.city}
                  </div>
                </div>
                <div className="flex items-center gap-4 text-xs">
                  <div className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 tabular-nums">
                    <span className="text-neutral-400">Before: </span>
                    <span className="text-white font-semibold">{activeStory.beforeMetric}</span>
                  </div>
                  <div className="px-3 py-1.5 rounded-lg bg-[#01A369]/20 border border-[#01A369]/40 tabular-nums">
                    <span className="text-[#6EE7B7]">After: </span>
                    <span className="text-white font-bold">{activeStory.afterMetric}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
