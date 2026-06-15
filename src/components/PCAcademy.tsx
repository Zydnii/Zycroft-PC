import React, { useState } from 'react';
import { 
  BookOpen, 
  Cpu, 
  Layers, 
  Compass, 
  HelpCircle, 
  ChevronRight, 
  Wrench, 
  CheckCircle2, 
  AlertTriangle, 
  Info,
  Flame,
  Zap,
  RotateCcw,
  Award,
  ExternalLink
} from 'lucide-react';

interface ComponentDetail {
  name: string;
  role: string;
  priority: 'Critical' | 'High' | 'Medium' | 'Essential';
  explanation: string;
  mistakes: string;
  goldenRule: string;
}

export default function PCAcademy() {
  const [activeSection, setActiveSection] = useState<'basics' | 'steps' | 'compatibility' | 'quiz'>('basics');
  const [selectedPart, setSelectedPart] = useState<string>('CPU');

  // Interactive Quiz State
  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showAnswerFeedback, setShowAnswerFeedback] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  // 1. Detailed component logs for Study Tab
  const partDetails: { [key: string]: ComponentDetail } = {
    CPU: {
      name: "Central Processing Unit (CPU)",
      role: "The 'brain' of the computer. It executes commands, runs calculations, instructs games, and processes active application streams.",
      priority: "Critical",
      explanation: "Performance is determined by core counts, processing thread divisions, and clock speeds (measured in GHz). Gamers prefer fast single-core clock architectures (such as AMD's 3D V-Cache processors), whereas video editors, rendering workstations, and computer scientists benefit from multi-core parallelism (such as modern Intel Core i7/i9 variants).",
      mistakes: "Buying an incompatible CPU that physically doesn't fit the chosen motherboard socket, or forgetting to remove the clear warning plastic protective sheet on the bottom of the cooling copper cold-plate.",
      goldenRule: "Always select your CPU first. It dictates the socket design, motherboard capabilities, and memory standard for your workspace."
    },
    Motherboard: {
      name: "Motherboard (Mobo)",
      role: "The central communication highway. Connects every accessory, manages power distribution, and holds expansion layers.",
      priority: "Critical",
      explanation: "Motherboards come in diverse form factors: ATX (standard large size), Micro-ATX (compact budget size), and Mini-ITX (ultra-small space savers). They feature chipsets (like Intel Z790 or AMD B650) that govern how many NVMe storage ports, USB slots, and PCIe lanes are activated.",
      mistakes: "Trying to force an Intel LGA socket processor into an AMD AM5 motherboard slot, or buying a massive ATX scale board that cannot fit inside a Mini-ITX compact computer chassis.",
      goldenRule: "Match the CPU socket standard exactly (e.g., matching AM5 with AM5 chipsets or LGA1700 with LGA1700 chipsets)."
    },
    'Video Card': {
      name: "Graphics Processing Unit (GPU)",
      role: "The visual powerhouse. Renders 3D scenes, tracks lighting, calculates frames, and accelerates local AI models.",
      priority: "High",
      explanation: "Essential for heavy gaming, 3D design workspace rendering, and local AI training with NVIDIA CUDA. Measured by visual memory (VRAM) capacities (like 12GB, 16GB, or 24GB). Triple-fan GPUs require substantial physical clearance inside the chassis.",
      mistakes: "Failing to check if your computer's selected power supply provides enough wattage or appropriate dual 8-pin harness cabling to feed the GPU's extreme power peaks under heavy workloads.",
      goldenRule: "For high-performance gaming, dedicate 35% to 45% of your total hardware budget purely to the GPU."
    },
    Memory: {
      name: "Random Access Memory (RAM)",
      role: "High-speed temporary scratchpad memory. Holds files and assets actively used by your operating system.",
      priority: "High",
      explanation: "RAM standard generations—DDR4 and DDR5—are physically incompatible. DDR5 runs at faster data transfer speeds (5600MT/s+) but operates on newer motherboards and CPUs. Dual-channel architectures (utilizing 2 matched RAM modules in alternating motherboard slots) double the data rate bandwidth compared to one single channel module.",
      mistakes: "Inserting the dual sticks into adjacent slots (1 and 2) rather than primary parallel slots (usually 2 and 4), which triggers fallback slow single-channel behavior.",
      goldenRule: "Always buy matched dual-stick RAM kits (e.g., 2x16GB) to safely unlock the dual-channel bandwidth advantage."
    },
    Storage: {
      name: "M.2 NVMe SSD",
      role: "Secure long-term storage repository. Safely holds your operational files, games, assets, and folders.",
      priority: "Essential",
      explanation: "Old mechanical spinning hard drives (HHD) are obsolete for modern systems. Modern NVMe M.2 Solid State Drives mount flatly into the motherboard and leverage ultra-fast PCIe lanes to read and write files at speeds exceeding 5,000 MB/s, yielding instantaneous booting in seconds.",
      mistakes: "Installing operating systems on old slow SATA mechanical drives when compact NVMe slots are easily available.",
      goldenRule: "A fast Gen4 NVMe drive is the most noticeable, cost-effective day-to-day speed booster in a modern system."
    },
    Case: {
      name: "Computer Case (Chassis)",
      role: "The physical armor. Shields delicate components, organizes fans, and maintains cold intake airflow.",
      priority: "High",
      explanation: "A premium case features a mesh front panel to pull ambient, cold airflow across the hot parts inside, mesh filters to block dust, transparent tempered-glass panels for custom lighting displays, and organized wire tracks to make cable management neat and painless.",
      mistakes: "Choosing a completely sealed solid-acrylic plastic front panel case that traps heat, turning your expensive components into a closed hot oven.",
      goldenRule: "Prioritize hardware with mesh screens or perforated airflow fronts to let your fans draw cool, fresh air effortlessly."
    },
    'Power Supply': {
      name: "Power Supply Unit (PSU)",
      role: "The electronic heart. Converts wall AC outlet electricity into safe, stabilized low-voltage DC current.",
      priority: "Critical",
      explanation: "PSUs are scaled by wattage capacity (e.g. 500W, 750W, 1000W) and energy conversion efficiency (using the '80 Plus' standard rating: Bronze, Gold, Platinum). Fully modular PSUs let you plug in only the specific wires your system needs, minimizing wire bundle clutter.",
      mistakes: "Buying a cheap generic unbranded PSU to save $15. A failure here can generate a power surge that can instantly destroy your CPU, Motherboard, and GPU.",
      goldenRule: "Never cheap out on your power supply. Ensure it has a reliable 80+ Gold certification from a globally reputable brand."
    },
    'CPU Cooler': {
      name: "CPU Cooler (Heatsink / Liquid AIO)",
      role: "Thermal defender. Keeps the processing cores from overheating and thermal-throttling.",
      priority: "Essential",
      explanation: "Can be an Air Tower (massive aluminum fins with a high-performance fan) or a Liquid AIO Closed Loop (uses a liquid pump to send heat up to a radiator mounted against cooling exhaust fans). If temperatures hit 95°C+, the CPU automatically throttles its speed to protect itself, resulting in massive stuttering.",
      mistakes: "Leaving the protective sticker on the copper block, or failing to apply thermal interface compound (paste) between the flat metal processor heat spreader and your cooler plate.",
      goldenRule: "Make sure your cooler is rated to handle your CPU's TDP (Thermal Design Power) load without overheating."
    }
  };

  // 2. Clear Assembler Path
  const assemblySteps = [
    {
      step: "01",
      title: "Prepare the Motherboard",
      actions: "Unbox the motherboard and place it flatly on top of its cardboard box. Do not construct it on a static-prone carpet. Install the CPU into the socket carefully (never scratch or touch the socket pins!). Secure the metal retention arm.",
      proTip: "Install the CPU, the RAM, and the M.2 NVMe SSD *before* mounting the motherboard inside the chassis. It is much easier with wide clearance!"
    },
    {
      step: "02",
      title: "Mount RAM and Storage",
      actions: "Open the RAM clip slots (usually slots 2 and 4). Press the dual RAM sticks down firmly until you hear a loud, satisfying 'click'. Slide the M.2 NVMe SSD diagonally into the M.2 key slot, push it down flat, and tighten the tiny retention screw.",
      proTip: "Make sure you push the RAM hard enough. Most beginner boot failures are simply RAM sticks that were not fully seated and clipped in!"
    },
    {
      step: "03",
      title: "Affix CPU Cooler & Paste",
      actions: "If your cooler has a pre-applied thermal grey pad, skip adding paste. Otherwise, apply a small pea-sized dot of thermal paste onto the exact center of the CPU metal lid. Align the cooler bracket, place the heatsink flatly, and alternate tightening opposite screws in a cross pattern for even pressure.",
      proTip: "Do not overtighten screws! Snug finger-tight pressure ensures safe heat transfer without bending delicate socket boards."
    },
    {
      step: "04",
      title: "Chassis Slicing & Motherboard Mount",
      actions: "Install the silver I/O shield plate in the rear of the computer case (if your motherboard does not have a pre-installed I/O shield). Match the brass copper motherboard standoffs in the case, lower the motherboard smoothly inside, and secure it with screws.",
      proTip: "Do not forget case standoffs! Screwing a bare motherboard directly flat against the metal case surface causes electrical short circuits on startup."
    },
    {
      step: "05",
      title: "Install Power Supply Unit (PSU)",
      actions: "Mount the power supply box into the bottom rear of the case, with the intake fan facing down (pointing towards the vents at bottom of chassis). Route the primary cables—the wide 24-Pin Motherboard cable and the 8-Pin CPU power cable—through the routing grommets.",
      proTip: "If you have a modular power supply, connect only the required cables to the PSU block before installing it. It keeps routing incredibly tidy!"
    },
    {
      step: "06",
      title: "GPU Seat & Power Hookups",
      actions: "Unclip the primary long physical horizontal PCIe slot on the motherboard. Align your Graphics Card connector, press it down until the slot lock snaps shut. Connect the heavy-duty PCIe/12VHPWR cables from the PSU cleanly into the GPU side power plugs.",
      proTip: "Ensure the GPU power adapter cord is fully plugged in with no visible plastic gaps. Loose power connectors can melt under modern electrical currents."
    },
    {
      step: "07",
      title: "Front Panel Cables & Boot Up",
      actions: "Plug in the USB, HD Audio, and Power switch pins from the case front panel to the bottom row of headers on the motherboard. Connect your HDMI or DisplayPort directly into the *Video Card output port* (not the motherboard port). Plug in power, flip the PSU rear switch to 'I', and press the case power button!",
      proTip: "If fans spin but you see black screens, verify your display's cord is correctly plugged into the graphics card below, rather than the motherboard up high!"
    }
  ];

  // 3. Quiz Data
  const quizQuestions = [
    {
      question: "Which component coordinates and schedules instructions as the primary 'brain' of the computer?",
      options: [
        "Graphics Card (GPU)",
        "Central Processing Unit (CPU)",
        "Motherboard Socket Header",
        "Random Access Memory (RAM)"
      ],
      correctIndex: 1,
      explanation: "The CPU (Central Processing Unit) handles all primary scheduling, execution flow, arithmetic, and logical tasks."
    },
    {
      question: "Why should you install two RAM modules in alternating motherboard slots (slots 2 and 4) rather than adjacent slots (1 and 2)?",
      options: [
        "To allow clearance for a massive liquid cooling pump",
        "To double your maximum storage throughput",
        "To trigger dual-channel memory mode and double the data transmission bandwidth",
        "To reduce power DRAW and prevent computer case thermal overload"
      ],
      correctIndex: 2,
      explanation: "Alternating slots lets the CPU's memory controller manage BOTH memory buses in parallel, creating Dual-Channel mode for a huge boost in operational performance."
    },
    {
      question: "Where should you plug your monitor's display cable (HDMI or DisplayPort) on a system with a dedicated graphics card?",
      options: [
        "Plug it directly into the dedicated Graphics Card ports below the motherboard I/O panel",
        "Plug it in the upper Motherboard port to utilize internal integrated CPU silicon graphics",
        "Plug it directly into the power supply's USB-C auxiliary socket",
        "Splice it to split between the monitor and front chassis panel"
      ],
      correctIndex: 0,
      explanation: "Always connect directly to the dedicated GPUs socket. Connecting to the motherboard ports directs displays to slow integrated silicon, sidelining your expensive GPU entirely!"
    },
    {
      question: "What is the primary function of brass copper standoffs preinstalling inside a computer case?",
      options: [
        "To ground the audio noise from high performance speakers",
        "To create physical spacing between motherboard circuits and metal case chassis, preventing electrical fast shorts",
        "To support the heavy load of modular heatsink cooler fans",
        "To act as heat pipes drawing warmth directly to back vents"
      ],
      correctIndex: 1,
      explanation: "Standoffs raise the motherboard's back circuitry off the direct raw steel case wall, preventing metal solder contacts from causing electrical shorts."
    },
    {
      question: "What happens if you buy an AMD Ryzen processor using the AM5 socket, and pair it with an Intel LGA1700 motherboard?",
      options: [
        "It runs perfectly fine at slightly reduced memory clock ratios",
        "The computer operates but forces you to boot using custom BIOS profiles",
        "They are physically incompatible - the pins will slide destructively and will not fit",
        "The operating system works, but disables graphics rendering capabilities"
      ],
      correctIndex: 2,
      explanation: "Sockets are strictly manufacturer proprietary. Intel LGA and AMD AM5 are physically shaped entirely differently, making correct assembly impossible."
    }
  ];

  const handleSelectQuizAnswer = (idx: number) => {
    if (showAnswerFeedback) return;
    setSelectedAnswer(idx);
    setShowAnswerFeedback(true);
    if (idx === quizQuestions[currentQuizIndex].correctIndex) {
      setScore(prev => prev + 1);
    }
  };

  const handleNextQuiz = () => {
    setSelectedAnswer(null);
    setShowAnswerFeedback(false);
    if (currentQuizIndex < quizQuestions.length - 1) {
      setCurrentQuizIndex(prev => prev + 1);
    } else {
      setQuizFinished(true);
    }
  };

  const handleResetQuiz = () => {
    setCurrentQuizIndex(0);
    setSelectedAnswer(null);
    setShowAnswerFeedback(false);
    setScore(0);
    setQuizFinished(false);
  };

  return (
    <div className="space-y-6 text-xs animate-fade-in" id="pc-academy-section">
      {/* Intro Bannered Deck */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-850 to-blue-900 border border-slate-950 rounded-2xl p-6 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5 max-w-xl">
          <div className="flex items-center gap-1.5">
            <BookOpen className="w-4 h-4 text-blue-400" />
            <span className="font-mono text-[9px] font-bold tracking-widest text-blue-400 uppercase">Interactive Build Guide</span>
          </div>
          <h2 className="text-xl font-bold tracking-tight text-white font-sans">zycroft PC Academy</h2>
          <p className="text-slate-300 text-[11px] leading-relaxed">
            Welcome to the study lab! Mastering modern computer hardware will protect you from expensive physical mistakes, maximize your budget efficiency, and build confidence before handling real silicon.
          </p>
        </div>
        <div className="bg-slate-800/80 border border-slate-705 p-3.5 rounded-xl text-center shrink-0">
          <span className="block text-[10px] text-slate-400 font-mono font-bold tracking-wide uppercase">Academy Track</span>
          <span className="text-xl font-black text-amber-400 font-mono">100% Free</span>
          <span className="block text-[8px] text-slate-300 font-medium leading-none mt-1">Full Hardware Mastery</span>
        </div>
      </div>

      {/* Navigation Buttons for subsections */}
      <div className="flex border-b border-slate-200">
        {[
          { id: 'basics', label: 'Component Handbook', icon: Cpu },
          { id: 'steps', label: 'Physical Assembly Steps', icon: Wrench },
          { id: 'compatibility', label: 'Compatibility Masterclass', icon: Compass },
          { id: 'quiz', label: 'Hardware Knowledge Quiz', icon: HelpCircle }
        ].map((sec) => {
          const Icon = sec.icon;
          const isActive = activeSection === sec.id;
          return (
            <button
              key={sec.id}
              onClick={() => setActiveSection(sec.id as any)}
              className={`flex-1 py-3 px-2 border-b-2 text-center font-bold flex items-center justify-center gap-1.5 transition-all text-[11px] cursor-pointer ${
                isActive 
                  ? 'border-blue-600 text-blue-600 bg-blue-50/20' 
                  : 'border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{sec.label}</span>
            </button>
          );
        })}
      </div>

      {/* SECTION 1: COMPONENT HANDBOOK */}
      {activeSection === 'basics' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Left panel Selection sidebar */}
          <div className="md:col-span-4 bg-white border border-slate-200 rounded-2xl p-4 shadow-xs space-y-1.5">
            <span className="block text-[9px] font-extrabold text-slate-400 uppercase font-mono tracking-wider mb-2">
              Select Component Category
            </span>
            {Object.keys(partDetails).map((key) => {
              const active = selectedPart === key;
              return (
                <button
                  key={key}
                  onClick={() => setSelectedPart(key)}
                  className={`w-full text-left p-2.5 rounded-xl border transition-all flex items-center justify-between cursor-pointer ${
                    active 
                      ? 'bg-blue-600 text-white border-blue-700 font-bold shadow-sm' 
                      : 'bg-slate-50 border-slate-100 text-slate-700 hover:bg-slate-100/80 hover:border-slate-350'
                  }`}
                >
                  <span className="font-sans text-[11px]">{key}</span>
                  <ChevronRight className={`w-3.5 h-3.5 ${active ? 'text-white' : 'text-slate-400'}`} />
                </button>
              );
            })}
          </div>

          {/* Right panel Detail viewer */}
          <div className="md:col-span-8 bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex flex-col justify-between">
            {(() => {
              const target = partDetails[selectedPart];
              return (
                <div className="space-y-5">
                  <div className="flex items-center justify-between border-b border-slate-150 pb-3">
                    <div>
                      <h3 className="text-base font-extrabold text-slate-800 font-sans tracking-tight leading-none">
                        {target.name}
                      </h3>
                      <span className="text-[10px] text-slate-400 font-mono font-semibold block mt-1">
                        Workspace Component Handbook
                      </span>
                    </div>

                    <span className={`px-2.5 py-1 text-[9px] font-bold rounded-full font-mono uppercase tracking-wider ${
                      target.priority === 'Critical' 
                        ? 'bg-red-50 text-red-650 border border-red-200' 
                        : target.priority === 'High' 
                        ? 'bg-amber-50 text-amber-650 border border-amber-200' 
                        : 'bg-blue-50 text-blue-650 border border-blue-200'
                    }`}>
                      {target.priority} Priority
                    </span>
                  </div>

                  {/* Primary info block */}
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-[10px] font-extrabold font-mono text-slate-400 uppercase tracking-wider mb-1">
                        Core Role & Mission
                      </h4>
                      <p className="text-[11.5px] text-slate-750 font-medium leading-relaxed bg-slate-50 border border-slate-100 p-3.5 rounded-xl">
                        {target.role}
                      </p>
                    </div>

                    <div>
                      <h4 className="text-[10px] font-extrabold font-mono text-slate-400 uppercase tracking-wider mb-1">
                        Deep Dive Technical Explanation
                      </h4>
                      <p className="text-[11.5px] text-slate-650 font-medium leading-relaxed">
                        {target.explanation}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-slate-100">
                      {/* Thing to avoid */}
                      <div className="p-3 bg-rose-50/50 border border-rose-150 rounded-xl space-y-1">
                        <div className="flex items-center gap-1.5 text-rose-700">
                          <AlertTriangle className="w-3.5 h-3.5" />
                          <h5 className="font-bold font-sans text-[10.5px]">Beginner Mistakes to Avoid</h5>
                        </div>
                        <p className="text-[10px] text-rose-800 leading-relaxed font-semibold">
                          {target.mistakes}
                        </p>
                      </div>

                      {/* Golden advice */}
                      <div className="p-3 bg-emerald-50/50 border border-emerald-150 rounded-xl space-y-1">
                        <div className="flex items-center gap-1.5 text-emerald-700">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <h5 className="font-bold font-sans text-[10.5px]">The Golden Selection Rule</h5>
                        </div>
                        <p className="text-[10px] text-emerald-850 leading-relaxed font-semibold">
                          {target.goldenRule}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      )}

      {/* SECTION 2: PHYSICAL ASSEMBLY STEPS */}
      {activeSection === 'steps' && (
        <div className="space-y-5">
          <div className="bg-blue-50 border border-blue-200/65 rounded-xl p-4 flex gap-3 text-blue-900 leading-relaxed">
            <Info className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-blue-950 font-sans text-[11px]">The Gold Rule of PC Building: Test Before Case Install!</h4>
              <p className="text-[10px] text-blue-800 font-medium mt-0.5">
                Always compile your major cores (Motherboard, CPU, RAM, Cooler) flat on top of your motherboard box, plug in power, and test-trigger the system. It is much easier to isolate a hardware or memory mismatch on an open cardboard box than inside a crowded metal computer chassis!
              </p>
            </div>
          </div>

          {/* Sequential Timeline breakdown cards */}
          <div className="space-y-4">
            {assemblySteps.map((stepUnit) => (
              <div 
                key={stepUnit.step} 
                className="bg-white border border-slate-200 rounded-2xl p-5 hover:shadow-xs transition-all flex flex-col md:flex-row items-start gap-4"
              >
                {/* Visual Step bullet */}
                <div className="w-12 h-12 bg-slate-900 text-white rounded-xl flex items-center justify-center font-mono font-black text-lg shadow-sm border border-slate-950 shrink-0">
                  {stepUnit.step}
                </div>

                <div className="flex-1 space-y-2">
                  <h4 className="text-sm font-extrabold text-slate-800 font-sans tracking-tight">
                    {stepUnit.title}
                  </h4>
                  <p className="text-[11px] text-slate-650 leading-relaxed font-medium">
                    {stepUnit.actions}
                  </p>
                  
                  {/* Internal ProTip row */}
                  <div className="inline-flex gap-1.5 bg-amber-50/70 border border-amber-150 text-amber-900 text-[10px] py-1.5 px-3 rounded-lg font-medium">
                    <span className="font-extrabold font-mono text-amber-700">PRO ASSEMBLER TIP:</span>
                    <span className="text-amber-800">{stepUnit.proTip}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SECTION 3: COMPATIBILITY MASTERCLASS */}
      {activeSection === 'compatibility' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Intellectual socket matches */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4 shadow-xs">
            <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center border border-slate-200 text-blue-600 shrink-0">
              <Cpu className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h4 className="font-extrabold text-slate-800 text-sm tracking-tight">1. Motherboard Socket Standards</h4>
              <p className="text-slate-500 text-[10.5px] leading-relaxed mt-1.5 font-medium">
                The CPU sits in a proprietary pocket of matching sockets called **Land Grid Array (LGA)** or **Pin Grid Array (PGA)**.
              </p>
            </div>
            <div className="space-y-2 pt-2 border-t border-slate-100">
              <div className="flex justify-between text-[10px] font-mono select-none">
                <span className="text-slate-600 font-bold">AMD AM5:</span>
                <span className="text-slate-500 font-medium">Ryzen 7000/8000/9000 Series</span>
              </div>
              <div className="flex justify-between text-[10px] font-mono select-none">
                <span className="text-slate-600 font-bold">AMD AM4:</span>
                <span className="text-slate-500 font-medium">Ryzen 1000-5000 Series</span>
              </div>
              <div className="flex justify-between text-[10px] font-mono select-none">
                <span className="text-slate-600 font-bold">Intel LGA1700:</span>
                <span className="text-slate-500 font-medium">12th, 13th, 14th Gen Core</span>
              </div>
              <div className="flex justify-between text-[10px] font-mono select-none">
                <span className="text-slate-600 font-bold">Intel LGA1851:</span>
                <span className="text-slate-500 font-medium">Core Ultra Arrow Lake</span>
              </div>
            </div>
            <p className="text-[10px] text-amber-750 font-bold bg-amber-50 p-2.5 rounded-lg border border-amber-200">
              ⚠️ Sockets are structurally completely incompatible. An LGA1700 chip cannot be physically placed or forced into an AM5 socket layout.
            </p>
          </div>

          {/* Card 2: Cooling & Thermal Clearance (TDP) */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4 shadow-xs">
            <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center border border-slate-200 text-amber-500 shrink-0">
              <Flame className="w-5 h-5 text-orange-500" />
            </div>
            <div>
              <h4 className="font-extrabold text-slate-800 text-sm tracking-tight">2. CPU Thermal Design Power (TDP)</h4>
              <p className="text-slate-500 text-[10.5px] leading-relaxed mt-1.5 font-medium">
                TDP measures the heat output a component releases under intense loads, measured in watts (e.g., 65W, 125W, or 250W).
              </p>
            </div>
            <div className="space-y-2.5 pt-2 border-t border-slate-100 text-[11px] leading-relaxed font-semibold">
              <p className="text-slate-600">
                • High compute chips runs extremely hot. Fan air tower limits are generally saturated around 150W-200W thermal capacities.
              </p>
              <p className="text-slate-600">
                • If matching processors consume 250W under heavy rendering, you must deploy a 240mm or 360mm **Liquid AIO Exhaust Radiator** to prevent computer thermal throttling speeds.
              </p>
            </div>
            <p className="text-[10px] text-blue-750 font-bold bg-blue-50 p-2.5 rounded-lg border border-blue-200">
              💡 Always review maximum CPU cooler height and liquid fan support clearances on case dimension specifications!
            </p>
          </div>

          {/* Card 3: Memory Generation & Slots logic */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4 shadow-xs">
            <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center border border-slate-200 text-emerald-500 shrink-0">
              <Zap className="w-5 h-5 text-emerald-500" />
            </div>
            <div>
              <h4 className="font-extrabold text-slate-800 text-sm tracking-tight">3. RAM Generations & Channels</h4>
              <p className="text-slate-500 text-[10.5px] leading-relaxed mt-1.5 font-medium">
                DDR4 and DDR5 memory modules are strictly mechanically key slitted differently, making standard cross placements physically impossible.
              </p>
            </div>
            <div className="space-y-2 pt-2 border-t border-slate-100 text-[11px] leading-relaxed font-semibold">
              <p className="text-slate-600">
                • **DDR4 standard**: Traditional budget value. Operating speeds are typically 2400-3600MT/s.
              </p>
              <p className="text-slate-600">
                • **DDR5 standard**: The modern computing standard. Features higher data bandwidth of up to 5200-8000MT/s at reduced electrical voltages.
              </p>
            </div>
            <p className="text-[10px] text-emerald-750 font-bold bg-emerald-50 p-2.5 rounded-lg border border-emerald-200">
              🛠️ Rule of Thumb: Always buy matched capacities (e.g., a boxed pair of 2x16GB) to avoid system timing crashes on startup!
            </p>
          </div>
        </div>
      )}

      {/* SECTION 4: HARDWARE COMPATIBILITY QUIZ */}
      {activeSection === 'quiz' && (
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs max-w-2xl mx-auto space-y-6">
          {!quizFinished ? (
            <div className="space-y-5">
              {/* Question Header */}
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <span className="font-mono text-[9px] font-extrabold text-slate-400 uppercase tracking-widest">
                  PC ASSEMBLER CERTIFICATION — QUESTION {currentQuizIndex + 1} OF {quizQuestions.length}
                </span>
                <span className="text-xs font-bold text-blue-600 font-mono">
                  SCORE: {score} / {quizQuestions.length}
                </span>
              </div>

              {/* Active Question Title */}
              <h3 className="text-sm font-extrabold text-slate-800 font-sans leading-snug">
                {quizQuestions[currentQuizIndex].question}
              </h3>

              {/* Options array list button trigger map */}
              <div className="space-y-2.5 pt-1">
                {quizQuestions[currentQuizIndex].options.map((option, idx) => {
                  const isSelected = selectedAnswer === idx;
                  const isCorrectAnswer = idx === quizQuestions[currentQuizIndex].correctIndex;
                  
                  let buttonStyle = "border-slate-200 hover:border-slate-350 bg-slate-50/50 hover:bg-slate-50 text-slate-700";
                  if (showAnswerFeedback) {
                    if (isCorrectAnswer) {
                      buttonStyle = "border-emerald-500 bg-emerald-50 text-emerald-800 font-bold";
                    } else if (isSelected) {
                      buttonStyle = "border-rose-500 bg-rose-50 text-rose-800 font-bold";
                    } else {
                      buttonStyle = "border-slate-150 bg-white text-slate-400 opacity-60";
                    }
                  }

                  return (
                    <button
                      key={idx}
                      disabled={showAnswerFeedback}
                      onClick={() => handleSelectQuizAnswer(idx)}
                      className={`w-full text-left p-3.5 rounded-xl border text-[11px] leading-snug transition-all flex items-center justify-between cursor-pointer ${buttonStyle}`}
                    >
                      <span>{option}</span>
                      {showAnswerFeedback && isCorrectAnswer && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 ml-2" />
                      )}
                      {showAnswerFeedback && isSelected && !isCorrectAnswer && (
                        <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 ml-2" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Detailed Evaluation Feedback card banner */}
              {showAnswerFeedback && (
                <div className="bg-slate-900 text-white rounded-xl p-4 space-y-2 border border-slate-950 animate-fade-in">
                  <div className="flex items-center gap-1.5 font-bold text-slate-200">
                    <Award className="w-4 h-4 text-amber-400" />
                    <span className="text-[10px] font-mono tracking-wide uppercase text-amber-400">Academy Explanation Check</span>
                  </div>
                  <p className="text-[10.5px] text-slate-300 leading-relaxed font-medium">
                    {quizQuestions[currentQuizIndex].explanation}
                  </p>

                  <button
                    onClick={handleNextQuiz}
                    className="mt-3 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg text-[10px] transition-all cursor-pointer self-end shadow-sm"
                  >
                    {currentQuizIndex < quizQuestions.length - 1 ? 'Go to Next Question' : 'Finish Quiz & Review Results'}
                  </button>
                </div>
              )}
            </div>
          ) : (
            // Quiz completed view
            <div className="text-center py-8 space-y-5 animate-fade-in">
              <div className="w-16 h-16 bg-blue-50 border-2 border-dashed border-blue-200 rounded-full flex items-center justify-center mx-auto mb-2 text-blue-600">
                <Award className="w-8 h-8 text-blue-600 animate-bounce" />
              </div>

              <div className="space-y-2">
                <h3 className="text-base font-extrabold text-slate-800 font-sans tracking-tight">
                  Academy Quiz Completed!
                </h3>
                <p className="text-slate-500 text-[11px] max-w-sm mx-auto leading-relaxed">
                  Excellent work tackling the builder verification test! Consistent hardware research keeps physical build operations running smoothly.
                </p>
              </div>

              <div className="bg-slate-100 p-4 rounded-2xl max-w-xs mx-auto border border-slate-200 space-y-1 select-none">
                <span className="block text-[9px] font-mono font-bold text-slate-400 uppercase tracking-widest leading-none">Your Final Score</span>
                <span className="text-3xl font-black text-blue-600 font-mono block">
                  {score} / {quizQuestions.length}
                </span>
                <span className="text-[10px] text-slate-400 font-medium font-sans">
                  {score === quizQuestions.length ? "🎓 Elite Certified PC Builder Master!" : score >= 3 ? "👍 Decent Hardware Foundations!" : "📚 We suggest reviewing the Component Handbook again!"}
                </span>
              </div>

              <div className="pt-2">
                <button
                  onClick={handleResetQuiz}
                  className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-[10.5px] rounded-xl transition-all cursor-pointer inline-flex items-center gap-2 border border-slate-950 shadow-sm"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Retake the Quiz</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
