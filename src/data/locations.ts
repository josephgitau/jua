// ============================================
// Kenyan Cities and Locations Data
// ============================================

import type { KenyanCity } from '@/types';

export const KENYAN_CITIES: KenyanCity[] = [
  // Major Cities
  { name: 'Nairobi', county: 'Nairobi', latitude: -1.2921, longitude: 36.8219, peakSunHours: 5.5 },
  { name: 'Mombasa', county: 'Mombasa', latitude: -4.0435, longitude: 39.6682, peakSunHours: 5.2 },
  { name: 'Kisumu', county: 'Kisumu', latitude: -0.1022, longitude: 34.7617, peakSunHours: 5.3 },
  { name: 'Nakuru', county: 'Nakuru', latitude: -0.3031, longitude: 36.0800, peakSunHours: 5.5 },
  { name: 'Eldoret', county: 'Uasin Gishu', latitude: 0.5143, longitude: 35.2698, peakSunHours: 5.4 },
  
  // County Headquarters
  { name: 'Machakos', county: 'Machakos', latitude: -1.5177, longitude: 37.2634, peakSunHours: 5.6 },
  { name: 'Thika', county: 'Kiambu', latitude: -1.0334, longitude: 37.0692, peakSunHours: 5.5 },
  { name: 'Nyeri', county: 'Nyeri', latitude: -0.4197, longitude: 36.9553, peakSunHours: 5.4 },
  { name: 'Meru', county: 'Meru', latitude: 0.0500, longitude: 37.6500, peakSunHours: 5.5 },
  { name: 'Kakamega', county: 'Kakamega', latitude: 0.2827, longitude: 34.7519, peakSunHours: 5.2 },
  { name: 'Kisii', county: 'Kisii', latitude: -0.6817, longitude: 34.7667, peakSunHours: 5.1 },
  { name: 'Malindi', county: 'Kilifi', latitude: -3.2138, longitude: 40.1169, peakSunHours: 5.3 },
  { name: 'Naivasha', county: 'Nakuru', latitude: -0.7172, longitude: 36.4320, peakSunHours: 5.6 },
  { name: 'Kitale', county: 'Trans Nzoia', latitude: 1.0167, longitude: 35.0000, peakSunHours: 5.3 },
  { name: 'Garissa', county: 'Garissa', latitude: -0.4536, longitude: 39.6401, peakSunHours: 6.0 },
  { name: 'Embu', county: 'Embu', latitude: -0.5375, longitude: 37.4592, peakSunHours: 5.5 },
  { name: 'Kericho', county: 'Kericho', latitude: -0.3689, longitude: 35.2863, peakSunHours: 5.2 },
  { name: 'Bungoma', county: 'Bungoma', latitude: 0.5635, longitude: 34.5606, peakSunHours: 5.2 },
  { name: 'Nanyuki', county: 'Laikipia', latitude: 0.0167, longitude: 37.0667, peakSunHours: 5.7 },
  { name: 'Lodwar', county: 'Turkana', latitude: 3.1167, longitude: 35.6000, peakSunHours: 6.2 },
  { name: 'Isiolo', county: 'Isiolo', latitude: 0.3500, longitude: 37.5833, peakSunHours: 5.9 },
  { name: 'Moyale', county: 'Marsabit', latitude: 3.5167, longitude: 39.0500, peakSunHours: 6.1 },
  { name: 'Wajir', county: 'Wajir', latitude: 1.7500, longitude: 40.0667, peakSunHours: 6.0 },
  { name: 'Mandera', county: 'Mandera', latitude: 3.9167, longitude: 41.8500, peakSunHours: 6.1 },
  { name: 'Lamu', county: 'Lamu', latitude: -2.2686, longitude: 40.9020, peakSunHours: 5.4 },
  { name: 'Voi', county: 'Taita Taveta', latitude: -3.3960, longitude: 38.5560, peakSunHours: 5.8 },
  { name: 'Kajiado', county: 'Kajiado', latitude: -1.8500, longitude: 36.7833, peakSunHours: 5.7 },
  { name: 'Narok', county: 'Narok', latitude: -1.0833, longitude: 35.8667, peakSunHours: 5.5 },
  { name: 'Migori', county: 'Migori', latitude: -1.0634, longitude: 34.4731, peakSunHours: 5.3 },
  { name: 'Homa Bay', county: 'Homa Bay', latitude: -0.5273, longitude: 34.4571, peakSunHours: 5.3 },
];

export const COUNTIES = [
  'Baringo', 'Bomet', 'Bungoma', 'Busia', 'Elgeyo Marakwet', 'Embu', 'Garissa',
  'Homa Bay', 'Isiolo', 'Kajiado', 'Kakamega', 'Kericho', 'Kiambu', 'Kilifi',
  'Kirinyaga', 'Kisii', 'Kisumu', 'Kitui', 'Kwale', 'Laikipia', 'Lamu',
  'Machakos', 'Makueni', 'Mandera', 'Marsabit', 'Meru', 'Migori', 'Mombasa',
  'Murang\'a', 'Nairobi', 'Nakuru', 'Nandi', 'Narok', 'Nyamira', 'Nyandarua',
  'Nyeri', 'Samburu', 'Siaya', 'Taita Taveta', 'Tana River', 'Tharaka Nithi',
  'Trans Nzoia', 'Turkana', 'Uasin Gishu', 'Vihiga', 'Wajir', 'West Pokot'
];

export function findCityByName(name: string): KenyanCity | undefined {
  return KENYAN_CITIES.find(city => 
    city.name.toLowerCase() === name.toLowerCase()
  );
}

export function getCitiesByCounty(county: string): KenyanCity[] {
  return KENYAN_CITIES.filter(city => 
    city.county.toLowerCase() === county.toLowerCase()
  );
}

export function searchCities(query: string): KenyanCity[] {
  const lowerQuery = query.toLowerCase();
  return KENYAN_CITIES.filter(city =>
    city.name.toLowerCase().includes(lowerQuery) ||
    city.county.toLowerCase().includes(lowerQuery)
  );
}
