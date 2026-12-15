import { useEffect, useState } from 'react';
import {
  Truck,
  ScanSearch,
  Droplets,
  Flame,
  PackageCheck,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
} from 'lucide-react';
import { PROCESS_STAGES } from '../data/ecoData';
import { ResilientImage } from './ResilientImage';

function getStageIcon(id: string) {
  switch (id) {
    case 'collection':
      return Truck;
    case 'sorting':
      return ScanSearch;
    case 'cleaning':
      return Droplets;
    case 'reprocessing':
      return Flame;
    default:
      return PackageCheck;
  }
}

export function RecyclingProcessSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PROCESS_STAGES.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const currentStage = PROCESS_STAGES[activeIndex];
  const ActiveIcon = getStageIcon(currentStage.id);

  return (
    <section id="process" className="py-16 sm:py-24 bg-[#FAFDFB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#15803D] mb-2">
              04. Material Recovery Engineering
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0B2B1E] tracking-tight mb-3">
              Step-by-step recycling process
            </h2>
            <p className="text-base text-[#133A29]/80 leading-relaxed">
              Follow how segregated dry waste travels from smart IoT collection bins through
              optical sensors, granulation baths, and thermal remanufacturing.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start md:self-auto">
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-lg border border-[#0B2B1E]/20 bg-white hover:bg-[#ECFDF5] text-xs sm:text-sm font-semibold text-[#0B2B1E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-4 h-4 text-[#15803D]" aria-hidden="true" />
                  Pause Cycle
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 text-[#15803D]" aria-hidden="true" />
                  Auto-Step
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() =>
                setActiveIndex((prev) => (prev - 1 + PROCESS_STAGES.length) % PROCESS_STAGES.length)
              }
              aria-label="Previous process stage"
              className="w-10 h-10 rounded-lg border border-[#0B2B1E]/20 bg-white hover:bg-[#ECFDF5] flex items-center justify-center text-[#0B2B1E] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setActiveIndex((prev) => (prev + 1) % PROCESS_STAGES.length)}
              aria-label="Next process stage"
              className="w-10 h-10 rounded-lg border border-[#0B2B1E]/20 bg-white hover:bg-[#ECFDF5] flex items-center justify-center text-[#0B2B1E] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 5-Step Interactive Pipeline Selector */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-8">
          {PROCESS_STAGES.map((stage, index) => {
            const Icon = getStageIcon(stage.id);
            const active = index === activeIndex;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setActiveIndex(index);
                }}
                className={`text-left p-4 rounded-xl border transition-all duration-150 cursor-pointer ${
                  active
                    ? 'bg-[#0B2B1E] text-white border-[#0B2B1E]'
                    : 'bg-white text-[#0B2B1E] border-[#0B2B1E]/10 hover:border-[#15803D]/50 hover:bg-[#F1F6F3]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className={`text-xs font-mono font-semibold ${
                      active ? 'text-[#4ADE80]' : 'text-[#15803D]'
                    }`}
                  >
                    Step {stage.stepNumber}
                  </span>
                  <Icon
                    className={`w-4 h-4 ${active ? 'text-[#DCFCE7]' : 'text-[#133A29]/70'}`}
                    aria-hidden="true"
                  />
                </div>
                <h3 className="text-sm font-bold leading-snug mb-1">{stage.title}</h3>
                <p
                  className={`text-xs leading-relaxed ${
                    active ? 'text-white/75' : 'text-[#133A29]/70'
                  }`}
                >
                  {stage.shortDesc}
                </p>
              </button>
            );
          })}
        </div>

        {/* Stage Engineering Detail + Facility Photo */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch bg-[#F1F6F3] rounded-2xl border border-[#0B2B1E]/10 p-6 sm:p-8">
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-11 h-11 rounded-xl bg-[#15803D] text-white flex items-center justify-center shrink-0">
                  <ActiveIcon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-mono font-medium text-[#15803D]">
                    Stage {currentStage.stepNumber} of 05
                  </p>
                  <h3 className="text-2xl font-bold text-[#0B2B1E]">{currentStage.title}</h3>
                </div>
              </div>

              <p className="text-base text-[#133A29]/85 leading-relaxed mb-6">
                {currentStage.engineeringDetail}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 border-t border-[#0B2B1E]/10">
              <div>
                <p className="text-xs font-medium text-[#133A29]/65 mb-1">Core Equipment</p>
                <p className="text-sm font-semibold text-[#0B2B1E]">{currentStage.keyEquipment}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-[#133A29]/65 mb-1">Performance Benchmark</p>
                <p className="text-sm font-mono font-semibold text-[#15803D]">
                  {currentStage.outputMetric}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[240px] rounded-xl overflow-hidden border border-[#0B2B1E]/10 bg-white">
              <ResilientImage
                src="/src/assets/images/recycling_process_facility_1797304273541.jpg"
                alt="Automated Material Recovery Facility optical sorting lines and conveyor belts"
                fallbackTitle="Material Recovery Facility (MRF)"
                aspectClassName="aspect-video"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
