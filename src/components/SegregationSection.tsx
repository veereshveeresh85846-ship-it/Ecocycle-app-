import { useState } from 'react';
import { CheckCircle2, XCircle, RotateCcw } from 'lucide-react';
import {
  SEGREGATION_BINS,
  SORTING_PRACTICE_ITEMS,
  type SegregationBin,
} from '../data/ecoData';
import { ResilientImage } from './ResilientImage';

function BinIllustration({ bin }: { bin: SegregationBin }) {
  return (
    <svg
      viewBox="0 0 120 140"
      className="w-24 h-28 mx-auto"
      role="img"
      aria-label={`${bin.binColorName} illustration for ${bin.title}`}
    >
      {/* Shadow */}
      <ellipse cx="60" cy="130" rx="34" ry="5" fill="#0B2B1E" fillOpacity="0.1" />
      {/* Bin Body */}
      <path
        d="M30 42 L90 42 L84 122 C83.6 125.5 80.8 128 77.3 128 L42.7 128 C39.2 128 36.4 125.5 36 122 Z"
        fill={bin.primaryColor}
      />
      {/* Body Subtle Highlight */}
      <path
        d="M35 44 L46 44 L49 124 L41 124 Z"
        fill="#FFFFFF"
        fillOpacity="0.14"
      />
      {/* Bin Lid */}
      <rect x="24" y="28" width="72" height="12" rx="4" fill={bin.primaryColor} />
      <rect x="24" y="36" width="72" height="4" fill="#000000" fillOpacity="0.15" />
      {/* Handle */}
      <path
        d="M48 28 V23 C48 20.8 49.8 19 52 19 H68 C70.2 19 72 20.8 72 23 V28"
        fill="none"
        stroke={bin.primaryColor}
        strokeWidth="4"
        strokeLinecap="round"
      />
      {/* Center Emblem */}
      <circle cx="60" cy="82" r="16" fill="#FFFFFF" fillOpacity="0.18" />
      {bin.id === 'wet' && (
        <path
          d="M54 88 C54 78 62 72 68 72 C68 80 62 88 54 88 Z"
          fill="#FFFFFF"
        />
      )}
      {bin.id === 'dry' && (
        <path
          d="M60 72 L67 84 H53 Z M55 88 H65"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      )}
      {bin.id === 'hazardous' && (
        <path
          d="M60 71 L69 87 H51 Z M60 77 V82 M60 85 V85.5"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      )}
      {bin.id === 'sanitary' && (
        <path
          d="M54 76 L66 88 M66 76 L54 88"
          stroke="#FFFFFF"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}

export function SegregationSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [chosenBin, setChosenBin] = useState<SegregationBin['id'] | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [attempts, setAttempts] = useState(0);

  const currentItem = SORTING_PRACTICE_ITEMS[currentIndex];
  const isCorrect = chosenBin === currentItem.correctBin;

  const handleSelectBin = (binId: SegregationBin['id']) => {
    if (chosenBin !== null) return;
    setChosenBin(binId);
    setAttempts((prev) => prev + 1);
    if (binId === currentItem.correctBin) {
      setCorrectCount((prev) => prev + 1);
    }
  };

  const handleNextItem = () => {
    setChosenBin(null);
    setCurrentIndex((prev) => (prev + 1) % SORTING_PRACTICE_ITEMS.length);
  };

  const handleResetPractice = () => {
    setCurrentIndex(0);
    setChosenBin(null);
    setCorrectCount(0);
    setAttempts(0);
  };

  return (
    <section id="segregation" className="py-16 sm:py-24 bg-[#F1F6F3] border-y border-[#0B2B1E]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Visual Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-12">
          <div className="lg:col-span-6">
            <p className="text-sm font-semibold text-[#15803D] mb-2">
              03. Source Waste Segregation
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0B2B1E] tracking-tight mb-4">
              Wet waste vs. dry waste separation
            </h2>
            <p className="text-base text-[#133A29]/85 leading-relaxed mb-4">
              Effective recycling begins at the bin. Mixing high-moisture organic food scraps
              (<strong className="font-semibold text-[#0B2B1E]">wet waste</strong>) with paper,
              plastics, and metals (<strong className="font-semibold text-[#0B2B1E]">dry waste</strong>)
              destroys fiber quality and turns recoverable resources into contaminated landfill mass.
            </p>
            <p className="text-sm sm:text-base text-[#133A29]/80 leading-relaxed">
              Color-coded bins give every household, campus corridor, and laboratory a clear
              visual contract: organic nutrients stay green, clean recyclables stay blue, hazardous
              electronics go to amber drop-offs, and sanitary rejects stay isolated in charcoal.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-[#0B2B1E]/10 bg-white">
              <ResilientImage
                src="/src/assets/images/segregation_bins_visual_1797304272756.jpg"
                alt="Color-coded emerald green, cobalt blue, and charcoal slate waste segregation bins"
                fallbackTitle="Color-Coded Waste Segregation Station"
                aspectClassName="aspect-[4/3]"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </div>
        </div>

        {/* 4 Colorful Bin Cards with Custom SVG Illustrations */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {SEGREGATION_BINS.map((bin) => (
            <div
              key={bin.id}
              className="bg-white rounded-2xl border border-[#0B2B1E]/10 p-6 flex flex-col justify-between transition-transform duration-150 hover:-translate-y-0.5"
            >
              <div>
                <div
                  className="rounded-xl py-4 mb-5"
                  style={{ backgroundColor: bin.secondaryColor }}
                >
                  <BinIllustration bin={bin} />
                </div>

                <div className="flex items-center justify-between gap-2 text-xs font-medium mb-1">
                  <span style={{ color: bin.primaryColor }}>{bin.binColorName}</span>
                  <span className="text-[#133A29]/60">{bin.acceptedText}</span>
                </div>

                <h3 className="text-xl font-bold text-[#0B2B1E] mb-2">{bin.title}</h3>
                <p className="text-sm text-[#133A29]/80 leading-relaxed mb-4">
                  {bin.description}
                </p>

                <ul className="space-y-1.5 text-xs text-[#133A29]/85 mb-5">
                  {bin.examples.map((ex) => (
                    <li key={ex} className="flex items-center gap-2">
                      <span
                        className="w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: bin.primaryColor }}
                        aria-hidden="true"
                      />
                      <span>{ex}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-xs text-[#133A29]/75 pt-3 border-t border-[#0B2B1E]/10">
                <strong className="font-semibold text-[#0B2B1E]">Rule: </strong>
                {bin.ruleTip}
              </p>
            </div>
          ))}
        </div>

        {/* Interactive Sorting Practice Simulator */}
        <div className="bg-white rounded-2xl border border-[#0B2B1E]/10 p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#0B2B1E]/10">
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-[#0B2B1E]">
                Interactive Segregation Practice
              </h3>
              <p className="text-sm text-[#133A29]/75 mt-0.5">
                Test your sorting accuracy by assigning each sample item to the correct colored bin.
              </p>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-sm font-mono text-[#0B2B1E] tabular-nums">
                Score: <span className="font-semibold text-[#15803D]">{correctCount}</span> / {attempts}
              </div>
              <button
                type="button"
                onClick={handleResetPractice}
                className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-lg border border-[#0B2B1E]/15 text-xs font-medium text-[#133A29] hover:bg-[#F1F6F3] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Reset
              </button>
            </div>
          </div>

          <div className="pt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-mono text-[#133A29]/65 mb-1.5">
                Sample Item {currentIndex + 1} of {SORTING_PRACTICE_ITEMS.length}
              </p>
              <p className="text-2xl font-bold text-[#0B2B1E] mb-3">{currentItem.name}</p>
              <p className="text-sm text-[#133A29]/75">
                Choose the correct bin stream on the right to see engineering rationale.
              </p>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
                {SEGREGATION_BINS.map((bin) => {
                  const isPicked = chosenBin === bin.id;
                  const isRightBin = currentItem.correctBin === bin.id;
                  let borderClass = 'border-[#0B2B1E]/15 hover:border-[#0B2B1E]/40 bg-[#FAFDFB]';
                  if (chosenBin !== null) {
                    if (isRightBin) {
                      borderClass = 'border-[#15803D] bg-[#ECFDF5] ring-1 ring-[#15803D]';
                    } else if (isPicked) {
                      borderClass = 'border-[#DC2626] bg-[#FEF2F2] ring-1 ring-[#DC2626]';
                    } else {
                      borderClass = 'border-[#0B2B1E]/10 bg-[#FAFDFB] opacity-60';
                    }
                  }

                  return (
                    <button
                      key={bin.id}
                      type="button"
                      disabled={chosenBin !== null}
                      onClick={() => handleSelectBin(bin.id)}
                      className={`p-3.5 min-h-[44px] rounded-xl border text-left transition-all duration-150 cursor-pointer disabled:cursor-default ${borderClass}`}
                    >
                      <span
                        className="inline-block w-3 h-3 rounded-sm mb-2"
                        style={{ backgroundColor: bin.primaryColor }}
                        aria-hidden="true"
                      />
                      <span className="block text-sm font-semibold text-[#0B2B1E]">
                        {bin.title}
                      </span>
                      <span className="block text-xs text-[#133A29]/65 mt-0.5">
                        {bin.binColorName}
                      </span>
                    </button>
                  );
                })}
              </div>

              {chosenBin !== null && (
                <div
                  className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                    isCorrect
                      ? 'bg-[#ECFDF5] border-[#15803D]/30 text-[#0B2B1E]'
                      : 'bg-[#FEF2F2] border-[#DC2626]/30 text-[#0B2B1E]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {isCorrect ? (
                      <CheckCircle2 className="w-5 h-5 text-[#15803D] shrink-0 mt-0.5" aria-hidden="true" />
                    ) : (
                      <XCircle className="w-5 h-5 text-[#DC2626] shrink-0 mt-0.5" aria-hidden="true" />
                    )}
                    <div>
                      <p className="text-sm font-semibold">
                        {isCorrect ? 'Correct Segregation' : 'Incorrect Stream Selected'}
                      </p>
                      <p className="text-xs sm:text-sm text-[#133A29]/85 mt-0.5">
                        {currentItem.explanation}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleNextItem}
                    className="px-4 py-2 min-h-[40px] rounded-lg bg-[#0B2B1E] hover:bg-[#15803D] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Next Item
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
