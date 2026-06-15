/**
 * PC Components Schema and Compatibility Core Types
 */

export type CategoryType =
  | 'CPU'
  | 'Motherboard'
  | 'Memory'
  | 'Video Card'
  | 'Storage'
  | 'Case'
  | 'Power Supply'
  | 'CPU Cooler';

export interface ComponentCompatibility {
  // Common compatibility fields
  socket?: string;         // e.g., "LGA1700", "AM5", "AM4" (Required for CPU, Motherboard)
  ramType?: string;        // e.g., "DDR5", "DDR4" (Required for Motherboard, Memory)
  formFactor?: string;     // e.g., "ATX", "Micro-ATX", "Mini-ITX" (Required for Motherboard, Case)
  
  // Specific category specs
  gpuLength?: number;      // in mm (Required for GPU)
  maxGpuLength?: number;   // in mm (Required for Case)
  
  coolerHeight?: number;   // in mm (Required for Cooler)
  maxCoolerHeight?: number;// in mm (Required for Case)
  
  storageType?: string;    // e.g., "M.2 NVMe", "SATA SSD", "3.5\" HDD"
  memoryCapacity?: number; // in GB (Required for RAM)
  memorySpeed?: string;    // e.g., "6000MHz"
  wattageOutput?: number;  // in W (Required for Power Supply, e.g., 750)
  psuEffRating?: string;   // e.g., "80+ Gold"
}

export interface PCComponent {
  id: string;              // Unique identifier, e.g., "intel-core-i7-13700k"
  name: string;            // Complete component name
  brand: string;           // e.g., "Intel", "AMD", "ASUS"
  category: CategoryType;  // One of standard categories
  price: number;           // Price in dollars
  tdp: number;             // Thermal Design Power in Watts (Power Consumption)
  imageUrl?: string;       // Optional asset image or placeholder
  specs: Record<string, string>; // Display specifications for UI
  compatibility: ComponentCompatibility; // Structural compatibility checks configuration
}

export interface CompatibilityIssue {
  severity: 'error' | 'warning' | 'info';
  message: string;
  affectedCategories: CategoryType[];
}

export interface PCBuild {
  CPU: PCComponent | null;
  Motherboard: PCComponent | null;
  Memory: PCComponent | null;
  'Video Card': PCComponent | null;
  Storage: PCComponent | null;
  Case: PCComponent | null;
  'Power Supply': PCComponent | null;
  'CPU Cooler': PCComponent | null;
}
