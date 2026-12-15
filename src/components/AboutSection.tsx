import { useState } from 'react';
import { FIVE_RS_PRINCIPLES } from '../data/ecoData';
import { ResilientImage } from './ResilientImage';

export function AboutSection() {
  const [activePrinciple, setActivePrinciple] = useState(FIVE_RS_PRINCIPLES[0].id);
  const selected = FIVE_RS_PRINCIPLES.find((p) => p.id === activePrinciple) ?? FIVE_RS_PRINCIPLES[0];

  return (
    <section id="about" className="py-16 sm:py-24 bg-[#F1F6F3] border-y border-[#0B2B1E]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Editorial Image */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden border border-[#0B2B1E]/10 bg-white">
              <ResilientImage
                src="/src/assets/images/about_waste_lifecycle_1797304273423.jpg"
                alt="Botanical urban composting garden and circular economy education pavilion"
                fallbackTitle="Circular Economy & Composting Center"
                aspectClassName="aspect-[4/3]"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
            <div className="mt-4 flex items-center justify-between text-xs text-[#133A29]/70 px-1">
              <span>Circular Material Lifecycle</span>
              <span aria-hidden="true">·</span>
              <span>Source Segregation to Regeneration</span>
            </div>
          </div>

          {/* Right Explanation + Interactive 5Rs Hierarchy */}
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-[#15803D] mb-2">
              01. About Waste Management
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0B2B1E] tracking-tight mb-4">
              Why structured waste management defines urban sustainability
            </h2>
            <p className="text-base text-[#133A29]/85 leading-relaxed mb-4">
              Modern cities generate millions of tons of mixed solid waste annually. Without systematic
              collection, segregation, and recovery, valuable metals, polymers, and organic nutrients
              are lost to overflowing landfills—leaching heavy metals into groundwater and emitting
              potent greenhouse gases.
            </p>
            <p className="text-base text-[#133A29]/85 leading-relaxed mb-8">
              EcoCycle replaces the linear <strong className="font-semibold text-[#0B2B1E]">Take → Make → Dispose</strong> model
              with an engineered circular framework built on the <strong className="font-semibold text-[#0B2B1E]">5Rs Hierarchy</strong>.
            </p>

            {/* Interactive 5Rs Selector */}
            <div className="bg-white rounded-2xl border border-[#0B2B1E]/10 p-5 sm:p-6">
              <div className="flex items-center justify-between gap-4 mb-4">
                <h3 className="text-sm font-semibold text-[#0B2B1E]">
                  Interactive 5Rs Priority Hierarchy
                </h3>
                <span className="text-xs text-[#133A29]/65">Select a stage to inspect</span>
              </div>

              <div className="flex flex-wrap gap-2 mb-5" role="tablist" aria-label="5Rs Waste Hierarchy">
                {FIVE_RS_PRINCIPLES.map((item) => {
                  const isActive = item.id === activePrinciple;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActivePrinciple(item.id)}
                      className={`px-3.5 py-2 min-h-[40px] rounded-lg text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-[#0B2B1E] text-white'
                          : 'bg-[#F1F6F3] text-[#133A29] hover:bg-[#DCFCE7] hover:text-[#0B2B1E]'
                      }`}
                    >
                      <span className="font-mono text-xs mr-1.5 opacity-75">{item.order}</span>
                      {item.name}
                    </button>
                  );
                })}
              </div>

              <div className="pt-4 border-t border-[#0B2B1E]/10">
                <div className="flex items-baseline gap-2.5 mb-2">
                  <span className="text-xs font-mono font-medium text-[#15803D]">
                    Priority {selected.order}
                  </span>
                  <h4 className="text-lg font-bold text-[#0B2B1E]">{selected.name}</h4>
                </div>
                <p className="text-sm sm:text-base text-[#133A29]/85 leading-relaxed mb-3">
                  {selected.summary}
                </p>
                <p className="text-sm text-[#0B2B1E] bg-[#ECFDF5] rounded-lg px-4 py-3 border border-[#15803D]/15">
                  <span className="font-semibold text-[#15803D]">Practical Example: </span>
                  {selected.actionExample}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
