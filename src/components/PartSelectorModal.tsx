import { useState, useMemo } from 'react';
import { PCComponent, CategoryType, PCBuild } from '../types';
import { checkCompatibility } from '../utils/compatibility';
import { Search, X, Check, ArrowUpDown, Filter, HelpCircle } from 'lucide-react';

interface PartSelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  category: CategoryType;
  componentsList: PCComponent[];
  currentBuild: PCBuild;
  onSelectComponent: (component: PCComponent) => void;
}

export default function PartSelectorModal({
  isOpen,
  onClose,
  category,
  componentsList,
  currentBuild,
  onSelectComponent,
}: PartSelectorModalProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [filterIncompatible, setFilterIncompatible] = useState(true);
  const [sortBy, setSortBy] = useState<'price-asc' | 'price-desc' | 'name-asc'>('price-asc');
  const [modalMaxPrice, setModalMaxPrice] = useState<number>(21000);

  if (!isOpen) return null;

  // Filter components by category first
  const catComponents = useMemo(() => {
    return componentsList.filter((comp) => comp.category === category);
  }, [componentsList, category]);

  // Extract unique brands for filtering
  const brands = useMemo(() => {
    const bSet = new Set<string>();
    catComponents.forEach((c) => bSet.add(c.brand));
    return Array.from(bSet).sort();
  }, [catComponents]);

  // Compute compatibility pre-checks to flag list items or filter them
  const processedComponents = useMemo(() => {
    return catComponents.map((comp) => {
      // Test the build with this component selected
      const testBuild: PCBuild = {
        ...currentBuild,
        [category]: comp,
      };
      
      const testIssues = checkCompatibility(testBuild);
      
      // Determine if there are fatal errors with this component
      const fatalIssues = testIssues.filter((issue) => issue.severity === 'error');
      const warningIssues = testIssues.filter((issue) => issue.severity === 'warning');

      return {
        ...comp,
        isCompatible: fatalIssues.length === 0,
        warnings: warningIssues.map((w) => w.message),
        errors: fatalIssues.map((e) => e.message),
      };
    });
  }, [catComponents, currentBuild, category]);

  // Apply search, brand, and compatibility filters
  const filteredComponents = useMemo(() => {
    return processedComponents
      .filter((comp) => {
        const matchesSearch = comp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          comp.brand.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesBrand = selectedBrand === 'all' || comp.brand === selectedBrand;
        const matchesCompatibility = !filterIncompatible || comp.isCompatible;
        const matchesPrice = category !== 'CPU' || Math.round(comp.price * 30) <= modalMaxPrice;
        
        return matchesSearch && matchesBrand && matchesCompatibility && matchesPrice;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        return a.name.localeCompare(b.name);
      });
  }, [processedComponents, searchQuery, selectedBrand, filterIncompatible, sortBy, modalMaxPrice, category]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-fade-in" id="part-selector-overlay">
      <div 
        className="w-full max-w-4xl max-h-[90vh] flex flex-col bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden"
        id="part-selector-modal"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-blue-600">Component Database</span>
            <h3 className="text-xl font-bold text-slate-800 font-sans">Choose Your {category}</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
            id="close-modal-button"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filters Panel */}
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search components by name or brand..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm bg-white border border-slate-200 rounded-xl text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
              id="part-search-input"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Price slider specifically for CPU */}
            {category === 'CPU' && (
              <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-lg px-2.5 py-1 text-xs text-slate-600 shadow-xs">
                <span className="font-semibold text-slate-400 font-mono text-[10px] uppercase">Max Price:</span>
                <input
                  type="range"
                  min="3000"
                  max="21000"
                  step="300"
                  value={modalMaxPrice}
                  onChange={(e) => setModalMaxPrice(Number(e.target.value))}
                  className="w-24 h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600 focus:outline-none"
                />
                <span className="font-mono font-bold text-blue-600 bg-blue-50/50 px-1.5 py-0.5 rounded border border-blue-100">NT$ {modalMaxPrice.toLocaleString('zh-TW')}</span>
              </div>
            )}

            {/* Brand Filter */}
            <div className="flex items-center gap-1.5 text-xs text-slate-550">
              <Filter className="w-3.5 h-3.5 text-slate-400" />
              <span>Brand:</span>
              <select
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="bg-white border border-slate-200 text-slate-700 rounded-lg px-2 py-1 focus:outline-none focus:ring-1 focus:ring-blue-600 cursor-pointer"
                id="brand-filter-select"
              >
                <option value="all">All Brands</option>
                {brands.map((b) => (
                  <option key={b} value={b}>{b}</option>
                ))}
              </select>
            </div>

            {/* Sort Filter */}
            <div className="flex items-center gap-1.5 text-xs text-slate-550">
              <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
              <span>Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-white border border-slate-200 text-slate-700 rounded-lg px-2 py-1 focus:outline-none focus:ring-1 focus:ring-blue-600 cursor-pointer"
                id="sort-select"
              >
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name-asc">Alphabetical</option>
              </select>
            </div>

            {/* Smart Compatibility Filter */}
            <label className="flex items-center gap-2 text-xs text-blue-700 cursor-pointer bg-blue-50 hover:bg-blue-100/70 px-3 py-1.5 rounded-lg border border-blue-100 transition-all select-none font-semibold">
              <input
                type="checkbox"
                checked={filterIncompatible}
                onChange={(e) => setFilterIncompatible(e.target.checked)}
                className="rounded border-slate-300 text-blue-650 focus:ring-blue-500 bg-white"
              />
              <span>Hide Incompatible Parts</span>
            </label>
          </div>
        </div>

        {/* Parts List */}
        <div className="flex-1 overflow-y-auto p-6 bg-slate-50">
          {filteredComponents.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <HelpCircle className="w-12 h-12 text-slate-300 mb-3" />
              <p className="text-slate-500 font-medium whitespace-pre-line text-sm">No components match your search or filters.</p>
              {filterIncompatible && (
                <button
                  onClick={() => setFilterIncompatible(false)}
                  className="mt-2 text-xs text-blue-600 hover:underline cursor-pointer font-semibold"
                >
                  Try showing incompatible components to see socket issues
                </button>
              )}
            </div>
          ) : category === 'CPU' ? (
            <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm bg-white">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 text-slate-500 border-b border-slate-200 font-bold uppercase tracking-wider font-mono text-[9px]">
                    <th className="py-3 px-4 font-semibold text-left">CPU Name</th>
                    <th className="py-3 px-2 font-semibold text-center">Socket Type</th>
                    <th className="py-3 px-2 font-semibold text-center">TDP</th>
                    <th className="py-3 px-2 font-semibold text-center">Cores</th>
                    <th className="py-3 px-2 font-semibold text-center">Base Clock</th>
                    <th className="py-3 px-4 font-semibold text-right">Price</th>
                    <th className="py-3 px-4 font-semibold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredComponents.map((cpu) => {
                    const isAdded = currentBuild.CPU?.id === cpu.id;
                    return (
                      <tr key={cpu.id} className={`hover:bg-slate-50/70 transition-colors ${!cpu.isCompatible ? 'bg-rose-50/20' : ''}`}>
                        <td className="py-3.5 px-4">
                          <div className="flex flex-col gap-1 min-w-[200px]">
                            <div className="flex items-center gap-1.5">
                              <span className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded font-mono ${
                                cpu.brand === 'AMD'
                                  ? 'bg-amber-50 text-amber-700 border border-amber-200'
                                  : 'bg-blue-50 text-blue-700 border border-blue-250'
                              }`}>
                                {cpu.brand}
                              </span>
                              <span className="font-semibold text-slate-800 tracking-tight">{cpu.name}</span>
                            </div>
                            {!cpu.isCompatible && cpu.errors.length > 0 && (
                              <p className="text-[10px] text-rose-600 font-medium pl-1">
                                ⚠️ {cpu.errors[0]}
                              </p>
                            )}
                          </div>
                        </td>
                        <td className="py-3.5 px-2 text-center">
                          <span className="font-bold font-mono text-slate-600 bg-slate-100 border border-slate-205 px-2 py-0.5 rounded text-[10px]">
                            {cpu.compatibility.socket || cpu.specs['Socket'] || 'N/A'}
                          </span>
                        </td>
                        <td className="py-3.5 px-2 text-center font-mono text-slate-600 font-medium">
                          {cpu.tdp}W
                        </td>
                        <td className="py-3.5 px-2 text-center font-medium text-slate-600">
                          {cpu.specs['Core Count'] || 'N/A'}
                        </td>
                        <td className="py-3.5 px-2 text-center font-mono text-slate-600 font-medium">
                          {cpu.specs['Base Clock'] || 'N/A'}
                        </td>
                        <td className="py-3.5 px-4 text-right font-extrabold text-slate-900 font-mono text-[13px]">
                          NT$ {Math.round(cpu.price * 30).toLocaleString('zh-TW')}
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          {isAdded ? (
                            <span
                              className="inline-flex items-center gap-1 py-1 px-2.5 bg-emerald-50 text-emerald-700 font-bold rounded-lg border border-emerald-250 text-[10px] select-none"
                            >
                              <Check className="w-3 h-3" />
                              <span>Added</span>
                            </span>
                          ) : (
                            <button
                              onClick={() => {
                                onSelectComponent(cpu);
                                onClose();
                              }}
                              disabled={!cpu.isCompatible}
                              className={`py-1 px-3.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg text-[10px] cursor-pointer transition-all hover:shadow-sm hover:shadow-blue-500/10 active:scale-95 whitespace-nowrap disabled:bg-slate-100 disabled:text-slate-400 disabled:cursor-not-allowed`}
                            >
                              Add
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : category === 'Motherboard' ? (
            <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm bg-white">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 text-slate-500 border-b border-slate-200 font-bold uppercase tracking-wider font-mono text-[9px]">
                    <th className="py-3 px-4 font-semibold text-left">Motherboard Name</th>
                    <th className="py-3 px-2 font-semibold text-center">Socket Type</th>
                    <th className="py-3 px-2 font-semibold text-center">Form Factor</th>
                    <th className="py-3 px-2 font-semibold text-center">RAM Standard</th>
                    <th className="py-3 px-2 font-semibold text-center">Max RAM</th>
                    <th className="py-3 px-4 font-semibold text-right">Price</th>
                    <th className="py-3 px-4 font-semibold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredComponents.map((mobo) => {
                    const isAdded = currentBuild.Motherboard?.id === mobo.id;
                    return (
                      <tr key={mobo.id} className={`hover:bg-slate-50/70 transition-colors ${!mobo.isCompatible ? 'bg-rose-50/20' : ''}`}>
                        <td className="py-3.5 px-4">
                          <div className="flex flex-col gap-1 min-w-[200px]">
                            <div className="flex items-center gap-1.5">
                              <span className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded font-mono ${
                                mobo.brand === 'ASUS'
                                  ? 'bg-blue-50 text-blue-700 border border-blue-200'
                                  : mobo.brand === 'MSI'
                                  ? 'bg-rose-50 text-rose-700 border border-rose-200'
                                  : mobo.brand === 'Gigabyte'
                                  ? 'bg-orange-50 text-orange-700 border border-orange-200'
                                  : 'bg-slate-50 text-slate-750 border border-slate-250'
                              }`}>
                                {mobo.brand}
                              </span>
                              <span className="font-semibold text-slate-800 tracking-tight">{mobo.name}</span>
                            </div>
                            {!mobo.isCompatible && mobo.errors.length > 0 && (
                              <p className="text-[10px] text-rose-600 font-medium pl-1">
                                ⚠️ {mobo.errors[0]}
                              </p>
                            )}
                          </div>
                        </td>
                        <td className="py-3.5 px-2 text-center">
                          <span className="font-bold font-mono text-slate-600 bg-slate-100 border border-slate-205 px-2 py-0.5 rounded text-[10px]">
                            {mobo.compatibility.socket || mobo.specs['Socket'] || 'N/A'}
                          </span>
                        </td>
                        <td className="py-3.5 px-2 text-center font-semibold text-slate-600">
                          {mobo.compatibility.formFactor || mobo.specs['Form Factor'] || 'N/A'}
                        </td>
                        <td className="py-3.5 px-2 text-center font-mono font-medium text-slate-600">
                          {mobo.compatibility.ramType || mobo.specs['RAM Type'] || 'N/A'}
                        </td>
                        <td className="py-3.5 px-2 text-center font-mono text-slate-600">
                          {mobo.specs['Max Memory'] || 'N/A'}
                        </td>
                        <td className="py-3.5 px-4 text-right font-extrabold text-slate-900 font-mono text-[13px]">
                          NT$ {Math.round(mobo.price * 30).toLocaleString('zh-TW')}
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          {isAdded ? (
                            <span
                              className="inline-flex items-center gap-1 py-1 px-2.5 bg-emerald-50 text-emerald-700 font-bold rounded-lg border border-emerald-250 text-[10px] select-none"
                            >
                              <Check className="w-3 h-3" />
                              <span>Added</span>
                            </span>
                          ) : (
                            <button
                              onClick={() => {
                                onSelectComponent(mobo);
                                onClose();
                              }}
                              disabled={!mobo.isCompatible}
                              className={`py-1 px-3.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg text-[10px] cursor-pointer transition-all hover:shadow-sm hover:shadow-blue-500/10 active:scale-95 whitespace-nowrap disabled:bg-slate-100 disabled:text-slate-400 disabled:cursor-not-allowed`}
                            >
                              Add
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredComponents.map((comp) => (
                <div
                  key={comp.id}
                  className={`p-4 rounded-xl border transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                    !comp.isCompatible
                      ? 'border-rose-200 bg-rose-50/50 opacity-80 hover:opacity-100'
                      : 'border-slate-200 bg-white hover:border-slate-300 hover:shadow-sm'
                  }`}
                  id={`part-item-${comp.id}`}
                >
                  {/* Details Column */}
                  <div className="flex-1 space-y-2">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="inline-block px-2 py-0.5 text-[10px] font-bold tracking-wide uppercase bg-slate-100 text-slate-600 rounded mb-1">
                          {comp.brand}
                        </span>
                        <h4 className="text-base font-bold text-slate-800">{comp.name}</h4>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-extrabold text-blue-600">NT$ {Math.round(comp.price * 30).toLocaleString('zh-TW')}</div>
                        <div className="text-xs text-slate-500 font-mono">{comp.tdp}W TDP</div>
                      </div>
                    </div>

                    {/* Component Specs Row */}
                    <div className="flex flex-wrap gap-2 pt-1">
                      {Object.entries(comp.specs).map(([key, value]) => (
                        <span
                          key={key}
                          className="text-[11px] font-mono px-2 py-1 bg-slate-50 text-slate-600 rounded-md border border-slate-200/60"
                        >
                          <b className="text-slate-400 font-normal">{key}:</b> {value}
                        </span>
                      ))}
                    </div>

                    {/* Compatibility messages */}
                    {!comp.isCompatible && comp.errors.length > 0 && (
                      <div className="mt-2 p-2 bg-rose-50 border border-rose-200 rounded-lg text-xs text-rose-850">
                        <strong>Compatibility alert:</strong> {comp.errors[0]}
                      </div>
                    )}
                    {comp.isCompatible && comp.warnings.length > 0 && (
                      <div className="mt-2 p-2 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-850">
                        <strong>Advisory:</strong> {comp.warnings[0]}
                      </div>
                    )}
                  </div>

                  {/* Select button */}
                  <div className="flex items-center gap-3 self-end md:self-center">
                    <button
                      onClick={() => {
                        onSelectComponent(comp);
                        onClose();
                      }}
                      disabled={!comp.isCompatible}
                      className={`px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 transition-all cursor-pointer ${
                        !comp.isCompatible
                          ? 'bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200'
                          : 'bg-blue-600 text-white hover:bg-blue-700 shadow-sm'
                      }`}
                      id={`select-btn-${comp.id}`}
                    >
                      <Check className="w-4 h-4" />
                      Select
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer info banner */}
        <div className="bg-slate-50 border-t border-slate-200 px-6 py-3 flex text-xs text-slate-400 justify-between items-center">
          <span>{filteredComponents.length} items found</span>
          <span>Double-click or click select to add configuration</span>
        </div>
      </div>
    </div>
  );
}
