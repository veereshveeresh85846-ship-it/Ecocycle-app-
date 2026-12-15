import { useMemo, useState } from 'react';
import { RotateCcw, Copy, Check, Minus, Plus } from 'lucide-react';
import { MATERIAL_FACTORS, type MaterialFactor } from '../data/ecoData';

type MaterialQuantities = Record<MaterialFactor['id'], number>;

const DEFAULT_QUANTITIES: MaterialQuantities = {
  plastic: 4.5,
  paper: 12.0,
  glass: 6.0,
  metal: 2.5,
};

const PRESETS: { label: string; values: MaterialQuantities }[] = [
  {
    label: 'Household Weekly',
    values: { plastic: 4.5, paper: 12.0, glass: 6.0, metal: 2.5 },
  },
  {
    label: 'Campus Hostel Block',
    values: { plastic: 38.0, paper: 85.0, glass: 24.0, metal: 19.0 },
  },
  {
    label: 'College Event Day',
    values: { plastic: 22.0, paper: 45.0, glass: 10.0, metal: 14.5 },
  },
];

export function RecyclingCalculatorSection() {
  const [quantities, setQuantities] = useState<MaterialQuantities>(DEFAULT_QUANTITIES);
  const [copied, setCopied] = useState(false);

  const updateValue = (id: MaterialFactor['id'], raw: number) => {
    const safe = Number.isFinite(raw) ? Math.max(0, Math.min(2000, Math.round(raw * 10) / 10)) : 0;
    setQuantities((prev) => ({ ...prev, [id]: safe }));
  };

  const results = useMemo(() => {
    let totalKg = 0;
    let totalCo2 = 0;
    let totalEnergy = 0;
    let totalWater = 0;
    let totalLandfill = 0;

    for (const factor of MATERIAL_FACTORS) {
      const qty = quantities[factor.id] || 0;
      totalKg += qty;
      totalCo2 += qty * factor.co2PerKg;
      totalEnergy += qty * factor.energyKwhPerKg;
      totalWater += qty * factor.waterLitersPerKg;
      totalLandfill += qty * factor.landfillLitersPerKg;
    }

    return {
      totalKg,
      totalCo2,
      totalEnergy,
      totalWater,
      totalLandfill,
      treeMonths: totalCo2 / 1.8, // ~21.6 kg CO2/year per mature tree ≈ 1.8 kg/month
    };
  }, [quantities]);

  const handleReset = () => {
    setQuantities({ plastic: 0, paper: 0, glass: 0, metal: 0 });
  };

  const handleCopySummary = async () => {
    const summaryText = [
      'EcoCycle Recycling Impact Summary',
      `Plastic: ${quantities.plastic.toFixed(1)} kg`,
      `Paper & Cardboard: ${quantities.paper.toFixed(1)} kg`,
      `Glass: ${quantities.glass.toFixed(1)} kg`,
      `Metal: ${quantities.metal.toFixed(1)} kg`,
      `Total Recycled Waste: ${results.totalKg.toFixed(1)} kg`,
      `Estimated CO2e Saved: ${results.totalCo2.toFixed(1)} kg`,
      `Estimated Energy Saved: ${results.totalEnergy.toFixed(1)} kWh`,
      `Water Conserved: ${results.totalWater.toFixed(0)} L`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="calculator" className="py-16 sm:py-24 bg-[#F1F6F3] border-y border-[#0B2B1E]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#15803D] mb-2">
              05. Quantitative Impact Model
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0B2B1E] tracking-tight mb-3">
              Recycling impact calculator
            </h2>
            <p className="text-base text-[#133A29]/80 leading-relaxed">
              Enter your plastic, paper, glass, and metal waste quantities in kilograms to compute
              total recycled mass, carbon offset, and energy conservation.
            </p>
          </div>

          {/* Preset Buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-[#133A29]/70 mr-1">Sample Presets:</span>
            {PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => setQuantities(preset.values)}
                className="px-3 py-2 min-h-[40px] rounded-lg bg-white border border-[#0B2B1E]/15 hover:border-[#15803D] text-xs font-medium text-[#0B2B1E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Input Panel */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-[#0B2B1E]/10 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 pb-4 mb-6 border-b border-[#0B2B1E]/10">
                <h3 className="text-lg font-bold text-[#0B2B1E]">Material Quantities (kg)</h3>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[40px] rounded-lg text-xs font-medium text-[#133A29] hover:bg-[#F1F6F3] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  Clear All
                </button>
              </div>

              <div className="space-y-6">
                {MATERIAL_FACTORS.map((factor) => {
                  const val = quantities[factor.id];
                  return (
                    <div key={factor.id} className="space-y-2.5">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <label
                            htmlFor={`calc-${factor.id}`}
                            className="text-sm font-semibold text-[#0B2B1E] flex items-center gap-2"
                          >
                            <span
                              className="inline-block w-2.5 h-2.5 rounded-sm shrink-0"
                              style={{ backgroundColor: factor.color }}
                              aria-hidden="true"
                            />
                            {factor.label}
                          </label>
                          <p className="text-xs text-[#133A29]/65 pl-4.5">
                            {factor.unitHint} · {factor.co2PerKg} kg CO₂e/kg saved
                          </p>
                        </div>

                        <div className="flex items-center gap-2 self-end sm:self-auto">
                          <button
                            type="button"
                            onClick={() => updateValue(factor.id, val - 1)}
                            aria-label={`Decrease ${factor.label}`}
                            className="w-10 h-10 rounded-lg border border-[#0B2B1E]/15 hover:bg-[#F1F6F3] flex items-center justify-center text-[#0B2B1E] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>

                          <div className="relative w-24">
                            <input
                              id={`calc-${factor.id}`}
                              type="number"
                              min={0}
                              max={2000}
                              step={0.5}
                              value={val}
                              onChange={(e) => updateValue(factor.id, parseFloat(e.target.value))}
                              className="w-full h-10 pl-3 pr-8 rounded-lg border border-[#0B2B1E]/20 text-right font-mono text-sm font-semibold text-[#0B2B1E] tabular-nums focus:border-[#15803D] focus:outline-none"
                            />
                            <span className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-[#133A29]/60 pointer-events-none">
                              kg
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => updateValue(factor.id, val + 1)}
                            aria-label={`Increase ${factor.label}`}
                            className="w-10 h-10 rounded-lg border border-[#0B2B1E]/15 hover:bg-[#F1F6F3] flex items-center justify-center text-[#0B2B1E] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <input
                        type="range"
                        aria-label={`${factor.label} slider`}
                        min={0}
                        max={100}
                        step={0.5}
                        value={Math.min(100, val)}
                        onChange={(e) => updateValue(factor.id, parseFloat(e.target.value))}
                        className="w-full accent-[#15803D] cursor-pointer h-2 bg-[#E2ECE5] rounded-lg"
                      />
                    </div>
                  );
                })}
              </div>
            </div>

            <p className="mt-6 pt-4 border-t border-[#0B2B1E]/10 text-xs text-[#133A29]/65">
              Note: Calculations use sample EPA WARM-inspired engineering conversion factors for
              educational demonstration.
            </p>
          </div>

          {/* Right Live Output Panel */}
          <div className="lg:col-span-5 bg-[#0B2B1E] text-white rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 mb-6">
                <span className="text-xs font-medium text-[#DCFCE7]/80">
                  Calculated Total Recovery
                </span>
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[36px] rounded-lg bg-[#133A29] hover:bg-[#165138] text-xs font-medium text-[#DCFCE7] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#4ADE80]" aria-hidden="true" />
                      Copied Summary
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      Copy Summary
                    </>
                  )}
                </button>
              </div>

              <div className="mb-6">
                <p
                  className="text-4xl sm:text-5xl font-bold text-white tabular-nums tracking-tight"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  {results.totalKg.toFixed(1)} <span className="text-2xl font-medium text-[#4ADE80]">kg</span>
                </p>
                <p className="text-sm text-white/75 mt-1">
                  Total recycled waste diverted from landfill
                </p>
              </div>

              {/* Stacked Composition Bar */}
              <div className="mb-8">
                <div className="flex items-center justify-between text-xs text-white/75 mb-2">
                  <span>Stream Weight Composition</span>
                  <span className="font-mono tabular-nums">100%</span>
                </div>
                <div className="h-3 w-full rounded-full bg-[#133A29] overflow-hidden flex">
                  {results.totalKg > 0 ? (
                    MATERIAL_FACTORS.map((factor) => {
                      const pct = ((quantities[factor.id] || 0) / results.totalKg) * 100;
                      if (pct <= 0) return null;
                      return (
                        <div
                          key={factor.id}
                          style={{ width: `${pct}%`, backgroundColor: factor.color }}
                          title={`${factor.label}: ${pct.toFixed(1)}%`}
                          className="h-full transition-all duration-200"
                        />
                      );
                    })
                  ) : (
                    <div className="w-full h-full bg-white/10" />
                  )}
                </div>
                <div className="grid grid-cols-2 gap-x-4 gap-y-1.5 mt-3 text-xs text-white/80">
                  {MATERIAL_FACTORS.map((factor) => {
                    const pct =
                      results.totalKg > 0
                        ? (((quantities[factor.id] || 0) / results.totalKg) * 100).toFixed(0)
                        : '0';
                    return (
                      <div key={factor.id} className="flex items-center justify-between gap-2">
                        <span className="flex items-center gap-1.5 truncate">
                          <span
                            className="w-2 h-2 rounded-xs shrink-0"
                            style={{ backgroundColor: factor.color }}
                            aria-hidden="true"
                          />
                          <span className="truncate">{factor.label.split(' ')[0]}</span>
                        </span>
                        <span className="font-mono tabular-nums text-white/95">{pct}%</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Secondary Calculated Metrics */}
            <div className="grid grid-cols-2 gap-4 pt-6 border-t border-white/15">
              <div className="p-4 rounded-xl bg-[#133A29]">
                <p className="text-xs text-[#DCFCE7]/75 mb-1">CO₂e Offset</p>
                <p className="text-xl sm:text-2xl font-semibold font-mono tabular-nums text-white">
                  {results.totalCo2.toFixed(1)} <span className="text-xs font-normal">kg</span>
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[#133A29]">
                <p className="text-xs text-[#DCFCE7]/75 mb-1">Energy Saved</p>
                <p className="text-xl sm:text-2xl font-semibold font-mono tabular-nums text-white">
                  {results.totalEnergy.toFixed(1)} <span className="text-xs font-normal">kWh</span>
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[#133A29]">
                <p className="text-xs text-[#DCFCE7]/75 mb-1">Water Conserved</p>
                <p className="text-xl sm:text-2xl font-semibold font-mono tabular-nums text-white">
                  {results.totalWater.toFixed(0)} <span className="text-xs font-normal">L</span>
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[#133A29]">
                <p className="text-xs text-[#DCFCE7]/75 mb-1">Tree Absorption Eq.</p>
                <p className="text-xl sm:text-2xl font-semibold font-mono tabular-nums text-white">
                  {results.treeMonths.toFixed(1)} <span className="text-xs font-normal">mo</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
