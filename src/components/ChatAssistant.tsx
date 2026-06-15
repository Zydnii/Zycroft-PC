import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send, Bot, User, Sparkles, HelpCircle } from 'lucide-react';
import { PCBuild, CategoryType, PCComponent } from '../types';

interface ChatMessage {
  id: string;
  sender: 'user' | 'ai' | 'system';
  text: string;
  timestamp: Date;
}

interface ChatAssistantProps {
  currentBuild: PCBuild;
  selectedCategory: CategoryType | null;
}

export default function ChatAssistant({ currentBuild, selectedCategory }: ChatAssistantProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'ai',
      text: "Hello! I am your contextual PC Build Assistant. Currently, I'm analyzing your progress in real-time. Feel free to ask me about socket matches, processor comparisons, cabinet dimensions, or power supply recommendations!",
      timestamp: new Date()
    }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [lastContext, setLastContext] = useState<CategoryType | null>(null);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to lowest message
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  // Context category mapping to human-readable names
  const getContextName = (cat: CategoryType | null) => {
    if (!cat) return 'General Workspace';
    switch (cat) {
      case 'CPU': return 'Motherboard Processor (CPU)';
      case 'Motherboard': return 'Motherboard Components';
      case 'Memory': return 'System memory (RAM)';
      case 'Video Card': return 'Graphics card (GPU)';
      case 'Storage': return 'Storage (M.2 NVMe)';
      case 'Case': return 'Chassis (Case)';
      case 'Power Supply': return 'Power Supply Unit (PSU)';
      case 'CPU Cooler': return 'CPU Cooler / Thermals';
      default: return cat;
    }
  };

  // Sense context changes whenever chat opens or when selectedCategory changes holding the modal
  useEffect(() => {
    if (isOpen && selectedCategory !== lastContext) {
      const categoryLabel = getContextName(selectedCategory);
      
      const partsConfigured = Object.entries(currentBuild).filter(([_, val]) => val !== null).length;
      
      let contextTip = '';
      if (selectedCategory === 'Motherboard') {
        const cpuAdded = currentBuild.CPU;
        if (cpuAdded) {
          contextTip = ` Since you've already added the **${cpuAdded.name}** to your build, I am checking for Motherboards with the exact **${cpuAdded.compatibility.socket || 'matching'} socket**!`;
        } else {
          contextTip = " Try to pick your Processor first, and I will automatically filter and guide you to compatible Motherboard chipsets.";
        }
      } else if (selectedCategory === 'CPU') {
        const moboAdded = currentBuild.Motherboard;
        if (moboAdded) {
          contextTip = ` I see you have the **${moboAdded.name}** configured. Make sure to choose a CPU that fits the **${moboAdded.compatibility.socket} socket** standard!`;
        } else {
          contextTip = " I suggest starting here! It is generally best to choose your CPU first to set the baseline socket architecture.";
        }
      } else if (selectedCategory === 'Memory') {
        const moboAdded = currentBuild.Motherboard;
        if (moboAdded) {
          contextTip = ` Your configured ${moboAdded.name} uses **${moboAdded.compatibility.ramType || 'DDR5'} RAM**. Ensure you select a memory kit with the same standard!`;
        }
      } else if (selectedCategory === 'Video Card') {
        const caseAdded = currentBuild.Case;
        if (caseAdded) {
          const maxGpuLength = caseAdded.compatibility.maxGpuLength || 320;
          contextTip = ` Keep an eye on lengths! Your chosen case support GPU clearance up to **${maxGpuLength}mm**.`;
        }
      } else if (selectedCategory === 'Power Supply') {
        const totalTDP = Object.values(currentBuild).reduce((acc, curr) => acc + (curr?.tdp || 0), 0);
        contextTip = ` Your current build estimated system power draw is **${totalTDP}W**. I suggest searching for PSUs with at least 150-200W of additional overhead.`;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `context-switch-${Date.now()}`,
          sender: 'system',
          text: `Sensed Context: Switched to ${categoryLabel}. ${partsConfigured}/8 parts selected so far.${contextTip}`,
          timestamp: new Date()
        }
      ]);
      setLastContext(selectedCategory);
    }
  }, [isOpen, selectedCategory, lastContext, currentBuild]);

  // Handle message sending
  const handleSendMessage = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputVal.trim()) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: inputVal,
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMsg]);
    const currInput = inputVal.toLowerCase();
    setInputVal('');

    // Simulated typing thinking delay
    setTimeout(() => {
      const responseText = processMockAI(currInput, selectedCategory, currentBuild);
      setMessages((prev) => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          sender: 'ai',
          text: responseText,
          timestamp: new Date()
        }
      ]);
    }, 600);
  };

  // Intelligent Context-Aware Mock AI Responder
  const processMockAI = (query: string, category: CategoryType | null, build: PCBuild): string => {
    const totalTDP = Object.values(build).reduce((acc, curr) => acc + (curr?.tdp || 0), 0);
    const addedParts = Object.values(build).filter(Boolean) as PCComponent[];
    const partsCount = addedParts.length;

    // Currency Conversion Helper
    const toTWD = (usd: number) => `NT$ ${Math.round(usd * 30).toLocaleString('zh-TW')}`;

    // 1. Motherboard specific query contexts
    if (category === 'Motherboard') {
      if (query.includes('b650') || query.includes('x670') || query.includes('chipset') || query.includes('difference')) {
        return "Ah, standard AM5 AMD motherboard chipsets standard comparison!\n\n" +
          "• **B650 / B650E**: Excellent mainstream value. It offers ample PCIe 4.0 lanes (B650E offers full PCIe 5.0 graphics/storage lanes) alongside stable VRM power phases. Perfect for Ryzen 7800X3D builds without breaking the bank!\n" +
          "• **X670 / X670E**: Premium high-end standard. Dual-chipset bridge logic gives double the high-speed high-bandwidth USB and SATA interfaces, heavy-duty multi-phase power modules for intensive overclocking, and mandatory PCIe Gen 5 lanes.\n\n" +
          "For general gaming and everyday tasks, a robust B650 Tomahawk or Aorus Elite is perfect. Choose X670 only if you need tons of professional storage expansion slots.";
      }
      if (query.includes('socket') || query.includes('lga') || query.includes('am5')) {
        return "Socket connectivity is vital! Intel has **LGA1700** (12th-14th Gen Core) and **LGA1851** (Core Ultra series). AMD has **AM5** (Ryzen 7000/8500/9000). They are structurally incompatible physically — placing an LGA1700 processor in an AM5 socket is impossible! Sensed context checks filter list options automatically.";
      }
    }

    // 2. CPU / Processor spec matches
    if (category === 'CPU') {
      if (query.includes('intel') || query.includes('amd') || query.includes('ryzen') || query.includes('gaming')) {
        return "Excellent processor query! Here's the gaming outlook:\n\n" +
          "• **AMD Ryzen 7 7800X3D** is arguably the best gaming silicon on the market today. Its massive 3D V-Cache boosts frame rates with incredible thermal efficiency.\n" +
          "• **Intel Core i7-13700K / 14700K / Gen 14** provide superior productivity performance (for premium rendering, compiling, video production) alongside dual performance (P-cores) and efficiency (E-cores) architecture.\n" +
          "• Make sure to pair high-end processors with compatible CPU Coolers, since they can easily run up to 100W-250W TDP and generate extreme heat.";
      }
    }

    // 3. GPU Length & Case clearance checks
    if (category === 'Video Card' || category === 'Case') {
      if (query.includes('clearance') || query.includes('length') || query.includes('gpu') || query.includes('fit')) {
        const casePart = build.Case;
        const gpuPart = build['Video Card'];
        
        let customStatus = '';
        if (casePart && gpuPart) {
          const caseMax = casePart.compatibility.maxGpuLength || 320;
          const gpuLen = gpuPart.compatibility.gpuLength || 300;
          const gap = caseMax - gpuLen;
          customStatus = `Currently, in your configured build, your selected **${gpuPart.name}** is **${gpuLen}mm** long and your **${casePart.name}** case supports up to **${caseMax}mm**. That leaves a ${gap >= 0 ? `healthy clearance gap of **${gap}mm**!` : `dangerous physical conflict of **${Math.abs(gap)}mm**!`}`;
        } else {
          customStatus = "Ensure you check the maximum GPU clearance specification in your Case dimensions sheet: most cases hold card lengths up to 320mm-340mm, whereas triple-fan GPUs exceed 300mm.";
        }
        return `GPU clearance and physical spacing check!\n\n${customStatus}\n\nOur system warns you with explicit safety notifications if card dimensions overrun chassis internal mounting spaces. Let me know if you would like me to review PSU outputs!`;
      }
    }

    // 4. Power Supply / Overhead calculations
    if (query.includes('power') || query.includes('wattage') || query.includes('psu') || query.includes('electricity') || query.includes('heavy')) {
      const psu = build['Power Supply'];
      if (psu) {
        const psuOutput = psu.compatibility.wattageOutput || 500;
        const margin = psuOutput - totalTDP;
        return `Let's inspect your current power specs!\n\nYour active components draw a total estimated TDP load of **${totalTDP}W**. Your chosen PSUs provides **${psuOutput}W**.\n\n• **Direct Margin**: ${margin}W of overhead.${margin < 100 ? " WARNING: Having less than 100W headroom is tight! Electrical peak transients could trigger power supply safety shutdowns." : " You have sufficient overhead! Your build will run stable under heavy gaming and rendering loads."}`;
      } else {
        return `Estimated total power draw for items added is **${totalTDP}W** so far. When you select a Power Supply (PSU), I calculate if it leaves sufficient electrical headroom. Best practices suggest adding about 150W-200W of wattage buffer above the total combined components' TDP to prevent unexpected transient power crashes!`;
      }
    }

    // 5. Build compatibility analyzer
    if (query.includes('compatibility') || query.includes('check') || query.includes('my build') || query.includes('is it ok') || query.includes('ok')) {
      if (partsCount === 0) {
        return "Your PC Build configuration checklist is currently empty. Click on 'Desktop Home' -> 'Start Build Workspace' and add parts to get customized physical and structural checks!";
      }

      const activeNames = addedParts.map(p => `• ${p.category}: ${p.name} (${toTWD(p.price)})`).join('\n');
      const totalCostUsd = addedParts.reduce((acc, curr) => acc + curr.price, 0);

      let conflictText = "✅ **Congratulations!** Your build has zero active structural errors! Socket types match, RAM types are physical perfect fits, and physical lengths align.";
      const errList = [];
      
      // Let's deduce logical conflicts manually for custom replies
      if (build.CPU && build.Motherboard && build.CPU.compatibility.socket !== build.Motherboard.compatibility.socket) {
        errList.push(`• Socket mismatch! Processor ${build.CPU.name} uses ${build.CPU.compatibility.socket}, but your motherboard handles ${build.Motherboard.compatibility.socket}.`);
      }
      if (build.Motherboard && build.Memory && build.Motherboard.compatibility.ramType !== build.Memory.compatibility.ramType) {
        errList.push(`• RAM type mismatch! Motherboard is configured only for ${build.Motherboard.compatibility.ramType}, while memory is ${build.Memory.compatibility.ramType}.`);
      }
      if (build.Case && build.Motherboard) {
        // Assume simple form factor hierarchy for demonstration
        const caseF = build.Case.compatibility.formFactor || 'ATX';
        const moboF = build.Motherboard.compatibility.formFactor || 'ATX';
        if (moboF === 'ATX' && caseF === 'Mini-ITX') {
          errList.push(`• Form Factor sizing mismatch! The spacious ${build.Motherboard.name} (ATX size) cannot fit into the physical chassis limits of Case ${build.Case.name} (Mini-ITX limits).`);
        }
      }

      if (errList.length > 0) {
        conflictText = `⚠️ **We found compatibility conflicts in your build!**\n\n${errList.join('\n')}\n\nYou can click 'Replace' or modify conflicting components relative to motherboard standards.`;
      }

      return `Analyzing your **${partsCount}** configured parts:\n\n${activeNames}\n\n**Total Configured Cost:** ${toTWD(totalCostUsd)}\n**Combined Thermal Draw:** ${totalTDP}W\n\n${conflictText}`;
    }

    // 6. Sockets match comparison
    if (query.includes('socket') || query.includes('lga1700') || query.includes('am5') || query.includes('slot')) {
      return "Sockets align and stabilize critical connectivity!\n\n" +
        "• **AM5**: Current AMD socket for Ryzen 7000/9000. Features land grid array pin alignment on raw motherboard chassis rather than CPU backings.\n" +
        "• **LGA1700**: Intel standard for 12th/13th/14th gen processors. Very popular and reliable.\n" +
        "• **LGA1851**: Modern Intel socket for Arrow Lake processors.\n\n" +
        "Our builder filters options instantly to prevent mismatch errors. Let me know if you would like custom advice on any chosen components!";
    }

    // 7. Standard generic responses
    if (query.includes('hello') || query.includes('hi') || query.includes('hey') || query.includes('anyone')) {
      return `Hello! Sensed context reports you are browsing **${getContextName(category)}** with **${partsCount} of 8** component slots configured. Ask me questions like:\n\n` +
        "• 'What is the difference between B650 and X670?'\n" +
        "• 'Is my current build compatible?'\n" +
        "• 'Check physical length clearances for my graphics cards'\n" +
        "• 'Explain LGA1700 vs AM5 socket standards'";
    }

    if (query.includes('thank') || query.includes('awesome') || query.includes('perfect') || query.includes('great')) {
      return "You're extremely welcome! I am always here to verify your silicon rigs. Let me know what you want to check next!";
    }

    // General fallback
    return `That's a great question regarding build construction! Currently, you have **${partsCount}** part slots added to your list, costing a total of ${toTWD(addedParts.reduce((a,c)=>a+c.price, 0))}.\n\nIf you have questions about socket compatibility, RAM DDR4/DDR5 standards, or cooling tolerances for your active category (${getContextName(category)}), feel free to let me know, and I will check your active parts instantly!`;
  };

  return (
    <div className="fixed bottom-6 right-6 z-[60] flex flex-col items-end">
      {/* Floating Chat Panel Widget Overlay */}
      {isOpen && (
        <div 
          className="w-[380px] sm:w-[410px] h-[520px] bg-white rounded-2xl border border-slate-200 shadow-2xl flex flex-col overflow-hidden mb-4 animate-fade-in text-xs font-sans"
          id="pc-chat-overlay"
        >
          {/* Header */}
          <div className="bg-slate-900 px-4 py-3.5 flex items-center justify-between text-white border-b border-slate-950 shrink-0">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center text-white">
                <Sparkles className="w-4 h-4 text-white hover:rotate-12 transition-transform" />
              </div>
              <div>
                <h4 className="font-bold text-sm tracking-tight leading-none text-white">zycroft PC AI</h4>
                <div className="flex items-center gap-1 mt-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span className="text-[9px] text-slate-300 font-medium tracking-wide uppercase font-mono">
                    Context: {selectedCategory ? selectedCategory : 'General Workspace'}
                  </span>
                </div>
              </div>
            </div>
            
            <button 
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              id="close-chat-widget"
              title="Close Assistant"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Sensed context sub-banner info */}
          <div className="bg-blue-50/50 px-4 py-2 border-b border-slate-100/90 text-[10px] text-slate-600 flex items-center gap-1.5 shrink-0 select-none">
            <span className="font-bold font-mono text-[9px] uppercase tracking-wider text-blue-600 bg-blue-100 px-1.5 py-0.5 rounded border border-blue-200">ACTIVE LOGIC:</span>
            <span className="truncate font-medium">Monitoring {selectedCategory ? `category Selection for "${selectedCategory}"` : 'workspace setup & components'}</span>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-slate-50/75">
            {messages.map((msg) => {
              if (msg.sender === 'system') {
                return (
                  <div key={msg.id} className="p-2.5 rounded-xl bg-blue-100/40 border border-blue-150 text-[10px] text-slate-700 leading-relaxed max-w-[95%] mx-auto">
                    <p className="font-mono font-bold text-blue-700 uppercase tracking-widest text-[8px] mb-0.5">💻 System Signal Sensed</p>
                    <div dangerouslySetInnerHTML={{ __html: msg.text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                  </div>
                );
              }

              const isAI = msg.sender === 'ai';
              return (
                <div key={msg.id} className={`flex gap-2.5 max-w-[85%] ${isAI ? 'mr-auto' : 'ml-auto flex-row-reverse'}`}>
                  {/* Avatar bubble */}
                  <div className={`w-8 h-8 rounded-full shrink-0 flex items-center justify-center border font-semibold ${
                    isAI 
                      ? 'bg-blue-50 text-blue-600 border-blue-200' 
                      : 'bg-slate-900 text-white border-slate-950'
                  }`}>
                    {isAI ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
                  </div>

                  {/* Bubble text */}
                  <div className={`p-3 rounded-2xl leading-relaxed whitespace-pre-line text-slate-800 ${
                    isAI 
                      ? 'bg-white rounded-tl-sm border border-slate-200 shadow-xs' 
                      : 'bg-blue-600 text-white rounded-tr-sm shadow-xs'
                  }`}>
                    {/* Convert bold tags simple helper parser */}
                    <div className={!isAI ? 'text-white' : ''} dangerouslySetInnerHTML={{ 
                      __html: msg.text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') 
                    }} />
                    
                    <span className={`block text-[9px] mt-1 font-mono text-right select-none ${
                      isAI ? 'text-slate-400' : 'text-blue-200/90'
                    }`}>
                      {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              );
            })}
            <div ref={messagesEndRef} />
          </div>

          {/* Actions & Preset Prompts for immediate satisfaction */}
          <div className="px-4 py-2 border-t border-slate-100 bg-white flex flex-wrap gap-1.5 shrink-0 select-none">
            <button 
              onClick={() => {
                setInputVal("Is my current build compatible?");
                setTimeout(() => handleSendMessage(), 100);
              }}
              className="px-2 py-1 bg-slate-100 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 rounded text-[10px] text-slate-600 border border-slate-200 transition-all font-semibold cursor-pointer"
            >
              🔍 Check Compatibility
            </button>
            {selectedCategory === 'Motherboard' && (
              <button 
                onClick={() => {
                  setInputVal("What is the difference between B650 and X670?");
                  setTimeout(() => handleSendMessage(), 100);
                }}
                className="px-2 py-1 bg-slate-100 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 rounded text-[10px] text-slate-600 border border-slate-200 transition-all font-semibold cursor-pointer"
              >
                🔬 Compare B650 vs X670
              </button>
            )}
            {selectedCategory === 'CPU' && (
              <button 
                onClick={() => {
                  setInputVal("Which processors are best for gaming?");
                  setTimeout(() => handleSendMessage(), 100);
                }}
                className="px-2 py-1 bg-slate-100 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 rounded text-[10px] text-slate-600 border border-slate-200 transition-all font-semibold cursor-pointer"
              >
                🎮 Gaming CPUs
              </button>
            )}
          </div>

          {/* Input Form */}
          <form 
            onSubmit={handleSendMessage}
            className="p-3 border-t border-slate-200 bg-slate-50 flex items-center gap-2 shrink-0"
          >
            <input 
              type="text"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder={
                selectedCategory 
                  ? `Ask a question about ${selectedCategory}...` 
                  : "How can I help you build your rig today?"
              }
              className="flex-1 min-w-0 bg-white border border-slate-250 outline-none focus:border-blue-500 rounded-xl px-3 py-2 text-xs text-slate-800 shadow-inner"
              id="chat-user-text-input"
            />
            <button 
              type="submit"
              disabled={!inputVal.trim()}
              className="p-2 bg-blue-600 text-white rounded-xl shadow-sm hover:bg-blue-500 transition-all disabled:bg-slate-205 disabled:text-slate-400 disabled:shadow-none hover:shadow-blue-500/10 active:scale-95 cursor-pointer"
              id="chat-send-message-btn"
              title="Send Message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Circle Floating Chat Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`w-14 h-14 rounded-full shadow-2xl flex items-center justify-center transition-all cursor-pointer relative hover:scale-105 active:scale-95 border ${
          isOpen 
            ? 'bg-slate-900 text-white border-slate-950 hover:bg-slate-850' 
            : 'bg-blue-600 text-white border-blue-700 hover:bg-blue-500 hover:shadow-blue-600/30 ring-4 ring-blue-500/15'
        }`}
        id="floating-chat-trigger"
        title="Ask zycroft PC AI Helper"
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <>
            <MessageSquare className="w-6 h-6" />
            {/* Soft pulsing green glowing activity dot */}
            <span className="absolute top-1 right-1 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white animate-pulse"></span>
          </>
        )}
      </button>
    </div>
  );
}
