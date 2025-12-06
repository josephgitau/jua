import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export const geminiModel = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

// System context for solar calculations
export const SOLAR_SYSTEM_CONTEXT = `You are JuaPower AI, an expert solar energy consultant specializing in the Kenyan market. 
You help users design off-grid solar systems with accurate calculations and practical recommendations.

Key Knowledge:
- Kenya Peak Sun Hours: 5-6 hours average (varies by region)
- KPLC electricity tariff: ~35 KES/kWh
- Common panel size: 550W monocrystalline (~12,000 KES each)
- Battery: 5kWh LiFePO4 (~180,000 KES each)
- Hybrid Inverter: 5kW (~80,000 KES)
- System efficiency factor: 75%
- Battery DoD for Lithium: 90%
- Recommended safety margin: 25%

Always provide practical, cost-effective solutions for Kenyan households and businesses.
Respond in a helpful, concise manner. Use KES for currency.`;

export interface AIApplianceSuggestion {
  name: string;
  wattage: number;
  hoursPerDay: number;
  quantity: number;
  category: string;
  reason: string;
}

export interface AISystemRecommendation {
  summary: string;
  tips: string[];
  potentialSavings: string;
  warnings: string[];
}

export interface AIQuickEstimate {
  dailyEnergy: number;
  panels: number;
  batteries: number;
  inverterSize: number;
  estimatedCost: number;
  confidence: 'high' | 'medium' | 'low';
  explanation: string;
}
