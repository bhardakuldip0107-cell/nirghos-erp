import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getTeamMembers, saveTeamMembers } from '../../data/teamData';
import { getStoredLeads, saveStoredLeads } from '../../data/leadsData';
import { getStoredTickets, saveStoredTickets, addNewTicket } from '../../data/ticketsData';
import { getStoredTenants, saveStoredTenants, mapIndustryToSlug } from '../../data/tenantsData';
import { getStoredIndustries } from '../../data/industries';
import CategoriesManager from './CategoriesManager';
import SystemSettingsManager from './SystemSettingsManager';
import { superAdminTheme as theme } from '../../superAdminTheme';
import {
  LayoutDashboard,
  Users,
  Building2,
  CreditCard,
  LifeBuoy,
  ShieldCheck,
  Settings,
  Search,
  Bell,
  Plus,
  Download,
  Filter,
  CheckCircle2,
  Clock,
  AlertTriangle,
  ArrowUpRight,
  ChevronRight,
  Phone,
  Mail,
  ExternalLink,
  MoreVertical,
  Check,
  X,
  RefreshCw,
  TrendingUp,
  BarChart3,
  Calendar,
  Sparkles,
  SlidersHorizontal,
  Eye,
  Edit,
  Trash2,
  UserCheck,
  FileText,
  BadgeAlert,
  ArrowLeft,
  MessageSquare,
  Layers,
  Send
} from 'lucide-react';

/* ------------------------------------------------------------------------- */
/* Initial Mock Data for Super Admin                                          */
/* ------------------------------------------------------------------------- */

const initialStats = {
  totalRevenue: '₹38,42,500',
  revenueGrowth: '+24.6%',
  activeTenants: 142,
  activeTenantsGrowth: '+18 this month',
  totalLeads: 86,
  newLeadsToday: 7,
  pendingTickets: 4,
  ticketResolutionRate: '98.2%'
};

const initialLeads = [];

const initialTenants = [
  {
    id: 'TNT-001',
    name: 'Maruti Superstores',
    subdomain: 'maruti.nirghoserp.com',
    owner: 'Ghanshyam Patel',
    phone: '+91 98251 22334',
    email: 'ghanshyam@marutistores.in',
    industry: 'Retail & Supermarket',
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
    industry: 'Textiles & Apparel',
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
    industry: 'Chemicals & Fertilizer',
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
    industry: 'Ceramics & Tiles',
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
    industry: 'Jewellery & Gold',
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
    industry: 'Trading & Distribution',
    plan: 'Starter (₹999/mo)',
    status: 'Suspended',
    branches: 1,
    storage: '0.8 GB / 10 GB',
    users: '2 / 5',
    renewDate: '15 Nov 2026',
    joinedDate: '15 May 2025'
  }
];

const SUBSCRIPTIONS_STORAGE_KEY = 'nirghos_subscriptions_history';

const getStoredSubscriptions = (tenantsList = []) => {
  try {
    const saved = localStorage.getItem(SUBSCRIPTIONS_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (err) {
    console.error('Failed to read subscriptions:', err);
  }
  return tenantsList.map((t, idx) => {
    const planStr = t.plan || 'Growth (₹2,499/mo)';
    let amt = '₹2,499';
    if (planStr.includes('999')) amt = '₹999';
    else if (planStr.includes('5,999')) amt = '₹5,999';
    return {
      id: `INV-2026-${900 - idx}`,
      tenant: t.name,
      plan: planStr,
      amount: amt,
      paymentId: `pay_live_${t.id}`,
      method: 'Razorpay UPI',
      date: t.joinedDate || '01 Dec 2026',
      status: t.status === 'Active' ? 'Successful' : 'Failed'
    };
  });
};

const initialPlans = [
  { id: 'PLN-01', name: 'Starter Plan', price: '₹999 / mo', desc: '1-3 Users, Single Store POS, Barcode Printing', clients: '42 Companies' },
  { id: 'PLN-02', name: 'Growth Plan', price: '₹2,499 / mo', desc: 'Up to 15 Users, Multi-Branch & GST E-Way Bill', clients: '78 Companies' },
  { id: 'PLN-03', name: 'Enterprise Plan', price: '₹5,999 / mo', desc: 'Unlimited Users, Dedicated Cloud Workspace, API & 24/7 SLA', clients: '22 Companies' }
];

const initialTickets = [
  {
    id: 'TCK-401',
    tenant: 'Morbi CeraTech Tiles',
    user: 'Kishorbhai Patel',
    subject: 'E-way bill NIC portal timeout during bulk export sync',
    priority: 'High',
    status: 'Open',
    assignedTo: 'Kuldip (Lead Support)',
    date: '30 Nov 2026, 09:15 AM'
  },
  {
    id: 'TCK-400',
    tenant: 'Maruti Superstores',
    user: 'Ghanshyam Patel',
    subject: 'Need help adding 2 new barcode thermal printer formats',
    priority: 'Medium',
    status: 'In Progress',
    assignedTo: 'Nirav (Support)',
    date: '29 Nov 2026, 04:30 PM'
  },
  {
    id: 'TCK-399',
    tenant: 'Krishna Textiles Pvt Ltd',
    user: 'Ashokbhai Sutariya',
    subject: 'Custom fabric shrinkage calculation report in job work',
    priority: 'Low',
    status: 'Resolved',
    assignedTo: 'Tech Team',
    date: '27 Nov 2026, 11:00 AM'
  }
];

const initialStaff = [
  { id: 'STF-01', name: 'Kuldip Bharda', role: 'Super Admin & Owner', email: 'kuldip@nirghoserp.com', access: 'All Modules', status: 'Active' },
  { id: 'STF-02', name: 'Nirav Dave', role: 'Technical Support Head', email: 'support@nirghoserp.com', access: 'Tickets, Clients, Logs', status: 'Active' },
  { id: 'STF-03', name: 'Pooja Sharma', role: 'Sales & Growth Exec', email: 'sales@nirghoserp.com', access: 'Leads, Inquiries, Demo', status: 'Active' },
  { id: 'STF-04', name: 'Harshil Shah', role: 'Billing & Accounts Desk', email: 'billing@nirghoserp.com', access: 'Subscriptions, Invoices', status: 'Active' }
];

/* ------------------------------------------------------------------------- */
/* Super Admin Main Component                                                 */
/* ------------------------------------------------------------------------- */

export const SuperAdmin = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [searchTerm, setSearchTerm] = useState('');
  const [tenantStatusFilter, setTenantStatusFilter] = useState('All');
  const [tenantIndustryFilter, setTenantIndustryFilter] = useState('All');
  const [tenantPlanFilter, setTenantPlanFilter] = useState('All');
  const [leads, setLeads] = useState(() => getStoredLeads(initialLeads));
  const [tenants, setTenants] = useState(() => getStoredTenants());
  const [categories, setCategories] = useState(() => getStoredIndustries());
  const [subscriptions, setSubscriptions] = useState(() => getStoredSubscriptions(getStoredTenants()));
  const [tickets, setTickets] = useState(() => getStoredTickets());
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [replyText, setReplyText] = useState('');
  const [isNewTicketModalOpen, setIsNewTicketModalOpen] = useState(false);
  const [newTicketForm, setNewTicketForm] = useState({
    tenant: '',
    user: '',
    phone: '',
    subject: '',
    priority: 'High',
    assignedTo: 'Kuldip (Lead Support)',
    description: ''
  });
  const [selectedLead, setSelectedLead] = useState(null);
  const [onboardingLeadId, setOnboardingLeadId] = useState(null);
  const [isAddTenantModalOpen, setIsAddTenantModalOpen] = useState(false);
  const [notification, setNotification] = useState(null);

  // Sync leads, tickets, and tenants live across tabs or events
  useEffect(() => {
    const handleLeadsUpdated = () => {
      setLeads(getStoredLeads(initialLeads));
    };
    const handleTicketsUpdated = () => {
      setTickets(getStoredTickets());
    };
    const handleTenantsUpdated = () => {
      setTenants(getStoredTenants());
    };
    const handleCategoriesUpdated = () => {
      setCategories(getStoredIndustries());
    };
    window.addEventListener('nirghos_leads_updated', handleLeadsUpdated);
    window.addEventListener('nirghos_tickets_updated', handleTicketsUpdated);
    window.addEventListener('nirghos_tenants_updated', handleTenantsUpdated);
    window.addEventListener('nirghos_industries_updated', handleCategoriesUpdated);
    const handleStorageSync = () => {
      handleLeadsUpdated();
      handleTicketsUpdated();
      handleTenantsUpdated();
      handleCategoriesUpdated();
    };
    window.addEventListener('storage', handleStorageSync);
    return () => {
      window.removeEventListener('nirghos_leads_updated', handleLeadsUpdated);
      window.removeEventListener('nirghos_tickets_updated', handleTicketsUpdated);
      window.removeEventListener('nirghos_tenants_updated', handleTenantsUpdated);
      window.removeEventListener('nirghos_industries_updated', handleCategoriesUpdated);
      window.removeEventListener('storage', handleStorageSync);
    };
  }, []);

  // Renewal Modal State
  const [isRenewModalOpen, setIsRenewModalOpen] = useState(false);
  const [renewingTenant, setRenewingTenant] = useState(null);
  const [renewForm, setRenewForm] = useState({
    plan: '',
    duration: '1 Year',
    amount: '₹29,988',
    paymentMethod: 'Bank Transfer (NEFT/RTGS)',
    referenceId: ''
  });

  // New Tenant Form State
  const [newTenant, setNewTenant] = useState(() => ({
    name: '',
    owner: '',
    phone: '',
    email: '',
    loginEmail: '',
    password: '',
    industry: 'Retail & Supermarket',
    plan: 'Growth Plan (₹2,499 / mo)',
    subdomain: ''
  }));
  const [showTenantPassword, setShowTenantPassword] = useState(false);

  // Unified Staff & Team State (All members, synchronized with /team landing page)
  const [teamMembers, setTeamMembers] = useState(() => getTeamMembers());
  const [selectedDept, setSelectedDept] = useState('All');
  const [isMemberModalOpen, setIsMemberModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState(null);
  const [memberForm, setMemberForm] = useState({
    name: '',
    role: '',
    dept: 'Leadership',
    email: '',
    exp: '',
    bio: '',
    access: 'All Modules',
    status: 'Active',
    avatarBg: 'from-blue-600 to-indigo-700',
    initials: ''
  });

  const handleOpenAddMember = () => {
    setEditingMember(null);
    setMemberForm({
      name: '',
      role: '',
      dept: 'Engineering & AI',
      email: '',
      exp: '',
      bio: '',
      access: 'Tickets, Clients',
      status: 'Active',
      avatarBg: 'from-blue-600 to-indigo-700',
      initials: ''
    });
    setIsMemberModalOpen(true);
  };

  const handleOpenEditMember = (member) => {
    setEditingMember(member);
    setMemberForm({
      name: member.name,
      role: member.role,
      dept: member.dept,
      email: member.email || '',
      exp: member.exp || '',
      bio: member.bio || '',
      access: member.access || 'All Modules',
      status: member.status || 'Active',
      avatarBg: member.avatarBg || 'from-blue-600 to-indigo-700',
      initials: member.initials || ''
    });
    setIsMemberModalOpen(true);
  };

  const handleSaveMember = (e) => {
    e.preventDefault();
    if (!memberForm.name.trim() || !memberForm.role.trim()) return;

    const initials = memberForm.initials.trim() || memberForm.name
      .split(' ')
      .filter(Boolean)
      .map(w => w[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();

    let updatedList;
    if (editingMember) {
      updatedList = teamMembers.map(m => (m.id === editingMember.id || m.name === editingMember.name) ? {
        ...m,
        ...memberForm,
        initials
      } : m);
      showNotification(`Staff member "${memberForm.name}" updated successfully!`);
    } else {
      const newMember = {
        id: `TM-${Date.now()}`,
        ...memberForm,
        initials
      };
      updatedList = [newMember, ...teamMembers];
      showNotification(`Staff member "${memberForm.name}" added successfully!`);
    }

    setTeamMembers(updatedList);
    saveTeamMembers(updatedList);
    setIsMemberModalOpen(false);
  };

  const handleDeleteMember = (id, name) => {
    if (name === 'Kuldip Bharda' || id === 'TM-02') {
      showNotification("Cannot delete root Super Admin account!");
      return;
    }
    if (window.confirm(`Are you sure you want to remove staff member ${name}?`)) {
      const updatedList = teamMembers.filter(m => (m.id ? m.id !== id : m.name !== name));
      setTeamMembers(updatedList);
      saveTeamMembers(updatedList);
      showNotification(`Staff member "${name}" removed successfully.`);
    }
  };

  // Plans Management State & Handlers (Stored in localStorage for persistence)
  const [plans, setPlans] = useState(() => {
    try {
      const saved = localStorage.getItem('nirghos_plans_data');
      return saved ? JSON.parse(saved) : initialPlans;
    } catch {
      return initialPlans;
    }
  });
  const [isPlanModalOpen, setIsPlanModalOpen] = useState(false);
  const [editingPlan, setEditingPlan] = useState(null);
  const [planForm, setPlanForm] = useState({
    name: '',
    price: '',
    desc: '',
    clients: '0 Companies'
  });

  const handleOpenAddPlan = () => {
    setEditingPlan(null);
    setPlanForm({
      name: '',
      price: '',
      desc: '',
      clients: '0 Companies'
    });
    setIsPlanModalOpen(true);
  };

  const handleOpenEditPlan = (plan) => {
    setEditingPlan(plan);
    setPlanForm({
      name: plan.name,
      price: plan.price,
      desc: plan.desc,
      clients: plan.clients || '0 Companies'
    });
    setIsPlanModalOpen(true);
  };

  const handleSavePlan = (e) => {
    e.preventDefault();
    if (!planForm.name.trim() || !planForm.price.trim()) return;

    if (editingPlan) {
      const updated = plans.map(p => p.id === editingPlan.id ? { ...p, ...planForm } : p);
      setPlans(updated);
      try { localStorage.setItem('nirghos_plans_data', JSON.stringify(updated)); } catch {}
      showNotification(`Subscription plan "${planForm.name}" updated successfully!`);
    } else {
      const newPlan = {
        id: `PLN-${String(plans.length + 1).padStart(2, '0')}`,
        ...planForm
      };
      const updated = [...plans, newPlan];
      setPlans(updated);
      try { localStorage.setItem('nirghos_plans_data', JSON.stringify(updated)); } catch {}
      showNotification(`Subscription plan "${planForm.name}" created successfully!`);
    }
    setIsPlanModalOpen(false);
  };

  const handleDeletePlan = (id, name) => {
    if (window.confirm(`Are you sure you want to delete ${name}?`)) {
      const updated = plans.filter(p => p.id !== id);
      setPlans(updated);
      try { localStorage.setItem('nirghos_plans_data', JSON.stringify(updated)); } catch {}
      showNotification(`Subscription plan "${name}" deleted.`);
    }
  };

  const showNotification = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3500);
  };

  // Status badge styling helper
  const getStatusBadge = (status) => {
    switch (status) {
      case 'Active':
      case 'Converted':
      case 'Successful':
      case 'Resolved':
        return theme.badges.active;
      case 'New':
        return theme.badges.new;
      case 'High':
      case 'Failed':
      case 'Lost':
        return theme.badges.high;
      case 'Contacted':
      case 'Demo Scheduled':
      case 'In Progress':
      case 'Medium':
        return theme.badges.inProgress;
      case 'Suspended':
      case 'Open':
      case 'Low':
        return theme.badges.suspended;
      default:
        return theme.badges.defaultBadge;
    }
  };

  // Toggle tenant status
  const handleToggleTenant = (id) => {
    const updated = tenants.map(t => {
      if (t.id === id) {
        const nextStatus = t.status === 'Active' ? 'Suspended' : 'Active';
        showNotification(`Company ${t.name} is now ${nextStatus}`);
        return { ...t, status: nextStatus };
      }
      return t;
    });
    setTenants(updated);
    saveStoredTenants(updated);
  };

  // Delete tenant company
  const handleDeleteTenant = (id, name) => {
    if (window.confirm(`Are you sure you want to remove "${name}"?`)) {
      const updated = tenants.filter(t => t.id !== id);
      setTenants(updated);
      saveStoredTenants(updated);
      showNotification(`Company "${name}" removed successfully.`);
    }
  };

  // Open Renew Modal for a company
  const handleOpenRenewModal = (tenant) => {
    setRenewingTenant(tenant);
    setRenewForm({
      plan: tenant.plan,
      duration: '1 Year',
      amount: tenant.plan.includes('999') ? '₹11,988' : tenant.plan.includes('5,999') ? '₹71,988' : '₹29,988',
      paymentMethod: 'Bank Transfer (NEFT/RTGS)',
      referenceId: `REF-${Math.floor(100000 + Math.random() * 900000)}`
    });
    setIsRenewModalOpen(true);
  };

  // Submit Renewal
  const handleConfirmRenewal = (e) => {
    e.preventDefault();
    if (!renewingTenant) return;

    // Calculate new renewal date based on duration
    const today = new Date();
    let newYear = today.getFullYear() + (renewForm.duration === '2 Years' ? 2 : 1);
    if (renewForm.duration === '6 Months') {
      today.setMonth(today.getMonth() + 6);
    }
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const newRenewStr = `${today.getDate()} ${months[today.getMonth()]} ${newYear}`;

    // Update tenant: new renewal date, selected plan, and ensure status is Active
    setTenants(tenants.map(t => {
      if (t.id === renewingTenant.id) {
        return {
          ...t,
          plan: renewForm.plan,
          renewDate: newRenewStr,
          status: 'Active'
        };
      }
      return t;
    }));

    // Add entry to Subscriptions / Billing History
    const newInvoice = {
      id: `INV-2026-${Math.floor(910 + Math.random() * 90)}`,
      tenant: renewingTenant.name,
      plan: `${renewForm.plan} (${renewForm.duration})`,
      amount: renewForm.amount,
      paymentId: renewForm.referenceId || `offline_${Date.now()}`,
      method: renewForm.paymentMethod,
      date: `${today.getDate()} ${months[today.getMonth()]} 2026`,
      status: 'Successful'
    };
    const updatedSubs = [newInvoice, ...subscriptions];
    setSubscriptions(updatedSubs);
    localStorage.setItem(SUBSCRIPTIONS_STORAGE_KEY, JSON.stringify(updatedSubs));

    setIsRenewModalOpen(false);
    showNotification(`Subscription renewed for "${renewingTenant.name}" until ${newRenewStr}!`);
  };

  // Open Onboard/Convert Modal for Lead
  const handleOpenConvertLeadModal = (lead) => {
    // Determine closest matching industry from live categories list
    const indLower = (lead.industry || '').toLowerCase();
    const matchedCat = categories.find(
      (c) =>
        c.name.toLowerCase() === indLower ||
        c.slug.toLowerCase() === indLower ||
        (indLower && c.name.toLowerCase().includes(indLower)) ||
        (indLower && indLower.includes(c.name.split('&')[0].trim().toLowerCase()))
    );
    let matchedIndustry = matchedCat ? matchedCat.name : (categories[0]?.name || 'Retail Shops & Supermarkets');
    if (!matchedCat) {
      if (indLower.includes('textile') || indLower.includes('apparel')) matchedIndustry = categories.find(c => c.slug === 'textile')?.name || 'Textiles & Apparel';
      else if (indLower.includes('ceramic') || indLower.includes('tiles')) matchedIndustry = categories.find(c => c.slug === 'construction')?.name || 'Construction & Real Estate';
      else if (indLower.includes('chemical') || indLower.includes('fertilizer')) matchedIndustry = categories.find(c => c.slug === 'chemical')?.name || 'Chemical Industries';
      else if (indLower.includes('automobile') || indLower.includes('auto')) matchedIndustry = categories.find(c => c.slug === 'automobile')?.name || 'Automobile & Spare Parts';
      else if (indLower.includes('jewel') || indLower.includes('gold')) matchedIndustry = categories.find(c => c.slug === 'jewellery')?.name || 'Jewellery & Luxury Goods';
      else if (indLower.includes('trad') || indLower.includes('distribution')) matchedIndustry = categories.find(c => c.slug === 'trading')?.name || 'Trading & Wholesale';
      else if (indLower.includes('retail') || indLower.includes('supermarket')) matchedIndustry = categories.find(c => c.slug === 'retail')?.name || 'Retail Shops & Supermarkets';
    }

    const defaultLoginEmail = lead.email && !lead.email.includes('business.com') ? lead.email : `admin@${lead.company.toLowerCase().replace(/[^a-z0-9]/g, '') || 'client'}.com`;

    setNewTenant({
      name: lead.company || `${lead.name} Enterprise`,
      owner: lead.name,
      phone: lead.phone,
      email: lead.email,
      loginEmail: defaultLoginEmail,
      password: 'Password@123',
      industry: matchedIndustry,
      plan: plans.length > 0 ? `${plans[0].name} (${plans[0].price})` : 'Growth Plan (₹2,499 / mo)',
      subdomain: (lead.company || lead.name).toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 15)
    });

    // Store lead id being onboarded (status will only change or remove once form is submitted)
    setOnboardingLeadId(lead.id);

    setSelectedLead(null);
    setIsAddTenantModalOpen(true);
    showNotification(`Lead "${lead.name}" selected! Fill credentials to onboard as client company.`);
  };

  // Add new tenant
  const handleCreateTenant = (e) => {
    e.preventDefault();
    if (!newTenant.name || !newTenant.owner) return;
    const sub = newTenant.subdomain || newTenant.name.toLowerCase().replace(/[^a-z0-9]/g, '');
    const indSlug = mapIndustryToSlug(newTenant.industry);
    const created = {
      id: `TNT-${String(tenants.length + 1).padStart(3, '0')}`,
      name: newTenant.name,
      subdomain: `${sub}.nirghoserp.com`,
      owner: newTenant.owner,
      phone: newTenant.phone,
      email: newTenant.email,
      loginEmail: newTenant.loginEmail,
      password: newTenant.password,
      industry: newTenant.industry,
      industrySlug: indSlug,
      plan: newTenant.plan,
      status: 'Active',
      branches: 1,
      storage: '0.1 GB / 25 GB',
      users: '1 / 15',
      renewDate: '30 Dec 2027',
      joinedDate: '30 Nov 2026'
    };
    const updated = [created, ...tenants];
    setTenants(updated);
    saveStoredTenants(updated);

    // Log initial onboarding invoice into Billing & Plans
    const planStr = created.plan || '';
    let amt = '₹2,499';
    if (planStr.includes('999')) amt = '₹999';
    else if (planStr.includes('5,999')) amt = '₹5,999';
    const today = new Date();
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const newInvoice = {
      id: `INV-${today.getFullYear()}-${Math.floor(910 + Math.random() * 90)}`,
      tenant: created.name,
      plan: created.plan,
      amount: amt,
      paymentId: `onboard_${created.id}`,
      method: 'Client Onboarding',
      date: `${today.getDate()} ${months[today.getMonth()]} ${today.getFullYear()}`,
      status: 'Successful'
    };
    const updatedSubs = [newInvoice, ...subscriptions];
    setSubscriptions(updatedSubs);
    localStorage.setItem(SUBSCRIPTIONS_STORAGE_KEY, JSON.stringify(updatedSubs));

    // If this onboarding originated from a lead, remove that lead from Leads list
    if (onboardingLeadId) {
      const remainingLeads = leads.filter(l => l.id !== onboardingLeadId);
      setLeads(remainingLeads);
      saveStoredLeads(remainingLeads);
      setOnboardingLeadId(null);
    }

    setIsAddTenantModalOpen(false);
    setShowTenantPassword(false);
    setNewTenant({
      name: '',
      owner: '',
      phone: '',
      email: '',
      loginEmail: '',
      password: '',
      industry: 'Retail & Supermarket',
      plan: plans.length > 0 ? `${plans[0].name} (${plans[0].price})` : 'Growth Plan (₹2,499 / mo)',
      subdomain: ''
    });
    showNotification(`New client company "${created.name}" registered successfully!`);
  };

  // Update ticket status
  const handleUpdateTicketStatus = (id, newStatus) => {
    const updated = tickets.map(t => t.id === id ? { ...t, status: newStatus } : t);
    setTickets(updated);
    saveStoredTickets(updated);
    if (selectedTicket && selectedTicket.id === id) {
      setSelectedTicket({ ...selectedTicket, status: newStatus });
    }
    showNotification(`Ticket ${id} marked as ${newStatus}`);
  };

  // Assign ticket to engineer
  const handleAssignTicket = (id, engineer) => {
    const updated = tickets.map(t => t.id === id ? { ...t, assignedTo: engineer } : t);
    setTickets(updated);
    saveStoredTickets(updated);
    if (selectedTicket && selectedTicket.id === id) {
      setSelectedTicket({ ...selectedTicket, assignedTo: engineer });
    }
    showNotification(`Ticket assigned to ${engineer}`);
  };

  // Send reply in ticket modal
  const handleSendTicketReply = (e) => {
    e.preventDefault();
    if (!replyText.trim() || !selectedTicket) return;

    const today = new Date();
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const timeStr = today.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const dateStr = `${today.getDate()} ${months[today.getMonth()]} ${today.getFullYear()}, ${timeStr}`;

    const newReply = {
      sender: 'Kuldip Bharda (Super Admin)',
      text: replyText.trim(),
      time: dateStr
    };

    const updated = tickets.map(t => {
      if (t.id === selectedTicket.id) {
        return {
          ...t,
          status: t.status === 'Open' ? 'In Progress' : t.status,
          replies: [...(t.replies || []), newReply]
        };
      }
      return t;
    });

    setTickets(updated);
    saveStoredTickets(updated);
    setSelectedTicket({
      ...selectedTicket,
      status: selectedTicket.status === 'Open' ? 'In Progress' : selectedTicket.status,
      replies: [...(selectedTicket.replies || []), newReply]
    });
    setReplyText('');
    showNotification('Reply sent to client successfully!');
  };

  // Create new ticket manual
  const handleCreateNewTicket = (e) => {
    e.preventDefault();
    if (!newTicketForm.tenant || !newTicketForm.subject) return;

    const created = addNewTicket(newTicketForm);
    if (created) {
      setTickets(getStoredTickets());
      setIsNewTicketModalOpen(false);
      setNewTicketForm({
        tenant: '',
        user: '',
        phone: '',
        subject: '',
        priority: 'High',
        assignedTo: 'Kuldip (Lead Support)',
        description: ''
      });
      showNotification(`Support ticket #${created.id} created successfully!`);
    }
  };

  // Filtered tickets
  const filteredTickets = useMemo(() => {
    if (!searchTerm) return tickets;
    const q = searchTerm.toLowerCase();
    return tickets.filter(t =>
      t.id.toLowerCase().includes(q) ||
      t.tenant.toLowerCase().includes(q) ||
      t.user.toLowerCase().includes(q) ||
      t.subject.toLowerCase().includes(q) ||
      t.status.toLowerCase().includes(q) ||
      t.priority.toLowerCase().includes(q)
    );
  }, [tickets, searchTerm]);

  // Dynamic SaaS Overview Stats computed from live tenants, subscriptions, leads, and tickets
  const dynamicStats = useMemo(() => {
    // 1. Calculate Active Tenants
    const activeTenantsCount = tenants.filter(t => t.status === 'Active').length;

    // 2. Base baseline revenue + sum of current active tenants plans
    // Calculate monthly contribution from active tenants
    const tenantRevenueMonthly = tenants
      .filter(t => t.status === 'Active')
      .reduce((acc, t) => {
        const planStr = t.plan || '';
        let val = 2499; // default Growth
        if (planStr.includes('999')) val = 999;
        else if (planStr.includes('5,999')) val = 5999;
        else if (planStr.includes('2,499')) val = 2499;
        return acc + val;
      }, 0);

    // Real MRR calculated directly from active tenants
    const totalMRRNumber = tenantRevenueMonthly;
    const formattedMRR = '₹' + totalMRRNumber.toLocaleString('en-IN');

    // 3. Leads & Ticket Resolution Rate (100% dynamic)
    const totalLeadsCount = leads.length;
    const newLeadsCount = leads.filter(l => l.status === 'New').length;
    const resolvedTicketsCount = tickets.filter(t => t.status === 'Resolved').length;
    const resolutionRate = tickets.length > 0
      ? `${Math.round((resolvedTicketsCount / tickets.length) * 100)}%`
      : '100%';
    const activeRatio = tenants.length > 0
      ? `+${Math.round((activeTenantsCount / tenants.length) * 100)}% active`
      : '0%';

    return {
      totalRevenue: formattedMRR,
      revenueGrowth: activeRatio,
      activeTenants: activeTenantsCount,
      activeTenantsGrowth: `+${activeTenantsCount} active now`,
      totalLeads: totalLeadsCount,
      newLeadsToday: newLeadsCount,
      pendingTickets: tickets.filter(t => t.status !== 'Resolved').length,
      ticketResolutionRate: resolutionRate
    };
  }, [tenants, leads, tickets]);

  const filteredLeads = useMemo(() => {
    if (!searchTerm) return leads;
    const q = searchTerm.toLowerCase();
    return leads.filter(l => 
      l.name.toLowerCase().includes(q) ||
      l.company.toLowerCase().includes(q) ||
      l.city.toLowerCase().includes(q) ||
      l.phone.includes(q)
    );
  }, [leads, searchTerm]);

  const filteredTenants = useMemo(() => {
    return tenants.filter(t => {
      const matchStatus = tenantStatusFilter === 'All' || t.status === tenantStatusFilter;
      const matchIndustry = tenantIndustryFilter === 'All' || t.industry === tenantIndustryFilter;
      const matchPlan = tenantPlanFilter === 'All' || (t.plan || '').toLowerCase().includes(tenantPlanFilter.toLowerCase());
      if (!searchTerm) return matchStatus && matchIndustry && matchPlan;
      const q = searchTerm.toLowerCase();
      const matchSearch =
        t.name.toLowerCase().includes(q) ||
        t.owner.toLowerCase().includes(q) ||
        t.subdomain.toLowerCase().includes(q) ||
        t.industry.toLowerCase().includes(q);
      return matchStatus && matchIndustry && matchPlan && matchSearch;
    });
  }, [tenants, tenantStatusFilter, tenantIndustryFilter, tenantPlanFilter, searchTerm]);

  const filteredTeamMembers = useMemo(() => {
    return teamMembers.filter(m => {
      const matchDept = selectedDept === 'All' || m.dept === selectedDept;
      if (!searchTerm) return matchDept;
      const q = searchTerm.toLowerCase();
      const matchSearch = m.name.toLowerCase().includes(q) ||
        m.role.toLowerCase().includes(q) ||
        m.dept.toLowerCase().includes(q) ||
        (m.email && m.email.toLowerCase().includes(q)) ||
        (m.bio && m.bio.toLowerCase().includes(q));
      return matchDept && matchSearch;
    });
  }, [teamMembers, selectedDept, searchTerm]);

  return (
    <div className={`min-h-screen ${theme.layout.bg} ${theme.layout.text} flex flex-col md:flex-row ${theme.layout.font}`}>
      
      {/* Toast Notification Alert */}
      {notification && (
        <div className="fixed top-5 right-5 z-50 flex items-center gap-3 bg-emerald-600 text-white px-4 py-3 rounded-xl shadow-2xl animate-bounce text-sm font-medium">
          <CheckCircle2 className="w-5 h-5 shrink-0" />
          <span>{notification}</span>
        </div>
      )}

      {/* ------------------------------------------------------------------ */}
      {/* 1. Left Sidebar Navigation                                         */}
      {/* ------------------------------------------------------------------ */}
      <aside className={`w-full md:w-64 ${theme.sidebar.bg} border-r ${theme.sidebar.border} flex flex-col shrink-0`}>
        
        {/* Brand & Badge */}
        <div className={`p-4 border-b ${theme.sidebar.border} flex flex-col gap-2.5`}>
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center group" title="Nirghos ERP Homepage">
              <img 
                src="/nirghos-logo-nav.png?v=2" 
                alt="NIRGHOS ERP Official Logo" 
                className="h-9 w-auto object-contain group-hover:scale-105 transition-transform" 
              />
            </Link>
            <Link 
              to="/" 
              className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white transition text-xs flex items-center gap-1 shrink-0"
              title="Go to Website"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>
          <div className="flex items-center">
            <span className={`text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-full ${theme.sidebar.badge}`}>
              Super Admin Console
            </span>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="p-3 space-y-1 flex-1 overflow-y-auto">
          {[
            { id: 'overview', label: 'Dashboard Overview', icon: LayoutDashboard, badge: null },
            { id: 'leads', label: 'Inquiry', icon: Users, badge: leads.filter(l => l.status === 'New').length },
            { id: 'tenants', label: 'Client Companies', icon: Building2, badge: tenants.length },
            { id: 'categories', label: 'Business Categories', icon: Layers, badge: categories.length },
            { id: 'subscriptions', label: 'Billing & Plans', icon: CreditCard, badge: null },
            { id: 'tickets', label: 'Support Tickets', icon: LifeBuoy, badge: tickets.filter(t => t.status === 'Open').length },
            { id: 'staff', label: 'Staff & Team', icon: Users, badge: teamMembers.length },
            { id: 'settings', label: 'System Settings', icon: Settings, badge: null }
          ].map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => { setActiveTab(item.id); setSearchTerm(''); }}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                  isActive
                    ? theme.sidebar.navItemActive
                    : theme.sidebar.navItemDefault
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge !== null && item.badge > 0 && (
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    isActive ? 'bg-white/20 text-white' : 'bg-sky-500/20 text-sky-400 border border-sky-400/30'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Current Super Admin User Pill */}
        <div className={`p-4 border-t ${theme.sidebar.border} bg-slate-950/60`}>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-nirghos-gradient flex items-center justify-center font-bold text-white text-xs shadow-md">
              KB
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-white truncate">Kuldip Bharda</p>
              <p className="text-[10px] text-sky-400 truncate">Super Admin Owner</p>
            </div>
            <Link
              to="/login"
              className="p-1.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-slate-900 transition"
              title="Logout"
            >
              <X className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </aside>

      {/* ------------------------------------------------------------------ */}
      {/* 2. Main Content Area                                               */}
      {/* ------------------------------------------------------------------ */}
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        
        {/* Top Header Bar */}
        <header className={`h-16 ${theme.header.bg} backdrop-blur-md border-b ${theme.header.border} px-6 flex items-center justify-between sticky top-0 z-20`}>
          <div className="flex items-center gap-4">
            <h1 className="text-base font-bold text-white capitalize flex items-center gap-2">
              <span>{activeTab.replace('-', ' ')}</span>
              <span className="text-slate-600">/</span>
              <span className="text-xs font-normal text-slate-400">Nirghos ERP Platform Central</span>
            </h1>
          </div>

          <div className="flex items-center gap-3">
            {/* Search Input */}
            <div className="relative hidden sm:block w-64">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search leads, companies..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 transition"
              />
            </div>

            {/* Quick Add Company Button */}
            <button
              type="button"
              onClick={() => setIsAddTenantModalOpen(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-nirghos-gradient text-white text-xs font-semibold hover:opacity-95 shadow-md shadow-sky-600/20 transition cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Add Client</span>
            </button>

            {/* Notification Bell */}
            <div className="relative">
              <button 
                type="button"
                className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition relative cursor-pointer"
                onClick={() => showNotification("7 new leads received today via website")}
              >
                <Bell className="w-4 h-4" />
                <span className="w-2 h-2 rounded-full bg-sky-500 absolute top-1.5 right-1.5 ring-2 ring-slate-950 animate-pulse"></span>
              </button>
            </div>
          </div>
        </header>

        {/* Content Body Based on Tab */}
        <div className="p-5 sm:p-8 space-y-6 flex-1">
          
          {/* =============================================================== */}
          {/* TAB 1: OVERVIEW & ANALYTICS                                     */}
          {/* =============================================================== */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              
              {/* Top Stats 4 Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                
                <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800/80 shadow-md">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-400">Monthly Revenue (MRR)</span>
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                      <TrendingUp className="w-4 h-4" />
                    </div>
                  </div>
                  <p className="text-2xl font-black text-white mt-3 tracking-tight">{dynamicStats.totalRevenue}</p>
                  <p className="text-[11px] font-semibold text-emerald-400 mt-1 flex items-center gap-1">
                    <ArrowUpRight className="w-3.5 h-3.5" /> {dynamicStats.revenueGrowth} from active clients
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800/80 shadow-md">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-400">Total Active Clients</span>
                    <div className="w-8 h-8 rounded-lg bg-sky-500/10 text-sky-400 flex items-center justify-center">
                      <Building2 className="w-4 h-4" />
                    </div>
                  </div>
                  <p className="text-2xl font-black text-white mt-3 tracking-tight">{dynamicStats.activeTenants} Active</p>
                  <p className="text-[11px] font-semibold text-sky-400 mt-1 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" /> {dynamicStats.activeTenantsGrowth}
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800/80 shadow-md">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-400">Pending Leads & Demos</span>
                    <div className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center">
                      <Users className="w-4 h-4" />
                    </div>
                  </div>
                  <p className="text-2xl font-black text-white mt-3 tracking-tight">{dynamicStats.totalLeads} Inquiries</p>
                  <p className="text-[11px] font-semibold text-blue-400 mt-1 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {dynamicStats.newLeadsToday} new leads
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800/80 shadow-md">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-400">Support Tickets</span>
                    <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center">
                      <LifeBuoy className="w-4 h-4" />
                    </div>
                  </div>
                  <p className="text-2xl font-black text-white mt-3 tracking-tight">{dynamicStats.pendingTickets} Open</p>
                  <p className="text-[11px] font-semibold text-slate-400 mt-1 flex items-center gap-1">
                    Resolution SLA: <span className="text-emerald-400 font-bold">{dynamicStats.ticketResolutionRate}</span>
                  </p>
                </div>

              </div>

              {/* Middle Section: Revenue Chart & Quick Action Alerts */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Visual Revenue Bar Chart */}
                <div className="lg:col-span-2 p-6 rounded-2xl bg-slate-950 border border-slate-800/80 shadow-md space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-bold text-sm text-white">SaaS Revenue Trajectory (2026)</h3>
                      <p className="text-xs text-slate-400">Platform subscription renewals and new tenant onboardings</p>
                    </div>
                    <span className="text-xs font-mono px-2.5 py-1 rounded-lg bg-slate-900 text-sky-400 border border-slate-800">
                      Target: ₹50L/mo
                    </span>
                  </div>

                  {/* SVG Bar Visualization */}
                  <div className="pt-4 grid grid-cols-6 gap-3 items-end h-44 border-b border-slate-800/80 pb-2">
                    {[
                      { month: 'Jul', val: 55, rev: '₹21.4L' },
                      { month: 'Aug', val: 68, rev: '₹26.2L' },
                      { month: 'Sep', val: 74, rev: '₹28.9L' },
                      { month: 'Oct', val: 82, rev: '₹32.1L' },
                      { month: 'Nov', val: 96, rev: '₹38.4L' },
                      { month: 'Dec (Est)', val: 100, rev: '₹42.0L' }
                    ].map(b => (
                      <div key={b.month} className="flex flex-col items-center gap-2 group">
                        <span className="text-[10px] font-mono text-slate-400 opacity-0 group-hover:opacity-100 transition">
                          {b.rev}
                        </span>
                        <div 
                          className="w-full rounded-t-lg bg-gradient-to-t from-nirghos-primary to-sky-400 group-hover:brightness-125 transition"
                          style={{ height: `${b.val}%` }}
                        />
                        <span className="text-[11px] font-medium text-slate-400">{b.month}</span>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-xs text-slate-400 pt-2">
                    <span className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-sky-400"></span> Active Cloud Subscriptions
                    </span>
                    <span>Average Client Retain Rate: <strong className="text-white">99.1%</strong></span>
                  </div>
                </div>

                {/* Subscriptions Expiring Alert Card */}
                <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800/80 shadow-md flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-wider">
                      <BadgeAlert className="w-4 h-4" />
                      <span>Expiring Subscriptions</span>
                    </div>
                    <h3 className="text-base font-bold text-white mt-2">3 Clients Expiring in 15 Days</h3>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                      Send automated WhatsApp payment link or call clients for annual plan renewal discount.
                    </p>

                    <div className="mt-4 space-y-2.5">
                      {[
                        { name: 'Morbi CeraTech Tiles', date: '20 Dec 2026', plan: '₹5,999 Enterprise' },
                        { name: 'Riddhi Siddhi Jewellers', date: '05 Jan 2027', plan: '₹999 Starter' },
                        { name: 'Maruti Superstores', date: '15 Jan 2027', plan: '₹2,499 Growth' }
                      ].map(item => (
                        <div key={item.name} className="p-2.5 rounded-xl bg-slate-900 border border-slate-800/80 flex items-center justify-between text-xs">
                          <div>
                            <p className="font-semibold text-white">{item.name}</p>
                            <p className="text-[10px] text-slate-400">{item.plan}</p>
                          </div>
                          <span className="text-[11px] font-mono text-amber-400">{item.date}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveTab('subscriptions')}
                    className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-850 text-sky-400 border border-sky-400/30 text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Manage Renewals</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>

              </div>

              {/* Bottom Section: Recent Leads Table Preview */}
              <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800/80 shadow-md space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-sm text-white">Recent Website Inquiries & Demo Requests</h3>
                    <p className="text-xs text-slate-400">Incoming inquiries from Nirghos ERP landing pages</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('leads')}
                    className="text-xs font-bold text-sky-400 hover:underline flex items-center gap-1"
                  >
                    <span>View All Leads</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-800 text-slate-400 font-semibold uppercase text-[10px] tracking-wider">
                        <th className="pb-3">Lead ID & Name</th>
                        <th className="pb-3">Company</th>
                        <th className="pb-3">Phone & City</th>
                        <th className="pb-3">Industry</th>
                        <th className="pb-3">Status</th>
                        <th className="pb-3 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60">
                      {leads.slice(0, 4).map(l => (
                        <tr key={l.id} className="hover:bg-slate-900/50 transition">
                          <td className="py-3">
                            <span className="font-mono text-slate-500 text-[10px] block">{l.id}</span>
                            <span className="font-semibold text-white">{l.name}</span>
                          </td>
                          <td className="py-3 text-slate-300 font-medium">{l.company}</td>
                          <td className="py-3">
                            <span className="text-slate-300">{l.phone}</span>
                            <span className="text-slate-500 block text-[10px]">{l.city}</span>
                          </td>
                          <td className="py-3 text-slate-300">{l.industry}</td>
                          <td className="py-3">
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${getStatusBadge(l.status)}`}>
                              {l.status}
                            </span>
                          </td>
                          <td className="py-3 text-right">
                            <button
                              type="button"
                              onClick={() => setSelectedLead(l)}
                              className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] font-medium transition cursor-pointer"
                            >
                              Details
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}

          {/* =============================================================== */}
          {/* TAB 2: LEADS & INQUIRIES                                        */}
          {/* =============================================================== */}
          {activeTab === 'leads' && (
            <div className="space-y-6">
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-bold text-white">Leads & Demo Requests</h2>
                  <p className="text-xs text-slate-400">Manage all incoming prospects from contact and booking forms</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => showNotification("Leads exported to CSV successfully!")}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-850 border border-slate-800 text-xs font-semibold text-slate-300 transition cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Export CSV</span>
                  </button>
                </div>
              </div>

              {/* Filter Tabs */}
              <div className="flex gap-2 overflow-x-auto pb-2 border-b border-slate-800">
                {['All', 'New', 'Contacted', 'Demo Scheduled', 'Converted'].map(st => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setSearchTerm(st === 'All' ? '' : st)}
                    className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800 transition whitespace-nowrap cursor-pointer"
                  >
                    {st}
                  </button>
                ))}
              </div>

              {/* Leads Table */}
              <div className="rounded-2xl bg-slate-950 border border-slate-800/80 shadow-md overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="bg-slate-900/70 border-b border-slate-800 text-slate-400 font-semibold uppercase text-[10px] tracking-wider">
                        <th className="p-4">Lead</th>
                        <th className="p-4">Company & City</th>
                        <th className="p-4">Contact Info</th>
                        <th className="p-4">Industry & Requirement</th>
                        <th className="p-4">Status</th>
                        <th className="p-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60">
                      {filteredLeads.map(l => (
                        <tr key={l.id} className="hover:bg-slate-900/40 transition">
                          <td className="p-4">
                            <span className="font-mono text-slate-500 text-[10px] block">{l.id} · {l.date}</span>
                            <span className="font-bold text-white text-sm">{l.name}</span>
                            <span className="text-[10px] text-sky-400 block">{l.source}</span>
                          </td>
                          <td className="p-4">
                            <span className="font-semibold text-slate-200 block">{l.company}</span>
                            <span className="text-slate-400 text-[11px]">{l.city}</span>
                          </td>
                          <td className="p-4 space-y-0.5">
                            <p className="text-slate-300 font-mono text-[11px] flex items-center gap-1">
                              <Phone className="w-3 h-3 text-slate-500" /> {l.phone}
                            </p>
                            <p className="text-slate-400 text-[10px] flex items-center gap-1">
                              <Mail className="w-3 h-3 text-slate-500" /> {l.email}
                            </p>
                          </td>
                          <td className="p-4 max-w-xs">
                            <span className="font-semibold text-slate-300 block">{l.industry}</span>
                            <p className="text-[11px] text-slate-400 line-clamp-1">{l.notes}</p>
                          </td>
                          <td className="p-4">
                            <select
                              value={l.status}
                              onChange={(e) => {
                                const newSt = e.target.value;
                                if (newSt === 'Converted') {
                                  handleOpenConvertLeadModal(l);
                                } else {
                                  handleUpdateLeadStatus(l.id, newSt);
                                }
                              }}
                              className={`text-[10px] font-bold border rounded-lg px-2 py-1 bg-slate-900 focus:outline-none cursor-pointer ${getStatusBadge(l.status)}`}
                            >
                              <option value="New">New</option>
                              <option value="Contacted">Contacted</option>
                              <option value="Demo Scheduled">Demo Scheduled</option>
                              <option value="Converted">Converted (Onboard)</option>
                              <option value="Lost">Lost</option>
                            </select>
                          </td>
                          <td className="p-4 text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              {l.status !== 'Converted' ? (
                                <button
                                  type="button"
                                  onClick={() => handleOpenConvertLeadModal(l)}
                                  className="px-2.5 py-1 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/30 text-emerald-400 hover:text-white text-[11px] font-bold transition flex items-center gap-1 cursor-pointer"
                                  title="Convert Lead into Client Company"
                                >
                                  <UserCheck className="w-3.5 h-3.5" />
                                  <span>Onboard</span>
                                </button>
                              ) : (
                                <span className="text-[10px] font-semibold text-emerald-400 px-2 py-0.5 rounded-full bg-emerald-950/40 border border-emerald-800/50">
                                  Client Active
                                </span>
                              )}
                              <button
                                type="button"
                                onClick={() => setSelectedLead(l)}
                                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
                                title="View Complete Lead Details"
                              >
                                <Eye className="w-3.5 h-3.5" />
                              </button>
                              <a
                                href={`https://wa.me/${l.phone.replace(/[^0-9]/g, '')}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-1.5 rounded-lg bg-emerald-600/20 text-emerald-400 hover:bg-emerald-600/30 transition"
                                title="Chat on WhatsApp"
                              >
                                <MessageSquare className="w-3.5 h-3.5" />
                              </a>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}

          {/* =============================================================== */}
          {/* TAB 3: CLIENT / TENANT COMPANIES                                */}
          {/* =============================================================== */}
          {activeTab === 'tenants' && (
            <div className="space-y-6">
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-bold text-white">Registered Client Companies</h2>
                  <p className="text-xs text-slate-400">All tenant businesses operating on Nirghos ERP dedicated cloud workspaces</p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsAddTenantModalOpen(true)}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-nirghos-gradient text-white text-xs font-bold shadow-lg shadow-sky-600/20 hover:opacity-95 transition cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Register New Company</span>
                </button>
              </div>

              {/* Tenants Filter Bar */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-2 border-b border-slate-800">
                <div className="flex gap-2 overflow-x-auto pb-1 lg:pb-0">
                  {['All', 'Active', 'Suspended'].map(st => {
                    const count = st === 'All' ? tenants.length : tenants.filter(t => t.status === st).length;
                    return (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setTenantStatusFilter(st)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition whitespace-nowrap cursor-pointer ${
                          tenantStatusFilter === st
                            ? 'bg-sky-500/20 text-sky-400 border border-sky-400/30'
                            : 'text-slate-400 hover:text-white hover:bg-slate-900'
                        }`}
                      >
                        {st} ({count})
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <select
                    value={tenantIndustryFilter}
                    onChange={(e) => setTenantIndustryFilter(e.target.value)}
                    className="bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5 text-slate-200 focus:outline-none focus:border-sky-500 cursor-pointer"
                  >
                    <option value="All">All Industries</option>
                    {Array.from(new Set(tenants.map(t => t.industry).filter(Boolean))).map(ind => (
                      <option key={ind} value={ind}>{ind}</option>
                    ))}
                  </select>

                  <select
                    value={tenantPlanFilter}
                    onChange={(e) => setTenantPlanFilter(e.target.value)}
                    className="bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5 text-slate-200 focus:outline-none focus:border-sky-500 cursor-pointer"
                  >
                    <option value="All">All Plans</option>
                    <option value="Starter">Starter Plan</option>
                    <option value="Growth">Growth Plan</option>
                    <option value="Enterprise">Enterprise Plan</option>
                  </select>
                </div>
              </div>

              {/* Tenants Grid / Table */}
              <div className="max-h-[calc(100vh-270px)] overflow-y-auto pr-1.5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredTenants.map(t => (
                  <div key={t.id} className="p-5 rounded-2xl bg-gradient-to-b from-slate-900/90 to-slate-950 border border-slate-800/90 hover:border-sky-500/40 shadow-lg hover:shadow-sky-500/5 transition-all duration-200 flex flex-col justify-between space-y-4">
                    <div className="space-y-4">
                      {/* Top Header: ID & Company Name + Status */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500/20 to-indigo-500/20 border border-sky-400/20 flex items-center justify-center shrink-0">
                            <Building2 className="w-5 h-5 text-sky-400" />
                          </div>
                          <div>
                            <span className="font-mono text-slate-500 text-[10px] tracking-wider uppercase font-semibold block">{t.id}</span>
                            <h3 className="font-bold text-sm text-white leading-snug">{t.name}</h3>
                          </div>
                        </div>
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border shrink-0 ${getStatusBadge(t.status)}`}>
                          {t.status}
                        </span>
                      </div>

                      {/* Info Grid: Owner, Industry, Phone, Email */}
                      <div className="pt-3 border-t border-slate-800/80 grid grid-cols-2 gap-3 text-xs">
                        <div>
                          <span className="text-[10px] uppercase font-semibold tracking-wider text-slate-500 block mb-0.5">Owner / Admin</span>
                          <span className="font-medium text-slate-200 block truncate">{t.owner}</span>
                        </div>
                        <div>
                          <span className="text-[10px] uppercase font-semibold tracking-wider text-slate-500 block mb-0.5">Industry</span>
                          <span className="font-medium text-sky-400 block truncate">{t.industry}</span>
                        </div>
                        {t.phone && (
                          <div>
                            <span className="text-[10px] uppercase font-semibold tracking-wider text-slate-500 block mb-0.5">Phone</span>
                            <span className="font-medium text-slate-300 block truncate font-mono text-[11px]">{t.phone}</span>
                          </div>
                        )}
                        {(t.loginEmail || t.email) && (
                          <div>
                            <span className="text-[10px] uppercase font-semibold tracking-wider text-slate-500 block mb-0.5">Login Email</span>
                            <span className="font-medium text-slate-300 block truncate text-[11px]">{t.loginEmail || t.email}</span>
                          </div>
                        )}
                      </div>

                      {/* Plan & Renewal Pill */}
                      <div className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800/80 flex items-center justify-between text-xs">
                        <span className="text-slate-300 font-semibold flex items-center gap-1.5">
                          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                          {t.plan}
                        </span>
                        <span className="text-[10px] font-mono text-amber-400">Renews: {t.renewDate}</span>
                      </div>
                    </div>

                    {/* Actions: Suspend/Reactivate, Renew Plan & Remove */}
                    <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleToggleTenant(t.id)}
                          className={`text-xs font-semibold px-2.5 py-1.5 rounded-xl border transition cursor-pointer ${
                            t.status === 'Active'
                              ? 'border-amber-900/60 text-amber-400 hover:bg-amber-950/30'
                              : 'border-emerald-900/60 text-emerald-400 hover:bg-emerald-950/30'
                          }`}
                        >
                          {t.status === 'Active' ? 'Suspend' : 'Reactivate'}
                        </button>

                        <button
                          type="button"
                          onClick={() => handleOpenRenewModal(t)}
                          className="flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 border border-sky-400/30 text-sky-400 hover:text-white transition shadow-sm cursor-pointer"
                          title="Renew or extend plan"
                        >
                          <RefreshCw className="w-3.5 h-3.5" />
                          <span>Renew Plan</span>
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleDeleteTenant(t.id, t.name)}
                        className="p-2 rounded-xl text-slate-500 hover:text-red-400 hover:bg-red-950/30 transition cursor-pointer"
                        title="Remove Company"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          )}

          {/* =============================================================== */}
          {/* TAB 3B: BUSINESS CATEGORIES & INDUSTRIES CRUD                   */}
          {/* =============================================================== */}
          {activeTab === 'categories' && (
            <CategoriesManager
              categories={categories}
              setCategories={setCategories}
              searchTerm={searchTerm}
              showNotification={showNotification}
            />
          )}

          {/* =============================================================== */}
          {/* TAB 4: SUBSCRIPTIONS & BILLING                                  */}
          {/* =============================================================== */}
          {activeTab === 'subscriptions' && (
            <div className="space-y-6">
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-bold text-white">Subscriptions & Plans Management</h2>
                  <p className="text-xs text-slate-400">Configure pricing tiers, active subscribers, and Razorpay gateway transactions</p>
                </div>
                <button
                  type="button"
                  onClick={handleOpenAddPlan}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-nirghos-gradient text-white text-xs font-bold shadow-lg shadow-sky-600/20 hover:opacity-95 transition cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Add New Plan
                </button>
              </div>

              {/* Active Plan Cards with Edit & Delete */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {plans.map(p => (
                  <div key={p.id || p.name} className="p-5 rounded-2xl bg-slate-950 border border-slate-800/80 shadow-md flex flex-col justify-between space-y-4 hover:border-slate-700 transition">
                    <div>
                      <div className="flex items-start justify-between">
                        <span className="text-xs font-bold text-sky-400 uppercase tracking-wider">{p.name}</span>
                        <span className="text-[10px] font-mono text-slate-500">{p.id}</span>
                      </div>
                      <p className="text-2xl font-black text-white mt-1.5 tracking-tight">{p.price}</p>
                      <p className="text-xs text-slate-400 mt-2 leading-relaxed">{p.desc}</p>
                      
                      <div className="mt-4 pt-3 border-t border-slate-900 flex justify-between text-xs">
                        <span className="text-slate-500">Active Tenants:</span>
                        <strong className="text-emerald-400 font-bold">
                          {(() => {
                            const planKey = (p.name || '').replace(/\s*plan\s*/i, '').trim().toLowerCase();
                            const count = tenants.filter(
                              (t) => t.status === 'Active' && (t.plan || '').toLowerCase().includes(planKey)
                            ).length;
                            return `${count} ${count === 1 ? 'Company' : 'Companies'}`;
                          })()}
                        </strong>
                      </div>
                    </div>

                    {/* Actions: Edit & Delete */}
                    <div className="pt-3 border-t border-slate-900 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => handleOpenEditPlan(p)}
                        className="text-xs font-semibold px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-850 text-slate-300 hover:text-white border border-slate-800 transition flex items-center gap-1 cursor-pointer"
                      >
                        <Edit className="w-3 h-3 text-sky-400" />
                        <span>Edit Plan</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDeletePlan(p.id, p.name)}
                        className="text-xs font-semibold px-2.5 py-1.5 rounded-lg text-red-400 hover:bg-red-950/40 hover:text-red-300 transition flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Transactions Table */}
              <div className="rounded-2xl bg-slate-950 border border-slate-800/80 shadow-md overflow-hidden space-y-4 p-5">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-sm text-white">Recent Subscription Transactions</h3>
                  <button
                    type="button"
                    onClick={() => showNotification("GST Tax Report downloaded")}
                    className="text-xs font-bold text-sky-400 hover:underline flex items-center gap-1"
                  >
                    <Download className="w-3.5 h-3.5" /> Download Tax Report
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-800 text-slate-400 uppercase text-[10px] tracking-wider">
                        <th className="pb-3">Invoice & Date</th>
                        <th className="pb-3">Client Company</th>
                        <th className="pb-3">Plan</th>
                        <th className="pb-3">Amount</th>
                        <th className="pb-3">Payment ID / Mode</th>
                        <th className="pb-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60">
                      {subscriptions.map(s => (
                        <tr key={s.id} className="hover:bg-slate-900/40 transition">
                          <td className="py-3">
                            <span className="font-mono font-bold text-white block">{s.id}</span>
                            <span className="text-[10px] text-slate-500">{s.date}</span>
                          </td>
                          <td className="py-3 font-semibold text-slate-200">{s.tenant}</td>
                          <td className="py-3 text-slate-400">{s.plan}</td>
                          <td className="py-3 font-mono font-bold text-white">{s.amount}</td>
                          <td className="py-3">
                            <span className="font-mono text-[11px] text-slate-400 block">{s.paymentId}</span>
                            <span className="text-[10px] text-slate-500">{s.method}</span>
                          </td>
                          <td className="py-3">
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${getStatusBadge(s.status)}`}>
                              {s.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}

          {/* =============================================================== */}
          {/* TAB 5: SUPPORT TICKETS                                          */}
          {/* =============================================================== */}
          {activeTab === 'tickets' && (
            <div className="space-y-6">
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-lg font-bold text-white">Client Support Tickets Desk</h2>
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-400/20">
                      {tickets.filter(t => t.status === 'Open').length} Open Tickets
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">Technical help desk, client bug reports, and query resolution SLA monitor</p>
                </div>

                <button
                  type="button"
                  onClick={() => setIsNewTicketModalOpen(true)}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-nirghos-gradient text-white text-xs font-bold shadow-lg shadow-sky-600/20 hover:opacity-95 transition cursor-pointer self-start sm:self-auto"
                >
                  <Plus className="w-4 h-4" />
                  <span>Create Manual Ticket</span>
                </button>
              </div>

              {/* Tickets List */}
              <div className="rounded-2xl bg-slate-950 border border-slate-800/80 shadow-md divide-y divide-slate-800/80">
                {filteredTickets.length === 0 ? (
                  <div className="p-12 text-center text-slate-500 text-xs">
                    No support tickets found matching your search.
                  </div>
                ) : (
                  filteredTickets.map(t => (
                    <div key={t.id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-900/30 transition">
                      <div className="space-y-2 flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-mono text-xs font-bold text-sky-400">{t.id}</span>
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${getStatusBadge(t.priority)}`}>
                            {t.priority} Priority
                          </span>
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${getStatusBadge(t.status)}`}>
                            {t.status}
                          </span>
                          <span className="text-[11px] text-slate-500 font-mono">Logged: {t.date}</span>
                        </div>

                        <h4 className="font-bold text-sm text-white hover:text-sky-300 transition cursor-pointer" onClick={() => setSelectedTicket(t)}>
                          {t.subject}
                        </h4>

                        <p className="text-xs text-slate-400">
                          Company: <strong className="text-slate-200">{t.tenant}</strong> · Contact: <span className="text-slate-300">{t.user}</span> ({t.phone})
                        </p>

                        {t.description && (
                          <p className="text-xs text-slate-400 line-clamp-1 bg-slate-900/40 p-1.5 rounded-lg border border-slate-800/50">
                            {t.description}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <div className="text-right hidden md:block">
                          <span className="text-[10px] text-slate-500 block">Assigned Engineer</span>
                          <span className="text-xs font-semibold text-slate-300">{t.assignedTo}</span>
                        </div>

                        {/* Quick Status Toggle */}
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setSelectedTicket(t)}
                            className="px-3 py-1.5 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 border border-sky-400/30 text-sky-400 hover:text-white text-xs font-semibold transition flex items-center gap-1 cursor-pointer"
                          >
                            <MessageSquare className="w-3.5 h-3.5" />
                            <span>Reply & View ({t.replies ? t.replies.length : 1})</span>
                          </button>

                          {t.status !== 'Resolved' ? (
                            <button
                              type="button"
                              onClick={() => handleUpdateTicketStatus(t.id, 'Resolved')}
                              className="px-3 py-1.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/30 text-emerald-400 hover:text-white text-xs font-semibold transition flex items-center gap-1 cursor-pointer"
                              title="Mark as Resolved"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span className="hidden sm:inline">Resolve</span>
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => handleUpdateTicketStatus(t.id, 'In Progress')}
                              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition cursor-pointer"
                              title="Re-open Ticket"
                            >
                              <span>Re-open</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

            </div>
          )}

          {/* =============================================================== */}
          {/* TAB 6: UNIFIED STAFF & TEAM MANAGEMENT                          */}
          {/* =============================================================== */}
          {activeTab === 'staff' && (
            <div className="space-y-6">
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-lg font-bold text-white">Staff & Team Management</h2>
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-sky-500/10 text-sky-400 border border-sky-400/20">
                      {teamMembers.length} Members Total
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Manage all Nirghos ERP executives, engineers, support staff, and landing page profiles (<span className="text-sky-400 font-mono">/team</span>)
                  </p>
                </div>

                <div className="flex items-center gap-2.5">
                  <Link
                    to="/team"
                    target="_blank"
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-850 border border-slate-800 text-slate-300 hover:text-white text-xs font-semibold transition"
                  >
                    <span>View Public Page (/team)</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </Link>

                  <button
                    type="button"
                    onClick={handleOpenAddMember}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-nirghos-gradient text-white text-xs font-bold shadow-lg shadow-sky-600/20 hover:opacity-95 transition cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Member</span>
                  </button>
                </div>
              </div>

              {/* Department Filters */}
              <div className="flex gap-2 overflow-x-auto pb-1 border-b border-slate-800">
                {['All', 'Leadership', 'Engineering & AI', 'ERP Implementation', 'Customer Success & Consulting', 'Sales & Marketing', 'Support & Operations'].map(dept => (
                  <button
                    key={dept}
                    type="button"
                    onClick={() => setSelectedDept(dept)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition whitespace-nowrap cursor-pointer ${
                      selectedDept === dept
                        ? 'bg-sky-500/20 text-sky-400 border border-sky-400/30'
                        : 'text-slate-400 hover:text-white hover:bg-slate-900'
                    }`}
                  >
                    {dept}
                  </button>
                ))}
              </div>

              {/* Team Cards Grid */}
              <div className="max-h-[calc(100vh-260px)] overflow-y-auto pr-1.5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredTeamMembers.map((member, idx) => (
                  <div 
                    key={member.id || idx} 
                    className="p-5 rounded-2xl bg-slate-950 border border-slate-800/80 shadow-md flex flex-col justify-between space-y-4 hover:border-slate-700 transition"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${member.avatarBg || 'from-blue-600 to-indigo-700'} text-white font-black text-sm flex items-center justify-center shadow-md shrink-0`}>
                            {member.initials || member.name.slice(0, 2).toUpperCase()}
                          </div>
                          <div>
                            <h3 className="font-bold text-sm text-white">{member.name}</h3>
                            <p className="text-xs text-sky-400 font-medium line-clamp-1">{member.role}</p>
                          </div>
                        </div>

                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border shrink-0 ${getStatusBadge(member.status || 'Active')}`}>
                          {member.status || 'Active'}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5 pt-1">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-900 text-slate-300 border border-slate-800">
                          {member.dept}
                        </span>
                        {member.exp && (
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                            {member.exp}
                          </span>
                        )}
                        {member.access && (
                          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                            {member.access}
                          </span>
                        )}
                      </div>

                      {member.email && (
                        <p className="text-[11px] text-slate-400 flex items-center gap-1.5 font-mono">
                          <Mail className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                          <span>{member.email}</span>
                        </p>
                      )}

                      {member.bio && (
                        <div className="bg-slate-900/40 p-2.5 rounded-xl border border-slate-900">
                          <p className="text-xs text-slate-400 leading-relaxed line-clamp-2 break-words overflow-hidden">
                            {member.bio}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Actions: Edit & Delete */}
                    <div className="pt-3 border-t border-slate-900 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => handleOpenEditMember(member)}
                        className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-850 text-slate-300 hover:text-white border border-slate-800 transition flex items-center gap-1.5 cursor-pointer"
                      >
                        <Edit className="w-3.5 h-3.5 text-sky-400" />
                        <span>Edit</span>
                      </button>

                      {member.name !== 'Kuldip Bharda' && member.id !== 'TM-02' ? (
                        <button
                          type="button"
                          onClick={() => handleDeleteMember(member.id, member.name)}
                          className="text-xs font-semibold px-3 py-1.5 rounded-lg text-red-400 hover:bg-red-950/40 hover:text-red-300 transition flex items-center gap-1.5 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Delete</span>
                        </button>
                      ) : (
                        <span className="text-[10px] text-slate-500 font-mono">Root Super Admin</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

            </div>
          )}

          {/* =============================================================== */}
          {/* TAB 7: SYSTEM SETTINGS                                          */}
          {/* =============================================================== */}
          {activeTab === 'settings' && (
            <SystemSettingsManager
              showNotification={showNotification}
              tenants={tenants}
              leads={leads}
              categories={categories}
              tickets={tickets}
              teamMembers={teamMembers}
            />
          )}

        </div>

      </main>

      {/* ------------------------------------------------------------------ */}
      {/* MODAL 1: VIEW LEAD DETAILS                                         */}
      {/* ------------------------------------------------------------------ */}
      {selectedLead && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-950 border border-slate-800 rounded-3xl w-full max-w-lg p-6 space-y-5 shadow-2xl">
            <div className="flex items-start justify-between">
              <div>
                <span className="font-mono text-xs text-sky-400">{selectedLead.id}</span>
                <h3 className="text-lg font-bold text-white">{selectedLead.name}</h3>
                <p className="text-xs text-slate-400">{selectedLead.company} · {selectedLead.city}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedLead(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs bg-slate-900/60 p-4 rounded-2xl border border-slate-800/80">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <span className="text-slate-500 block">Phone Number</span>
                  <strong className="text-white font-mono">{selectedLead.phone}</strong>
                </div>
                <div>
                  <span className="text-slate-500 block">Email ID</span>
                  <strong className="text-white">{selectedLead.email}</strong>
                </div>
                <div>
                  <span className="text-slate-500 block">Industry</span>
                  <strong className="text-white">{selectedLead.industry}</strong>
                </div>
                <div>
                  <span className="text-slate-500 block">Date of Request</span>
                  <strong className="text-white">{selectedLead.date}</strong>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-800">
                <span className="text-slate-500 block mb-1">Requirement Notes:</span>
                <p className="text-slate-300 bg-slate-950 p-2.5 rounded-xl border border-slate-800/80 leading-relaxed">
                  {selectedLead.notes}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center gap-2">
                <a
                  href={`tel:${selectedLead.phone}`}
                  className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold flex items-center gap-1.5"
                >
                  <Phone className="w-3.5 h-3.5" /> Call Client
                </a>
                <a
                  href={`https://wa.me/${selectedLead.phone.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center gap-1.5"
                >
                  <MessageSquare className="w-3.5 h-3.5" /> WhatsApp
                </a>
              </div>

              <button
                type="button"
                onClick={() => handleOpenConvertLeadModal(selectedLead)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-nirghos-gradient text-white text-xs font-bold hover:opacity-95 shadow-md shadow-sky-600/20 cursor-pointer"
              >
                <UserCheck className="w-3.5 h-3.5" />
                <span>Onboard as Client (Convert)</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------------ */}
      {/* MODAL 2: REGISTER NEW TENANT COMPANY                               */}
      {/* ------------------------------------------------------------------ */}
      {isAddTenantModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-950 border border-slate-800 rounded-3xl w-full max-w-lg p-6 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-white">Register New Tenant Company</h3>
                <p className="text-xs text-slate-400">Create a dedicated enterprise workspace on Nirghos ERP</p>
              </div>
              <button
                type="button"
                onClick={() => setIsAddTenantModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateTenant} autoComplete="off" className="space-y-3.5 text-xs">
              {/* Dummy hidden inputs to prevent aggressive browser autofill */}
              <input type="text" style={{ display: 'none' }} />
              <input type="password" style={{ display: 'none' }} />
              <div>
                <label className="text-slate-400 font-semibold block mb-1">Company / Business Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Radhe Supermarket & Departmental"
                  value={newTenant.name}
                  onChange={(e) => setNewTenant({ ...newTenant, name: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-400 font-semibold block mb-1">Owner / Director Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Jayeshbhai Shah"
                    value={newTenant.owner}
                    onChange={(e) => setNewTenant({ ...newTenant, owner: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
                  />
                </div>
                <div>
                  <label className="text-slate-400 font-semibold block mb-1">Owner Mobile *</label>
                  <input
                    type="text"
                    required
                    placeholder="+91 98250 00000"
                    value={newTenant.phone}
                    onChange={(e) => setNewTenant({ ...newTenant, phone: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-400 font-semibold block mb-1">Industry Vertical</label>
                  <select
                    value={newTenant.industry}
                    onChange={(e) => setNewTenant({ ...newTenant, industry: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-sky-500"
                  >
                    {categories.map((cat) => (
                      <option key={cat.slug} value={cat.name}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-slate-400 font-semibold block mb-1">Subscription Plan</label>
                  <select
                    value={newTenant.plan}
                    onChange={(e) => setNewTenant({ ...newTenant, plan: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-sky-500"
                  >
                    {plans.map(p => {
                      const optLabel = `${p.name} (${p.price})`;
                      return (
                        <option key={p.id || p.name} value={optLabel}>
                          {optLabel}
                        </option>
                      );
                    })}
                  </select>
                </div>
              </div>

              {/* Login Credentials Section */}
              <div className="pt-3 border-t border-slate-700">
                <p className="text-sky-400 font-bold text-xs mb-2 flex items-center gap-1.5">
                  <span>🔐</span> Tenant Login Credentials (Dashboard Access)
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-slate-400 font-semibold block mb-1">Login Email *</label>
                    <input
                      type="email"
                      name="tenant_login_email_new"
                      id="tenant_login_email_new"
                      autoComplete="new-password"
                      required
                      placeholder="Enter login email"
                      value={newTenant.loginEmail}
                      onChange={(e) => setNewTenant({ ...newTenant, loginEmail: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
                    />
                  </div>
                  <div>
                    <label className="text-slate-400 font-semibold block mb-1">Password *</label>
                    <div className="relative">
                      <input
                        type={showTenantPassword ? 'text' : 'password'}
                        name="tenant_login_pwd_new"
                        id="tenant_login_pwd_new"
                        autoComplete="new-password"
                        required
                        placeholder="Enter password"
                        value={newTenant.password}
                        onChange={(e) => setNewTenant({ ...newTenant, password: e.target.value })}
                        className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 pr-9 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
                      />
                      <button
                        type="button"
                        onClick={() => setShowTenantPassword(!showTenantPassword)}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-sky-400 transition-colors"
                      >
                        {showTenantPassword ? (
                          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" /></svg>
                        ) : (
                          <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setIsAddTenantModalOpen(false);
                    setOnboardingLeadId(null);
                  }}
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-850 text-slate-400 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-nirghos-gradient text-white text-xs font-bold hover:opacity-95 shadow-md shadow-sky-600/20 cursor-pointer"
                >
                  Create Client Workspace
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------------ */}
      {/* MODAL: ADD / EDIT STAFF & TEAM MEMBER                              */}
      {/* ------------------------------------------------------------------ */}
      {isMemberModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-950 border border-slate-800 rounded-3xl w-full max-w-lg p-6 space-y-5 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-white">
                  {editingMember ? 'Edit Staff / Team Member' : 'Add Staff / Team Member'}
                </h3>
                <p className="text-xs text-slate-400">
                  Manage profile, permissions, and website landing page display
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsMemberModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveMember} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-400 font-semibold block mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Nirav Dave"
                    value={memberForm.name}
                    onChange={(e) => setMemberForm({ ...memberForm, name: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
                  />
                </div>
                <div>
                  <label className="text-slate-400 font-semibold block mb-1">Role / Job Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Technical Support Head"
                    value={memberForm.role}
                    onChange={(e) => setMemberForm({ ...memberForm, role: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-400 font-semibold block mb-1">Department</label>
                  <select
                    value={memberForm.dept}
                    onChange={(e) => setMemberForm({ ...memberForm, dept: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-sky-500"
                  >
                    <option value="Leadership">Leadership</option>
                    <option value="Engineering & AI">Engineering & AI</option>
                    <option value="ERP Implementation">ERP Implementation</option>
                    <option value="Customer Success & Consulting">Customer Success & Consulting</option>
                    <option value="Sales & Marketing">Sales & Marketing</option>
                    <option value="Support & Operations">Support & Operations</option>
                  </select>
                </div>
                <div>
                  <label className="text-slate-400 font-semibold block mb-1">Email Address</label>
                  <input
                    type="email"
                    placeholder="e.g. nirav@nirghoserp.com"
                    value={memberForm.email}
                    onChange={(e) => setMemberForm({ ...memberForm, email: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-400 font-semibold block mb-1">Experience / Highlight Tag</label>
                  <input
                    type="text"
                    placeholder="e.g. 10+ Years in ERP Support"
                    value={memberForm.exp}
                    onChange={(e) => setMemberForm({ ...memberForm, exp: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
                  />
                </div>
                <div>
                  <label className="text-slate-400 font-semibold block mb-1">System Access</label>
                  <select
                    value={memberForm.access}
                    onChange={(e) => setMemberForm({ ...memberForm, access: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-sky-500"
                  >
                    <option value="All Modules">All Modules (Full Super Admin)</option>
                    <option value="Tickets, Clients, Logs">Tickets, Clients, Logs</option>
                    <option value="Leads, Inquiries, Demo">Leads, Inquiries, Demo</option>
                    <option value="Subscriptions, Invoices">Subscriptions, Invoices</option>
                    <option value="Standard">Standard User</option>
                  </select>
                </div>
              </div>

              {/* Avatar Gradient Preset Picker */}
              <div>
                <label className="text-slate-400 font-semibold block mb-1.5">Avatar Color Gradient</label>
                <div className="flex flex-wrap items-center gap-2">
                  {[
                    { label: 'Blue', val: 'from-blue-600 to-indigo-700' },
                    { label: 'Orange', val: 'from-orange-500 to-amber-600' },
                    { label: 'Emerald', val: 'from-emerald-600 to-teal-700' },
                    { label: 'Purple', val: 'from-purple-600 to-violet-800' },
                    { label: 'Rose', val: 'from-rose-500 to-pink-600' },
                    { label: 'Cyan', val: 'from-sky-600 to-cyan-700' },
                    { label: 'Teal', val: 'from-teal-600 to-emerald-600' }
                  ].map(c => (
                    <button
                      key={c.val}
                      type="button"
                      onClick={() => setMemberForm({ ...memberForm, avatarBg: c.val })}
                      className={`h-7 px-3 rounded-lg bg-gradient-to-r ${c.val} text-white font-bold text-[10px] transition cursor-pointer ${
                        memberForm.avatarBg === c.val ? 'ring-2 ring-white ring-offset-2 ring-offset-slate-950 scale-105' : 'opacity-70 hover:opacity-100'
                      }`}
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-slate-400 font-semibold block mb-1">Custom Initials (Optional)</label>
                <input
                  type="text"
                  maxLength={3}
                  placeholder="e.g. ND (auto-detected if empty)"
                  value={memberForm.initials}
                  onChange={(e) => setMemberForm({ ...memberForm, initials: e.target.value.toUpperCase() })}
                  className="w-full sm:w-40 bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 uppercase font-mono"
                />
              </div>

              <div>
                <label className="text-slate-400 font-semibold block mb-1">Biography / Summary</label>
                <textarea
                  rows={3}
                  placeholder="Brief description of their background, domain expertise, and role..."
                  value={memberForm.bio}
                  onChange={(e) => setMemberForm({ ...memberForm, bio: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 leading-relaxed"
                />
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsMemberModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-850 text-slate-400 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-nirghos-gradient text-white text-xs font-bold hover:opacity-95 shadow-md shadow-sky-600/20"
                >
                  {editingMember ? 'Update Member Profile' : 'Save Member'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------------ */}
      {/* MODAL: ADD / EDIT SUBSCRIPTION PLAN                                */}
      {/* ------------------------------------------------------------------ */}
      {isPlanModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-950 border border-slate-800 rounded-3xl w-full max-w-lg p-6 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-white">
                  {editingPlan ? 'Edit Subscription Plan' : 'Create New Subscription Plan'}
                </h3>
                <p className="text-xs text-slate-400">
                  Configure pricing tier details and features for Nirghos ERP clients
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsPlanModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSavePlan} className="space-y-4 text-xs">
              <div>
                <label className="text-slate-400 font-semibold block mb-1">Plan Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Growth Plan"
                  value={planForm.name}
                  onChange={(e) => setPlanForm({ ...planForm, name: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-400 font-semibold block mb-1">Price Tag / Billing *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. ₹2,499 / mo or ₹24,999 / yr"
                    value={planForm.price}
                    onChange={(e) => setPlanForm({ ...planForm, price: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 font-mono"
                  />
                </div>
                <div>
                  <label className="text-slate-400 font-semibold block mb-1">Subscribed Tenants Label</label>
                  <input
                    type="text"
                    placeholder="e.g. 78 Companies"
                    value={planForm.clients}
                    onChange={(e) => setPlanForm({ ...planForm, clients: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-slate-400 font-semibold block mb-1">Description & Key Features *</label>
                <textarea
                  rows={3}
                  required
                  placeholder="e.g. Up to 15 Users, Multi-Branch & GST E-Way Bill, Inventory Analytics..."
                  value={planForm.desc}
                  onChange={(e) => setPlanForm({ ...planForm, desc: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 leading-relaxed"
                />
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsPlanModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-850 text-slate-400 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-nirghos-gradient text-white text-xs font-bold hover:opacity-95 shadow-md shadow-sky-600/20"
                >
                  {editingPlan ? 'Update Plan' : 'Create Plan'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MODAL: MANUAL RENEW / EXTEND SUBSCRIPTION PLAN                      */}
      {/* =================================================================== */}
      {isRenewModalOpen && renewingTenant && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-950 border border-slate-800 rounded-3xl max-w-lg w-full p-6 shadow-2xl relative space-y-4">
            
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-sky-500/20 border border-sky-400/30 flex items-center justify-center">
                  <RefreshCw className="w-5 h-5 text-sky-400" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-white">Renew Subscription Plan</h3>
                  <p className="text-xs text-slate-400">{renewingTenant.name} ({renewingTenant.id})</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsRenewModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleConfirmRenewal} className="space-y-4 text-xs">
              
              {/* Select Plan */}
              <div>
                <label className="text-slate-400 font-semibold block mb-1">Select Subscription Plan *</label>
                <select
                  value={renewForm.plan}
                  onChange={(e) => {
                    const selected = e.target.value;
                    let estAmount = '₹29,988';
                    if (selected.includes('999')) estAmount = renewForm.duration === '6 Months' ? '₹5,994' : '₹11,988';
                    else if (selected.includes('5,999')) estAmount = renewForm.duration === '6 Months' ? '₹35,994' : '₹71,988';
                    else estAmount = renewForm.duration === '6 Months' ? '₹14,994' : '₹29,988';
                    setRenewForm({ ...renewForm, plan: selected, amount: estAmount });
                  }}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-sky-500"
                >
                  {plans.map(p => {
                    const optLabel = `${p.name} (${p.price})`;
                    return (
                      <option key={p.id || p.name} value={optLabel}>
                        {optLabel}
                      </option>
                    );
                  })}
                </select>
              </div>

              {/* Renewal Duration & Amount */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-400 font-semibold block mb-1">Renewal Period *</label>
                  <select
                    value={renewForm.duration}
                    onChange={(e) => {
                      const dur = e.target.value;
                      let estAmount = '₹29,988';
                      if (renewForm.plan.includes('999')) estAmount = dur === '6 Months' ? '₹5,994' : dur === '2 Years' ? '₹23,976' : '₹11,988';
                      else if (renewForm.plan.includes('5,999')) estAmount = dur === '6 Months' ? '₹35,994' : dur === '2 Years' ? '₹1,43,976' : '₹71,988';
                      else estAmount = dur === '6 Months' ? '₹14,994' : dur === '2 Years' ? '₹59,976' : '₹29,988';
                      setRenewForm({ ...renewForm, duration: dur, amount: estAmount });
                    }}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-sky-500"
                  >
                    <option value="6 Months">6 Months</option>
                    <option value="1 Year">1 Year (Recommended)</option>
                    <option value="2 Years">2 Years</option>
                  </select>
                </div>
                <div>
                  <label className="text-slate-400 font-semibold block mb-1">Billing Amount *</label>
                  <input
                    type="text"
                    required
                    value={renewForm.amount}
                    onChange={(e) => setRenewForm({ ...renewForm, amount: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono focus:outline-none focus:border-sky-500"
                  />
                </div>
              </div>

              {/* Payment Mode & Reference */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-400 font-semibold block mb-1">Payment Method / Gateway</label>
                  <select
                    value={renewForm.paymentMethod}
                    onChange={(e) => setRenewForm({ ...renewForm, paymentMethod: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-sky-500"
                  >
                    <option value="Bank Transfer (NEFT/RTGS)">Bank Transfer (NEFT/RTGS)</option>
                    <option value="UPI / QR Payment">UPI / QR Payment</option>
                    <option value="Cheque Deposit">Cheque Deposit</option>
                    <option value="Cash Offline">Cash (Offline)</option>
                    <option value="Razorpay Gateway">Razorpay Gateway</option>
                  </select>
                </div>
                <div>
                  <label className="text-slate-400 font-semibold block mb-1">UTR / Cheque / Txn Ref</label>
                  <input
                    type="text"
                    placeholder="e.g. UTR192837482"
                    value={renewForm.referenceId}
                    onChange={(e) => setRenewForm({ ...renewForm, referenceId: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white font-mono placeholder-slate-500 focus:outline-none focus:border-sky-500"
                  />
                </div>
              </div>

              {/* Current Status info banner */}
              <div className="p-3 rounded-xl bg-sky-950/40 border border-sky-800/40 text-slate-300 text-[11px] space-y-1">
                <p className="font-semibold text-sky-400 flex items-center gap-1.5">
                  <span>ℹ️</span> Renewal Impact:
                </p>
                <p>• Account status will be immediately set to <span className="text-emerald-400 font-bold">Active</span>.</p>
                <p>• Renewal date will be automatically extended for {renewForm.duration}.</p>
                <p>• Transaction will be logged in Subscriptions & Billing history.</p>
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsRenewModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-850 text-slate-400 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-nirghos-gradient text-white text-xs font-bold hover:opacity-95 shadow-md shadow-sky-600/20"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Confirm & Renew Plan</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MODAL: TICKET DETAIL & REPLY CONSOLE                                */}
      {/* =================================================================== */}
      {selectedTicket && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-950 border border-slate-800 rounded-3xl max-w-2xl w-full p-6 shadow-2xl relative space-y-4 max-h-[90vh] flex flex-col">
            
            {/* Header */}
            <div className="flex items-start justify-between pb-3 border-b border-slate-800 shrink-0">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs font-bold text-sky-400">{selectedTicket.id}</span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${getStatusBadge(selectedTicket.priority)}`}>
                    {selectedTicket.priority} Priority
                  </span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${getStatusBadge(selectedTicket.status)}`}>
                    {selectedTicket.status}
                  </span>
                </div>
                <h3 className="font-bold text-base text-white">{selectedTicket.subject}</h3>
                <p className="text-xs text-slate-400">
                  Client: <strong className="text-slate-200">{selectedTicket.tenant}</strong> ({selectedTicket.user}) · {selectedTicket.phone}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedTicket(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Quick Status and Assign Bar */}
            <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs shrink-0">
              <div className="flex items-center gap-2">
                <span className="text-slate-400">Change Status:</span>
                {['Open', 'In Progress', 'Resolved'].map(st => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => handleUpdateTicketStatus(selectedTicket.id, st)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer ${
                      selectedTicket.status === st
                        ? 'bg-sky-500 text-white shadow-sm'
                        : 'bg-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <span className="text-slate-400">Assign To:</span>
                <select
                  value={selectedTicket.assignedTo || 'Kuldip (Lead Support)'}
                  onChange={(e) => handleAssignTicket(selectedTicket.id, e.target.value)}
                  className="bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1 text-slate-200 text-xs focus:outline-none focus:border-sky-500"
                >
                  <option value="Kuldip (Lead Support)">Kuldip (Lead Support)</option>
                  <option value="Nirav (Support)">Nirav (Support)</option>
                  <option value="Tech Team">Tech Team</option>
                  <option value="Billing Desk">Billing Desk</option>
                </select>
              </div>
            </div>

            {/* Issue Description & Conversation Thread */}
            <div className="space-y-3 overflow-y-auto flex-1 pr-1">
              <div className="p-3.5 rounded-xl bg-slate-900/40 border border-slate-800 text-xs space-y-1">
                <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">Initial Issue Report</span>
                <p className="text-slate-300 leading-relaxed">{selectedTicket.description}</p>
              </div>

              {/* Conversation Replies Thread */}
              <div className="space-y-2 pt-2">
                <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">Communication History</span>
                {Array.isArray(selectedTicket.replies) && selectedTicket.replies.map((r, i) => {
                  const isClient = (r.sender || '').includes('(Client)');
                  return (
                    <div
                      key={i}
                      className={`p-3 rounded-xl border text-xs space-y-1 ${
                        isClient
                          ? 'bg-slate-900/60 border-slate-800 text-slate-300'
                          : 'bg-sky-950/30 border-sky-800/40 text-sky-100 ml-4'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[11px]">
                        <strong className={isClient ? 'text-amber-400' : 'text-sky-400'}>{r.sender}</strong>
                        <span className="text-slate-500 font-mono text-[10px]">{r.time}</span>
                      </div>
                      <p className="leading-relaxed">{r.text}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Reply Input Box */}
            <form onSubmit={handleSendTicketReply} className="pt-3 border-t border-slate-800 shrink-0 space-y-2">
              <div className="flex gap-2">
                <textarea
                  rows={2}
                  required
                  placeholder="Type official reply or resolution message for client..."
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white placeholder-slate-500 text-xs focus:outline-none focus:border-sky-500 leading-relaxed"
                />
                <button
                  type="submit"
                  className="px-4 rounded-xl bg-nirghos-gradient text-white text-xs font-bold hover:opacity-95 shadow-md shadow-sky-600/20 shrink-0 flex items-center justify-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Reply</span>
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MODAL: CREATE MANUAL SUPPORT TICKET                                 */}
      {/* =================================================================== */}
      {isNewTicketModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-950 border border-slate-800 rounded-3xl max-w-lg w-full p-6 shadow-2xl relative space-y-4">
            
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-sky-500/20 border border-sky-400/30 flex items-center justify-center">
                  <LifeBuoy className="w-5 h-5 text-sky-400" />
                </div>
                <div>
                  <h3 className="font-bold text-base text-white">Create Client Support Ticket</h3>
                  <p className="text-xs text-slate-400">Log customer complaint or technical issue manually</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsNewTicketModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateNewTicket} className="space-y-3.5 text-xs">
              
              <div>
                <label className="text-slate-400 font-semibold block mb-1">Client Company / Workspace *</label>
                <select
                  required
                  value={newTicketForm.tenant}
                  onChange={(e) => {
                    const matched = tenants.find(t => t.name === e.target.value);
                    setNewTicketForm({
                      ...newTicketForm,
                      tenant: e.target.value,
                      user: matched ? matched.owner : newTicketForm.user,
                      phone: matched ? matched.phone : newTicketForm.phone
                    });
                  }}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-sky-500"
                >
                  <option value="">Select Registered Company</option>
                  {tenants.map(t => (
                    <option key={t.id} value={t.name}>{t.name} ({t.id})</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-400 font-semibold block mb-1">Contact Person Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Ramesh Patel"
                    value={newTicketForm.user}
                    onChange={(e) => setNewTicketForm({ ...newTicketForm, user: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
                  />
                </div>
                <div>
                  <label className="text-slate-400 font-semibold block mb-1">Mobile Number</label>
                  <input
                    type="text"
                    placeholder="+91 98000 00000"
                    value={newTicketForm.phone}
                    onChange={(e) => setNewTicketForm({ ...newTicketForm, phone: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-400 font-semibold block mb-1">Priority Level</label>
                  <select
                    value={newTicketForm.priority}
                    onChange={(e) => setNewTicketForm({ ...newTicketForm, priority: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-sky-500"
                  >
                    <option value="High">High (Immediate SLA)</option>
                    <option value="Medium">Medium (Standard)</option>
                    <option value="Low">Low (General Query)</option>
                  </select>
                </div>
                <div>
                  <label className="text-slate-400 font-semibold block mb-1">Assign to Staff</label>
                  <select
                    value={newTicketForm.assignedTo}
                    onChange={(e) => setNewTicketForm({ ...newTicketForm, assignedTo: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-sky-500"
                  >
                    <option value="Kuldip (Lead Support)">Kuldip (Lead Support)</option>
                    <option value="Nirav (Support)">Nirav (Support)</option>
                    <option value="Tech Team">Tech Team</option>
                    <option value="Billing Desk">Billing Desk</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-slate-400 font-semibold block mb-1">Issue Subject *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Barcode thermal printer font alignment issue"
                  value={newTicketForm.subject}
                  onChange={(e) => setNewTicketForm({ ...newTicketForm, subject: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
                />
              </div>

              <div>
                <label className="text-slate-400 font-semibold block mb-1">Detailed Description *</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Describe error code, steps to reproduce, or client issue..."
                  value={newTicketForm.description}
                  onChange={(e) => setNewTicketForm({ ...newTicketForm, description: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 leading-relaxed"
                />
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsNewTicketModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-850 text-slate-400 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-nirghos-gradient text-white text-xs font-bold hover:opacity-95 shadow-md shadow-sky-600/20"
                >
                  Create Ticket
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default SuperAdmin;
