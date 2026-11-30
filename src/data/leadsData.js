// Utility for managing leads & demo inquiries across Landing Page and Super Admin
export const LEADS_STORAGE_KEY = 'nirghos_leads_inquiries';

export const getStoredLeads = (fallbackLeads = []) => {
  try {
    const saved = localStorage.getItem(LEADS_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (err) {
    console.error('Failed to read leads from localStorage:', err);
  }
  return fallbackLeads;
};

export const saveStoredLeads = (leads) => {
  try {
    localStorage.setItem(LEADS_STORAGE_KEY, JSON.stringify(leads));
    window.dispatchEvent(new Event('nirghos_leads_updated'));
  } catch (err) {
    console.error('Failed to save leads to localStorage:', err);
  }
};

export const addNewLeadInquiry = (leadData) => {
  try {
    let existing = [];
    try {
      const saved = localStorage.getItem(LEADS_STORAGE_KEY);
      if (saved) {
        existing = JSON.parse(saved);
      }
    } catch {
      existing = [];
    }

    const today = new Date();
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const dateStr = `${today.getDate()} ${months[today.getMonth()]} ${today.getFullYear()}`;

    const newId = `LD-${Math.floor(1100 + Math.random() * 900)}`;
    const newEntry = {
      id: newId,
      name: leadData.name || leadData.fullName || 'Prospective Client',
      company: leadData.businessName || leadData.company || `${leadData.fullName || leadData.name || 'Client'} Enterprise`,
      phone: leadData.phone || leadData.contactNo || leadData.mobile || '+91 98000 00000',
      email: leadData.email || 'client@business.com',
      industry: leadData.industry || 'Retail & Supermarket',
      city: leadData.city || leadData.state || 'Ahmedabad',
      source: leadData.source || 'Website Demo Form',
      status: 'New',
      date: dateStr,
      notes: leadData.additionalMessage || leadData.query || leadData.notes || 'Inquiry received from website free demo request.'
    };

    const updated = [newEntry, ...existing];
    localStorage.setItem(LEADS_STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event('nirghos_leads_updated'));
    return newEntry;
  } catch (err) {
    console.error('Failed to add new lead inquiry:', err);
    return null;
  }
};
