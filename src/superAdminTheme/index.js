// =========================================================================
// Super Admin Dedicated Theme & Color Palette Controller
// Modify any color here to update the entire Super Admin UI instantly
// =========================================================================

export const superAdminTheme = {
  // Main Layout Backgrounds
  layout: {
    bg: 'bg-slate-900',           // Main page background
    text: 'text-slate-100',       // Default font color
    font: 'font-sans antialiased'
  },

  // Sidebar Styling
  sidebar: {
    bg: 'bg-slate-950',
    border: 'border-slate-800/80',
    navItemDefault: 'text-slate-400 hover:text-slate-100 hover:bg-slate-900',
    navItemActive: 'bg-nirghos-gradient text-white shadow-lg shadow-sky-600/20 font-bold',
    badge: 'bg-nirghos-electric/20 text-sky-400 border border-sky-400/30'
  },

  // Top Header Bar
  header: {
    bg: 'bg-slate-950/90',
    border: 'border-slate-800/80',
    breadcrumb: 'text-white',
    subtitle: 'text-slate-400'
  },

  // Card & Container Containers
  card: {
    bg: 'bg-slate-950',
    bgGradient: 'bg-gradient-to-b from-slate-900/90 to-slate-950',
    border: 'border-slate-800/80',
    borderHover: 'hover:border-sky-500/40',
    shadow: 'shadow-md shadow-black/40',
    innerBox: 'bg-slate-900/60 border-slate-800/60'
  },

  // Form Inputs & Modals
  form: {
    inputBg: 'bg-slate-900',
    inputBorder: 'border-slate-800',
    inputFocus: 'focus:border-sky-500 focus:outline-none',
    inputText: 'text-white',
    label: 'text-slate-400 font-semibold',
    modalBg: 'bg-slate-950 border-slate-800 text-white'
  },

  // Tables
  table: {
    headerBorder: 'border-slate-800 text-slate-400',
    rowBorder: 'divide-slate-800/60',
    rowHover: 'hover:bg-slate-900/40',
    cellText: 'text-slate-200'
  },

  // Primary Accent & Gradient Buttons
  buttons: {
    primary: 'bg-nirghos-gradient text-white hover:opacity-95 shadow-md shadow-sky-600/20 font-bold',
    secondary: 'bg-slate-900 hover:bg-slate-850 text-slate-300 border border-slate-800 font-semibold',
    danger: 'bg-red-950/40 border border-red-900/60 text-red-400 hover:bg-red-900/40',
    success: 'bg-emerald-500/15 border border-emerald-400/30 text-emerald-400 hover:bg-emerald-500/25',
    info: 'bg-sky-500/15 border border-sky-400/30 text-sky-400 hover:bg-sky-500/25'
  },

  // Status & Priority Badges
  badges: {
    active: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    converted: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    resolved: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    high: 'bg-red-50 text-red-700 border-red-200',
    lost: 'bg-red-50 text-red-700 border-red-200',
    new: 'bg-sky-50 text-sky-700 border-sky-200',
    contacted: 'bg-blue-50 text-blue-700 border-blue-200',
    inProgress: 'bg-blue-50 text-blue-700 border-blue-200',
    suspended: 'bg-amber-50 text-amber-700 border-amber-200',
    open: 'bg-amber-50 text-amber-700 border-amber-200',
    defaultBadge: 'bg-slate-50 text-slate-700 border-slate-200'
  }
};

export default superAdminTheme;
