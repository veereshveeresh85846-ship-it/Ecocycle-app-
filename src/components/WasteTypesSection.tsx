import { useState } from 'react';
import {
  Leaf,
  Recycle,
  AlertTriangle,
  Cpu,
  Ban,
  ArrowUpRight,
} from 'lucide-react';
import { WASTE_TYPES, type WasteTypeItem } from '../data/ecoData';

function getWasteIcon(id: string) {
  switch (id) {
    case 'biodegradable':
      return Leaf;
    case 'recyclable':
      return Recycle;
    case 'hazardous':
      return AlertTriangle;
    case 'electronic':
      return Cpu;
    default:
      return Ban;
  }
}

export function WasteTypesSection() {
  const [filter, setFilter] = useState<'all' | 'circular' | 'special'>('all');
  const [selectedId, setSelectedId] = useState<string>(WASTE_TYPES[0].id);

  const visibleTypes = WASTE_TYPES.filter((item) =>
    filter === 'all' ? true : item.category === filter
  );

  const activeItem: WasteTypeItem =
    visibleTypes.find((t) => t.id === selectedId) ?? visibleTypes[0];

  return (
    <section id="waste-types" className="py-16 sm:py-24 bg-[#FAFDFB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#15803D] mb-2">
              02. Classification &amp; Material Streams
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0B2B1E] tracking-tight mb-3">
              Five primary types of waste
            </h2>
            <p className="text-base text-[#133A29]/80 leading-relaxed">
              Accurate identification at source determines whether discarded material becomes clean
              industrial feedstock or permanent landfill pollution. Select any category to inspect its
              handling protocol.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            className="inline-flex items-center gap-1 p-1 bg-[#F1F6F3] rounded-xl border border-[#0B2B1E]/10 self-start md:self-auto"
            role="tablist"
            aria-label="Filter waste categories"
          >
            {[
              { id: 'all', label: 'All Types (5)' },
              { id: 'circular', label: 'Circular Streams' },
              { id: 'special', label: 'Special Handling' },
            ].map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    const nextFilter = tab.id as 'all' | 'circular' | 'special';
                    setFilter(nextFilter);
                    const nextList = WASTE_TYPES.filter((w) =>
                      nextFilter === 'all' ? true : w.category === nextFilter
                    );
                    if (nextList.length > 0 && !nextList.some((w) => w.id === selectedId)) {
                      setSelectedId(nextList[0].id);
                    }
                  }}
                  className={`px-3.5 py-2 min-h-[40px] text-xs sm:text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#0B2B1E] text-white'
                      : 'text-[#133A29]/80 hover:text-[#0B2B1E] hover:bg-white/60'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
          {visibleTypes.map((item) => {
            const Icon = getWasteIcon(item.id);
            const isSelected = activeItem.id === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`group text-left p-6 rounded-2xl border transition-all duration-150 cursor-pointer flex flex-col justify-between ${
                  isSelected
                    ? 'bg-white border-[#15803D] ring-1 ring-[#15803D]'
                    : 'bg-white border-[#0B2B1E]/10 hover:border-[#15803D]/50 hover:-translate-y-0.5'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                      style={{ backgroundColor: item.surfaceTint, color: item.accentHex }}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <ArrowUpRight
                      className={`w-4 h-4 transition-transform duration-150 ${
                        isSelected
                          ? 'text-[#15803D] translate-x-0.5 -translate-y-0.5'
                          : 'text-[#133A29]/40 group-hover:text-[#15803D]'
                      }`}
                      aria-hidden="true"
                    />
                  </div>

                  <p className="text-xs font-medium text-[#133A29]/65 mb-1">
                    {item.streamLabel}
                  </p>
                  <h3 className="text-xl font-bold text-[#0B2B1E] mb-2">{item.name}</h3>
                  <p className="text-sm text-[#133A29]/80 leading-relaxed mb-4">
                    {item.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#0B2B1E]/10 flex items-center justify-between text-xs">
                  <span className="text-[#133A29]/70">Breakdown:</span>
                  <span className="font-mono font-medium text-[#0B2B1E]">{item.decomposition}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Category Detailed Engineering Protocol */}
        <div className="rounded-2xl bg-[#0B2B1E] text-white p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-2 text-xs text-[#DCFCE7]/80 mb-2">
                <span>Selected Stream Protocol</span>
                <span aria-hidden="true">·</span>
                <span>{activeItem.recoveryPotential}</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                {activeItem.name}
              </h3>
              <p className="text-sm font-medium text-[#DCFCE7] mb-2">Common Examples</p>
              <ul className="space-y-2 text-sm text-white/85">
                {activeItem.examples.map((ex) => (
                  <li key={ex} className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#4ADE80] shrink-0" aria-hidden="true" />
                    <span>{ex}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 lg:pt-0">
              <div className="p-5 rounded-xl bg-[#133A29] border border-white/10">
                <h4 className="text-sm font-semibold text-[#DCFCE7] mb-2">
                  Proper Handling Protocol
                </h4>
                <p className="text-sm text-white/85 leading-relaxed">
                  {activeItem.disposalProtocol}
                </p>
              </div>
              <div className="p-5 rounded-xl bg-[#133A29] border border-white/10">
                <h4 className="text-sm font-semibold text-[#DCFCE7] mb-2">
                  Environmental Impact
                </h4>
                <p className="text-sm text-white/85 leading-relaxed">
                  {activeItem.environmentalImpact}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
