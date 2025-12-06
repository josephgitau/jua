// ============================================
// JuaPower Solar Calculation Logic
// All solar math functions for independent testing
// ============================================

import type {
  Appliance,
  EnergyProfile,
  SystemSizing,
  SizingParameters,
  FinancialAnalysis,
  HardwarePricing,
  CostComparisonPoint,
  HardwareRecommendation,
  Location,
} from '@/types';

// ============================================
// Constants
// ============================================

// Default Peak Sun Hours for Kenya (can be overridden by location)
export const DEFAULT_PEAK_SUN_HOURS = 5.5;

// Default sizing parameters
export const DEFAULT_SIZING_PARAMS: SizingParameters = {
  safetyMargin: 1.25,        // 25% safety margin for inverter
  daysOfAutonomy: 1.0,       // 1 day of backup
  depthOfDischarge: 0.9,     // 90% DoD for Lithium batteries
  systemVoltage: 48,         // 48V system
  efficiencyFactor: 0.75,    // 75% system efficiency
};

// Kenya market hardware pricing (KES) - DEFAULT VALUES
// These can be overridden with AI-fetched current market rates
export let KENYA_HARDWARE_PRICING: HardwarePricing = {
  panelPricePerWatt: 21.82,        // ~12,000 KES for 550W panel
  batteryPricePerKWh: 36000,       // ~180,000 KES for 5kWh battery
  inverterPricePerKW: 16000,       // ~80,000 KES for 5kW inverter
  installationPercent: 0.15,       // 15% of hardware for installation
  maintenancePercent: 0.02,        // 2% annual maintenance
};

// KPLC tariff (KES per kWh) - domestic consumer average
// Can be updated with AI-fetched current rates
export let KPLC_TARIFF_PER_KWH = 35;

/**
 * Update pricing with AI-fetched market rates
 * @param rates - Market rates object from AI
 */
export function updatePricingFromMarketRates(rates: {
  panels?: { monocrystalline550W?: { average: number } };
  batteries?: { lithiumLiFePO4_5kWh?: { average: number } };
  inverters?: { hybrid5kW?: { average: number } };
  installation?: { residentialPerKW?: { average: number } };
  electricityTariffs?: { effectiveRate?: { average: number } };
}): void {
  if (rates.panels?.monocrystalline550W?.average) {
    KENYA_HARDWARE_PRICING.panelPricePerWatt = rates.panels.monocrystalline550W.average / 550;
  }
  if (rates.batteries?.lithiumLiFePO4_5kWh?.average) {
    KENYA_HARDWARE_PRICING.batteryPricePerKWh = rates.batteries.lithiumLiFePO4_5kWh.average / 5;
  }
  if (rates.inverters?.hybrid5kW?.average) {
    KENYA_HARDWARE_PRICING.inverterPricePerKW = rates.inverters.hybrid5kW.average / 5;
  }
  if (rates.installation?.residentialPerKW?.average) {
    // Calculate installation as percentage of typical hardware cost
    const typicalHardwareCost = 500000; // Approximate for a medium system
    KENYA_HARDWARE_PRICING.installationPercent = 
      (rates.installation.residentialPerKW.average * 5) / typicalHardwareCost;
  }
  if (rates.electricityTariffs?.effectiveRate?.average) {
    KPLC_TARIFF_PER_KWH = rates.electricityTariffs.effectiveRate.average;
  }
}

/**
 * Get current pricing values (for display)
 */
export function getCurrentPricing() {
  return {
    panelPrice550W: Math.round(KENYA_HARDWARE_PRICING.panelPricePerWatt * 550),
    battery5kWhPrice: Math.round(KENYA_HARDWARE_PRICING.batteryPricePerKWh * 5),
    inverter5kWPrice: Math.round(KENYA_HARDWARE_PRICING.inverterPricePerKW * 5),
    kplcTariffPerKWh: KPLC_TARIFF_PER_KWH,
    installationPercent: KENYA_HARDWARE_PRICING.installationPercent * 100,
  };
}

// Standard equipment specifications
export const STANDARD_PANEL_WATTAGE = 550; // Watts
export const STANDARD_BATTERY_KWH = 5;     // kWh per battery unit
export const STANDARD_INVERTER_KW = 5;     // kW per inverter unit

// ============================================
// Energy Calculation Functions
// ============================================

/**
 * Calculate daily energy consumption for a single appliance
 * @param appliance - The appliance to calculate for
 * @returns Daily energy in kWh
 */
export function calculateApplianceDailyEnergy(appliance: Appliance): number {
  const wattsTotal = appliance.wattage * appliance.quantity;
  const dailyWattHours = wattsTotal * appliance.hoursPerDay;
  return dailyWattHours / 1000; // Convert to kWh
}

/**
 * Calculate total daily energy consumption for all appliances
 * @param appliances - Array of appliances
 * @returns Total daily energy in kWh
 */
export function calculateTotalDailyEnergy(appliances: Appliance[]): number {
  return appliances.reduce((total, appliance) => {
    return total + calculateApplianceDailyEnergy(appliance);
  }, 0);
}

/**
 * Calculate peak power load (maximum simultaneous power draw)
 * @param appliances - Array of appliances
 * @returns Peak power in kW
 */
export function calculatePeakPowerLoad(appliances: Appliance[]): number {
  const totalWatts = appliances.reduce((total, appliance) => {
    return total + (appliance.wattage * appliance.quantity);
  }, 0);
  return totalWatts / 1000; // Convert to kW
}

/**
 * Generate complete energy profile from appliances
 * @param appliances - Array of appliances
 * @returns Complete energy profile
 */
export function calculateEnergyProfile(appliances: Appliance[]): EnergyProfile {
  const totalDailyEnergyKWh = calculateTotalDailyEnergy(appliances);
  const peakPowerLoadKW = calculatePeakPowerLoad(appliances);
  
  return {
    totalDailyEnergyKWh: roundToDecimal(totalDailyEnergyKWh, 2),
    peakPowerLoadKW: roundToDecimal(peakPowerLoadKW, 2),
    monthlyEnergyKWh: roundToDecimal(totalDailyEnergyKWh * 30, 2),
    annualEnergyKWh: roundToDecimal(totalDailyEnergyKWh * 365, 2),
  };
}

// ============================================
// System Sizing Functions
// ============================================

/**
 * Calculate required inverter size
 * Formula: Peak Load * Safety Margin
 * @param peakLoadKW - Peak power load in kW
 * @param safetyMargin - Safety margin multiplier (default 1.25)
 * @returns Required inverter size in kW
 */
export function calculateInverterSize(
  peakLoadKW: number,
  safetyMargin: number = DEFAULT_SIZING_PARAMS.safetyMargin
): number {
  return roundToDecimal(peakLoadKW * safetyMargin, 2);
}

/**
 * Calculate required battery bank capacity
 * Formula: (Daily Energy * Days of Autonomy) / (DoD * System Voltage)
 * Returns capacity in kWh
 * @param dailyEnergyKWh - Total daily energy consumption in kWh
 * @param params - Sizing parameters
 * @returns Required battery capacity in kWh
 */
export function calculateBatteryCapacity(
  dailyEnergyKWh: number,
  params: SizingParameters = DEFAULT_SIZING_PARAMS
): number {
  const { daysOfAutonomy, depthOfDischarge } = params;
  
  // Battery capacity = Daily Energy * Days of Autonomy / DoD
  const capacityKWh = (dailyEnergyKWh * daysOfAutonomy) / depthOfDischarge;
  
  return roundToDecimal(capacityKWh, 2);
}

/**
 * Calculate number of battery units needed
 * @param requiredCapacityKWh - Required battery capacity in kWh
 * @param unitCapacityKWh - Capacity per battery unit (default 5kWh)
 * @returns Number of battery units (rounded up)
 */
export function calculateBatteryCount(
  requiredCapacityKWh: number,
  unitCapacityKWh: number = STANDARD_BATTERY_KWH
): number {
  return Math.ceil(requiredCapacityKWh / unitCapacityKWh);
}

/**
 * Calculate required solar panel array size
 * Formula: Daily Energy / (Peak Sun Hours * Efficiency Factor)
 * @param dailyEnergyKWh - Total daily energy consumption in kWh
 * @param peakSunHours - Peak sun hours for location
 * @param efficiencyFactor - System efficiency factor (default 0.75)
 * @returns Required solar array size in kW
 */
export function calculateSolarArraySize(
  dailyEnergyKWh: number,
  peakSunHours: number = DEFAULT_PEAK_SUN_HOURS,
  efficiencyFactor: number = DEFAULT_SIZING_PARAMS.efficiencyFactor
): number {
  const arrayKW = dailyEnergyKWh / (peakSunHours * efficiencyFactor);
  return roundToDecimal(arrayKW, 2);
}

/**
 * Calculate number of solar panels needed
 * @param requiredArrayKW - Required array size in kW
 * @param panelWattage - Wattage per panel (default 550W)
 * @returns Number of panels (rounded up)
 */
export function calculatePanelCount(
  requiredArrayKW: number,
  panelWattage: number = STANDARD_PANEL_WATTAGE
): number {
  const requiredWatts = requiredArrayKW * 1000;
  return Math.ceil(requiredWatts / panelWattage);
}

/**
 * Generate complete system sizing from energy profile
 * @param energyProfile - Energy consumption profile
 * @param peakSunHours - Peak sun hours for location
 * @param params - Sizing parameters
 * @returns Complete system sizing
 */
export function calculateSystemSizing(
  energyProfile: EnergyProfile,
  peakSunHours: number = DEFAULT_PEAK_SUN_HOURS,
  params: SizingParameters = DEFAULT_SIZING_PARAMS
): SystemSizing {
  const inverterSizeKW = calculateInverterSize(energyProfile.peakPowerLoadKW, params.safetyMargin);
  const batteryCapacityKWh = calculateBatteryCapacity(energyProfile.totalDailyEnergyKWh, params);
  const batteryCount = calculateBatteryCount(batteryCapacityKWh);
  const solarArrayKW = calculateSolarArraySize(
    energyProfile.totalDailyEnergyKWh,
    peakSunHours,
    params.efficiencyFactor
  );
  const panelCount = calculatePanelCount(solarArrayKW);

  return {
    inverterSizeKW,
    batteryCapacityKWh,
    batteryCount,
    solarArrayKW,
    panelCount,
    systemVoltage: params.systemVoltage,
  };
}

// ============================================
// Financial Calculation Functions
// ============================================

/**
 * Calculate annual grid electricity cost
 * @param annualEnergyKWh - Annual energy consumption in kWh
 * @param tariffPerKWh - KPLC tariff per kWh (default 35 KES)
 * @returns Annual cost in KES
 */
export function calculateGridCostAnnual(
  annualEnergyKWh: number,
  tariffPerKWh: number = KPLC_TARIFF_PER_KWH
): number {
  return roundToDecimal(annualEnergyKWh * tariffPerKWh, 0);
}

/**
 * Calculate total grid cost over specified years
 * @param annualCost - Annual grid cost in KES
 * @param years - Number of years
 * @param annualIncrease - Annual tariff increase rate (default 5%)
 * @returns Total cost over period in KES
 */
export function calculateGridCostOverYears(
  annualCost: number,
  years: number,
  annualIncrease: number = 0.05
): number {
  let total = 0;
  let currentAnnualCost = annualCost;
  
  for (let i = 0; i < years; i++) {
    total += currentAnnualCost;
    currentAnnualCost *= (1 + annualIncrease);
  }
  
  return roundToDecimal(total, 0);
}

/**
 * Calculate solar system upfront cost
 * @param sizing - System sizing
 * @param pricing - Hardware pricing (default Kenya market rates)
 * @returns Total upfront cost in KES
 */
export function calculateSolarUpfrontCost(
  sizing: SystemSizing,
  pricing: HardwarePricing = KENYA_HARDWARE_PRICING
): number {
  // Panel cost
  const panelCost = sizing.panelCount * STANDARD_PANEL_WATTAGE * pricing.panelPricePerWatt;
  
  // Battery cost
  const batteryCost = sizing.batteryCount * STANDARD_BATTERY_KWH * pricing.batteryPricePerKWh;
  
  // Inverter cost (round up to nearest standard size)
  const inverterUnits = Math.ceil(sizing.inverterSizeKW / STANDARD_INVERTER_KW);
  const inverterCost = inverterUnits * STANDARD_INVERTER_KW * pricing.inverterPricePerKW;
  
  // Hardware subtotal
  const hardwareCost = panelCost + batteryCost + inverterCost;
  
  // Installation cost
  const installationCost = hardwareCost * pricing.installationPercent;
  
  return roundToDecimal(hardwareCost + installationCost, 0);
}

/**
 * Calculate annual maintenance cost
 * @param upfrontCost - Total upfront cost
 * @param maintenancePercent - Annual maintenance percentage (default 2%)
 * @returns Annual maintenance cost in KES
 */
export function calculateMaintenanceAnnual(
  upfrontCost: number,
  maintenancePercent: number = KENYA_HARDWARE_PRICING.maintenancePercent
): number {
  return roundToDecimal(upfrontCost * maintenancePercent, 0);
}

/**
 * Calculate years to break even
 * @param solarUpfrontCost - Solar system upfront cost
 * @param annualGridCost - Annual grid electricity cost
 * @param annualMaintenance - Annual solar maintenance cost
 * @param gridAnnualIncrease - Annual grid tariff increase (default 5%)
 * @returns Years to break even
 */
export function calculateBreakEvenYears(
  solarUpfrontCost: number,
  annualGridCost: number,
  annualMaintenance: number,
  gridAnnualIncrease: number = 0.05
): number {
  let solarCumulative = solarUpfrontCost;
  let gridCumulative = 0;
  let currentGridCost = annualGridCost;
  
  for (let year = 1; year <= 30; year++) {
    gridCumulative += currentGridCost;
    solarCumulative += annualMaintenance;
    
    if (gridCumulative >= solarCumulative) {
      // Interpolate for more accurate break-even point
      const prevGridCumulative = gridCumulative - currentGridCost;
      const prevSolarCumulative = solarCumulative - annualMaintenance;
      const fraction = (prevSolarCumulative - prevGridCumulative) / 
                       ((gridCumulative - solarCumulative) + (prevSolarCumulative - prevGridCumulative));
      return roundToDecimal(year - 1 + fraction, 1);
    }
    
    currentGridCost *= (1 + gridAnnualIncrease);
  }
  
  return 30; // If not breaking even within 30 years
}

/**
 * Generate cost comparison data for charting
 * @param solarUpfrontCost - Solar upfront cost
 * @param annualGridCost - Annual grid cost
 * @param annualMaintenance - Annual maintenance cost
 * @param years - Number of years to project (default 10)
 * @param gridAnnualIncrease - Annual grid tariff increase (default 5%)
 * @returns Array of cost comparison points
 */
export function generateCostComparison(
  solarUpfrontCost: number,
  annualGridCost: number,
  annualMaintenance: number,
  years: number = 10,
  gridAnnualIncrease: number = 0.05
): CostComparisonPoint[] {
  const data: CostComparisonPoint[] = [];
  let gridCumulative = 0;
  let solarCumulative = solarUpfrontCost;
  let currentGridCost = annualGridCost;
  
  // Year 0 - starting point
  data.push({
    year: 0,
    gridCumulative: 0,
    solarCumulative: solarUpfrontCost,
  });
  
  for (let year = 1; year <= years; year++) {
    gridCumulative += currentGridCost;
    solarCumulative += annualMaintenance;
    
    data.push({
      year,
      gridCumulative: roundToDecimal(gridCumulative, 0),
      solarCumulative: roundToDecimal(solarCumulative, 0),
    });
    
    currentGridCost *= (1 + gridAnnualIncrease);
  }
  
  return data;
}

/**
 * Generate complete financial analysis
 * @param energyProfile - Energy consumption profile
 * @param sizing - System sizing
 * @returns Complete financial analysis
 */
export function calculateFinancialAnalysis(
  energyProfile: EnergyProfile,
  sizing: SystemSizing
): FinancialAnalysis {
  const gridCostAnnual = calculateGridCostAnnual(energyProfile.annualEnergyKWh);
  const gridCost25Years = calculateGridCostOverYears(gridCostAnnual, 25);
  
  const solarUpfrontCost = calculateSolarUpfrontCost(sizing);
  const solarMaintenanceAnnual = calculateMaintenanceAnnual(solarUpfrontCost);
  const solarCost25Years = solarUpfrontCost + (solarMaintenanceAnnual * 25);
  
  const yearsToBreakEven = calculateBreakEvenYears(
    solarUpfrontCost,
    gridCostAnnual,
    solarMaintenanceAnnual
  );
  
  const savings25Years = gridCost25Years - solarCost25Years;
  
  return {
    gridCostAnnual,
    gridCost25Years,
    solarUpfrontCost,
    solarMaintenanceAnnual,
    solarCost25Years,
    yearsToBreakEven,
    savings25Years,
    monthlyGridCost: roundToDecimal(gridCostAnnual / 12, 0),
    monthlySolarSavings: roundToDecimal(savings25Years / (25 * 12), 0),
  };
}

/**
 * Generate hardware recommendations with pricing
 * @param sizing - System sizing
 * @returns Array of hardware recommendations
 */
export function generateHardwareRecommendations(
  sizing: SystemSizing
): HardwareRecommendation[] {
  const recommendations: HardwareRecommendation[] = [];
  
  // Solar Panels
  const panelUnitPrice = STANDARD_PANEL_WATTAGE * KENYA_HARDWARE_PRICING.panelPricePerWatt;
  recommendations.push({
    type: 'panel',
    name: 'Monocrystalline Solar Panel',
    specification: `${STANDARD_PANEL_WATTAGE}W`,
    quantity: sizing.panelCount,
    unitPrice: roundToDecimal(panelUnitPrice, 0),
    totalPrice: roundToDecimal(panelUnitPrice * sizing.panelCount, 0),
  });
  
  // Batteries
  const batteryUnitPrice = STANDARD_BATTERY_KWH * KENYA_HARDWARE_PRICING.batteryPricePerKWh;
  recommendations.push({
    type: 'battery',
    name: 'Lithium Iron Phosphate (LiFePO4) Battery',
    specification: `${STANDARD_BATTERY_KWH}kWh`,
    quantity: sizing.batteryCount,
    unitPrice: roundToDecimal(batteryUnitPrice, 0),
    totalPrice: roundToDecimal(batteryUnitPrice * sizing.batteryCount, 0),
  });
  
  // Inverter
  const inverterUnits = Math.ceil(sizing.inverterSizeKW / STANDARD_INVERTER_KW);
  const inverterUnitPrice = STANDARD_INVERTER_KW * KENYA_HARDWARE_PRICING.inverterPricePerKW;
  recommendations.push({
    type: 'inverter',
    name: 'Hybrid Solar Inverter',
    specification: `${STANDARD_INVERTER_KW}kW`,
    quantity: inverterUnits,
    unitPrice: roundToDecimal(inverterUnitPrice, 0),
    totalPrice: roundToDecimal(inverterUnitPrice * inverterUnits, 0),
  });
  
  return recommendations;
}

// ============================================
// Location & Peak Sun Hours
// ============================================

/**
 * Get peak sun hours for a location
 * Currently returns default value, structured for future API integration
 * @param latitude - Latitude coordinate
 * @param longitude - Longitude coordinate
 * @returns Peak sun hours (PSH)
 */
export async function getPeakSunHours(
  latitude: number,
  longitude: number
): Promise<number> {
  // TODO: Integrate with NASA POWER API
  // API endpoint: https://power.larc.nasa.gov/api/temporal/daily/point
  // Parameters: latitude, longitude, parameters=ALLSKY_SFC_SW_DWN
  
  // For now, return Kenya default
  // Different regions in Kenya have slightly different PSH:
  // - Coastal (Mombasa): ~5.2 hours
  // - Central (Nairobi): ~5.5 hours
  // - Western (Kisumu): ~5.3 hours
  // - Northern (Turkana): ~6.0 hours
  
  return DEFAULT_PEAK_SUN_HOURS;
}

// ============================================
// Utility Functions
// ============================================

/**
 * Round number to specified decimal places
 * @param value - Number to round
 * @param decimals - Number of decimal places
 * @returns Rounded number
 */
export function roundToDecimal(value: number, decimals: number): number {
  const factor = Math.pow(10, decimals);
  return Math.round(value * factor) / factor;
}

/**
 * Format currency in Kenyan Shillings
 * @param amount - Amount in KES
 * @returns Formatted string
 */
export function formatKES(amount: number): string {
  return new Intl.NumberFormat('en-KE', {
    style: 'currency',
    currency: 'KES',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Format number with thousand separators
 * @param value - Number to format
 * @returns Formatted string
 */
export function formatNumber(value: number): string {
  return new Intl.NumberFormat('en-KE').format(value);
}

/**
 * Generate unique ID
 * @returns Unique string ID
 */
export function generateId(): string {
  return Math.random().toString(36).substring(2, 11);
}
