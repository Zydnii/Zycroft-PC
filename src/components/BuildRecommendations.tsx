import React, { useState, useMemo } from 'react';
import { PCBuild, PCComponent, CategoryType } from '../types';
import { 
  Gamepad2, 
  Video, 
  Briefcase, 
  Brain, 
  Cpu, 
  Check, 
  Wrench, 
  ArrowRight, 
  Sparkles, 
  PiggyBank, 
  TrendingUp, 
  Crown,
  ChevronRight,
  Info
} from 'lucide-react';

interface BuildRecommendationsProps {
  components: PCComponent[];
  onApplyBuild: (build: PCBuild) => void;
}

type UseCaseType = 'gaming' | 'streaming' | 'productivity' | 'ai';
type BudgetTier = 'budget' | 'balanced' | 'enthusiast';
type PlatformPreference = 'amd' | 'intel';

interface RecommendedPreset {
  title: string;
  description: string;
  useCase: UseCaseType;
  budgetTier: BudgetTier;
  platform: PlatformPreference;
  parts: { [key in CategoryType]: string }; // Map of Category -> Component ID
  highlights: string[];
}

export default function BuildRecommendations({ components, onApplyBuild }: BuildRecommendationsProps) {
  const [activeUseCase, setActiveUseCase] = useState<UseCaseType>('gaming');
  const [activeBudget, setActiveBudget] = useState<BudgetTier>('balanced');
  const [activePlatform, setActivePlatform] = useState<PlatformPreference>('amd');
  const [appliedSuccess, setAppliedSuccess] = useState(false);

  // Define curated, highly compatible, verified hardware blueprints matching actual component IDs from stubComponents
  const presets: RecommendedPreset[] = [
    // ================= GAMING PRESETS =================
    {
      title: "Budget Level-Up Gaming Rig",
      description: "Optimized for maximum framerates per dollar in 1080p and entry 1440p gaming. Excellent thermals with efficient power draws.",
      useCase: 'gaming',
      budgetTier: 'budget',
      platform: 'amd',
      parts: {
        CPU: 'cpu-amd-5600x',
        Motherboard: 'mobo-asrock-b550m-itx',
        Memory: 'ram-gskill-ddr4-16gb',
        'Video Card': 'gpu-msi-4060-itx',
        Storage: 'storage-crucial-mx500',
        Case: 'case-nzxt-h210',
        'Power Supply': 'psu-evga-500w',
        'CPU Cooler': 'cooler-noctua-nhd15'
      },
      highlights: [
        "Consistent 100+ FPS in Esports titles (Valorant, Apex, League)",
        "Ultra-compact ITX form factor to fit any desktop margin space",
        "Extremely power-efficient, total TWD cost of operation is minimized"
      ]
    },
    {
      title: "Value King Intel Gaming Core",
      description: "A fantastic budget alternative utilizing Intel's highly stable Alder Lake LGA1700 standard, DDR4 architecture and high-performance air cooling.",
      useCase: 'gaming',
      budgetTier: 'budget',
      platform: 'intel',
      parts: {
        CPU: 'cpu-intel-12400f',
        Motherboard: 'mobo-gigabyte-h610m-d4',
        Memory: 'ram-gskill-ddr4-16gb',
        'Video Card': 'gpu-msi-4060-itx',
        Storage: 'storage-crucial-mx500',
        Case: 'case-nzxt-h210',
        'Power Supply': 'psu-evga-500w',
        'CPU Cooler': 'cooler-noctua-nhd15'
      },
      highlights: [
        "Reliable Intel 6-Core processor handles high performance loads",
        "GeForce DLSS 3 support unlocks modern ray-traced graphics",
        "Cost-effective setup leaves budget for premium monitors or gear"
      ]
    },
    {
      title: "Mainstream Champion Gaming Rig",
      description: "The absolute sweet spot for 1440p ultra gaming. Employs AMD's class-leading gaming CPU alongside DDR5 tech.",
      useCase: 'gaming',
      budgetTier: 'balanced',
      platform: 'amd',
      parts: {
        CPU: 'cpu-amd-7800x3d',
        Motherboard: 'mobo-msi-b650-gaming-plus',
        Memory: 'ram-corsair-ddr5-32gb',
        'Video Card': 'gpu-asus-4060ti-rog',
        Storage: 'storage-samsung-990pro',
        Case: 'case-lianli-o11d',
        'Power Supply': 'psu-corsair-rm850e',
        'CPU Cooler': 'cooler-noctua-nhd15'
      },
      highlights: [
        "Ryzen 7800X3D provides class-defining games rendering performance",
        "Spacious ATX form factor handles future storage expansion comfortably",
        "DDR5 RAM runs at high frequencies with minimal application lag"
      ]
    },
    {
      title: "Intense Balanced Intel Gaming Rig",
      description: "Powered by Intel Core 13th Gen, optimized to strike a fine balance between heavy daily gaming workloads and multi-tasking workspace needs.",
      useCase: 'gaming',
      budgetTier: 'balanced',
      platform: 'intel',
      parts: {
        CPU: 'cpu-intel-13700k',
        Motherboard: 'mobo-msi-b760-tomahawk',
        Memory: 'ram-corsair-ddr5-32gb',
        'Video Card': 'gpu-asus-4060ti-rog',
        Storage: 'storage-samsung-990pro',
        Case: 'case-lianli-o11d',
        'Power Supply': 'psu-corsair-rm850e',
        'CPU Cooler': 'cooler-liquid-bequiet-240'
      },
      highlights: [
        "Intel Hybrid Core architecture manages background streams efficiently",
        "240mm liquid AIO cooling keeps thermal margins low under pressure",
        "32GB DDR5 dual-channel memory is optimal for high workload stability"
      ]
    },
    {
      title: "Dominator Ultra 4K Gaming Rig",
      description: "The dream silicon showcase. Handles 4K ray tracing, cinematic performance, and ultra-high framerates without sweat.",
      useCase: 'gaming',
      budgetTier: 'enthusiast',
      platform: 'amd',
      parts: {
        CPU: 'cpu-amd-9800x3d',
        Motherboard: 'mobo-msi-x870e-tomahawk',
        Memory: 'ram-corsair-ddr5-32gb',
        'Video Card': 'gpu-nvidia-4080super',
        Storage: 'storage-samsung-990pro',
        Case: 'case-lianli-o11d',
        'Power Supply': 'psu-corsair-rm850e',
        'CPU Cooler': 'cooler-liquid-bequiet-240'
      },
      highlights: [
        "Powered by AMD's brand new premium Ryzen 9800X3D gaming standard",
        "GeForce RTX 4080 Super conquers hardware ray-tracing and DLSS 3.5 Frame Gen",
        "Next-gen MSI X870E motherboard supports ultra-fast USB4 capabilities"
      ]
    },
    {
      title: "Apex Beast Intel 4K Powerhouse",
      description: "A legendary enthusiast build utilizing Intel Core Ultra Series 2 Arrow Lake CPU coupled with top-tier components for ultra performance.",
      useCase: 'gaming',
      budgetTier: 'enthusiast',
      platform: 'intel',
      parts: {
        CPU: 'cpu-intel-285k',
        Motherboard: 'mobo-asus-maximus-z890',
        Memory: 'ram-corsair-ddr5-32gb',
        'Video Card': 'gpu-nvidia-4080super',
        Storage: 'storage-samsung-990pro',
        Case: 'case-lianli-o11d',
        'Power Supply': 'psu-corsair-rm850e',
        'CPU Cooler': 'cooler-liquid-bequiet-240'
      },
      highlights: [
        "Equipped with flagship Intel Core Ultra 9 285K processor",
        "ASUS ROG Maximus Z890 Hero provides class leading power-delivery margins",
        "Perfect enthusiast showcase utilizing gorgeous premium design standards"
      ]
    },

    // ================= STREAMING PRESETS =================
    {
      title: "Content Starter Studio Rig",
      description: "A budget friendly setup optimized for streamers and video editors starting their content journey. Dual encoding capable.",
      useCase: 'streaming',
      budgetTier: 'budget',
      platform: 'amd',
      parts: {
        CPU: 'cpu-amd-7600x',
        Motherboard: 'mobo-msi-b650-gaming-plus',
        Memory: 'ram-corsair-ddr5-32gb',
        'Video Card': 'gpu-msi-4060-itx',
        Storage: 'storage-samsung-990pro',
        Case: 'case-nzxt-h210',
        'Power Supply': 'psu-corsair-rm850e',
        'CPU Cooler': 'cooler-noctua-nhd15'
      },
      highlights: [
        "DDR5 platform compatibility ensures future proof workspace upgrades",
        "RTX series graphics cards support real-time NVIDIA broadcast noise filters",
        "High-Read NVMe speeds handle 4K video scrubbing smoothly"
      ]
    },
    {
      title: "Intel Entry Studio Streamer",
      description: "Intel QuickSync integration provides dual hardware encode options, making it a dream for streamers looking to broadcast lag-free gameplay.",
      useCase: 'streaming',
      budgetTier: 'budget',
      platform: 'intel',
      parts: {
        CPU: 'cpu-intel-13400f',
        Motherboard: 'mobo-msi-b760-tomahawk',
        Memory: 'ram-corsair-ddr5-32gb',
        'Video Card': 'gpu-msi-4060-itx',
        Storage: 'storage-samsung-990pro',
        Case: 'case-nzxt-h210',
        'Power Supply': 'psu-corsair-rm850e',
        'CPU Cooler': 'cooler-noctua-nhd15'
      },
      highlights: [
        "Intel multi-thread core split handles background software and widgets",
        "Broadcasting/Recording latency is minimized with safe DDR5 channels",
        "Extremely reliable performance margins for prolonged broadcast sessions"
      ]
    },
    {
      title: "Professional Streamer & Video Rig",
      description: "The ideal creator rig. Effortless 4K 60FPS streaming + rendering output capability in a balanced cost package.",
      useCase: 'streaming',
      budgetTier: 'balanced',
      platform: 'amd',
      parts: {
        CPU: 'cpu-amd-7950x3d',
        Motherboard: 'mobo-msi-b650-gaming-plus',
        Memory: 'ram-corsair-ddr5-32gb',
        'Video Card': 'gpu-asus-4060ti-rog',
        Storage: 'storage-samsung-990pro',
        Case: 'case-lianli-o11d',
        'Power Supply': 'psu-corsair-rm850e',
        'CPU Cooler': 'cooler-liquid-bequiet-240'
      },
      highlights: [
        "AMD 16-Core/32-Thread Ryzen 7950X3D manages high rendering pipelines easily",
        "Liquid AIO cooler keeps workspace silent, avoiding mic pick-up feedback",
        "Premium Samsung 990 Pro SSD operates workspace caches with supreme speeds"
      ]
    },
    {
      title: "Creative Engine Intel Core Creator",
      description: "Curated with Intel Core i7-14750K, providing exceptional multi-core performance optimized specifically for Adobe Creative Suite & heavy rendering.",
      useCase: 'streaming',
      budgetTier: 'balanced',
      platform: 'intel',
      parts: {
        CPU: 'cpu-intel-14700k',
        Motherboard: 'mobo-gigabyte-z790-ice',
        Memory: 'ram-corsair-ddr5-32gb',
        'Video Card': 'gpu-asus-4060ti-rog',
        Storage: 'storage-samsung-990pro',
        Case: 'case-lianli-o11d',
        'Power Supply': 'psu-corsair-rm850e',
        'CPU Cooler': 'cooler-liquid-bequiet-240'
      },
      highlights: [
        "Intel Core i7-14700K boasts 20 total cores for heavy Premiere exports",
        "Gigabyte Z790 ICE provides matching ice-white premium aesthetics",
        "NVIDIA CUDA technology accelerates workflow in 3D modeling standard programs"
      ]
    },
    {
      title: "Omni-Studio Mega Creator Setup",
      description: "Built for creators who run multiple cameras, hardware audio decks, capture cards, and virtual assets simultaneously. Absolute peak bandwidth.",
      useCase: 'streaming',
      budgetTier: 'enthusiast',
      platform: 'amd',
      parts: {
        CPU: 'cpu-amd-9950x',
        Motherboard: 'mobo-msi-x870e-tomahawk',
        Memory: 'ram-corsair-ddr5-32gb',
        'Video Card': 'gpu-nvidia-4080super',
        Storage: 'storage-samsung-990pro',
        Case: 'case-lianli-o11d',
        'Power Supply': 'psu-corsair-rm850e',
        'CPU Cooler': 'cooler-liquid-bequiet-240'
      },
      highlights: [
        "Flagship AMD Zen 5 9950X processor has unmatched multi-threaded power",
        "MSI X870E Motherboard features high bandwidth USB4/WiFi 7 standards",
        "Dual hardware encoders (AV1, NVENC) guarantee elite stream quality"
      ]
    },
    {
      title: "The Ultimate Editor Intel Station",
      description: "Combines 24-core Intel 14th gen architecture with premium specs for zero-delay high latency 6K RAW editing setups.",
      useCase: 'streaming',
      budgetTier: 'enthusiast',
      platform: 'intel',
      parts: {
        CPU: 'cpu-intel-14900k',
        Motherboard: 'mobo-asus-z790-e',
        Memory: 'ram-corsair-ddr5-32gb',
        'Video Card': 'gpu-nvidia-4080super',
        Storage: 'storage-samsung-990pro',
        Case: 'case-lianli-o11d',
        'Power Supply': 'psu-corsair-rm850e',
        'CPU Cooler': 'cooler-liquid-bequiet-240'
      },
      highlights: [
        "Core i9-14900K maintains top-tier speeds up to 6.0 GHz",
        "ASUS ROG Z790-E delivers extreme electrical power standard stability",
        "Unfazed by massive footage tracks, real-time audio mixers & broadcast rigs"
      ]
    },

    // ================= PRODUCTIVITY PRESETS =================
    {
      title: "Steady TWD Value Office Office PC",
      description: "A budget productivity powerhouse. Reliable, super quiet, and consumes very little power. Keeps workstation costs low.",
      useCase: 'productivity',
      budgetTier: 'budget',
      platform: 'amd',
      parts: {
        CPU: 'cpu-amd-17800x3d', // Fallback AM4
        Motherboard: 'mobo-msi-b550m-pro',
        Memory: 'ram-gskill-ddr4-16gb',
        'Video Card': 'gpu-msi-4060-itx',
        Storage: 'storage-crucial-mx500',
        Case: 'case-nzxt-h210',
        'Power Supply': 'psu-evga-500w',
        'CPU Cooler': 'cooler-noctua-nhd15'
      },
      highlights: [
        "Balanced multi-core output is ideal for Excel, Web, coding",
        "Heavy air tower from Noctua provides dead-silent operating profiles",
        "Fits securely on smaller office desks or workspace margins"
      ]
    },
    {
      title: "Intel Silent Office / Code Rig",
      description: "Ideal for professional software development, heavy compiling, data crunching, and Excel sheets. Keeps ambient decibels quiet.",
      useCase: 'productivity',
      budgetTier: 'budget',
      platform: 'intel',
      parts: {
        CPU: 'cpu-intel-12400f',
        Motherboard: 'mobo-gigabyte-h610m-d4',
        Memory: 'ram-gskill-ddr4-16gb',
        'Video Card': 'gpu-msi-4060-itx',
        Storage: 'storage-crucial-mx500',
        Case: 'case-nzxt-h210',
        'Power Supply': 'psu-evga-500w',
        'CPU Cooler': 'cooler-noctua-nhd15'
      },
      highlights: [
        "Quiet fans minimize office noise distraction",
        "Reliable multi-tasking on dual displays via digital outputs",
        "Fast startup times optimized by active SSD controllers"
      ]
    },
    {
      title: "Professional Developer Workstation",
      description: "Engineered for local container virtualization, backend testing, complex multi-threaded CAD applications, and large-scale compiling.",
      useCase: 'productivity',
      budgetTier: 'balanced',
      platform: 'amd',
      parts: {
        CPU: 'cpu-amd-9700x',
        Motherboard: 'mobo-msi-b650-gaming-plus',
        Memory: 'ram-corsair-ddr5-32gb',
        'Video Card': 'gpu-msi-4060-itx',
        Storage: 'storage-samsung-990pro',
        Case: 'case-lianli-o11d',
        'Power Supply': 'psu-corsair-rm850e',
        'CPU Cooler': 'cooler-noctua-nhd15'
      },
      highlights: [
        "Brand new AMD 9700X Zen 5 CPU handles complex compiling at 65W TDP",
        "Optimal 32GB RAM capacity guarantees stable local server simulation",
        "Ultra fast PCIe 4.0 storage facilitates massive database read-writes"
      ]
    },
    {
      title: "Data Cruncher Workstation Intel",
      description: "With 20 logical threads and robust DDR5 compatibility, this station executes complex math, statistical scripting, and multitasking workspaces with absolute ease.",
      useCase: 'productivity',
      budgetTier: 'balanced',
      platform: 'intel',
      parts: {
        CPU: 'cpu-intel-14700k',
        Motherboard: 'mobo-msi-b760-tomahawk',
        Memory: 'ram-corsair-ddr5-32gb',
        'Video Card': 'gpu-msi-4060-itx',
        Storage: 'storage-samsung-990pro',
        Case: 'case-lianli-o11d',
        'Power Supply': 'psu-corsair-rm850e',
        'CPU Cooler': 'cooler-liquid-bequiet-240'
      },
      highlights: [
        "Intel Thread Director balances background workloads beautifully",
        "Quiet and reliable liquid cooling for constant heavy math routines",
        "Generous PCI/M.2 expandability margins on B760 motherboard architecture"
      ]
    },
    {
      title: "Heavy Engineering / 3D Render Station",
      description: "Absolute performance standard for architecture, 3D photorealistic rendering, massive simulations, and video pipelines.",
      useCase: 'productivity',
      budgetTier: 'enthusiast',
      platform: 'amd',
      parts: {
        CPU: 'cpu-amd-9950x',
        Motherboard: 'mobo-msi-x870e-tomahawk',
        Memory: 'ram-corsair-ddr5-32gb',
        'Video Card': 'gpu-nvidia-4080super',
        Storage: 'storage-samsung-990pro',
        Case: 'case-lianli-o11d',
        'Power Supply': 'psu-corsair-rm850e',
        'CPU Cooler': 'cooler-liquid-bequiet-240'
      },
      highlights: [
        "Uncontested rendering supremacy powered by 16 Core AMD processor",
        "High-performance GPU accelerates hardware-based modeling and CAD previews",
        "Top-level motherboard VRMs guarantee solid power delivery under multi-hour exports"
      ]
    },
    {
      title: "The Ultimate Intel Workstation Block",
      description: "Combines 24-core flagship silicon, premium motherboard, high-performance liquid loop, and massive 32GB DDR5 dual-channel memory for industrial-tier workspaces.",
      useCase: 'productivity',
      budgetTier: 'enthusiast',
      platform: 'intel',
      parts: {
        CPU: 'cpu-intel-285k',
        Motherboard: 'mobo-asus-maximus-z890',
        Memory: 'ram-corsair-ddr5-32gb',
        'Video Card': 'gpu-nvidia-4080super',
        Storage: 'storage-samsung-990pro',
        Case: 'case-lianli-o11d',
        'Power Supply': 'psu-corsair-rm850e',
        'CPU Cooler': 'cooler-liquid-bequiet-240'
      },
      highlights: [
        "Arrow Lake 285K processor offers outstanding multi-threaded throughput",
        "ASUS Hero Z890 provides massive I/O connectivity for external arrays",
        "Excellent high-capacity cooling ensures continuous 24/7 reliability"
      ]
    },

    // ================= AI RESEARCH PRESETS =================
    {
      title: "Local AI Scholar AMD Machine",
      description: "Great startup build for training small linguistic arrays or learning machine learning basics locally with CUDA GPU capabilities.",
      useCase: 'ai',
      budgetTier: 'budget',
      platform: 'amd',
      parts: {
        CPU: 'cpu-amd-7600x',
        Motherboard: 'mobo-msi-b650-gaming-plus',
        Memory: 'ram-corsair-ddr5-32gb',
        'Video Card': 'gpu-msi-4060-itx',
        Storage: 'storage-samsung-990pro',
        Case: 'case-nzxt-h210',
        'Power Supply': 'psu-corsair-rm850e',
        'CPU Cooler': 'cooler-noctua-nhd15'
      },
      highlights: [
        "NVIDIA CUDA acceleration supports PyTorch and TensorFlow out-of-the-box",
        "High RAM capacity handles token embeddings memory operations stably",
        "Sufficient PSU overhead matches intense high-duty model operations"
      ]
    },
    {
      title: "Local AI Scholar Intel Machine",
      description: "Intel based model loader. Features stable processor caching levels combined with high physical bandwidth to manage quick validation sets.",
      useCase: 'ai',
      budgetTier: 'budget',
      platform: 'intel',
      parts: {
        CPU: 'cpu-intel-13400f',
        Motherboard: 'mobo-msi-b760-tomahawk',
        Memory: 'ram-corsair-ddr5-32gb',
        'Video Card': 'gpu-msi-4060-itx',
        Storage: 'storage-samsung-990pro',
        Case: 'case-nzxt-h210',
        'Power Supply': 'psu-corsair-rm850e',
        'CPU Cooler': 'cooler-noctua-nhd15'
      },
      highlights: [
        "Intel architecture provides superior execution scheduling properties",
        "Stable Corsair DDR5 RAM ensures rapid model weight processing rates",
        "Value-oriented components allocate financial buffer towards GPU hardware levels"
      ]
    },
    {
      title: "Deep Learning Balanced Pipeline",
      description: "A gorgeous balanced platform featuring great VRMs and a high-memory graphics card. Excellent for training and fine-tuning models.",
      useCase: 'ai',
      budgetTier: 'balanced',
      platform: 'amd',
      parts: {
        CPU: 'cpu-amd-9700x',
        Motherboard: 'mobo-asus-tuf-x670e',
        Memory: 'ram-corsair-ddr5-32gb',
        'Video Card': 'gpu-asus-4060ti-rog',
        Storage: 'storage-samsung-990pro',
        Case: 'case-lianli-o11d',
        'Power Supply': 'psu-corsair-rm850e',
        'CPU Cooler': 'cooler-noctua-nhd15'
      },
      highlights: [
        "TUF X670E offers heavy lanes bandwidth to avoid GPU bottleneck operations",
        "32GB system Memory tracks high batches of training array elements reliably",
        "Noctua air tower supports high operations duty cycles without risk of pump limits"
      ]
    },
    {
      title: "Deeper Neural Intel Core Suite",
      description: "Unleashes high compute performance by scheduling multi-level compiler jobs in parallel while GPU scales matrices.",
      useCase: 'ai',
      budgetTier: 'balanced',
      platform: 'intel',
      parts: {
        CPU: 'cpu-intel-14700k',
        Motherboard: 'mobo-gigabyte-z790-ice',
        Memory: 'ram-corsair-ddr5-32gb',
        'Video Card': 'gpu-asus-4060ti-rog',
        Storage: 'storage-samsung-990pro',
        Case: 'case-lianli-o11d',
        'Power Supply': 'psu-corsair-rm850e',
        'CPU Cooler': 'cooler-liquid-bequiet-240'
      },
      highlights: [
        "20 Core Intel 14th gen provides elite multi-job orchestration capabilities",
        "PCIe Gen 5 architecture ready for premium high bandwidth operations",
        "Liquid cooling limits CPU thermal throttles under long training runs"
      ]
    },
    {
      title: "Next-Gen LLM & Diffusion Station",
      description: "The absolute premium AI platform. Equipped with massive multi-threaded CPU architectures and an enthusiast GPU to maximize parameters.",
      useCase: 'ai',
      budgetTier: 'enthusiast',
      platform: 'amd',
      parts: {
        CPU: 'cpu-amd-9950x',
        Motherboard: 'mobo-asrock-z890-taichi', // AM5 standard fallback Taichi/Tomahawk
        Memory: 'ram-corsair-ddr5-32gb',
        'Video Card': 'gpu-nvidia-4080super',
        Storage: 'storage-samsung-990pro',
        Case: 'case-lianli-o11d',
        'Power Supply': 'psu-corsair-rm850e',
        'CPU Cooler': 'cooler-liquid-bequiet-240'
      },
      highlights: [
        "Phenomenal Zen 5 9950X is excellent for heavy dataset preprocessing pipelines",
        "RTX 4080 Super with high memory provides excellent Tensor core compute properties",
        "Ultimate hardware configuration minimizes training duration times considerably"
      ]
    },
    {
      title: "Industrial Intel AI Master Rig",
      description: "Bridges Core Ultra computing arrays with advanced GPU bandwidth bounds to design, compile, and run generative agents locally.",
      useCase: 'ai',
      budgetTier: 'enthusiast',
      platform: 'intel',
      parts: {
        CPU: 'cpu-intel-285k',
        Motherboard: 'mobo-asus-maximus-z890',
        Memory: 'ram-corsair-ddr5-32gb',
        'Video Card': 'gpu-nvidia-4080super',
        Storage: 'storage-samsung-990pro',
        Case: 'case-lianli-o11d',
        'Power Supply': 'psu-corsair-rm850e',
        'CPU Cooler': 'cooler-liquid-bequiet-240'
      },
      highlights: [
        "Equipped with advanced dedicated NPU arrays on flag premium Arrow Lake core",
        "Flagship motherboard delivers premium VRMs to secure absolute continuous runtime",
        "Perfect setup for professional developers, PhD scholars and engineers"
      ]
    }
  ];

  // Align custom AM4 fallback parts cleanly for special presets to avoid socket mismatch
  const resolvedPresets = useMemo(() => {
    return presets.map(p => {
      // Fix specific mock parts if they have fallback profiles for safety
      const updatedParts = { ...p.parts };
      if (p.parts.CPU === 'cpu-amd-17800x3d') {
        updatedParts.CPU = 'cpu-amd-5600x';
      }
      if (p.parts.Motherboard === 'mobo-asrock-z890-taichi' && p.platform === 'amd') {
        updatedParts.Motherboard = 'mobo-msi-x870e-tomahawk';
      }
      return { 
        ...p,
        parts: updatedParts
      };
    });
  }, [presets]);

  // Find active preset matching selected criteria
  const matchedPreset = useMemo(() => {
    return resolvedPresets.find(
      (preset) => 
        preset.useCase === activeUseCase && 
        preset.budgetTier === activeBudget && 
        preset.platform === activePlatform
    ) || resolvedPresets[0]; // fallback
  }, [resolvedPresets, activeUseCase, activeBudget, activePlatform]);

  // Assemble the actual component objects based on the matched preset
  const presetComponentsList = useMemo(() => {
    const list: { category: CategoryType, component: PCComponent | undefined }[] = [];
    const partMap = matchedPreset.parts;
    
    (Object.keys(partMap) as CategoryType[]).forEach((cat) => {
      const partId = partMap[cat];
      const comp = components.find(c => c.id === partId);
      list.push({ category: cat, component: comp });
    });
    
    return list;
  }, [matchedPreset, components]);

  // Total cost in TWD
  const totalCostUSD = useMemo(() => {
    return presetComponentsList.reduce((acc, current) => {
      return acc + (current.component?.price || 0);
    }, 0);
  }, [presetComponentsList]);

  const totalCostTWD = Math.round(totalCostUSD * 30);

  // Apply build preset callback function
  const handleApply = () => {
    const newBuild: PCBuild = {
      CPU: null,
      Motherboard: null,
      Memory: null,
      'Video Card': null,
      Storage: null,
      Case: null,
      'Power Supply': null,
      'CPU Cooler': null,
    };

    presetComponentsList.forEach(({ category, component }) => {
      if (component) {
        newBuild[category] = component;
      }
    });

    onApplyBuild(newBuild);
    setAppliedSuccess(true);
    setTimeout(() => {
      setAppliedSuccess(false);
    }, 3500);
  };

  return (
    <div className="space-y-6 animate-fade-in text-xs" id="build-recommendations-widget">
      {/* Upper Filters Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-5">
        
        {/* Step 1: PC Goal Selector */}
        <div>
          <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-400 font-mono mb-2.5">
            Step 1: What is the main utility of your new computer?
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { id: 'gaming', label: 'Heavy Gaming', icon: Gamepad2, desc: 'AAA games, low latency FPS', color: 'border-blue-400 text-blue-600 bg-blue-50/40' },
              { id: 'streaming', label: 'Streaming & Video', icon: Video, desc: '4K editing, real-time Twitch encoding', color: 'border-rose-400 text-rose-600 bg-rose-50/40' },
              { id: 'productivity', label: 'Office & Coding', icon: Briefcase, desc: 'Development compilation, databases, multi-tasking', color: 'border-emerald-400 text-emerald-600 bg-emerald-50/40' },
              { id: 'ai', label: 'AI & Research', icon: Brain, desc: 'Local LLMs pipelines, PyTorch modeling', color: 'border-indigo-400 text-indigo-600 bg-indigo-50/40' }
            ].map((item) => {
              const Icon = item.icon;
              const isActive = activeUseCase === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveUseCase(item.id as UseCaseType);
                  }}
                  className={`p-4 rounded-xl border-2 text-left cursor-pointer transition-all flex flex-col gap-1.5 justify-between relative hover:shadow-xs hover:border-slate-350 ${
                    isActive 
                      ? `${item.color} ring-2 ring-opacity-20` 
                      : 'border-slate-200 bg-white text-slate-600'
                  }`}
                >
                  <div className="flex items-center justify-between w-full">
                    <Icon className={`w-5 h-5 ${isActive ? '' : 'text-slate-400'}`} />
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
                    )}
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-800 text-[11px] leading-tight block">{item.label}</h5>
                    <p className="text-[9px] text-slate-400 font-medium leading-none mt-1 line-clamp-1">{item.desc}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-3 border-t border-slate-100">
          {/* Step 2: Budget Preference Slider Presets */}
          <div>
            <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-400 font-mono mb-2.5">
              Step 2: Set your Target Budget Range
            </label>
            <div className="flex gap-2 bg-slate-100/90 p-1.5 rounded-xl border border-slate-200 shadow-inner">
              {[
                { id: 'budget', label: 'Value Budget', level: 'Under NT$ 30,000', icon: PiggyBank },
                { id: 'balanced', label: 'Sweet Balanced', level: 'NT$ 30,000 - 60,000', icon: TrendingUp },
                { id: 'enthusiast', label: 'High Enthusiast', level: 'Premium Spec NT$ 60,000+', icon: Crown }
              ].map((tier) => {
                const Icon = tier.icon;
                const isActive = activeBudget === tier.id;
                return (
                  <button
                    key={tier.id}
                    onClick={() => setActiveBudget(tier.id as BudgetTier)}
                    className={`flex-1 py-2.5 px-3 rounded-lg text-center cursor-pointer transition-all flex flex-col items-center justify-center gap-1 ${
                      isActive 
                        ? 'bg-white text-blue-600 shadow-sm border border-slate-200 font-bold' 
                        : 'text-slate-500 hover:text-slate-800 font-semibold'
                    }`}
                  >
                    <Icon className="w-4 h-4 text-amber-500" />
                    <span className="text-[10px] block font-sans leading-none">{tier.label}</span>
                    <span className="text-[8px] opacity-80 block tracking-tight leading-none text-slate-400 font-mono mt-0.5">{tier.level}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 3: Silicon Platform Preference */}
          <div>
            <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-400 font-mono mb-2.5">
              Step 3: Silicon Manufacturer / Tech Platform
            </label>
            <div className="flex gap-3 bg-slate-100/90 p-1.5 rounded-xl border border-slate-200 h-[56px] items-center">
              {[
                { id: 'amd', label: 'AMD Platform', secondary: 'Ryzen Processor cores', color: 'hover:bg-orange-50/55', textActive: 'text-orange-700 bg-white border border-orange-250 shadow-sm' },
                { id: 'intel', label: 'Intel Platform', secondary: 'Core series silicon', color: 'hover:bg-blue-50/55', textActive: 'text-blue-700 bg-white border border-blue-250 shadow-sm' }
              ].map((plat) => {
                const isActive = activePlatform === plat.id;
                return (
                  <button
                    key={plat.id}
                    onClick={() => setActivePlatform(plat.id as PlatformPreference)}
                    className={`flex-1 h-full rounded-lg text-left px-4 cursor-pointer transition-all flex flex-col justify-center leading-none ${
                      isActive 
                        ? plat.textActive 
                        : `text-slate-600 ${plat.color}`
                    }`}
                  >
                    <span className="text-xs font-extrabold block leading-none">{plat.label}</span>
                    <span className="text-[9px] text-slate-400 block tracking-tight leading-none mt-1 font-mono">{plat.secondary}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Main recommendation showcase card layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left column: Overview & Highlights */}
        <div className="lg:col-span-4 bg-slate-900 text-white rounded-2xl border border-slate-950 p-6 shadow-sm flex flex-col justify-between self-stretch">
          <div className="space-y-5">
            <div className="flex items-center gap-1.5">
              <Sparkles className="w-5 h-5 text-amber-400 animate-pulse" />
              <span className="font-mono text-[9px] font-bold text-amber-400 bg-amber-950/50 border border-amber-800 px-2 py-0.5 rounded tracking-widest uppercase">
                RECOMMENDED SPEC
              </span>
            </div>

            <div>
              <h3 className="text-lg font-bold tracking-tight text-white leading-snug">
                {matchedPreset.title}
              </h3>
              <p className="text-slate-300 text-[11px] leading-relaxed mt-2">
                {matchedPreset.description}
              </p>
            </div>

            <div className="border-t border-slate-800 pt-4">
              <h5 className="text-[10px] font-bold font-mono text-slate-400 uppercase tracking-widest mb-3">
                BUILD HIGHLIGHTS & METRICS:
              </h5>
              <ul className="space-y-2.5">
                {matchedPreset.highlights.map((hlt, idx) => (
                  <li key={idx} className="flex gap-2 leading-relaxed text-slate-200">
                    <div className="w-4 h-4 bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 rounded-full flex items-center justify-center shrink-0 text-[10px] font-bold mt-0.5">
                      ✓
                    </div>
                    <span className="text-[11px] font-medium">{hlt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 pt-5 border-t border-slate-800 flex flex-col gap-3">
            <div className="flex items-baseline justify-between">
              <span className="text-[10px] text-slate-400 font-mono">Estimated Setup Cost</span>
              <span className="text-2xl font-black text-blue-400 font-mono tracking-tight">
                NT$ {totalCostTWD.toLocaleString('zh-TW')}
              </span>
            </div>

            {appliedSuccess ? (
              <div className="w-full py-3 bg-emerald-600 border border-emerald-505 rounded-xl text-center text-white font-bold animate-pulse text-[11px] select-none flex items-center justify-center gap-2">
                <Check className="w-4 h-4 text-white" />
                <span>Preset Applied to Workspace!</span>
              </div>
            ) : (
              <button
                onClick={handleApply}
                className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold text-xs cursor-pointer transition-all hover:shadow-lg shadow-blue-500/20 active:scale-98 flex items-center justify-center gap-2 select-none"
              >
                <span>Apply to Builder Workspace</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
            <p className="text-[9px] text-slate-400 leading-normal text-center bg-slate-850 px-2 py-1.5 rounded-lg">
              ⚠️ Applying this preset will configure your workspace sockets list automatically.
            </p>
          </div>
        </div>

        {/* Right column: Specific active parts selection list */}
        <div className="lg:col-span-8 space-y-3.5">
          <div className="flex items-center gap-1.5 pb-1 border-b border-slate-200">
            <Info className="w-4 h-4 text-slate-400" />
            <span className="font-bold text-slate-600">Preset Hardware Allocation breakdown</span>
          </div>

          {presetComponentsList.map(({ category, component }) => {
            if (!component) return null;
            return (
              <div 
                key={category} 
                className="p-3.5 bg-white border border-slate-200 rounded-xl hover:shadow-xs transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3">
                  {/* Category bullet tag */}
                  <div className="w-[120px] shrink-0 font-mono font-bold text-[9px] uppercase tracking-wider text-slate-500 bg-slate-50 border border-slate-200 rounded-lg py-1 px-2.5 text-center">
                    {category}
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[9px] font-extrabold px-1 py-0.2 rounded bg-slate-100 border border-slate-200 text-slate-700 font-mono uppercase">
                        {component.brand}
                      </span>
                      <h4 className="font-bold text-slate-800 text-[11px] truncate max-w-[280px]">
                        {component.name}
                      </h4>
                    </div>
                    {/* Inline specs view */}
                    <div className="flex flex-wrap gap-x-3 gap-y-0.5 mt-1 text-[10px] text-slate-400 font-medium">
                      {Object.entries(component.specs).slice(0, 3).map(([key, val]) => (
                        <span key={key}>
                          <strong className="text-slate-500 font-sans font-semibold">{key}:</strong> {val}
                        </span>
                      ))}
                      <span>• {component.tdp}W TDP</span>
                    </div>
                  </div>
                </div>

                <div className="text-right sm:self-center shrink-0">
                  <span className="text-xs font-bold text-slate-400 block font-mono">Retail Value</span>
                  <span className="text-sm font-extrabold text-slate-900 font-mono">
                    NT$ {Math.round(component.price * 30).toLocaleString('zh-TW')}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
