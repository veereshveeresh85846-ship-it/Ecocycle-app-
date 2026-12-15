import { ArrowRight, Calculator } from 'lucide-react';
import { motion } from 'motion/react';
import { HERO_BENCHMARKS } from '../data/ecoData';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden bg-[#FAFDFB] pt-10 pb-16 sm:pt-14 sm:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Content Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center py-2"
          >
            <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-[#15803D] mb-4">
              <span>Smart Waste Management</span>
              <span aria-hidden="true">·</span>
              <span>Circular Material Recovery</span>
            </div>

            <h1
              className="text-[#0B2B1E] font-bold tracking-tight leading-[1.08] mb-5"
              style={{ fontSize: 'clamp(2.25rem, 4.2vw, 3.65rem)' }}
            >
              EcoCycle – Smart Waste Management &amp; Recycling System
            </h1>

            <p className="text-base sm:text-lg text-[#133A29]/80 leading-relaxed max-w-xl mb-8">
              An engineering-led circular waste framework turning municipal trash into clean
              recovered resources through source segregation, optical sorting, and measurable
              environmental impact tracking.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#about"
                className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] bg-[#15803D] hover:bg-[#0B2B1E] text-white text-sm font-semibold rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                Explore System
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#calculator"
                className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] border border-[#0B2B1E]/20 hover:border-[#15803D] hover:bg-[#ECFDF5]/60 text-[#0B2B1E] text-sm font-semibold rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <Calculator className="w-4 h-4 text-[#15803D]" aria-hidden="true" />
                Impact Calculator
              </a>
            </div>
          </motion.div>

          {/* Right Visual Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative h-full min-h-[280px] sm:min-h-[380px] rounded-2xl overflow-hidden border border-[#0B2B1E]/10 bg-[#ECF3EE]">
              <ResilientImage
                src="/src/assets/images/hero_ecocycle_facility_1797304272331.jpg"
                alt="EcoCycle sustainable timber and glass smart recycling pavilion surrounded by park greenery"
                fallbackTitle="EcoCycle Smart Recovery Hub"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#061A12]/85 via-[#061A12]/40 to-transparent p-5 sm:p-6">
                <p className="text-xs font-medium text-[#DCFCE7] mb-1">
                  Integrated Circular Facility Model
                </p>
                <p className="text-sm sm:text-base font-medium text-white max-w-md">
                  Designed for campus demonstrations, smart municipalities, and zero-landfill communities.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Benchmark Strip Below Hero Split */}
        <div className="mt-12 pt-8 border-t border-[#0B2B1E]/10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
            <h2 className="text-sm font-semibold text-[#0B2B1E]">
              System Performance Benchmarks
            </h2>
            <p className="text-xs text-[#133A29]/65">
              Sample engineering demonstration metrics · Based on modern MRF standards
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {HERO_BENCHMARKS.map((item) => (
              <div
                key={item.label}
                className="p-5 rounded-xl bg-white border border-[#0B2B1E]/10 transition-transform duration-150 hover:-translate-y-0.5"
              >
                <p
                  className="text-2xl sm:text-3xl font-semibold text-[#0B2B1E] tabular-nums tracking-tight"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  {item.value}
                </p>
                <p className="text-sm font-semibold text-[#133A29] mt-1.5">{item.label}</p>
                <p className="text-xs text-[#133A29]/65 mt-0.5">{item.context}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
