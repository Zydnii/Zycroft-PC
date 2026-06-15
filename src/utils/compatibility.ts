import { PCBuild, CompatibilityIssue, CategoryType, PCComponent } from '../types';

/**
 * Normalizes sockets for comparison (e.g., "lga1700" or "am5")
 */
function normalizeSocket(socket?: string): string {
  return socket ? socket.trim().toLowerCase() : '';
}

/**
 * Calculates total estimated system power consumption (TDP)
 */
export function calculateTotalTDP(build: PCBuild): number {
  return Object.values(build).reduce((acc, comp) => {
    if (comp) {
      return acc + (comp.tdp || 0);
    }
    return acc;
  }, 0);
}

/**
 * Runs a comprehensive real-time compatibility check on the selected PC components
 */
export function checkCompatibility(build: PCBuild): CompatibilityIssue[] {
  const issues: CompatibilityIssue[] = [];
  const {
    CPU,
    Motherboard,
    Memory,
    'Video Card': GPU,
    Case,
    'Power Supply': PSU,
    'CPU Cooler': Cooler,
  } = build;

  // 1. CPU & Motherboard Socket Check
  if (CPU && Motherboard) {
    const cpuSocket = normalizeSocket(CPU.compatibility.socket);
    const moboSocket = normalizeSocket(Motherboard.compatibility.socket);
    
    if (cpuSocket && moboSocket && cpuSocket !== moboSocket) {
      issues.push({
        severity: 'error',
        message: `Socket Mismatch: The ${CPU.name} (${CPU.compatibility.socket}) is not compatible with the ${Motherboard.name} (${Motherboard.compatibility.socket}).`,
        affectedCategories: ['CPU', 'Motherboard']
      });
    }
  }

  // 2. Motherboard & Memory RAM Type Check
  if (Motherboard && Memory) {
    const moboRam = Motherboard.compatibility.ramType?.toLowerCase();
    const memoryRam = Memory.compatibility.ramType?.toLowerCase();

    if (moboRam && memoryRam && moboRam !== memoryRam) {
      issues.push({
        severity: 'error',
        message: `Memory Type Mismatch: The ${Motherboard.name} supports ${Motherboard.compatibility.ramType} RAM, but you selected ${Memory.name} (${Memory.compatibility.ramType}).`,
        affectedCategories: ['Motherboard', 'Memory']
      });
    }
  }

  // 3. Motherboard Form Factor & Case Fit
  if (Motherboard && Case) {
    const moboForm = Motherboard.compatibility.formFactor?.toLowerCase() || '';
    const caseForm = Case.compatibility.formFactor?.toLowerCase() || '';

    // Form factor hierarchy: ATX is biggest, Micro-ATX is medium, Mini-ITX is smallest
    // Standard Mini-ITX cases only support Mini-ITX motherboards.
    // Standard Micro-ATX cases support Micro-ATX and Mini-ITX motherboards.
    // Standard ATX cases support ATX, Micro-ATX, and Mini-ITX motherboards.
    const formFactorScores: Record<string, number> = {
      'mini-itx': 1,
      'micro-atx': 2,
      'atx': 3
    };

    const moboScore = formFactorScores[moboForm] || 0;
    const caseScore = formFactorScores[caseForm] || 0;

    if (moboScore > 0 && caseScore > 0 && moboScore > caseScore) {
      issues.push({
        severity: 'error',
        message: `Form Factor Mismatch: The ${Motherboard.name} is a ${Motherboard.compatibility.formFactor} motherboard, but the ${Case.name} only supports up to ${Case.compatibility.formFactor} motherboards.`,
        affectedCategories: ['Motherboard', 'Case']
      });
    }
  }

  // 4. Video Card (GPU) Length & Case Clearance
  if (GPU && Case) {
    const gpuLen = GPU.compatibility.gpuLength;
    const maxGpuLen = Case.compatibility.maxGpuLength;

    if (gpuLen && maxGpuLen && gpuLen > maxGpuLen) {
      issues.push({
        severity: 'error',
        message: `GPU Clearance Error: The ${GPU.name} is ${gpuLen} mm long, but the ${Case.name} only has space for video cards up to ${maxGpuLen} mm.`,
        affectedCategories: ['Video Card', 'Case']
      });
    } else if (gpuLen && maxGpuLen && maxGpuLen - gpuLen < 15) {
      issues.push({
        severity: 'warning',
        message: `Tight GPU Fit: The ${GPU.name} is ${gpuLen} mm long, leaving only ${maxGpuLen - gpuLen} mm of clearance in the ${Case.name}. Airflow or front-radiator placement might be restricted.`,
        affectedCategories: ['Video Card', 'Case']
      });
    }
  }

  // 5. CPU Cooler Height vs Case CPU Cooler Clearance
  if (Cooler && Case) {
    const coolerH = Cooler.compatibility.coolerHeight;
    const maxCoolerH = Case.compatibility.maxCoolerHeight;

    if (coolerH && maxCoolerH && coolerH > maxCoolerH) {
      issues.push({
        severity: 'error',
        message: `CPU Cooler Height Mismatch: The ${Cooler.name} is ${coolerH} mm tall, but the ${Case.name} only supports CPU coolers up to ${maxCoolerH} mm.`,
        affectedCategories: ['CPU Cooler', 'Case']
      });
    }
  }

  // 6. CPU Cooler Support for CPU Socket
  if (Cooler && CPU) {
    const coolerSockets = Cooler.compatibility.socket?.toLowerCase().split(',') || [];
    const cpuSocket = normalizeSocket(CPU.compatibility.socket);

    if (cpuSocket && coolerSockets.length > 0) {
      const isSupported = coolerSockets.some(s => s.trim() === cpuSocket);
      if (!isSupported) {
        issues.push({
          severity: 'warning',
          message: `CPU Cooler Compatibility Info: Check if the ${Cooler.name} includes mounting brackets for the ${CPU.compatibility.socket} (Socket: ${CPU.compatibility.socket}) out-of-the-box.`,
          affectedCategories: ['CPU Cooler', 'CPU']
        });
      }
    }
  }

  // 7. Power Supply (PSU) Capacity Check
  if (PSU) {
    const totalTDP = calculateTotalTDP(build);
    const psuWattage = PSU.compatibility.wattageOutput || 0;

    if (psuWattage > 0) {
      if (psuWattage < totalTDP) {
        issues.push({
          severity: 'error',
          message: `Inadequate Power: Total estimated system draw is ${totalTDP} W, but your power supply only provides ${psuWattage} W. Your PC will not power on or will crash under heavy performance load.`,
          affectedCategories: ['Power Supply']
        });
      } else if (psuWattage < totalTDP + 100) {
        // We recommend at least 100-150W of headroom
        issues.push({
          severity: 'warning',
          message: `Low Power PSU Headroom: Total estimated system TDP is ${totalTDP} W, and your PSU output is ${psuWattage} W. Having less than 100 W headroom leaves minimal room for power transients or future overclocking.`,
          affectedCategories: ['Power Supply']
        });
      }
    }
  } else {
    // If no PSU selected but total TDP is high, send info tip
    const totalTDP = calculateTotalTDP(build);
    if (totalTDP > 200) {
      issues.push({
        severity: 'info',
        message: `Power recommendation: Your current component selection has an estimated draw of ${totalTDP} W. Make sure to select a Power Supply rated for at least ${Math.ceil((totalTDP + 150) / 50) * 50} W.`,
        affectedCategories: ['Power Supply']
      });
    }
  }

  return issues;
}
