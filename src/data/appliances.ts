// ============================================
// Common Kenyan Appliance Presets
// ============================================

import type { AppliancePreset, ApplianceCategory } from '@/types';

export const APPLIANCE_PRESETS: AppliancePreset[] = [
  // Lighting
  { name: 'LED Bulb (9W)', wattage: 9, category: 'lighting', icon: 'Lightbulb' },
  { name: 'LED Bulb (15W)', wattage: 15, category: 'lighting', icon: 'Lightbulb' },
  { name: 'Fluorescent Tube', wattage: 36, category: 'lighting', icon: 'Lightbulb' },
  { name: 'Security Light', wattage: 50, category: 'lighting', icon: 'Lightbulb' },
  
  // Entertainment
  { name: 'LED TV (32")', wattage: 50, category: 'entertainment', icon: 'Tv' },
  { name: 'LED TV (43")', wattage: 80, category: 'entertainment', icon: 'Tv' },
  { name: 'LED TV (55")', wattage: 120, category: 'entertainment', icon: 'Tv' },
  { name: 'Sound System', wattage: 100, category: 'entertainment', icon: 'Speaker' },
  { name: 'DSTV Decoder', wattage: 25, category: 'entertainment', icon: 'Tv' },
  { name: 'Radio', wattage: 15, category: 'entertainment', icon: 'Radio' },
  
  // Kitchen
  { name: 'Refrigerator (Small)', wattage: 100, category: 'kitchen', icon: 'Refrigerator' },
  { name: 'Refrigerator (Medium)', wattage: 150, category: 'kitchen', icon: 'Refrigerator' },
  { name: 'Refrigerator (Large)', wattage: 200, category: 'kitchen', icon: 'Refrigerator' },
  { name: 'Deep Freezer', wattage: 200, category: 'kitchen', icon: 'Refrigerator' },
  { name: 'Microwave', wattage: 1000, category: 'kitchen', icon: 'Microwave' },
  { name: 'Electric Kettle', wattage: 1500, category: 'kitchen', icon: 'Coffee' },
  { name: 'Blender', wattage: 400, category: 'kitchen', icon: 'Blend' },
  { name: 'Toaster', wattage: 800, category: 'kitchen', icon: 'Utensils' },
  
  // Cooling
  { name: 'Ceiling Fan', wattage: 75, category: 'cooling', icon: 'Fan' },
  { name: 'Standing Fan', wattage: 60, category: 'cooling', icon: 'Fan' },
  { name: 'Air Conditioner (1HP)', wattage: 900, category: 'cooling', icon: 'AirVent' },
  { name: 'Air Conditioner (1.5HP)', wattage: 1200, category: 'cooling', icon: 'AirVent' },
  { name: 'Air Conditioner (2HP)', wattage: 1500, category: 'cooling', icon: 'AirVent' },
  
  // Computing
  { name: 'Laptop', wattage: 65, category: 'computing', icon: 'Laptop' },
  { name: 'Desktop Computer', wattage: 200, category: 'computing', icon: 'Monitor' },
  { name: 'WiFi Router', wattage: 10, category: 'computing', icon: 'Wifi' },
  { name: 'Phone Charger', wattage: 10, category: 'computing', icon: 'Smartphone' },
  { name: 'Printer', wattage: 50, category: 'computing', icon: 'Printer' },
  
  // Water
  { name: 'Water Pump (0.5HP)', wattage: 370, category: 'water', icon: 'Droplets' },
  { name: 'Water Pump (1HP)', wattage: 750, category: 'water', icon: 'Droplets' },
  { name: 'Water Heater (Instant)', wattage: 3000, category: 'water', icon: 'Flame' },
  { name: 'Water Dispenser', wattage: 100, category: 'water', icon: 'GlassWater' },
  
  // Other
  { name: 'Iron Box', wattage: 1000, category: 'other', icon: 'Shirt' },
  { name: 'Washing Machine', wattage: 500, category: 'other', icon: 'WashingMachine' },
  { name: 'Vacuum Cleaner', wattage: 1200, category: 'other', icon: 'Sparkles' },
  { name: 'Hair Dryer', wattage: 1500, category: 'other', icon: 'Wind' },
  { name: 'CCTV System', wattage: 50, category: 'other', icon: 'Camera' },
  { name: 'Electric Gate Motor', wattage: 300, category: 'other', icon: 'DoorOpen' },
];

export const CATEGORY_LABELS: Record<ApplianceCategory, string> = {
  lighting: 'Lighting',
  entertainment: 'Entertainment',
  kitchen: 'Kitchen',
  cooling: 'Cooling & Ventilation',
  computing: 'Computing & Electronics',
  water: 'Water & Heating',
  other: 'Other Appliances',
};

export const CATEGORY_ICONS: Record<ApplianceCategory, string> = {
  lighting: 'Lightbulb',
  entertainment: 'Tv',
  kitchen: 'UtensilsCrossed',
  cooling: 'Fan',
  computing: 'Laptop',
  water: 'Droplets',
  other: 'Package',
};

export function getAppliancesByCategory(category: ApplianceCategory): AppliancePreset[] {
  return APPLIANCE_PRESETS.filter(a => a.category === category);
}

export function getCategories(): ApplianceCategory[] {
  return ['lighting', 'entertainment', 'kitchen', 'cooling', 'computing', 'water', 'other'];
}
