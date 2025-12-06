'use client';

import { useState, useCallback } from 'react';

interface AIState {
  loading: boolean;
  error: string | null;
}

export interface ApplianceSuggestion {
  name: string;
  wattage: number;
  hoursPerDay: number;
  quantity: number;
  category: string;
  reason: string;
}

export interface QuickEstimate {
  dailyEnergy: number;
  panels: number;
  batteries: number;
  inverterSize: number;
  estimatedCost: number;
  confidence: 'high' | 'medium' | 'low';
  explanation: string;
}

export interface SystemOptimization {
  summary: string;
  tips: string[];
  potentialSavings: string;
  warnings: string[];
  alternativeConfig?: {
    panels: number;
    batteries: number;
    inverter: number;
    reason: string;
  };
}

export function useAI() {
  const [state, setState] = useState<AIState>({ loading: false, error: null });

  const callAI = useCallback(async (action: string, data: any) => {
    setState({ loading: true, error: null });
    try {
      const response = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, data }),
      });

      const result = await response.json();

      if (!response.ok || result.error) {
        throw new Error(result.error || 'AI request failed');
      }

      if (!result.success || !result.data) {
        throw new Error('Invalid response from AI service');
      }

      setState({ loading: false, error: null });
      return result.data;
    } catch (error: any) {
      const errorMessage = error.message || 'AI request failed. Please try again.';
      setState({ loading: false, error: errorMessage });
      throw new Error(errorMessage);
    }
  }, []);

  const suggestAppliances = useCallback(
    async (profile: string, location?: string): Promise<ApplianceSuggestion[]> => {
      return callAI('suggest-appliances', { profile, location });
    },
    [callAI]
  );

  const getQuickEstimate = useCallback(
    async (description: string, location?: string, psh?: number): Promise<QuickEstimate> => {
      return callAI('quick-estimate', { description, location, psh });
    },
    [callAI]
  );

  const optimizeSystem = useCallback(
    async (systemData: {
      dailyEnergy: number;
      peakLoad: number;
      panels: number;
      batteries: number;
      inverter: number;
      location: string;
      budgetConcern?: string;
    }): Promise<SystemOptimization> => {
      return callAI('optimize-system', systemData);
    },
    [callAI]
  );

  const chat = useCallback(
    async (message: string, context?: any): Promise<string> => {
      return callAI('chat', { message, context });
    },
    [callAI]
  );

  return {
    ...state,
    suggestAppliances,
    getQuickEstimate,
    optimizeSystem,
    chat,
  };
}
