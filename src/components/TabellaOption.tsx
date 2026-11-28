import React, { useState } from 'react';
import {
  TabellaHeader,
  TabellaHero,
  TabellaBenefits,
} from './tabella/TabellaHeroAndBenefits';
import { TabellaConstructor } from './tabella/TabellaConstructor';
import { TabellaFeatures } from './tabella/TabellaFeatures';
import {
  TabellaTestimonials,
  TabellaPricing,
  TabellaCtaAndFooter,
} from './tabella/TabellaTestimonialsPricingCta';
import { TabellaSplitModal } from './tabella/TabellaShapes';

export function TabellaOption({
  onSwitchDesign,
}: {
  onSwitchDesign: (opt: 'option1' | 'option2' | 'option3') => void;
}) {
  const [modalMode, setModalMode] = useState<'waitlist' | 'enterprise' | null>(null);

  return (
    <div className="tabella-theme min-h-screen flex flex-col overflow-x-clip bg-white">
      <TabellaHeader
        onOpenModal={(mode) => setModalMode(mode)}
        onSwitchDesign={onSwitchDesign}
      />

      <main className="flex-1">
        <TabellaHero onOpenModal={(mode) => setModalMode(mode)} />
        <TabellaBenefits />
        <TabellaConstructor />
        <TabellaFeatures />
        <TabellaTestimonials />
        <TabellaPricing onOpenModal={(mode) => setModalMode(mode)} />
        <TabellaCtaAndFooter onOpenModal={(mode) => setModalMode(mode)} />
      </main>

      <TabellaSplitModal mode={modalMode} onClose={() => setModalMode(null)} />
    </div>
  );
}
