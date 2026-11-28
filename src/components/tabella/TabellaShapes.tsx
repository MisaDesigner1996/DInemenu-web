import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowRight, Check } from 'lucide-react';

export function TabellaShape({
  type,
  className = 'w-6 h-6',
}: {
  type: 'shape-1' | 'shape-2' | 'shape-3' | 'shape-4' | 'shape-5';
  className?: string;
}) {
  switch (type) {
    case 'shape-1':
      return (
        <svg viewBox="0 0 32 32" fill="currentColor" className={className} aria-hidden="true">
          <path d="M16 1L19.8 12.2L31 16L19.8 19.8L16 31L12.2 19.8L1 16L12.2 12.2L16 1Z" />
        </svg>
      );
    case 'shape-2':
      return (
        <svg viewBox="0 0 32 32" fill="currentColor" className={className} aria-hidden="true">
          <path d="M16 2C19.5 2 22 6 24.5 7.5C27 9 30 12.5 30 16C30 19.5 27 23 24.5 24.5C22 26 19.5 30 16 30C12.5 30 10 26 7.5 24.5C5 23 2 19.5 2 16C2 12.5 5 9 7.5 7.5C10 6 12.5 2 16 2Z" />
        </svg>
      );
    case 'shape-3':
      return (
        <svg viewBox="0 0 32 32" fill="currentColor" className={className} aria-hidden="true">
          <circle cx="10" cy="10" r="6" />
          <circle cx="22" cy="10" r="6" />
          <circle cx="10" cy="22" r="6" />
          <circle cx="22" cy="22" r="6" />
        </svg>
      );
    case 'shape-4':
      return (
        <svg viewBox="0 0 32 32" fill="currentColor" className={className} aria-hidden="true">
          <path d="M16 1L20.2 9.4L29.5 8.5L23.5 16L29.5 23.5L20.2 22.6L16 31L11.8 22.6L2.5 23.5L8.5 16L2.5 8.5L11.8 9.4L16 1Z" />
        </svg>
      );
    case 'shape-5':
    default:
      return (
        <svg viewBox="0 0 32 32" fill="currentColor" className={className} aria-hidden="true">
          <path d="M16 1.5C18.5 8.5 23.5 13.5 30.5 16C23.5 18.5 18.5 23.5 16 30.5C13.5 23.5 8.5 18.5 1.5 16C8.5 13.5 13.5 8.5 16 1.5Z" />
        </svg>
      );
  }
}

export function HandDrawnOval({
  active = true,
  className = '',
  strokeColor = '#01A369',
  delay = 0.6,
}: {
  active?: boolean;
  className?: string;
  strokeColor?: string;
  delay?: number;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 93 39"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <motion.path
        d="M32.3112 11.0128C28.4231 10.5283 14.1547 12.5083 13.1281 13.4278C10.9317 15.3953 13.1281 21.2648 13.1281 23.9009C13.1281 26.0298 15.4913 27.9355 16.9132 29.2458C21.1684 33.1671 26.6744 34.2189 32.3112 34.7289C42.6502 35.6643 52.8218 36.504 63.2063 36.504C69.4607 36.504 74.7734 35.252 80.5464 32.9538C83.1797 31.9055 85.7416 30.8504 87.6806 28.6936C90.273 25.8099 78.2856 19.2181 76.464 18.0431C63.2713 9.53283 48.0555 6.68251 32.5887 6.68251C30.3067 6.68251 24.9194 5.45414 22.0947 6.00639C19.3973 6.53373 16.0908 7.13687 13.9813 8.26734C10.9551 9.88913 9.13415 12.2264 8.46427 15.8932C7.68345 20.1673 16.0075 26.5763 19.5886 28.3583C36.489 36.7684 55.7467 38.4043 74.3238 37.924C78.6069 37.8133 83.2122 35.3444 87.0861 33.6638C89.6227 32.5634 92.8321 32.3161 91.8026 28.7725C90.7696 25.2171 86.2873 21.5399 83.6379 19.187C80.2782 16.2033 76.1968 13.6199 71.9853 12.0078C60.0454 7.43728 47.9323 4.74822 35.3433 2.77732C27.2395 1.50862 18.7531 1.00224 10.5519 1.00224C7.76157 1.00224 3.81369 0.808783 2.62501 4.01988C1.22579 7.79974 1 11.919 1 15.8932C1 20.6413 3.49867 24.3217 7.02444 27.313C11.5225 31.1292 18.9762 32.039 24.4636 33.6638C31.7977 35.8355 40.2013 35.7939 47.8083 35.7939C52.3441 35.7939 57.9955 36.696 62.4136 35.5967C66.6579 34.5407 68.8419 34.4995 71.2719 30.4687"
        stroke={strokeColor}
        strokeWidth="1.75"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={active ? { pathLength: 1 } : { pathLength: 0 }}
        transition={{ duration: 1.8, ease: 'easeInOut', delay }}
      />
    </svg>
  );
}

export function TabellaHamburger({
  toggled,
  onClick,
}: {
  toggled: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Toggle menu"
      aria-expanded={toggled}
      className="relative w-10 h-10 rounded-full bg-[#ECF4F0] hover:bg-[#6FE6AF] flex items-center justify-center transition-colors cursor-pointer shrink-0"
    >
      <div className="relative w-4 h-4">
        <span
          className={`absolute w-1.5 h-1.5 rounded-full bg-[#1A2420] transition-all duration-300 ${
            toggled ? 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 scale-75 opacity-0' : 'top-0 left-0'
          }`}
        />
        <span
          className={`absolute w-1.5 h-1.5 rounded-full bg-[#1A2420] transition-all duration-300 ${
            toggled ? 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 scale-75 opacity-0' : 'top-0 right-0'
          }`}
        />
        <span
          className={`absolute w-1.5 h-1.5 rounded-full bg-[#1A2420] transition-all duration-300 ${
            toggled ? 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 scale-75 opacity-0' : 'bottom-0 left-0'
          }`}
        />
        <span
          className={`absolute w-1.5 h-1.5 rounded-full bg-[#1A2420] transition-all duration-300 ${
            toggled ? 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 scale-75 opacity-0' : 'bottom-0 right-0'
          }`}
        />
        <span
          className={`absolute left-0 top-1/2 -translate-y-1/2 w-full h-[2px] rounded-full bg-[#1A2420] transition-all duration-300 ${
            toggled ? 'rotate-45 opacity-100' : 'rotate-0 opacity-0'
          }`}
        />
        <span
          className={`absolute left-0 top-1/2 -translate-y-1/2 w-full h-[2px] rounded-full bg-[#1A2420] transition-all duration-300 ${
            toggled ? '-rotate-45 opacity-100' : 'rotate-0 opacity-0'
          }`}
        />
      </div>
    </button>
  );
}

export function TabellaSplitModal({
  mode,
  onClose,
}: {
  mode: 'waitlist' | 'enterprise' | null;
  onClose: () => void;
}) {
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [note, setNote] = useState('');
  const [emailError, setEmailError] = useState(false);
  const [companyError, setCompanyError] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!mode) {
      setSubmitted(false);
      setEmailError(false);
      setCompanyError(false);
    }
  }, [mode]);

  const isValidEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const okEmail = isValidEmail(email);
    const okCompany = mode === 'waitlist' || company.trim().length > 0;
    setEmailError(!okEmail);
    setCompanyError(!okCompany);
    if (okEmail && okCompany) {
      setSubmitted(true);
    }
  };

  return (
    <AnimatePresence>
      {mode && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 bg-[#101A16]/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label={mode === 'enterprise' ? 'Enterprise Contact' : 'Get Started with DineMenu'}
        >
          <div className="w-full max-w-[980px] grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 items-stretch">
            {/* Left Split Panel slides in from -100% */}
            <motion.div
              initial={{ x: '-100%', opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '-100%', opacity: 0 }}
              transition={{ duration: 0.45, ease: 'easeInOut' }}
              className="hidden md:block rounded-[1.5rem] overflow-hidden bg-[#101A16] relative min-h-[460px]"
            >
              <img
                src={
                  mode === 'enterprise'
                    ? '/src/assets/images/bahrain_table_qr_bistro_1795865920723.jpg'
                    : '/src/assets/images/bahrain_dish_machboos_1795865919038.jpg'
                }
                alt="Bahrain restaurant digital dining experience"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#101A16]/90 via-[#101A16]/20 to-transparent p-7 flex flex-col justify-end text-white">
                <span className="font-caveat text-2xl text-[#6FE6AF]">
                  Grow Your Restaurant with DineMenu AI
                </span>
                <p className="font-tb text-xl font-medium mt-1 leading-snug">
                  {mode === 'enterprise'
                    ? 'Multi-branch DineMenu IQ, 24/7 AI Marketing Hub & custom POS integrations.'
                    : 'Snap a paper menu and launch interactive QR, tablet & delivery menus in minutes.'}
                </p>
              </div>
            </motion.div>

            {/* Right Split Panel slides in from +100% */}
            <motion.div
              initial={{ x: '100%', opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: '100%', opacity: 0 }}
              transition={{ duration: 0.45, ease: 'easeInOut' }}
              className="rounded-[1.5rem] bg-white p-5 sm:p-10 relative flex flex-col justify-center min-h-0 sm:min-h-[420px] max-h-[90vh] overflow-y-auto shadow-2xl"
            >
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#ECF4F0] hover:bg-[#6FE6AF] text-[#1A2420] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="space-y-5 pr-4"
                >
                  <div className="w-11 h-11 rounded-full bg-[#01A369]/15 text-[#01A369] flex items-center justify-center">
                    <Check className="w-5 h-5" />
                  </div>
                  <h3 className="tb-title-h4 capitalize text-[#1A2420]">
                    {mode === 'enterprise' ? 'Thank you for reaching out!' : "You're on the list!"}
                  </h3>
                  <p className="text-[15px] text-[#1A2420]/70 leading-relaxed">
                    {mode === 'enterprise'
                      ? `Our hospitality team has received your enterprise request for ${company} and will follow up at ${email} within 1 business day.`
                      : `We sent your 14-day DineMenu AI free trial workspace & printable QR menu starter kit to ${email}.`}
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#101A16] hover:bg-[#01A369] text-white text-sm font-medium transition-colors cursor-pointer"
                  >
                    Back Home
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-2 pr-8">
                    <h3 className="tb-title-h4 capitalize text-[#1A2420]">
                      {mode === 'enterprise' ? 'Contact us' : 'Start your 14-day free trial'}
                    </h3>
                    <p className="text-[15px] text-[#1A2420]/70 leading-relaxed">
                      {mode === 'enterprise'
                        ? 'Request a customized quote for multi-branch restaurants, hotels & hospitality groups.'
                        : 'Get full access to AI menu creation, QR & tablet ordering, AI photo studio & DineMenu IQ with zero setup fees.'}
                    </p>
                  </div>

                  {mode === 'enterprise' && (
                    <label className="block space-y-1.5">
                      <span className="block text-sm font-medium text-[#1A2420]">
                        Restaurant / Hospitality Group
                      </span>
                      <input
                        type="text"
                        value={company}
                        onChange={(e) => {
                          setCompany(e.target.value);
                          if (companyError && e.target.value.trim()) setCompanyError(false);
                        }}
                        placeholder="e.g. Saffron Hospitality Group"
                        className={`w-full px-4 py-3 rounded-xl bg-[#ECF4F0] border text-base sm:text-sm text-[#1A2420] focus:outline-none ${
                          companyError ? 'border-[#c05a5a]' : 'border-transparent focus:border-[#01A369]'
                        }`}
                      />
                      {companyError && (
                        <span className="text-xs text-[#c05a5a]">This field is required</span>
                      )}
                    </label>
                  )}

                  <label className="block space-y-1.5">
                    <span className="block text-sm font-medium text-[#1A2420]">E-mail</span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (emailError && isValidEmail(e.target.value)) setEmailError(false);
                      }}
                      placeholder="owner@restaurant.com"
                      className={`w-full px-4 py-3 rounded-xl bg-[#ECF4F0] border text-base sm:text-sm text-[#1A2420] focus:outline-none ${
                        emailError ? 'border-[#c05a5a]' : 'border-transparent focus:border-[#01A369]'
                      }`}
                    />
                    {emailError && (
                      <span className="text-xs text-[#c05a5a]">Please enter a valid email address</span>
                    )}
                  </label>

                  {mode === 'enterprise' && (
                    <label className="block space-y-1.5">
                      <span className="block text-sm font-medium text-[#1A2420]">
                        Do you have a question? (optional)
                      </span>
                      <textarea
                        rows={3}
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        placeholder="Number of branches, POS system (Foodics, Micros, Square), or AI suite needs..."
                        className="w-full px-4 py-3 rounded-xl bg-[#ECF4F0] border border-transparent focus:border-[#01A369] text-base sm:text-sm text-[#1A2420] focus:outline-none resize-none"
                      />
                    </label>
                  )}

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#101A16] hover:bg-[#01A369] text-white text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <span>{mode === 'enterprise' ? 'Send' : 'Start Free 14-Day Trial'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
