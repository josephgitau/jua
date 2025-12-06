// ============================================
// JuaPower Type Definitions
// ============================================

// Location & Context Types
export interface Location {
  city: string;
  county: string;
  latitude: number;
  longitude: number;
  peakSunHours: number; // PSH - defaults to 5.5 for Kenya
}

export interface KenyanCity {
  name: string;
  county: string;
  latitude: number;
  longitude: number;
  peakSunHours: number;
}

// Appliance Types
export interface Appliance {
  id: string;
  name: string;
  wattage: number;
  quantity: number;
  hoursPerDay: number;
  category: ApplianceCategory;
}

export type ApplianceCategory = 
  | 'lighting'
  | 'entertainment'
  | 'kitchen'
  | 'cooling'
  | 'computing'
  | 'water'
  | 'other';

export interface AppliancePreset {
  name: string;
  wattage: number;
  category: ApplianceCategory;
  icon: string;
}

// System Sizing Types
export interface SystemSizing {
  inverterSizeKW: number;
  batteryCapacityKWh: number;
  batteryCount: number;
  solarArrayKW: number;
  panelCount: number;
  systemVoltage: number;
}

export interface SizingParameters {
  safetyMargin: number;        // Default: 1.25 (25%)
  daysOfAutonomy: number;      // Default: 1.0
  depthOfDischarge: number;    // Default: 0.9 for Lithium
  systemVoltage: number;       // Default: 48V
  efficiencyFactor: number;    // Default: 0.75
}

// Financial Types
export interface FinancialAnalysis {
  gridCostAnnual: number;
  gridCost25Years: number;
  solarUpfrontCost: number;
  solarMaintenanceAnnual: number;
  solarCost25Years: number;
  yearsToBreakEven: number;
  savings25Years: number;
  monthlyGridCost: number;
  monthlySolarSavings: number;
}

export interface HardwarePricing {
  panelPricePerWatt: number;      // KES per watt
  batteryPricePerKWh: number;     // KES per kWh
  inverterPricePerKW: number;     // KES per kW
  installationPercent: number;    // % of hardware cost
  maintenancePercent: number;     // Annual % of hardware cost
}

export interface CostComparisonPoint {
  year: number;
  gridCumulative: number;
  solarCumulative: number;
}

// Calculator Result Types
export interface CalculatorResult {
  location: Location;
  appliances: Appliance[];
  energyProfile: EnergyProfile;
  systemSizing: SystemSizing;
  financialAnalysis: FinancialAnalysis;
  costComparison: CostComparisonPoint[];
  recommendations: HardwareRecommendation[];
  timestamp: Date;
}

export interface EnergyProfile {
  totalDailyEnergyKWh: number;
  peakPowerLoadKW: number;
  monthlyEnergyKWh: number;
  annualEnergyKWh: number;
}

export interface HardwareRecommendation {
  type: 'panel' | 'battery' | 'inverter';
  name: string;
  specification: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

// Installer Types
export interface Installer {
  id: string;
  name: string;
  location: string;
  county: string;
  phone: string;
  email: string;
  website?: string;
  rating: number;
  reviewCount: number;
  specialties: string[];
  yearsInBusiness: number;
  certifications: string[];
  logo?: string;
}

// Calculator State Types
export interface CalculatorState {
  currentStep: number;
  location: Location | null;
  appliances: Appliance[];
  sizingParams: SizingParameters;
  result: CalculatorResult | null;
  isCalculating: boolean;
}

// Form Step Types
export type CalculatorStep = 
  | 'location'
  | 'appliances'
  | 'sizing'
  | 'results';

export interface StepInfo {
  id: CalculatorStep;
  title: string;
  description: string;
  icon: string;
}
