import { useState, useMemo } from 'react';
import { PCBuild, PCComponent, CategoryType } from './types';
import { STUB_COMPONENTS } from './data/stubComponents';
import { checkCompatibility } from './utils/compatibility';

import PriceSummary from './components/PriceSummary';
import ComponentRow from './components/ComponentRow';
import PartSelectorModal from './components/PartSelectorModal';
import ChatAssistant from './components/ChatAssistant';
import BuildRecommendations from './components/BuildRecommendations';
import PCAcademy from './components/PCAcademy';

import { 
  Laptop, 
  Settings, 
  Sliders, 
  HelpCircle, 
  Hammer, 
  RefreshCcw,
  Plus,
  Monitor,
  Cpu,
  Play,
  Activity,
  Layers,
  ArrowRight,
  Wrench,
  Boxes,
  ShieldCheck,
  Check,
  Sparkles,
  BookOpen
} from 'lucide-react';

const INITIAL_BUILD: PCBuild = {
  CPU: null,
  Motherboard: null,
  Memory: null,
  'Video Card': null,
  Storage: null,
  Case: null,
  'Power Supply': null,
  'CPU Cooler': null,
};

// Preset build configs to make it easy to see incompatibility or standard builds
const INTEL_HIGH_END_BUILD: Partial<PCBuild> = {
  CPU: STUB_COMPONENTS.find(c => c.id === 'cpu-intel-13700k') || null,
  Motherboard: STUB_COMPONENTS.find(c => c.id === 'mobo-asus-z790-a') || null,
  Memory: STUB_COMPONENTS.find(c => c.id === 'ram-corsair-ddr5-32gb') || null,
  'Video Card': STUB_COMPONENTS.find(c => c.id === 'gpu-nvidia-4080super') || null,
  Storage: STUB_COMPONENTS.find(c => c.id === 'storage-samsung-990pro') || null,
  Case: STUB_COMPONENTS.find(c => c.id === 'case-lianli-o11d') || null,
  'Power Supply': STUB_COMPONENTS.find(c => c.id === 'psu-corsair-rm850e') || null,
  'CPU Cooler': STUB_COMPONENTS.find(c => c.id === 'cooler-noctua-nhd15') || null
};

const MISCONFIGURED_BUILD: Partial<PCBuild> = {
  CPU: STUB_COMPONENTS.find(c => c.id === 'cpu-amd-7800x3d') || null, // AM5 socket
  Motherboard: STUB_COMPONENTS.find(c => c.id === 'mobo-gigabyte-h610m-d4') || null, // LGA1700 Socket & DDR4
  Memory: STUB_COMPONENTS.find(c => c.id === 'ram-corsair-ddr5-32gb') || null, // DDR5 RAM
  'Video Card': STUB_COMPONENTS.find(c => c.id === 'gpu-nvidia-4080super') || null, // 310mm gpu
  Storage: STUB_COMPONENTS.find(c => c.id === 'storage-samsung-990pro') || null,
  Case: STUB_COMPONENTS.find(c => c.id === 'case-nzxt-h210') || null, // MiniITX Case (supports max 325mm GPU, fits Mini-ITX motherboard only, fits max 165mm height cooler or custom)
  'Power Supply': STUB_COMPONENTS.find(c => c.id === 'psu-evga-500w') || null, // 500W PSU (Total load goes way higher!)
  'CPU Cooler': STUB_COMPONENTS.find(c => c.id === 'cooler-noctua-nhd15') || null // 165mm cooler height, LGA1700/AM5 multi-support
};

export default function App() {
  const [components, setComponents] = useState<PCComponent[]>(STUB_COMPONENTS);
  const [build, setBuild] = useState<PCBuild>(INITIAL_BUILD);
  const [activeTab, setActiveTab ] = useState<'configurator' | 'recommendations' | 'academy'>('configurator');
  const [selectedCategory, setSelectedCategory] = useState<CategoryType | null>(null);
  const [hasStarted, setHasStarted] = useState<boolean>(false);



  // Run validation engine whenever the build is updated
  const compatibilityIssues = useMemo(() => {
    return checkCompatibility(build);
  }, [build]);

  // Handle component selection in row
  const handleSelectComponent = (component: PCComponent) => {
    setBuild((prev) => ({
      ...prev,
      [component.category]: component,
    }));
  };

  // Remove component from slot
  const handleRemoveComponent = (category: CategoryType) => {
    setBuild((prev) => ({
      ...prev,
      [category]: null,
    }));
  };

  // Reset current build state back to empty slots
  const handleResetBuild = () => {
    setBuild(INITIAL_BUILD);
  };

  // Import custom components from pasteboard JSON
  const handleImportComponents = (importedList: PCComponent[]): string | null => {
    // Validate schema format list quickly
    for (let idx = 0; idx < importedList.length; idx++) {
      const comp = importedList[idx];
      if (!comp.id || !comp.name || !comp.category || typeof comp.price !== 'number' || typeof comp.tdp !== 'number') {
        return `Failed at item #${idx + 1}: Check mandatory fields ID, Name, Category, Price, and TDP.`;
      }
    }
    
    setComponents(importedList);
    setBuild(INITIAL_BUILD); // Clear current build slots as old parts may no longer exist
    return null;
  };

  // Preset loading helpers to play with features instantly
  const loadPresetBuild = (preset: 'clean' | 'intel-high' | 'misconfigured') => {
    if (preset === 'clean') {
      setBuild(INITIAL_BUILD);
    } else if (preset === 'intel-high') {
      setBuild(INTEL_HIGH_END_BUILD as PCBuild);
    } else {
      setBuild(MISCONFIGURED_BUILD as PCBuild);
    }
    setHasStarted(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-blue-500/10 selection:text-blue-900 pb-16">
      
      {/* Brand Header */}
      <header className="h-16 bg-slate-900 text-white flex items-center justify-between px-6 shrink-0 shadow-md">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center font-bold text-white text-base shadow-sm">
              Z
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-white flex items-center gap-1.5 leading-none">
                <span>zycroft</span> <span className="text-blue-400">PC</span>
              </h1>
              <p className="text-[9px] uppercase tracking-widest text-slate-400 font-mono font-bold mt-0.5">Silicon OS v1.2</p>
            </div>
          </div>

          {/* Dynamic Navigation Tabs */}
          <div className="flex items-center gap-1 bg-slate-800 p-1 rounded-xl border border-slate-700 shadow-inner block-navigation-menu">
            <button
              onClick={() => setHasStarted(false)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                !hasStarted
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-350 hover:text-white'
              }`}
              id="tab-btn-home"
            >
              <Monitor className="w-3.5 h-3.5" />
              <span>Desktop Home</span>
            </button>
            <button
              onClick={() => {
                setHasStarted(true);
                setActiveTab('configurator');
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                hasStarted && activeTab === 'configurator'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-350 hover:text-white'
              }`}
              id="tab-btn-configurator"
            >
              <Sliders className="w-3.5 h-3.5" />
              <span>System Builder</span>
            </button>
            <button
              onClick={() => {
                setHasStarted(true);
                setActiveTab('recommendations');
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                hasStarted && activeTab === 'recommendations'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-350 hover:text-white'
              }`}
              id="tab-btn-recommendations"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Recommendations</span>
            </button>
            <button
              onClick={() => {
                setHasStarted(true);
                setActiveTab('academy');
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                hasStarted && activeTab === 'academy'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-350 hover:text-white'
              }`}
              id="tab-btn-academy"
            >
              <BookOpen className="w-3.5 h-3.5 text-blue-450" />
              <span>PC Academy</span>
            </button>
          </div>
        </div>
      </header>

      {/* Compatibility Banner or OS Telemetry Status */}
      {!hasStarted ? (
        <div className="h-10 bg-slate-900 border-t border-slate-800 text-slate-400 flex items-center px-6 gap-3 shrink-0 font-mono text-[11px] justify-between">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>
            <span>RIGOS CLI ENGINE STATUS: <span className="text-emerald-500">READY</span></span>
          </div>
          <div className="hidden sm:flex items-center gap-4">
            <span>VOLTAGE RAIL: <span className="text-blue-400">12.04V</span></span>
            <span>DB SCHEMAS: <span className="text-indigo-400">VALID</span></span>
          </div>
        </div>
      ) : (
        <div className={`h-12 text-white flex items-center justify-center sm:justify-start px-6 gap-3 shrink-0 font-medium text-sm transition-all ${
          compatibilityIssues.filter(i => i.severity === 'error').length === 0
            ? 'bg-emerald-600'
            : 'bg-rose-600'
        }`}>
          {compatibilityIssues.filter(i => i.severity === 'error').length === 0 ? (
            <>
              <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Compatibility: No issues found. Your selected components are compatible.</span>
            </>
          ) : (
            <>
              <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <span>Compatibility: Alerts detected! Complete parts lists checking for hardware fit errors below.</span>
            </>
          )}
        </div>
      )}

      {!hasStarted ? (
        /* ======================== START DESKTOP LAUNCHER ======================== */
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-10" id="start-desktop-launcher">
          {/* Hero Welcome Console */}
          <div className="p-8 md:p-12 rounded-3xl bg-slate-900 text-white border border-slate-950 relative overflow-hidden shadow-xl mb-8">
            <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 blur-[130px] rounded-full pointer-events-none" />
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-slate-800/25 blur-[90px] rounded-full pointer-events-none" />
            
            <div className="relative z-10 max-w-3xl space-y-5">
              <div className="inline-flex items-center gap-2 bg-slate-800/80 border border-slate-700 px-3 py-1 rounded-full text-[10px] font-bold text-blue-400 uppercase tracking-wider font-mono">
                <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
                Workstation Hub Booted
              </div>
              
              <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white font-sans leading-tight">
                Craft Your High-Performance Rig with Confidence.
              </h1>
              
              <p className="text-sm md:text-base text-slate-300 leading-relaxed max-w-2xl font-sans">
                zycroft PC checks processor sockets, motherboard layout standards, GPU length tolerances, and electrical power demands in real-time. Avoid expensive physical clearance traps.
              </p>

              <div className="pt-4 flex flex-col sm:flex-row gap-4 flex-wrap">
                <button
                  onClick={() => {
                    setBuild(INITIAL_BUILD);
                    setHasStarted(true);
                    setActiveTab('configurator');
                  }}
                  className="py-4 px-8 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-extrabold text-sm tracking-wide transition-all select-none hover:shadow-lg hover:shadow-blue-500/25 active:scale-98 flex items-center justify-center gap-2 cursor-pointer"
                  id="primary-start-build-button"
                >
                  <Play className="w-4 h-4 fill-current" />
                  <span>Start Build Workspace</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => {
                    setHasStarted(true);
                    setActiveTab('recommendations');
                  }}
                  className="py-4 px-8 bg-slate-800 hover:bg-slate-750 text-slate-250 border border-slate-700 rounded-2xl font-extrabold text-sm tracking-wide transition-all select-none hover:shadow-lg active:scale-98 flex items-center justify-center gap-2 cursor-pointer"
                  id="primary-recommendations-button"
                >
                  <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
                  <span>Get Build Recommendations</span>
                  <ArrowRight className="w-4 h-4 text-slate-400" />
                </button>

                <button
                  onClick={() => {
                    setHasStarted(true);
                    setActiveTab('academy');
                  }}
                  className="py-4 px-8 bg-slate-800 hover:bg-slate-750 text-slate-250 border border-slate-700 rounded-2xl font-extrabold text-sm tracking-wide transition-all select-none hover:shadow-lg active:scale-98 flex items-center justify-center gap-2 cursor-pointer"
                  id="primary-academy-button"
                >
                  <BookOpen className="w-4 h-4 text-blue-400" />
                  <span>Study PC Building Academy</span>
                  <ArrowRight className="w-4 h-4 text-slate-400" />
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* ======================== ACTIVE CONSTRUCTOR WORKSPACE ======================== */
        <>
          {/* Main hero introductory banner */}
          {activeTab !== 'academy' && activeTab !== 'recommendations' && (
            <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-8 pb-4">
              <div className="p-6 md:p-8 rounded-2xl bg-white border border-slate-200 relative overflow-hidden flex flex-col md:flex-row md:items-center md:justify-between gap-6 shadow-sm">
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 blur-[120px] rounded-full pointer-events-none" />
                
                <div className="space-y-1.5 max-w-2xl">
                  <h2 className="text-xl md:text-2xl font-bold tracking-tight text-slate-800 font-sans">
                    System configurator workspace
                  </h2>
                  <p className="subtitle text-sm text-slate-500 leading-relaxed md:max-w-xl">
                    Construct high-performance rigs with zero clearance errors. zycroft PC validates socket designs, RAM configurations, GPU dimensions, and electrical TDP limits dynamically.
                  </p>
                </div>

                {/* Quick preset templates to assist demonstration */}
                <div className="shrink-0">
                  <button
                    onClick={() => loadPresetBuild('clean')}
                    className="py-2 px-4 bg-white hover:bg-slate-100 hover:text-red-600 border border-slate-250 text-slate-650 rounded-xl text-xs font-bold cursor-pointer transition-all shadow-sm flex items-center gap-1.5"
                  >
                    <RefreshCcw className="w-3.5 h-3.5" />
                    <span>Reset Configuration</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Layout Grid */}
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-4">
            
            {/* Left column: Estimated Price summary & Filters (Stays consistent, left side) */}
            {activeTab !== 'academy' && (
              <section className="col-span-1 lg:col-span-4 lg:sticky lg:top-8 flex flex-col gap-5 text-slate-900" id="main-sidebar">
                <PriceSummary
                  build={build}
                  issues={compatibilityIssues}
                  onResetBuild={handleResetBuild}
                />

                <div className="mt-2 p-4 rounded-xl bg-white border border-slate-200 text-slate-500 text-[11px] leading-relaxed space-y-1.5">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-slate-700 uppercase font-mono">
                    <HelpCircle className="w-3.5 h-3.5 text-blue-500" />
                    Structural checks
                  </div>
                  <p className="text-slate-500">
                    zycroft PC checks for processor microarchitecture compatibility, motherboard form factors, electrical overhead loads, and standard socket requirements in real-time.
                  </p>
                </div>
              </section>
            )}

            {/* Right column: Rig configurator list or Recommendations / Academy views */}
            <section className={`${activeTab === 'academy' ? 'col-span-1 lg:col-span-12' : 'col-span-1 lg:col-span-8'} space-y-6 duration-200`}>
              {activeTab === 'configurator' ? (
                <div className="space-y-6">
                  {/* Header Title inside list */}
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3 pt-4">
                    <div className="flex items-center gap-2">
                      <Hammer className="w-4 h-4 text-blue-500" />
                      <h3 className="text-base font-bold text-slate-800 font-sans">Rig Configuration Checklist</h3>
                    </div>
                    <span className="text-[11px] font-mono text-slate-500 bg-slate-100 px-2 py-0.5 rounded border border-slate-200 font-semibold">
                      {Object.values(build).filter(Boolean).length} / 8 slots configured
                    </span>
                  </div>

                  {/* Rows List */}
                  <div className="space-y-3" id="configurator-rows">
                    {(Object.keys(build) as CategoryType[]).map((category) => {
                      const selectedPart = build[category];
                      
                      // Run a lookahead to see if this slot has dynamic conflicts
                      const hasConflict = compatibilityIssues.some(
                        (issue) => issue.severity === 'error' && issue.affectedCategories.includes(category)
                      );

                      return (
                        <ComponentRow
                          key={category}
                          category={category}
                          selectedComponent={selectedPart}
                          onChoose={(cat) => setSelectedCategory(cat)}
                          onRemove={(cat) => handleRemoveComponent(cat)}
                          hasConflict={hasConflict}
                        />
                      );
                    })}
                  </div>
                </div>
              ) : activeTab === 'recommendations' ? (
                <div className="space-y-6">
                  {/* Header Title inside list */}
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3 pt-4">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-amber-500 animate-pulse" />
                      <h3 className="text-base font-bold text-slate-800 font-sans">Ideal Build Presets & Recommendations</h3>
                    </div>
                  </div>

                  <BuildRecommendations
                    components={components}
                    onApplyBuild={(newBuild) => {
                      setBuild(newBuild);
                    }}
                  />
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Header Title inside list */}
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3 pt-4">
                    <div className="flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-blue-500 font-sans" />
                      <h3 className="text-base font-bold text-slate-800 font-sans">PC Building Academy Study Lab</h3>
                    </div>
                  </div>

                  <PCAcademy />
                </div>
              )}
            </section>
          </main>
        </>
      )}

      {/* Part selector modal popup */}
      {selectedCategory && (
        <PartSelectorModal
          isOpen={!!selectedCategory}
          onClose={() => setSelectedCategory(null)}
          category={selectedCategory}
          componentsList={components}
          currentBuild={build}
          onSelectComponent={handleSelectComponent}
        />
      )}

      {/* Floating Context-Aware Chat Assistant */}
      <ChatAssistant 
        currentBuild={build} 
        selectedCategory={selectedCategory} 
      />
    </div>
  );
}
