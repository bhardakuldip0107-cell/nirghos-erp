export const defaultTeamMembers = [
  {
    id: 'TM-01',
    name: 'Rajesh Sharma',
    role: 'Founder & Chief Executive Officer',
    dept: 'Leadership',
    exp: '20+ Years in Enterprise ERP',
    bio: 'Former principal ERP architect who led large-scale SAP and Oracle digital transformations across manufacturing and retail before founding Nirghos ERP.',
    avatarBg: 'from-orange-500 to-amber-600',
    initials: 'RS'
  },
  {
    id: 'TM-02',
    name: 'Kuldip Bharda',
    role: 'Co-Founder & Chief Technology Officer',
    dept: 'Leadership',
    exp: 'Deeptech Systems & AI Pioneer',
    bio: 'Architected our polymorphic high-performance database layer, real-time OCR invoice parser, and double-entry financial core engine.',
    avatarBg: 'from-blue-600 to-indigo-700',
    initials: 'KB'
  },
  {
    id: 'TM-03',
    name: 'Dr. Ananya Sen',
    role: 'VP of Industry Solutions & Compliance',
    dept: 'Leadership',
    exp: '15+ Years in Pharma & Healthcare',
    bio: 'Directs 21 CFR Part 11 validation, clinical audit trails, ISO 27001 data protection, and domain blueprints for our 25 industry modules.',
    avatarBg: 'from-emerald-600 to-teal-700',
    initials: 'AS'
  },
  {
    id: 'TM-04',
    name: 'Vikram Patel',
    role: 'Head of Global Implementations',
    dept: 'ERP Implementation',
    exp: '200+ Enterprise Go-Lives',
    bio: 'Ensures our benchmark <14-day go-live standard across manufacturing, textile mills, and EPC engineering firms without business disruption.',
    avatarBg: 'from-purple-600 to-violet-800',
    initials: 'VP'
  },
  {
    id: 'TM-05',
    name: 'Sneha Kulkarni',
    role: 'Principal AI & OCR Research Lead',
    dept: 'Engineering & AI',
    exp: 'Ex-Google Research Fellow',
    bio: 'Leads our Document AI lab, training localized multi-lingual vision models that achieve 99.8% field extraction accuracy on tax invoices and challans.',
    avatarBg: 'from-rose-500 to-pink-600',
    initials: 'SK'
  },
  {
    id: 'TM-06',
    name: 'Amitav Roy',
    role: 'Senior Distributed Database Architect',
    dept: 'Engineering & AI',
    exp: '12+ Years High-Concurrency Systems',
    bio: 'Engineered the multi-tenant transactional engine guaranteeing zero cross-organization leakage and sub-10ms response times.',
    avatarBg: 'from-sky-600 to-cyan-700',
    initials: 'AR'
  },
  {
    id: 'TM-07',
    name: 'Pooja Mehta',
    role: 'Lead ERP Solutions Consultant (Textiles & Retail)',
    dept: 'Customer Success & Consulting',
    exp: '10+ Years Domain Specialist',
    bio: 'Translates nuanced business logic—such as style-color-size matrices and dye-lot batch tracking—into seamless automated ERP workflows.',
    avatarBg: 'from-amber-500 to-orange-600',
    initials: 'PM'
  },
  {
    id: 'TM-08',
    name: 'Rohan Desai',
    role: 'VP of Enterprise Sales & Partnerships',
    dept: 'Leadership',
    exp: 'Scaled B2B SaaS from $0 to $20M ARR',
    bio: 'Partners with mid-market enterprises and conglomerates to architect modern ERP modernization roadmaps that replace aging on-premise monoliths.',
    avatarBg: 'from-indigo-600 to-blue-700',
    initials: 'RD'
  },
  {
    id: 'TM-09',
    name: 'Neha Joshi',
    role: 'Head of Product Design & UX',
    dept: 'Engineering & AI',
    exp: 'Red Dot Design Award Winner',
    bio: 'Reimagines enterprise UX so that shopfloor workers, accountants, and CEOs can navigate complex workflows with zero cognitive fatigue.',
    avatarBg: 'from-fuchsia-600 to-purple-700',
    initials: 'NJ'
  },
  {
    id: 'TM-10',
    name: 'Chirag Dave',
    role: 'Staff GST & Financial Core Engineer',
    dept: 'Engineering & AI',
    exp: 'Author of Automated Tax Reconciliation Engine',
    bio: 'Manages direct integrations with GSTN, E-Way Bill portals, and automated 2-way reconciliations for Indian and global VAT jurisdictions.',
    avatarBg: 'from-emerald-600 to-green-700',
    initials: 'CD'
  },
  {
    id: 'TM-11',
    name: 'Meera Nambiar',
    role: 'Customer Success Director',
    dept: 'Customer Success & Consulting',
    exp: '99.2% Retention Track Record',
    bio: 'Leads our 24/7 client operations desk, ensuring every client has dedicated domain experts on standby and proactive quarterly health checks.',
    avatarBg: 'from-teal-600 to-cyan-700',
    initials: 'MN'
  },
  {
    id: 'TM-12',
    name: 'Hardik Solanki',
    role: 'Lead DevOps & Cloud Security Engineer',
    dept: 'Engineering & AI',
    exp: 'Kubernetes & SOC 2 Specialist',
    bio: 'Guarantees our 99.99% uptime cloud SLA with automated multi-region failovers, immutable backup snapshots, and zero-downtime updates.',
    avatarBg: 'from-violet-600 to-indigo-800',
    initials: 'HS'
  }
];

const STORAGE_KEY = 'nirghos_team_members';

export const getTeamMembers = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (e) {
    console.error('Failed to read team members from localStorage', e);
  }
  return defaultTeamMembers;
};

export const saveTeamMembers = (members) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(members));
    window.dispatchEvent(new Event('nirghos_team_updated'));
  } catch (e) {
    console.error('Failed to save team members to localStorage', e);
  }
};
