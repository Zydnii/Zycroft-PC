import { PCComponent, CategoryType } from '../types';
import { 
  Cpu, 
  Wind, 
  LayoutGrid, 
  Layers, 
  HardDrive, 
  Tv2, 
  Box, 
  Zap, 
  Plus, 
  Trash2, 
  RefreshCw 
} from 'lucide-react';

interface ComponentRowProps {
  category: CategoryType;
  selectedComponent: PCComponent | null;
  onChoose: (category: CategoryType) => void;
  onRemove: (category: CategoryType) => void;
  hasConflict: boolean;
}

// Map categories to appropriate icons
const getCategoryIcon = (category: CategoryType) => {
  switch (category) {
    case 'CPU':
      return <Cpu className="w-5 h-5" />;
    case 'CPU Cooler':
      return <Wind className="w-5 h-5" />;
    case 'Motherboard':
      return <LayoutGrid className="w-5 h-5" />;
    case 'Memory':
      return <Layers className="w-5 h-5" />;
    case 'Storage':
      return <HardDrive className="w-5 h-5" />;
    case 'Video Card':
      return <Tv2 className="w-5 h-5" />;
    case 'Case':
      return <Box className="w-5 h-5" />;
    case 'Power Supply':
      return <Zap className="w-5 h-5" />;
    default:
      return <Cpu className="w-5 h-5" />;
  }
};

export default function ComponentRow({
  category,
  selectedComponent,
  onChoose,
  onRemove,
  hasConflict,
}: ComponentRowProps) {
  return (
    <div
      className={`p-4 sm:p-5 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
        selectedComponent
          ? hasConflict
            ? 'border-rose-300 bg-rose-50/40 hover:bg-rose-50'
            : 'border-slate-200 bg-white hover:border-slate-300 shadow-sm'
          : 'border-dashed border-slate-300 bg-slate-50 hover:border-slate-400 hover:bg-slate-100/50'
      }`}
      id={`row-${category.replace(/\s+/g, '-').toLowerCase()}`}
    >
      {/* Category Identity Info */}
      <div className="flex items-center gap-3.5 min-w-[160px]">
        <div
          className={`p-2.5 rounded-xl ${
            selectedComponent
              ? hasConflict
                ? 'bg-rose-100 text-rose-600'
                : 'bg-blue-50 text-blue-600'
              : 'bg-slate-100 text-slate-400'
          }`}
        >
          {getCategoryIcon(category)}
        </div>
        <div>
          <h4 className="text-xs font-semibold text-slate-400 font-mono tracking-wider uppercase">Category</h4>
          <span className="text-sm font-bold text-slate-700 font-sans">{category}</span>
        </div>
      </div>

      {/* Main Content Area (Either chosen component or empty state) */}
      <div className="flex-1 min-w-0">
        {selectedComponent ? (
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-baseline gap-2">
              <span className="text-xs font-bold uppercase py-0.5 px-1.5 bg-slate-100 text-slate-600 rounded">
                {selectedComponent.brand}
              </span>
              <h3 className="text-base font-bold text-slate-800 truncate max-w-lg">
                {selectedComponent.name}
              </h3>
            </div>
            
            {/* Minimal specs overview */}
            <div className="flex flex-wrap gap-1.5">
              {Object.entries(selectedComponent.specs).slice(0, 3).map(([key, value]) => (
                <span key={key} className="text-[10px] font-mono font-medium px-2 py-0.5 bg-slate-50 border border-slate-200 text-slate-600 rounded">
                  {key}: {value}
                </span>
              ))}
              {selectedComponent.tdp > 0 && (
                <span className="text-[10px] font-mono font-medium px-2 py-0.5 bg-blue-50 border border-blue-100/80 text-blue-600 rounded">
                  TDP: {selectedComponent.tdp}W
                </span>
              )}
            </div>
          </div>
        ) : (
          <div className="text-slate-400 text-xs italic py-1">
            No {category} added to the build config yet.
          </div>
        )}
      </div>

      {/* Cost & Selection Actions */}
      <div className="flex items-center justify-between sm:justify-end gap-6 border-t sm:border-t-0 border-slate-100 pt-3 sm:pt-0">
        {selectedComponent && (
          <div className="text-right">
            <div className="text-xs text-slate-400 font-mono">Slot Price</div>
            <div className="text-base font-extrabold text-blue-600">
              NT$ {Math.round(selectedComponent.price * 30).toLocaleString('zh-TW')}
            </div>
          </div>
        )}

        <div className="flex items-center gap-2.5">
          {selectedComponent ? (
            <>
              {/* Replace trigger */}
              <button
                onClick={() => onChoose(category)}
                className="p-2 text-slate-500 hover:text-blue-600 hover:bg-slate-50 rounded-lg transition-colors border border-slate-200 bg-white shadow-sm"
                title={`Replace ${category}`}
                id={`replace-row-${category.replace(/\s+/g, '-').toLowerCase()}`}
              >
                <RefreshCw className="w-4 h-4" />
              </button>
              
              {/* Remove Trigger */}
              <button
                onClick={() => onRemove(category)}
                className="p-2 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors border border-slate-200 bg-white shadow-sm"
                title={`Remove ${category}`}
                id={`remove-row-${category.replace(/\s+/g, '-').toLowerCase()}`}
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </>
          ) : (
            <button
              onClick={() => onChoose(category)}
              className="py-1.5 px-3.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shrink-0 shadow-sm cursor-pointer"
              id={`choose-row-${category.replace(/\s+/g, '-').toLowerCase()}`}
            >
              <Plus className="w-3.5 h-3.5" />
              Choose {category}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
