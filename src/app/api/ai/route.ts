import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');
const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

const SOLAR_CONTEXT = `You are JuaPower AI, an expert solar energy consultant for Kenya.

Key Data:
- Kenya Peak Sun Hours: 5-6 hours (varies by region)
- KPLC tariff: ~35 KES/kWh
- 550W Panel: ~12,000 KES
- 5kWh LiFePO4 Battery: ~180,000 KES  
- 5kW Hybrid Inverter: ~80,000 KES
- System efficiency: 75%
- Battery DoD (Lithium): 90%
- Safety margin: 25%

Always use KES currency and be practical for Kenyan households/businesses.`;

export async function POST(request: NextRequest) {
  try {
    const { action, data } = await request.json();

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: 'Gemini API key not configured' },
        { status: 500 }
      );
    }

    let prompt = '';
    
    switch (action) {
      case 'suggest-appliances':
        prompt = `${SOLAR_CONTEXT}

Based on this user profile: "${data.profile}"
Location: ${data.location || 'Kenya'}

Suggest 5-8 common appliances they likely need. Return ONLY valid JSON array:
[{"name":"string","wattage":number,"hoursPerDay":number,"quantity":number,"category":"string","reason":"string"}]

Categories: lighting, kitchen, entertainment, cooling, office, other
Be realistic with wattages and usage hours for Kenya.`;
        break;

      case 'quick-estimate':
        prompt = `${SOLAR_CONTEXT}

User description: "${data.description}"
Location: ${data.location || 'Kenya'} (PSH: ${data.psh || 5.5} hours)

Provide a quick solar system estimate. Return ONLY valid JSON:
{
  "dailyEnergy": number (kWh),
  "panels": number (550W panels),
  "batteries": number (5kWh units),
  "inverterSize": number (kW),
  "estimatedCost": number (KES),
  "confidence": "high"|"medium"|"low",
  "explanation": "string (2-3 sentences)"
}`;
        break;

      case 'optimize-system':
        prompt = `${SOLAR_CONTEXT}

Current system configuration:
- Daily Energy Need: ${data.dailyEnergy} kWh
- Peak Load: ${data.peakLoad} kW
- Panels: ${data.panels} x 550W
- Batteries: ${data.batteries} x 5kWh
- Inverter: ${data.inverter} kW
- Location: ${data.location}
- Budget concern: ${data.budgetConcern || 'moderate'}

Analyze and provide optimization tips. Return ONLY valid JSON:
{
  "summary": "string (overall assessment)",
  "tips": ["string array of 3-5 actionable tips"],
  "potentialSavings": "string (estimated savings)",
  "warnings": ["string array of any concerns"],
  "alternativeConfig": {
    "panels": number,
    "batteries": number,
    "inverter": number,
    "reason": "string"
  }
}`;
        break;

      case 'chat':
        prompt = `${SOLAR_CONTEXT}

User question about solar energy in Kenya: "${data.message}"

${data.context ? `Current calculator state: ${JSON.stringify(data.context)}` : ''}

Provide a helpful, concise response (2-4 sentences). Focus on practical advice for Kenya.`;
        break;

      default:
        return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
    }

    const result = await model.generateContent(prompt);
    const response = result.response.text();

    // Try to parse JSON responses
    if (action !== 'chat') {
      try {
        const jsonMatch = response.match(/\[[\s\S]*\]|\{[\s\S]*\}/);
        if (jsonMatch) {
          const parsed = JSON.parse(jsonMatch[0]);
          return NextResponse.json({ success: true, data: parsed });
        } else {
          // No JSON found in response
          console.error('No JSON found in AI response:', response.substring(0, 200));
          return NextResponse.json(
            { error: 'AI returned an invalid response. Please try again.' },
            { status: 500 }
          );
        }
      } catch (parseError) {
        // JSON parsing failed
        console.error('JSON parse error:', parseError, 'Response:', response.substring(0, 200));
        return NextResponse.json(
          { error: 'Failed to parse AI response. Please try again.' },
          { status: 500 }
        );
      }
    }

    return NextResponse.json({ success: true, data: response });
  } catch (error: any) {
    console.error('Gemini API error:', error);
    
    // Provide user-friendly error messages
    let errorMessage = 'AI request failed. Please try again.';
    
    if (error.message?.includes('API key')) {
      errorMessage = 'AI service not configured. Please add your Gemini API key.';
    } else if (error.message?.includes('quota')) {
      errorMessage = 'AI service quota exceeded. Please try again later.';
    } else if (error.message?.includes('404') || error.message?.includes('not found')) {
      errorMessage = 'AI model not available. Please check configuration.';
    } else if (error.message?.includes('network') || error.message?.includes('fetch')) {
      errorMessage = 'Network error. Please check your internet connection.';
    }
    
    return NextResponse.json(
      { error: errorMessage, details: error.message },
      { status: 500 }
    );
  }
}
