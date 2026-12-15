/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { WasteTypesSection } from './components/WasteTypesSection';
import { SegregationSection } from './components/SegregationSection';
import { RecyclingProcessSection } from './components/RecyclingProcessSection';
import { RecyclingCalculatorSection } from './components/RecyclingCalculatorSection';
import { RecyclingTipsSection } from './components/RecyclingTipsSection';
import { RecyclingQuizSection } from './components/RecyclingQuizSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAFDFB] text-[#0B2B1E]">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <WasteTypesSection />
        <SegregationSection />
        <RecyclingProcessSection />
        <RecyclingCalculatorSection />
        <RecyclingTipsSection />
        <RecyclingQuizSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
