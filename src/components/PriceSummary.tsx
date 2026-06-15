import { PCBuild, CompatibilityIssue } from '../types';
import { calculateTotalTDP } from '../utils/compatibility';
import { Sparkles, AlertTriangle, CheckCircle, ShieldAlert } from 'lucide-react';

interface PriceSummaryProps {
  build: PCBuild;
  issues: CompatibilityIssue[];
  onResetBuild: () => void;
}

export default function PriceSummary({ build, issues, onResetBuild }: PriceSummaryProps) {
  const totalCost = Object.values(build).reduce((acc, comp) => {
    return acc + (comp ? comp.price : 0);
  }, 0);

  const totalTDP = calculateTotalTDP(build);
  const psuWattage = build['Power Supply']?.compatibility.wattageOutput || 0;
  const isPsuOverloaded = psuWattage > 0 && totalTDP > psuWattage;

  const errors = issues.filter((i) => i.severity === 'error');
  const warnings = issues.filter((i) => i.severity === 'warning');
  const infos = issues.filter((i) => i.severity === 'info');

  const selectedCount = Object.values(build).filter(Boolean).length;
  const totalCategories = Object.keys(build).length;

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6" id="price-summary-card">
      {/* Title block */}
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-blue-600 font-mono">Build Dashboard</span>
        <h3 className="text-lg font-bold text-slate-800 font-sans">System Configuration</h3>
      </div>

      {/* Main Stats: Price & Wattage */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
        {/* Total Cost Block */}
        <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex flex-col justify-center">
          <span className="text-xs text-slate-500 font-medium">Estimated Build Cost</span>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="text-3xl font-extrabold text-blue-600 font-sans">
              NT$ {Math.round(totalCost * 30).toLocaleString('zh-TW')}
            </span>
            <span className="text-xs text-slate-400 font-mono">TWD</span>
          </div>
          <span className="text-[11px] text-slate-400 mt-1 font-mono">
            {selectedCount} of {totalCategories} parts configured
          </span>
        </div>

        {/* Wattage Estimation Block */}
        <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-xs text-slate-500 font-medium font-sans">Estimated TDP Draw</span>
            <span className="text-xs font-bold text-blue-600 font-mono">{totalTDP} W</span>
          </div>

          <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-500 ${
                isPsuOverloaded
                  ? 'bg-rose-500'
                  : psuWattage > 0 && totalTDP > psuWattage * 0.8
                  ? 'bg-amber-500'
                  : 'bg-blue-600'
              }`}
              style={{
                width: `${psuWattage > 0 ? Math.min((totalTDP / psuWattage) * 100, 100) : Math.min((totalTDP / 800) * 100, 100)}%`,
              }}
            />
          </div>

          <div className="text-[11px] text-slate-450 flex justify-between items-center font-mono">
            <span>Power Budget:</span>
            {psuWattage > 0 ? (
              <span className={isPsuOverloaded ? 'text-rose-600 font-bold' : 'text-slate-600'}>
                {psuWattage}W (Capacity)
              </span>
            ) : (
              <span className="text-slate-400">No PSU Selected</span>
            )}
          </div>
        </div>
      </div>

      {/* Real-time Compatibility Reports */}
      <div className="space-y-3" id="compatibility-panel">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5 font-sans">
          <Sparkles className="w-3.5 h-3.5 text-blue-500" />
          Compatibility Checks
        </h4>

        {issues.length === 0 ? (
          <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <span className="text-xs font-bold text-emerald-800">All Parts Compatible</span>
              <p className="text-[11px] text-emerald-700 mt-0.5">
                No mechanical, electrical, or physical clearance issues detected in your chosen components.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
            {/* Display fatal errors first */}
            {errors.map((issue, idx) => (
              <div
                key={`err-${idx}`}
                className="p-3.5 bg-rose-50 border border-rose-200 rounded-xl flex items-start gap-3 text-xs text-rose-850"
              >
                <ShieldAlert className="w-4 h-4 text-rose-550 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-rose-700 text-[11px] block font-bold mb-0.5 uppercase tracking-wide">
                    Compatibility Mismatch
                  </strong>
                  <p className="text-[11px] leading-relaxed text-rose-900">{issue.message}</p>
                </div>
              </div>
            ))}

            {/* Display warnings next */}
            {warnings.map((issue, idx) => (
              <div
                key={`warn-${idx}`}
                className="p-3.5 bg-amber-50 border border-amber-200 rounded-xl flex items-start gap-3 text-xs text-amber-900"
              >
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="text-amber-700 text-[11px] block font-bold mb-0.5 uppercase tracking-wide">
                    System Watch
                  </strong>
                  <p className="text-[11px] leading-relaxed text-amber-900">{issue.message}</p>
                </div>
              </div>
            ))}

            {/* Display info advice next */}
            {infos.map((issue, idx) => (
              <div
                key={`info-${idx}`}
                className="p-3.5 bg-slate-50 border border-slate-250 rounded-xl flex items-start gap-3 text-xs text-slate-800"
              >
                <div className="w-4 h-4 text-slate-500 shrink-0 mt-0.5 font-bold font-mono">ℹ</div>
                <div>
                  <strong className="text-slate-600 text-[11px] block font-bold mb-0.5 uppercase tracking-wide">
                    System Advisor
                  </strong>
                  <p className="text-[11px] leading-relaxed text-slate-600">{issue.message}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Actions */}
      {selectedCount > 0 && (
        <button
          onClick={onResetBuild}
          className="w-full py-2.5 px-4 bg-slate-900 text-white hover:bg-slate-800 rounded-xl text-xs font-bold transition-all shadow-sm cursor-pointer"
          id="clear-all-parts-btn"
        >
          Reset Configurator Fields
        </button>
      )}
    </div>
  );
}
