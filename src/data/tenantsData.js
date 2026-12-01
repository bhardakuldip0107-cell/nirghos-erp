import { getStoredIndustries } from './industries';

// Central data store for registered tenants & client onboarding
export const TENANTS_STORAGE_KEY = 'nirghos_registered_tenants';

export const initialTenants = [
  {
    id: 'TNT-001',
    name: 'Maruti Superstores',
    subdomain: 'maruti.nirghoserp.com',
    owner: 'Ghanshyam Patel',
    phone: '+91 98251 22334',
    email: 'ghanshyam@marutistores.in',
    loginEmail: 'ghanshyam@marutistores.in',
    password: 'Password@123',
    industry: 'Retail Shops & Supermarkets',
    industrySlug: 'retail',
    plan: 'Growth (₹2,499/mo)',
    status: 'Active',
    branches: 3,
    storage: '4.2 GB / 25 GB',
    users: '8 / 15',
    renewDate: '15 Jan 2027',
    joinedDate: '15 Jan 2025'
  },
  {
    id: 'TNT-002',
    name: 'Krishna Textiles Pvt Ltd',
    subdomain: 'krishnatex.nirghoserp.com',
    owner: 'Ashokbhai Sutariya',
    phone: '+91 98982 55667',
    email: 'ashok@krishnatex.com',
    loginEmail: 'ashok@krishnatex.com',
    password: 'Password@123',
    industry: 'Textiles & Apparel',
    industrySlug: 'textile',
    plan: 'Enterprise (₹5,999/mo)',
    status: 'Active',
    branches: 2,
    storage: '12.8 GB / 100 GB',
    users: '24 / 50',
    renewDate: '10 Feb 2027',
    joinedDate: '10 Feb 2024'
  },
  {
    id: 'TNT-003',
    name: 'Somnath Agro Chem',
    subdomain: 'somnathagro.nirghoserp.com',
    owner: 'Pravin Solanki',
    phone: '+91 94270 88990',
    email: 'pravin@somnathchem.com',
    loginEmail: 'pravin@somnathchem.com',
    password: 'Password@123',
    industry: 'Chemicals & Fertilizer',
    industrySlug: 'chemical',
    plan: 'Growth (₹2,499/mo)',
    status: 'Active',
    branches: 1,
    storage: '3.1 GB / 25 GB',
    users: '6 / 15',
    renewDate: '01 Mar 2027',
    joinedDate: '01 Sep 2025'
  },
  {
    id: 'TNT-004',
    name: 'Morbi CeraTech Tiles',
    subdomain: 'morbiceratech.nirghoserp.com',
    owner: 'Kishorbhai Patel',
    phone: '+91 98791 00223',
    email: 'kishor@morbiceratech.com',
    loginEmail: 'kishor@morbiceratech.com',
    password: 'Password@123',
    industry: 'Construction & Real Estate',
    industrySlug: 'construction',
    plan: 'Enterprise (₹5,999/mo)',
    status: 'Active',
    branches: 4,
    storage: '18.4 GB / 100 GB',
    users: '32 / 50',
    renewDate: '20 Dec 2026',
    joinedDate: '20 Dec 2024'
  },
  {
    id: 'TNT-005',
    name: 'Riddhi Siddhi Jewellers',
    subdomain: 'rsjewels.nirghoserp.com',
    owner: 'Chirag Soni',
    phone: '+91 98242 11998',
    email: 'chirag@rsjewels.com',
    loginEmail: 'chirag@rsjewels.com',
    password: 'Password@123',
    industry: 'Jewellery & Luxury Goods',
    industrySlug: 'jewellery',
    plan: 'Starter (₹999/mo)',
    status: 'Active',
    branches: 1,
    storage: '1.2 GB / 10 GB',
    users: '3 / 5',
    renewDate: '05 Jan 2027',
    joinedDate: '05 Jun 2025'
  },
  {
    id: 'TNT-006',
    name: 'Bhavani Steel & Hardware',
    subdomain: 'bhavanisteel.nirghoserp.com',
    owner: 'Bhavin Vora',
    phone: '+91 99090 33445',
    email: 'bhavin@bhavanisteel.com',
    loginEmail: 'bhavin@bhavanisteel.com',
    password: 'Password@123',
    industry: 'Trading & Wholesale',
    industrySlug: 'trading',
    plan: 'Starter (₹999/mo)',
    status: 'Suspended',
    branches: 1,
    storage: '0.8 GB / 10 GB',
    users: '2 / 5',
    renewDate: '15 Nov 2026',
    joinedDate: '15 May 2025'
  }
];

// Helper to map industry label to industry slug
export const mapIndustryToSlug = (industryName = '') => {
  const lower = industryName.toLowerCase().trim();
  if (!lower) return 'manufacturing';

  const stored = getStoredIndustries();
  const exact = stored.find(
    (ind) => ind.slug.toLowerCase() === lower || ind.name.toLowerCase() === lower
  );
  if (exact) return exact.slug;

  const partial = stored.find(
    (ind) =>
      ind.name.toLowerCase().includes(lower) ||
      lower.includes(ind.name.split('&')[0].trim().toLowerCase())
  );
  if (partial) return partial.slug;

  if (lower.includes('retail') || lower.includes('supermarket')) return 'retail';
  if (lower.includes('textile') || lower.includes('apparel')) return 'textile';
  if (lower.includes('ceramic') || lower.includes('construction')) return 'construction';
  if (lower.includes('chemical') || lower.includes('fertilizer')) return 'chemical';
  if (lower.includes('automobile') || lower.includes('auto')) return 'automobile';
  if (lower.includes('jewel') || lower.includes('gold')) return 'jewellery';
  if (lower.includes('trad') || lower.includes('wholesale')) return 'trading';
  if (lower.includes('pharma') || lower.includes('health')) return 'pharma';
  if (lower.includes('food') || lower.includes('beverage')) return 'food-beverage';
  if (lower.includes('logistics')) return 'logistics';
  if (lower.includes('hotel') || lower.includes('restaurant')) return 'hotel-restaurant';
  return 'manufacturing';
};

export const getStoredTenants = () => {
  try {
    const saved = localStorage.getItem(TENANTS_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (err) {
    console.error('Failed to read tenants from localStorage:', err);
  }
  return initialTenants;
};

export const saveStoredTenants = (tenants) => {
  try {
    localStorage.setItem(TENANTS_STORAGE_KEY, JSON.stringify(tenants));
    window.dispatchEvent(new Event('nirghos_tenants_updated'));
  } catch (err) {
    console.error('Failed to save tenants to localStorage:', err);
  }
};
