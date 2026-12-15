import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { RECYCLING_TIPS, type RecyclingTip } from '../data/ecoData';
import { ResilientImage } from './ResilientImage';

const STORAGE_KEY = 'ecocycle_adopted_tips_v1';

const CATEGORIES: ('All' | RecyclingTip['category'])[] = [
  'All',
  'Home & Kitchen',
  'Campus & Office',
  'Shopping & Packaging',
];

export function RecyclingTipsSection() {
  const [activeCategory, setActiveCategory] = useState<'All' | RecyclingTip['category']>('All');
  const [adoptedIds, setAdoptedIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : ['tip-1', 'tip-8'];
    } catch {
      return ['tip-1', 'tip-8'];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(adoptedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [adoptedIds]);

  const toggleTip = (id: string) => {
    setAdoptedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredTips = RECYCLING_TIPS.filter((tip) =>
    activeCategory === 'All' ? true : tip.category === activeCategory
  );

  return (
    <section id="tips" className="py-16 sm:py-24 bg-[#FAFDFB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-10">
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-[#15803D] mb-2">
              06. Everyday Pollution Reduction
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0B2B1E] tracking-tight mb-4">
              Practical recycling &amp; zero-waste tips
            </h2>
            <p className="text-base text-[#133A29]/80 leading-relaxed mb-6 max-w-2xl">
              High-efficiency sorting facilities still rely on clean consumer habits. Check off the
              habits you commit to practicing at home or on campus to track your personal circular
              checklist.
            </p>

            {/* Category Filter Tabs + Personal Commitment Counter */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div
                className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F1F6F3] rounded-xl border border-[#0B2B1E]/10"
                role="tablist"
                aria-label="Filter recycling tips"
              >
                {CATEGORIES.map((cat) => {
                  const active = activeCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveCategory(cat)}
                      className={`px-3 py-2 min-h-[40px] rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#0B2B1E] text-white'
                          : 'text-[#133A29]/80 hover:text-[#0B2B1E] hover:bg-white/60'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              <div className="text-sm font-mono text-[#0B2B1E] tabular-nums">
                Adopted:{' '}
                <span className="font-semibold text-[#15803D]">{adoptedIds.length}</span> /{' '}
                {RECYCLING_TIPS.length}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-[#0B2B1E]/10 bg-white">
              <ResilientImage
                src="/src/assets/images/tips_circular_lifestyle_1797304273065.jpg"
                alt="Reusable glass jars, bamboo utensils, kraft paper, and steel water bottle"
                fallbackTitle="Zero-Waste Reusable Essentials"
                aspectClassName="aspect-[4/3]"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </div>
        </div>

        {/* Tips Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredTips.map((tip) => {
            const isAdopted = adoptedIds.includes(tip.id);
            return (
              <button
                key={tip.id}
                type="button"
                onClick={() => toggleTip(tip.id)}
                aria-pressed={isAdopted}
                className={`text-left p-6 rounded-2xl border transition-all duration-150 flex flex-col justify-between cursor-pointer ${
                  isAdopted
                    ? 'bg-[#ECFDF5] border-[#15803D]'
                    : 'bg-white border-[#0B2B1E]/10 hover:border-[#15803D]/50'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <span className="text-xs font-medium text-[#15803D]">{tip.category}</span>
                    <span
                      className={`w-6 h-6 rounded-md flex items-center justify-center border transition-colors shrink-0 ${
                        isAdopted
                          ? 'bg-[#15803D] border-[#15803D] text-white'
                          : 'bg-white border-[#0B2B1E]/20 text-transparent'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#0B2B1E] mb-2">{tip.title}</h3>
                  <p className="text-sm text-[#133A29]/80 leading-relaxed mb-4">
                    {tip.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#0B2B1E]/10 flex items-center justify-between text-xs">
                  <span className="text-[#133A29]/70">{tip.impactLabel}</span>
                  <span className="font-semibold text-[#15803D]">
                    {isAdopted ? 'Committed' : 'Commit'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
