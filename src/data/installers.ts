// ============================================
// Mock Kenyan Solar Installers Database
// ============================================

import type { Installer } from '@/types';

export const INSTALLERS: Installer[] = [
  {
    id: 'inst-001',
    name: 'Nairobi Solar Solutions',
    location: 'Westlands, Nairobi',
    county: 'Nairobi',
    phone: '+254 722 123 456',
    email: 'info@nairobisolar.co.ke',
    website: 'https://nairobisolar.co.ke',
    rating: 4.8,
    reviewCount: 156,
    specialties: ['Residential', 'Commercial', 'Off-Grid'],
    yearsInBusiness: 12,
    certifications: ['EPRA Licensed', 'ISO 9001', 'KEREA Member'],
  },
  {
    id: 'inst-002',
    name: 'Mombasa Green Energy',
    location: 'Nyali, Mombasa',
    county: 'Mombasa',
    phone: '+254 733 234 567',
    email: 'sales@mombasagreen.co.ke',
    website: 'https://mombasagreen.co.ke',
    rating: 4.6,
    reviewCount: 89,
    specialties: ['Residential', 'Hotel & Tourism', 'Marine'],
    yearsInBusiness: 8,
    certifications: ['EPRA Licensed', 'KEREA Member'],
  },
  {
    id: 'inst-003',
    name: 'SunPower Kenya Ltd',
    location: 'Industrial Area, Nairobi',
    county: 'Nairobi',
    phone: '+254 720 345 678',
    email: 'projects@sunpowerkenya.com',
    website: 'https://sunpowerkenya.com',
    rating: 4.9,
    reviewCount: 234,
    specialties: ['Commercial', 'Industrial', 'Grid-Tied'],
    yearsInBusiness: 15,
    certifications: ['EPRA Licensed', 'ISO 9001', 'ISO 14001', 'KEREA Member'],
  },
  {
    id: 'inst-004',
    name: 'Kisumu Solar Tech',
    location: 'Milimani, Kisumu',
    county: 'Kisumu',
    phone: '+254 711 456 789',
    email: 'info@kisumusolartech.co.ke',
    rating: 4.5,
    reviewCount: 67,
    specialties: ['Residential', 'Agricultural', 'Water Pumping'],
    yearsInBusiness: 6,
    certifications: ['EPRA Licensed', 'KEREA Member'],
  },
  {
    id: 'inst-005',
    name: 'Rift Valley Solar',
    location: 'Nakuru Town, Nakuru',
    county: 'Nakuru',
    phone: '+254 722 567 890',
    email: 'sales@riftvalleysolar.co.ke',
    website: 'https://riftvalleysolar.co.ke',
    rating: 4.7,
    reviewCount: 112,
    specialties: ['Residential', 'Agricultural', 'Dairy Farms'],
    yearsInBusiness: 10,
    certifications: ['EPRA Licensed', 'KEREA Member'],
  },
  {
    id: 'inst-006',
    name: 'Coast Solar Systems',
    location: 'Malindi, Kilifi',
    county: 'Kilifi',
    phone: '+254 733 678 901',
    email: 'info@coastsolar.co.ke',
    rating: 4.4,
    reviewCount: 45,
    specialties: ['Residential', 'Hotels', 'Beach Properties'],
    yearsInBusiness: 5,
    certifications: ['EPRA Licensed'],
  },
  {
    id: 'inst-007',
    name: 'Highland Solar Energy',
    location: 'Eldoret Town, Uasin Gishu',
    county: 'Uasin Gishu',
    phone: '+254 720 789 012',
    email: 'projects@highlandsolar.co.ke',
    website: 'https://highlandsolar.co.ke',
    rating: 4.6,
    reviewCount: 78,
    specialties: ['Residential', 'Commercial', 'Educational Institutions'],
    yearsInBusiness: 7,
    certifications: ['EPRA Licensed', 'KEREA Member'],
  },
  {
    id: 'inst-008',
    name: 'EcoWatt Solutions',
    location: 'Karen, Nairobi',
    county: 'Nairobi',
    phone: '+254 711 890 123',
    email: 'hello@ecowatt.co.ke',
    website: 'https://ecowatt.co.ke',
    rating: 4.8,
    reviewCount: 189,
    specialties: ['Luxury Residential', 'Smart Home Integration', 'Battery Storage'],
    yearsInBusiness: 9,
    certifications: ['EPRA Licensed', 'ISO 9001', 'Tesla Certified', 'KEREA Member'],
  },
  {
    id: 'inst-009',
    name: 'Turkana Solar Power',
    location: 'Lodwar, Turkana',
    county: 'Turkana',
    phone: '+254 722 901 234',
    email: 'info@turkanasolar.co.ke',
    rating: 4.3,
    reviewCount: 34,
    specialties: ['Off-Grid', 'Community Projects', 'Water Pumping'],
    yearsInBusiness: 4,
    certifications: ['EPRA Licensed'],
  },
  {
    id: 'inst-010',
    name: 'Central Kenya Solar',
    location: 'Nyeri Town, Nyeri',
    county: 'Nyeri',
    phone: '+254 733 012 345',
    email: 'sales@centralkenyasolar.co.ke',
    rating: 4.5,
    reviewCount: 56,
    specialties: ['Residential', 'Tea Factories', 'Agricultural'],
    yearsInBusiness: 6,
    certifications: ['EPRA Licensed', 'KEREA Member'],
  },
];

export function getInstallersByCounty(county: string): Installer[] {
  return INSTALLERS.filter(installer => 
    installer.county.toLowerCase() === county.toLowerCase()
  );
}

export function getInstallersByRating(minRating: number = 4.0): Installer[] {
  return INSTALLERS
    .filter(installer => installer.rating >= minRating)
    .sort((a, b) => b.rating - a.rating);
}

export function searchInstallers(query: string): Installer[] {
  const lowerQuery = query.toLowerCase();
  return INSTALLERS.filter(installer =>
    installer.name.toLowerCase().includes(lowerQuery) ||
    installer.location.toLowerCase().includes(lowerQuery) ||
    installer.county.toLowerCase().includes(lowerQuery) ||
    installer.specialties.some(s => s.toLowerCase().includes(lowerQuery))
  );
}

export function getRecommendedInstallers(county: string, limit: number = 3): Installer[] {
  // First try to get installers from the same county
  let recommended = getInstallersByCounty(county);
  
  // If not enough, add nearby/top-rated installers
  if (recommended.length < limit) {
    const topRated = getInstallersByRating(4.5)
      .filter(i => !recommended.includes(i));
    recommended = [...recommended, ...topRated];
  }
  
  return recommended
    .sort((a, b) => b.rating - a.rating)
    .slice(0, limit);
}
