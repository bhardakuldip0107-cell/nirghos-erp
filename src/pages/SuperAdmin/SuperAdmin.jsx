import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { getTeamMembers, saveTeamMembers } from '../../data/teamData';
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
  MessageSquare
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

const initialLeads = [
  {
    id: 'LD-1092',
    name: 'Rajesh Patel',
    company: 'Shreeji Enterprise',
    phone: '+91 98250 11422',
    email: 'rajesh@shreejient.com',
    industry: 'Retail & Supermarket',
    city: 'Ahmedabad',
    source: 'Website Demo Form',
    status: 'New',
    date: '30 Nov 2026',
    notes: 'Needs 5 POS counters and barcode integration for 2 supermarket branches.'
  },
  {
    id: 'LD-1091',
    name: 'Vikramaditya Shah',
    company: 'Surat Silk Prints',
    phone: '+91 98980 43210',
    email: 'vikram@suratsilk.in',
    industry: 'Textiles & Apparel',
    city: 'Surat',
    source: 'Contact Us Page',
    status: 'Demo Scheduled',
    date: '29 Nov 2026',
    notes: 'Demo scheduled on 2nd Dec for Roll inventory and Job-work batch tracking.'
  },
  {
    id: 'LD-1090',
    name: 'Amit Dave',
    company: 'Apex Ceramics LLP',
    phone: '+91 94260 78901',
    email: 'amit@apexceramics.com',
    industry: 'Ceramics & Tiles',
    city: 'Morbi',
    source: 'Pricing Page Form',
    status: 'Contacted',
    date: '29 Nov 2026',
    notes: 'Interested in Growth Plan for export pallet tracking and GST E-way billing.'
  },
  {
    id: 'LD-1089',
    name: 'Hiren Joshi',
    company: 'Navkar Pharma Distrib.',
    phone: '+91 97123 65432',
    email: 'hiren@navkarpharma.com',
    industry: 'Pharma & Healthcare',
    city: 'Vadodara',
    source: 'Website Demo Form',
    status: 'Converted',
    date: '28 Nov 2026',
    notes: 'Converted to Growth Plan (₹2,499/mo). Batch & Expiry expiry alerts needed.'
  },
  {
    id: 'LD-1088',
    name: 'Manish Choksi',
    company: 'Alankar Jewellers',
    phone: '+91 98240 99887',
    email: 'manish@alankarjewel.com',
    industry: 'Jewellery & Gold',
    city: 'Rajkot',
    source: 'Direct Phone',
    status: 'New',
    date: '28 Nov 2026',
    notes: 'Gold metal weight accounting, melting loss ledger, and Hallmark HUID tag.'
  },
  {
    id: 'LD-1087',
    name: 'Sunil Mehta',
    company: 'Mehta Fasteners Ltd',
    phone: '+91 98790 33221',
    email: 'sunil@mehtafasteners.com',
    industry: 'Automobile & Auto Parts',
    city: 'Jamnagar',
    source: 'Contact Us Page',
    status: 'Contacted',
    date: '27 Nov 2026',
    notes: 'Brass forging and CNC machining job order module requested.'
  }
];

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

const initialSubscriptions = [
  {
    id: 'INV-2026-901',
    tenant: 'Krishna Textiles Pvt Ltd',
    plan: 'Enterprise (Annual)',
    amount: '₹71,988',
    paymentId: 'pay_RzP91827461',
    method: 'Razorpay UPI',
    date: '28 Nov 2026',
    status: 'Successful'
  },
  {
    id: 'INV-2026-900',
    tenant: 'Maruti Superstores',
    plan: 'Growth (Monthly)',
    amount: '₹2,499',
    paymentId: 'pay_RzP91811094',
    method: 'NetBanking HDFC',
    date: '25 Nov 2026',
    status: 'Successful'
  },
  {
    id: 'INV-2026-899',
    tenant: 'Navkar Pharma Distrib.',
    plan: 'Growth (Annual)',
    amount: '₹29,988',
    paymentId: 'pay_RzP91790422',
    method: 'Corporate Credit Card',
    date: '24 Nov 2026',
    status: 'Successful'
  },
  {
    id: 'INV-2026-898',
    tenant: 'Morbi CeraTech Tiles',
    plan: 'Enterprise (Monthly)',
    amount: '₹5,999',
    paymentId: 'pay_RzP91722819',
    method: 'Razorpay UPI',
    date: '20 Nov 2026',
    status: 'Successful'
  },
  {
    id: 'INV-2026-897',
    tenant: 'Bhavani Steel & Hardware',
    plan: 'Starter (Monthly)',
    amount: '₹999',
    paymentId: 'pay_RzP91650392',
    method: 'UPI AutoPay (Failed)',
    date: '15 Nov 2026',
    status: 'Failed'
  }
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
  const [leads, setLeads] = useState(initialLeads);
  const [tenants, setTenants] = useState(initialTenants);
  const [selectedLead, setSelectedLead] = useState(null);
  const [isAddTenantModalOpen, setIsAddTenantModalOpen] = useState(false);
  const [notification, setNotification] = useState(null);

  // New Tenant Form State
  const [newTenant, setNewTenant] = useState({
    name: '',
    owner: '',
    phone: '',
    email: '',
    industry: 'Retail & Supermarket',
    plan: 'Growth (₹2,499/mo)',
    subdomain: ''
  });

  // Landing Page Team State (Shared with /team page)
  const [landingTeam, setLandingTeam] = useState(() => getTeamMembers());
  const [selectedTeamDept, setSelectedTeamDept] = useState('All');
  const [isTeamModalOpen, setIsTeamModalOpen] = useState(false);
  const [editingTeamMember, setEditingTeamMember] = useState(null);
  const [teamForm, setTeamForm] = useState({
    name: '',
    role: '',
    dept: 'Leadership',
    exp: '',
    bio: '',
    avatarBg: 'from-blue-600 to-indigo-700',
    initials: ''
  });

  const handleOpenAddTeam = () => {
    setEditingTeamMember(null);
    setTeamForm({
      name: '',
      role: '',
      dept: 'Leadership',
      exp: '',
      bio: '',
      avatarBg: 'from-blue-600 to-indigo-700',
      initials: ''
    });
    setIsTeamModalOpen(true);
  };

  const handleOpenEditTeam = (member) => {
    setEditingTeamMember(member);
    setTeamForm({
      name: member.name,
      role: member.role,
      dept: member.dept,
      exp: member.exp,
      bio: member.bio,
      avatarBg: member.avatarBg || 'from-blue-600 to-indigo-700',
      initials: member.initials || ''
    });
    setIsTeamModalOpen(true);
  };

  const handleSaveTeamMember = (e) => {
    e.preventDefault();
    if (!teamForm.name.trim() || !teamForm.role.trim()) return;

    const initials = teamForm.initials.trim() || teamForm.name
      .split(' ')
      .filter(Boolean)
      .map(w => w[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();

    let updatedList;
    if (editingTeamMember) {
      updatedList = landingTeam.map(m => (m.id === editingTeamMember.id || m.name === editingTeamMember.name) ? {
        ...m,
        ...teamForm,
        initials
      } : m);
      showNotification(`Updated team member "${teamForm.name}" on landing page!`);
    } else {
      const newMember = {
        id: `TM-${Date.now()}`,
        ...teamForm,
        initials
      };
      updatedList = [newMember, ...landingTeam];
      showNotification(`Added new team member "${teamForm.name}" to landing page!`);
    }

    setLandingTeam(updatedList);
    saveTeamMembers(updatedList);
    setIsTeamModalOpen(false);
  };

  const handleDeleteTeamMember = (id, name) => {
    if (window.confirm(`Are you sure you want to remove ${name} from the landing page team?`)) {
      const updatedList = landingTeam.filter(m => (m.id ? m.id !== id : m.name !== name));
      setLandingTeam(updatedList);
      saveTeamMembers(updatedList);
      showNotification(`Removed "${name}" from website landing team.`);
    }
  };

  // Internal Staff State & Handlers
  const [staffList, setStaffList] = useState(initialStaff);
  const [isStaffModalOpen, setIsStaffModalOpen] = useState(false);
  const [editingStaff, setEditingStaff] = useState(null);
  const [staffForm, setStaffForm] = useState({
    name: '',
    role: 'Technical Support Head',
    email: '',
    access: 'Tickets, Clients',
    status: 'Active'
  });

  const handleOpenAddStaff = () => {
    setEditingStaff(null);
    setStaffForm({
      name: '',
      role: 'Technical Support Head',
      email: '',
      access: 'Tickets, Clients',
      status: 'Active'
    });
    setIsStaffModalOpen(true);
  };

  const handleOpenEditStaff = (staff) => {
    setEditingStaff(staff);
    setStaffForm({
      name: staff.name,
      role: staff.role,
      email: staff.email,
      access: staff.access,
      status: staff.status || 'Active'
    });
    setIsStaffModalOpen(true);
  };

  const handleSaveStaff = (e) => {
    e.preventDefault();
    if (!staffForm.name.trim() || !staffForm.email.trim()) return;

    if (editingStaff) {
      setStaffList(staffList.map(s => s.id === editingStaff.id ? { ...s, ...staffForm } : s));
      showNotification(`Staff member "${staffForm.name}" updated successfully!`);
    } else {
      const newStaff = {
        id: `STF-${String(staffList.length + 1).padStart(2, '0')}`,
        ...staffForm
      };
      setStaffList([...staffList, newStaff]);
      showNotification(`Staff member "${staffForm.name}" added successfully!`);
    }
    setIsStaffModalOpen(false);
  };

  const handleDeleteStaff = (id, name) => {
    if (id === 'STF-01') {
      showNotification("Cannot delete root Super Admin account!");
      return;
    }
    if (window.confirm(`Are you sure you want to remove staff member ${name}?`)) {
      setStaffList(staffList.filter(s => s.id !== id));
      showNotification(`Staff member "${name}" removed.`);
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
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'New':
      case 'High':
      case 'Failed':
        return 'bg-red-50 text-red-700 border-red-200';
      case 'Contacted':
      case 'Demo Scheduled':
      case 'In Progress':
      case 'Medium':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'Suspended':
      case 'Open':
      case 'Low':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  // Toggle tenant status
  const handleToggleTenant = (id) => {
    setTenants(tenants.map(t => {
      if (t.id === id) {
        const nextStatus = t.status === 'Active' ? 'Suspended' : 'Active';
        showNotification(`Company ${t.name} is now ${nextStatus}`);
        return { ...t, status: nextStatus };
      }
      return t;
    }));
  };

  // Add new tenant
  const handleCreateTenant = (e) => {
    e.preventDefault();
    if (!newTenant.name || !newTenant.owner) return;
    const sub = newTenant.subdomain || newTenant.name.toLowerCase().replace(/[^a-z0-9]/g, '');
    const created = {
      id: `TNT-${String(tenants.length + 1).padStart(3, '0')}`,
      name: newTenant.name,
      subdomain: `${sub}.nirghoserp.com`,
      owner: newTenant.owner,
      phone: newTenant.phone || '+91 98000 00000',
      email: newTenant.email || 'info@client.com',
      industry: newTenant.industry,
      plan: newTenant.plan,
      status: 'Active',
      branches: 1,
      storage: '0.1 GB / 25 GB',
      users: '1 / 15',
      renewDate: '30 Dec 2027',
      joinedDate: '30 Nov 2026'
    };
    setTenants([created, ...tenants]);
    setIsAddTenantModalOpen(false);
    setNewTenant({
      name: '',
      owner: '',
      phone: '',
      email: '',
      industry: 'Retail & Supermarket',
      plan: 'Growth (₹2,499/mo)',
      subdomain: ''
    });
    showNotification(`New client company "${created.name}" registered successfully!`);
  };

  // Update lead status
  const handleUpdateLeadStatus = (id, newStatus) => {
    setLeads(leads.map(l => l.id === id ? { ...l, status: newStatus } : l));
    if (selectedLead && selectedLead.id === id) {
      setSelectedLead({ ...selectedLead, status: newStatus });
    }
    showNotification(`Lead status updated to ${newStatus}`);
  };

  // Filtered lists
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
    if (!searchTerm) return tenants;
    const q = searchTerm.toLowerCase();
    return tenants.filter(t => 
      t.name.toLowerCase().includes(q) ||
      t.owner.toLowerCase().includes(q) ||
      t.subdomain.toLowerCase().includes(q) ||
      t.industry.toLowerCase().includes(q)
    );
  }, [tenants, searchTerm]);

  const filteredLandingTeam = useMemo(() => {
    return landingTeam.filter(m => {
      const matchDept = selectedTeamDept === 'All' || m.dept === selectedTeamDept;
      if (!searchTerm) return matchDept;
      const q = searchTerm.toLowerCase();
      const matchSearch = m.name.toLowerCase().includes(q) ||
        m.role.toLowerCase().includes(q) ||
        m.dept.toLowerCase().includes(q) ||
        (m.bio && m.bio.toLowerCase().includes(q));
      return matchDept && matchSearch;
    });
  }, [landingTeam, selectedTeamDept, searchTerm]);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col md:flex-row antialiased font-sans">
      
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
      <aside className="w-full md:w-64 bg-slate-950 border-r border-slate-800/80 flex flex-col shrink-0">
        
        {/* Brand & Badge */}
        <div className="p-5 border-b border-slate-800/80 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5 group">
            <img 
              src="/nirghos-logo-nav.png" 
              alt="Nirghos ERP" 
              className="h-8 w-auto object-contain brightness-110" 
            />
            <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-nirghos-electric/20 text-sky-400 border border-sky-400/30">
              Super Admin
            </span>
          </Link>
          <Link 
            to="/" 
            className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white transition text-xs flex items-center gap-1"
            title="Go to Website"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
        </div>

        {/* Navigation Items */}
        <nav className="p-3 space-y-1 flex-1 overflow-y-auto">
          {[
            { id: 'overview', label: 'Dashboard Overview', icon: LayoutDashboard, badge: null },
            { id: 'leads', label: 'Leads & Inquiries', icon: Users, badge: leads.filter(l => l.status === 'New').length },
            { id: 'tenants', label: 'Client Companies', icon: Building2, badge: tenants.length },
            { id: 'subscriptions', label: 'Billing & Plans', icon: CreditCard, badge: null },
            { id: 'tickets', label: 'Support Tickets', icon: LifeBuoy, badge: initialTickets.filter(t => t.status === 'Open').length },
            { id: 'landing-team', label: 'Landing Page Team', icon: Users, badge: landingTeam.length },
            { id: 'staff', label: 'Internal Staff & Roles', icon: ShieldCheck, badge: staffList.length },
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
                    ? 'bg-nirghos-gradient text-white shadow-lg shadow-sky-600/20'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900'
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
        <div className="p-4 border-t border-slate-800/80 bg-slate-950/60">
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
        <header className="h-16 bg-slate-950/90 backdrop-blur-md border-b border-slate-800/80 px-6 flex items-center justify-between sticky top-0 z-20">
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
                  <p className="text-2xl font-black text-white mt-3 tracking-tight">{initialStats.totalRevenue}</p>
                  <p className="text-[11px] font-semibold text-emerald-400 mt-1 flex items-center gap-1">
                    <ArrowUpRight className="w-3.5 h-3.5" /> {initialStats.revenueGrowth} from last month
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800/80 shadow-md">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-400">Total Active Clients</span>
                    <div className="w-8 h-8 rounded-lg bg-sky-500/10 text-sky-400 flex items-center justify-center">
                      <Building2 className="w-4 h-4" />
                    </div>
                  </div>
                  <p className="text-2xl font-black text-white mt-3 tracking-tight">{initialStats.activeTenants} Companies</p>
                  <p className="text-[11px] font-semibold text-sky-400 mt-1 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" /> {initialStats.activeTenantsGrowth}
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800/80 shadow-md">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-400">Pending Leads & Demos</span>
                    <div className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center">
                      <Users className="w-4 h-4" />
                    </div>
                  </div>
                  <p className="text-2xl font-black text-white mt-3 tracking-tight">{initialStats.totalLeads} Inquiries</p>
                  <p className="text-[11px] font-semibold text-blue-400 mt-1 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {initialStats.newLeadsToday} new leads today
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800/80 shadow-md">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-400">Support Tickets</span>
                    <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center">
                      <LifeBuoy className="w-4 h-4" />
                    </div>
                  </div>
                  <p className="text-2xl font-black text-white mt-3 tracking-tight">{initialStats.pendingTickets} Open</p>
                  <p className="text-[11px] font-semibold text-slate-400 mt-1 flex items-center gap-1">
                    Resolution SLA: <span className="text-emerald-400 font-bold">{initialStats.ticketResolutionRate}</span>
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
                              onChange={(e) => handleUpdateLeadStatus(l.id, e.target.value)}
                              className={`text-[10px] font-bold border rounded-lg px-2 py-1 bg-slate-900 focus:outline-none cursor-pointer ${getStatusBadge(l.status)}`}
                            >
                              <option value="New">New</option>
                              <option value="Contacted">Contacted</option>
                              <option value="Demo Scheduled">Demo Scheduled</option>
                              <option value="Converted">Converted</option>
                              <option value="Lost">Lost</option>
                            </select>
                          </td>
                          <td className="p-4 text-right">
                            <div className="flex items-center justify-end gap-1.5">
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

              {/* Tenants Grid / Table */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredTenants.map(t => (
                  <div key={t.id} className="p-5 rounded-2xl bg-slate-950 border border-slate-800/80 shadow-md space-y-4 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between">
                        <div>
                          <span className="font-mono text-slate-500 text-[10px]">{t.id}</span>
                          <h3 className="font-bold text-sm text-white">{t.name}</h3>
                          <a 
                            href={`https://${t.subdomain}`} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="text-[11px] text-sky-400 hover:underline flex items-center gap-1 mt-0.5"
                          >
                            <span>{t.subdomain}</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${getStatusBadge(t.status)}`}>
                          {t.status}
                        </span>
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-900 grid grid-cols-2 gap-2 text-[11px]">
                        <div>
                          <span className="text-slate-500 block">Owner / Admin</span>
                          <span className="font-semibold text-slate-200">{t.owner}</span>
                        </div>
                        <div>
                          <span className="text-slate-500 block">Industry</span>
                          <span className="font-semibold text-slate-200 truncate block">{t.industry}</span>
                        </div>
                        <div>
                          <span className="text-slate-500 block">Cloud Storage</span>
                          <span className="font-mono text-slate-300">{t.storage}</span>
                        </div>
                        <div>
                          <span className="text-slate-500 block">Active Users</span>
                          <span className="font-mono text-slate-300">{t.users}</span>
                        </div>
                      </div>

                      <div className="mt-3 p-2.5 rounded-xl bg-slate-900/60 border border-slate-800/60 flex items-center justify-between text-xs">
                        <span className="text-slate-400 font-medium">{t.plan}</span>
                        <span className="text-[10px] font-mono text-amber-400">Renews: {t.renewDate}</span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="pt-2 border-t border-slate-900 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => handleToggleTenant(t.id)}
                        className={`text-xs font-semibold px-3 py-1.5 rounded-lg border transition cursor-pointer ${
                          t.status === 'Active'
                            ? 'border-red-900/60 text-red-400 hover:bg-red-950/40'
                            : 'border-emerald-900/60 text-emerald-400 hover:bg-emerald-950/40'
                        }`}
                      >
                        {t.status === 'Active' ? 'Suspend Account' : 'Reactivate'}
                      </button>

                      <a
                        href="/dashboard"
                        className="text-xs font-semibold text-sky-400 hover:underline flex items-center gap-1"
                      >
                        <span>Login as Tenant</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          )}

          {/* =============================================================== */}
          {/* TAB 4: SUBSCRIPTIONS & BILLING                                  */}
          {/* =============================================================== */}
          {activeTab === 'subscriptions' && (
            <div className="space-y-6">
              
              <div>
                <h2 className="text-lg font-bold text-white">Subscriptions & Payment Gateway Logs</h2>
                <p className="text-xs text-slate-400">Track recurring revenue, invoices, and Razorpay transaction reconciliations</p>
              </div>

              {/* Active Plan Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { name: 'Starter Plan', price: '₹999 / mo', desc: '1-3 Users, Single Store POS', clients: '42 Companies' },
                  { name: 'Growth Plan', price: '₹2,499 / mo', desc: 'Up to 15 Users, Multi-Branch & GST', clients: '78 Companies' },
                  { name: 'Enterprise Plan', price: '₹5,999 / mo', desc: 'Unlimited Users, Dedicated Cloud, API', clients: '22 Companies' }
                ].map(p => (
                  <div key={p.name} className="p-5 rounded-2xl bg-slate-950 border border-slate-800/80 shadow-md">
                    <span className="text-xs font-bold text-sky-400 uppercase tracking-wider">{p.name}</span>
                    <p className="text-2xl font-black text-white mt-1">{p.price}</p>
                    <p className="text-xs text-slate-400 mt-1">{p.desc}</p>
                    <div className="mt-4 pt-3 border-t border-slate-900 flex justify-between text-xs">
                      <span className="text-slate-500">Active Tenants:</span>
                      <strong className="text-emerald-400 font-bold">{p.clients}</strong>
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
                      {initialSubscriptions.map(s => (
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
              
              <div>
                <h2 className="text-lg font-bold text-white">Client Support Tickets Desk</h2>
                <p className="text-xs text-slate-400">Technical help desk and query resolution SLA monitor</p>
              </div>

              <div className="rounded-2xl bg-slate-950 border border-slate-800/80 shadow-md divide-y divide-slate-800/80">
                {initialTickets.map(t => (
                  <div key={t.id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-900/30 transition">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-sky-400">{t.id}</span>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${getStatusBadge(t.priority)}`}>
                          {t.priority} Priority
                        </span>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${getStatusBadge(t.status)}`}>
                          {t.status}
                        </span>
                      </div>
                      <h4 className="font-bold text-sm text-white">{t.subject}</h4>
                      <p className="text-xs text-slate-400">
                        From: <strong className="text-slate-300">{t.tenant}</strong> ({t.user}) · Logged at: {t.date}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="text-right hidden sm:block">
                        <span className="text-[10px] text-slate-500 block">Assigned Engineer</span>
                        <span className="text-xs font-semibold text-slate-300">{t.assignedTo}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => showNotification(`Ticket ${t.id} response drawer opened`)}
                        className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold transition cursor-pointer"
                      >
                        Reply & Resolve
                      </button>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          )}

          {/* =============================================================== */}
          {/* TAB 6: INTERNAL STAFF & ROLES                                   */}
          {/* =============================================================== */}
          {activeTab === 'staff' && (
            <div className="space-y-6">
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-lg font-bold text-white">Nirghos ERP Internal Team</h2>
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-sky-500/10 text-sky-400 border border-sky-400/20">
                      {staffList.length} Team Members
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">Manage internal employees, roles, and permission levels (RBAC)</p>
                </div>
                <button
                  type="button"
                  onClick={handleOpenAddStaff}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-nirghos-gradient text-white text-xs font-bold shadow-lg shadow-sky-600/20 hover:opacity-95 transition cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Add Team Member
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {staffList.map(st => (
                  <div key={st.id} className="p-5 rounded-2xl bg-slate-950 border border-slate-800/80 shadow-md flex flex-col justify-between space-y-4 hover:border-slate-700 transition">
                    <div className="space-y-3">
                      <div className="flex items-start justify-between">
                        <div className="w-10 h-10 rounded-xl bg-sky-500/10 text-sky-400 flex items-center justify-center font-bold text-sm">
                          {st.name.slice(0, 2).toUpperCase()}
                        </div>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getStatusBadge(st.status || 'Active')}`}>
                          {st.status || 'Active'}
                        </span>
                      </div>

                      <div>
                        <h4 className="font-bold text-sm text-white">{st.name}</h4>
                        <p className="text-xs text-sky-400 font-medium">{st.role}</p>
                        <p className="text-[11px] text-slate-400 mt-1 flex items-center gap-1 font-mono">
                          <Mail className="w-3 h-3 text-slate-500 shrink-0" /> {st.email}
                        </p>
                      </div>

                      <div className="pt-2 border-t border-slate-900 text-[11px] flex justify-between text-slate-400">
                        <span>Access:</span>
                        <strong className="text-slate-200">{st.access}</strong>
                      </div>
                    </div>

                    {/* Actions: Edit & Delete */}
                    <div className="pt-3 border-t border-slate-900 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => handleOpenEditStaff(st)}
                        className="text-xs font-semibold px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-850 text-slate-300 hover:text-white border border-slate-800 transition flex items-center gap-1 cursor-pointer"
                      >
                        <Edit className="w-3 h-3 text-sky-400" />
                        <span>Edit</span>
                      </button>

                      {st.id !== 'STF-01' ? (
                        <button
                          type="button"
                          onClick={() => handleDeleteStaff(st.id, st.name)}
                          className="text-xs font-semibold px-2.5 py-1.5 rounded-lg text-red-400 hover:bg-red-950/40 hover:text-red-300 transition flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>Delete</span>
                        </button>
                      ) : (
                        <span className="text-[10px] text-slate-500 font-mono">Root Owner</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

            </div>
          )}

          {/* =============================================================== */}
          {/* TAB: LANDING PAGE TEAM (Team Nirghos on /team)                  */}
          {/* =============================================================== */}
          {activeTab === 'landing-team' && (
            <div className="space-y-6">
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-lg font-bold text-white">Landing Page Team Nirghos</h2>
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-sky-500/10 text-sky-400 border border-sky-400/20">
                      {landingTeam.length} Members Live
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Manage team members, roles, and profiles shown publicly on the website <span className="text-sky-400 font-mono">/team</span> page
                  </p>
                </div>

                <div className="flex items-center gap-2.5">
                  <Link
                    to="/team"
                    target="_blank"
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-850 border border-slate-800 text-slate-300 hover:text-white text-xs font-semibold transition"
                  >
                    <span>View Live Page</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </Link>

                  <button
                    type="button"
                    onClick={handleOpenAddTeam}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-nirghos-gradient text-white text-xs font-bold shadow-lg shadow-sky-600/20 hover:opacity-95 transition cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Team Member</span>
                  </button>
                </div>
              </div>

              {/* Department Filters */}
              <div className="flex gap-2 overflow-x-auto pb-1 border-b border-slate-800">
                {['All', 'Leadership', 'Engineering & AI', 'ERP Implementation', 'Customer Success & Consulting', 'Sales & Marketing'].map(dept => (
                  <button
                    key={dept}
                    type="button"
                    onClick={() => setSelectedTeamDept(dept)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition whitespace-nowrap cursor-pointer ${
                      selectedTeamDept === dept
                        ? 'bg-sky-500/20 text-sky-400 border border-sky-400/30'
                        : 'text-slate-400 hover:text-white hover:bg-slate-900'
                    }`}
                  >
                    {dept}
                  </button>
                ))}
              </div>

              {/* Team Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredLandingTeam.map((member, idx) => (
                  <div 
                    key={member.id || idx} 
                    className="p-5 rounded-2xl bg-slate-950 border border-slate-800/80 shadow-md flex flex-col justify-between space-y-4 hover:border-slate-700 transition"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${member.avatarBg || 'from-blue-600 to-indigo-700'} text-white font-black text-sm flex items-center justify-center shadow-md`}>
                            {member.initials || member.name.slice(0, 2).toUpperCase()}
                          </div>
                          <div>
                            <h3 className="font-bold text-sm text-white">{member.name}</h3>
                            <p className="text-xs text-sky-400 font-medium line-clamp-1">{member.role}</p>
                          </div>
                        </div>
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
                      </div>

                      <p className="text-xs text-slate-400 leading-relaxed line-clamp-3 bg-slate-900/40 p-2.5 rounded-xl border border-slate-900">
                        {member.bio}
                      </p>
                    </div>

                    {/* Actions: Edit & Delete */}
                    <div className="pt-3 border-t border-slate-900 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => handleOpenEditTeam(member)}
                        className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-850 text-slate-300 hover:text-white border border-slate-800 transition flex items-center gap-1.5 cursor-pointer"
                      >
                        <Edit className="w-3.5 h-3.5 text-sky-400" />
                        <span>Edit</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDeleteTeamMember(member.id, member.name)}
                        className="text-xs font-semibold px-3 py-1.5 rounded-lg text-red-400 hover:bg-red-950/40 hover:text-red-300 transition flex items-center gap-1.5 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Remove</span>
                      </button>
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
            <div className="max-w-3xl space-y-6">
              
              <div>
                <h2 className="text-lg font-bold text-white">Platform System Settings</h2>
                <p className="text-xs text-slate-400">Global configurations for notifications, email gateways and database backups</p>
              </div>

              <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800/80 shadow-md space-y-5">
                <h3 className="font-bold text-sm text-white border-b border-slate-800 pb-2">Email & Communication Gateways</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="text-slate-400 font-semibold block mb-1">System SMTP Host</label>
                    <input 
                      type="text" 
                      readOnly 
                      value="smtp.gmail.com (Port 587)" 
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-slate-300 font-mono"
                    />
                  </div>
                  <div>
                    <label className="text-slate-400 font-semibold block mb-1">Sender Email</label>
                    <input 
                      type="text" 
                      readOnly 
                      value="nirghoserp@gmail.com" 
                      className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-slate-300 font-mono"
                    />
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800 space-y-3">
                  <h4 className="font-bold text-sm text-white">Database & Multi-Tenant Backups</h4>
                  <div className="flex items-center justify-between p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs">
                    <div>
                      <p className="font-semibold text-white">Automated Daily Cloud Snapshot</p>
                      <p className="text-[11px] text-slate-400">Last successful backup: Today at 03:00 AM (Size: 4.8 GB)</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => showNotification("Initiated live manual backup snapshot")}
                      className="px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-bold transition text-xs"
                    >
                      Run Backup Now
                    </button>
                  </div>
                </div>
              </div>

            </div>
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
                onClick={() => {
                  handleUpdateLeadStatus(selectedLead.id, 'Converted');
                  setSelectedLead(null);
                }}
                className="px-4 py-2 rounded-xl bg-nirghos-gradient text-white text-xs font-bold hover:opacity-95 shadow-md shadow-sky-600/20"
              >
                Mark as Converted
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

            <form onSubmit={handleCreateTenant} className="space-y-3.5 text-xs">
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
                    <option value="Retail & Supermarket">Retail & Supermarket</option>
                    <option value="Textiles & Apparel">Textiles & Apparel</option>
                    <option value="Ceramics & Tiles">Ceramics & Tiles</option>
                    <option value="Chemicals & Fertilizer">Chemicals & Fertilizer</option>
                    <option value="Automobile & Auto Parts">Automobile & Auto Parts</option>
                    <option value="Jewellery & Gold">Jewellery & Gold</option>
                    <option value="Trading & Distribution">Trading & Distribution</option>
                  </select>
                </div>
                <div>
                  <label className="text-slate-400 font-semibold block mb-1">Subscription Plan</label>
                  <select
                    value={newTenant.plan}
                    onChange={(e) => setNewTenant({ ...newTenant, plan: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-sky-500"
                  >
                    <option value="Starter (₹999/mo)">Starter (₹999/mo)</option>
                    <option value="Growth (₹2,499/mo)">Growth (₹2,499/mo)</option>
                    <option value="Enterprise (₹5,999/mo)">Enterprise (₹5,999/mo)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-slate-400 font-semibold block mb-1">Subdomain Workspace URL</label>
                <div className="flex items-center">
                  <input
                    type="text"
                    placeholder="radhe"
                    value={newTenant.subdomain}
                    onChange={(e) => setNewTenant({ ...newTenant, subdomain: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-l-xl px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
                  />
                  <span className="bg-slate-850 border border-l-0 border-slate-800 rounded-r-xl px-3 py-2 text-slate-400 font-mono text-[11px]">
                    .nirghoserp.com
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddTenantModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-850 text-slate-400 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-nirghos-gradient text-white text-xs font-bold hover:opacity-95 shadow-md shadow-sky-600/20"
                >
                  Create Client Workspace
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------------ */}
      {/* MODAL 3: ADD / EDIT LANDING PAGE TEAM MEMBER                       */}
      {/* ------------------------------------------------------------------ */}
      {isTeamModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-950 border border-slate-800 rounded-3xl w-full max-w-lg p-6 space-y-5 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-white">
                  {editingTeamMember ? 'Edit Team Member' : 'Add Team Member to Website'}
                </h3>
                <p className="text-xs text-slate-400">
                  This profile will be displayed publicly on <span className="text-sky-400 font-mono">/team</span> (Team Nirghos)
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsTeamModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveTeamMember} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-400 font-semibold block mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Karan Trivedi"
                    value={teamForm.name}
                    onChange={(e) => setTeamForm({ ...teamForm, name: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
                  />
                </div>
                <div>
                  <label className="text-slate-400 font-semibold block mb-1">Role / Job Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Head of Textile Implementations"
                    value={teamForm.role}
                    onChange={(e) => setTeamForm({ ...teamForm, role: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-400 font-semibold block mb-1">Department Vertical</label>
                  <select
                    value={teamForm.dept}
                    onChange={(e) => setTeamForm({ ...teamForm, dept: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-sky-500"
                  >
                    <option value="Leadership">Leadership</option>
                    <option value="Engineering & AI">Engineering & AI</option>
                    <option value="ERP Implementation">ERP Implementation</option>
                    <option value="Customer Success & Consulting">Customer Success & Consulting</option>
                    <option value="Sales & Marketing">Sales & Marketing</option>
                  </select>
                </div>
                <div>
                  <label className="text-slate-400 font-semibold block mb-1">Experience / Highlight Tag</label>
                  <input
                    type="text"
                    placeholder="e.g. 12+ Years ERP Architecture"
                    value={teamForm.exp}
                    onChange={(e) => setTeamForm({ ...teamForm, exp: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
                  />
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
                    { label: 'Fuchsia', val: 'from-fuchsia-600 to-purple-700' }
                  ].map(c => (
                    <button
                      key={c.val}
                      type="button"
                      onClick={() => setTeamForm({ ...teamForm, avatarBg: c.val })}
                      className={`h-7 px-3 rounded-lg bg-gradient-to-r ${c.val} text-white font-bold text-[10px] transition cursor-pointer ${
                        teamForm.avatarBg === c.val ? 'ring-2 ring-white ring-offset-2 ring-offset-slate-950 scale-105' : 'opacity-70 hover:opacity-100'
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
                  placeholder="e.g. KT (auto-detected if empty)"
                  value={teamForm.initials}
                  onChange={(e) => setTeamForm({ ...teamForm, initials: e.target.value.toUpperCase() })}
                  className="w-full sm:w-40 bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 uppercase font-mono"
                />
              </div>

              <div>
                <label className="text-slate-400 font-semibold block mb-1">Biography / Summary</label>
                <textarea
                  rows={3}
                  placeholder="Brief description of their background, domain expertise, and contributions to Nirghos ERP..."
                  value={teamForm.bio}
                  onChange={(e) => setTeamForm({ ...teamForm, bio: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 leading-relaxed"
                />
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsTeamModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-850 text-slate-400 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-nirghos-gradient text-white text-xs font-bold hover:opacity-95 shadow-md shadow-sky-600/20"
                >
                  {editingTeamMember ? 'Update Member Profile' : 'Publish Member to Website'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ------------------------------------------------------------------ */}
      {/* MODAL 4: ADD / EDIT INTERNAL STAFF & ROLES                         */}
      {/* ------------------------------------------------------------------ */}
      {isStaffModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-950 border border-slate-800 rounded-3xl w-full max-w-lg p-6 space-y-5 shadow-2xl">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-white">
                  {editingStaff ? 'Edit Staff Member' : 'Add Internal Staff Member'}
                </h3>
                <p className="text-xs text-slate-400">
                  Assign administrative access and system permissions on Nirghos ERP
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsStaffModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveStaff} className="space-y-4 text-xs">
              <div>
                <label className="text-slate-400 font-semibold block mb-1">Staff Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Nirav Dave"
                  value={staffForm.name}
                  onChange={(e) => setStaffForm({ ...staffForm, name: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-400 font-semibold block mb-1">Internal Role / Designation *</label>
                  <select
                    value={staffForm.role}
                    onChange={(e) => setStaffForm({ ...staffForm, role: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-sky-500"
                  >
                    <option value="Super Admin & Owner">Super Admin & Owner</option>
                    <option value="Technical Support Head">Technical Support Head</option>
                    <option value="Sales & Growth Exec">Sales & Growth Exec</option>
                    <option value="Billing & Accounts Desk">Billing & Accounts Desk</option>
                    <option value="Cloud DevOps Engineer">Cloud DevOps Engineer</option>
                    <option value="Implementation Specialist">Implementation Specialist</option>
                  </select>
                </div>

                <div>
                  <label className="text-slate-400 font-semibold block mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. nirav@nirghoserp.com"
                    value={staffForm.email}
                    onChange={(e) => setStaffForm({ ...staffForm, email: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-slate-400 font-semibold block mb-1">Module Access Permission</label>
                  <select
                    value={staffForm.access}
                    onChange={(e) => setStaffForm({ ...staffForm, access: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-sky-500"
                  >
                    <option value="All Modules">All Modules (Full Super Admin)</option>
                    <option value="Tickets, Clients, Logs">Tickets, Clients, Logs (Support Desk)</option>
                    <option value="Leads, Inquiries, Demo">Leads, Inquiries, Demo (Sales)</option>
                    <option value="Subscriptions, Invoices">Subscriptions, Invoices (Finance)</option>
                  </select>
                </div>

                <div>
                  <label className="text-slate-400 font-semibold block mb-1">Account Status</label>
                  <select
                    value={staffForm.status}
                    onChange={(e) => setStaffForm({ ...staffForm, status: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-white focus:outline-none focus:border-sky-500"
                  >
                    <option value="Active">Active</option>
                    <option value="Suspended">Suspended</option>
                  </select>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsStaffModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-850 text-slate-400 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-nirghos-gradient text-white text-xs font-bold hover:opacity-95 shadow-md shadow-sky-600/20"
                >
                  {editingStaff ? 'Update Staff Member' : 'Create Staff Member'}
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
