// ============================================
// JuaPower Calculator State Management (Zustand)
// ============================================

import { create } from 'zustand';
import type {
  Location,
  Appliance,
  SizingParameters,
  CalculatorResult,
  CalculatorStep,
} from '@/types';
import {
  DEFAULT_SIZING_PARAMS,
  calculateEnergyProfile,
  calculateSystemSizing,
  calculateFinancialAnalysis,
  generateCostComparison,
  generateHardwareRecommendations,
  generateId,
} from '@/utils/solar-logic';

interface CalculatorStore {
  // State
  currentStep: number;
  location: Location | null;
  appliances: Appliance[];
  sizingParams: SizingParameters;
  result: CalculatorResult | null;
  isCalculating: boolean;

  // Actions - Navigation
  setStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  goToStep: (stepId: CalculatorStep) => void;

  // Actions - Location
  setLocation: (location: Location) => void;
  clearLocation: () => void;

  // Actions - Appliances
  addAppliance: (appliance: Omit<Appliance, 'id'>) => void;
  updateAppliance: (id: string, updates: Partial<Appliance>) => void;
  removeAppliance: (id: string) => void;
  clearAppliances: () => void;

  // Actions - Sizing Parameters
  updateSizingParams: (params: Partial<SizingParameters>) => void;
  resetSizingParams: () => void;

  // Actions - Calculation
  calculate: () => void;
  clearResult: () => void;

  // Actions - Reset
  resetCalculator: () => void;
}

const STEP_MAP: Record<CalculatorStep, number> = {
  location: 0,
  appliances: 1,
  sizing: 2,
  results: 3,
};

export const useCalculatorStore = create<CalculatorStore>((set, get) => ({
  // Initial State
  currentStep: 0,
  location: null,
  appliances: [],
  sizingParams: DEFAULT_SIZING_PARAMS,
  result: null,
  isCalculating: false,

  // Navigation Actions
  setStep: (step) => set({ currentStep: step }),
  
  nextStep: () => set((state) => ({ 
    currentStep: Math.min(state.currentStep + 1, 3) 
  })),
  
  prevStep: () => set((state) => ({ 
    currentStep: Math.max(state.currentStep - 1, 0) 
  })),
  
  goToStep: (stepId) => set({ currentStep: STEP_MAP[stepId] }),

  // Location Actions
  setLocation: (location) => set({ location }),
  
  clearLocation: () => set({ location: null }),

  // Appliance Actions
  addAppliance: (appliance) => set((state) => ({
    appliances: [
      ...state.appliances,
      { ...appliance, id: generateId() },
    ],
  })),

  updateAppliance: (id, updates) => set((state) => ({
    appliances: state.appliances.map((a) =>
      a.id === id ? { ...a, ...updates } : a
    ),
  })),

  removeAppliance: (id) => set((state) => ({
    appliances: state.appliances.filter((a) => a.id !== id),
  })),

  clearAppliances: () => set({ appliances: [] }),

  // Sizing Parameters Actions
  updateSizingParams: (params) => set((state) => ({
    sizingParams: { ...state.sizingParams, ...params },
  })),

  resetSizingParams: () => set({ sizingParams: DEFAULT_SIZING_PARAMS }),

  // Calculation Actions
  calculate: () => {
    const { location, appliances, sizingParams } = get();
    
    if (!location || appliances.length === 0) {
      return;
    }

    set({ isCalculating: true });

    // Calculate energy profile
    const energyProfile = calculateEnergyProfile(appliances);
    
    // Calculate system sizing
    const systemSizing = calculateSystemSizing(
      energyProfile,
      location.peakSunHours,
      sizingParams
    );
    
    // Calculate financial analysis
    const financialAnalysis = calculateFinancialAnalysis(energyProfile, systemSizing);
    
    // Generate cost comparison data for chart
    const costComparison = generateCostComparison(
      financialAnalysis.solarUpfrontCost,
      financialAnalysis.gridCostAnnual,
      financialAnalysis.solarMaintenanceAnnual,
      10
    );
    
    // Generate hardware recommendations
    const recommendations = generateHardwareRecommendations(systemSizing);

    const result: CalculatorResult = {
      location,
      appliances,
      energyProfile,
      systemSizing,
      financialAnalysis,
      costComparison,
      recommendations,
      timestamp: new Date(),
    };

    set({ 
      result, 
      isCalculating: false,
      currentStep: 3, // Go to results
    });
  },

  clearResult: () => set({ result: null }),

  // Reset Actions
  resetCalculator: () => set({
    currentStep: 0,
    location: null,
    appliances: [],
    sizingParams: DEFAULT_SIZING_PARAMS,
    result: null,
    isCalculating: false,
  }),
}));
