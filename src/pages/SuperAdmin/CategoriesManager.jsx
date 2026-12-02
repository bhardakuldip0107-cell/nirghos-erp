import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus,
  Edit,
  Trash2,
  X,
  ExternalLink,
  RotateCcw,
  Layers,
  CheckCircle2,
  Sparkles,
  Tag
} from 'lucide-react';
import {
  saveStoredIndustries,
  resetStoredIndustries,
  getStoredIndustryCategories
} from '../../data/industries';
import { industryImages } from '../../data/industryImages';
import DynamicIcon from '../../components/common/DynamicIcon';
import { superAdminTheme as theme } from '../../superAdminTheme';

const ICON_OPTIONS = [
  'Factory', 'Store', 'Building2', 'ArrowLeftRight', 'Truck', 'Car', 'Shirt',
  'Pill', 'Utensils', 'GraduationCap', 'Stethoscope', 'Hotel', 'Laptop',
  'Wrench', 'Sprout', 'Gem', 'FlaskConical', 'Cpu', 'Printer', 'Armchair',
  'ShoppingBag', 'Globe', 'Flame', 'ShieldCheck', 'Briefcase', 'Boxes',
  'Package', 'Landmark', 'Scale', 'BarChart3'
];

const createDefaultFormState = () => ({
  name: '',
  slug: '',
  category: 'Trade & Commerce',
  customCategory: '',
  icon: 'Boxes',
  image: '',
  tagline: '',
  shortDesc: '',
  fullDesc: '',
  modules: [
    { name: 'Inventory & Stock Control', code: 'INV', icon: 'Boxes', desc: 'Real-time multi-warehouse stock tracking and automated reorder alerts.' },
    { name: 'Sales & Billing', code: 'BIL', icon: 'Receipt', desc: 'GST-ready invoicing, quotations, and customer payment tracking.' },
    { name: 'Finance & Accounting', code: 'FIN', icon: 'Landmark', desc: 'General ledger, bank reconciliation, and profit & loss reports.' }
  ],
  keyFeatures: [
    { title: 'Automated Workflow Management', desc: 'Streamline daily operations from order intake to final dispatch.' },
    { title: 'Real-Time Analytics & Reports', desc: 'Instant executive KPIs, margins, and branch-level visibility.' }
  ],
  benefits: [
    'Reduce manual data entry errors and save staff hours.',
    'Complete GST/tax compliance and audit-ready financial ledgers.'
  ],
  stats: [
    { label: 'Operational Efficiency', value: '+35%' },
    { label: 'Cost Reduction', value: '-22%' },
    { label: 'Order Accuracy', value: '99.4%' },
    { label: 'Reporting Speed', value: '3x Faster' }
  ]
});

const slugify = (val = '') =>
  val
    .toLowerCase()
    .trim()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

export const CategoriesManager = ({
  categories,
  setCategories,
  searchTerm,
  showNotification
}) => {
  const [sectorFilter, setSectorFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [sortBy, setSortBy] = useState('default');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [modalSection, setModalSection] = useState('basic'); // 'basic' | 'modules' | 'features'
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [form, setForm] = useState(() => createDefaultFormState());

  const sectorGroups = useMemo(
    () => getStoredIndustryCategories(categories),
    [categories]
  );

  const filteredList = useMemo(() => {
    const list = categories.filter((cat) => {
      const matchSector = sectorFilter === 'All' || cat.category === sectorFilter;
      const matchCategory = categoryFilter === 'All' || cat.slug === categoryFilter;
      if (!searchTerm) return matchSector && matchCategory;
      const q = searchTerm.toLowerCase();
      const matchQuery =
        cat.name?.toLowerCase().includes(q) ||
        cat.slug?.toLowerCase().includes(q) ||
        cat.category?.toLowerCase().includes(q) ||
        cat.shortDesc?.toLowerCase().includes(q) ||
        cat.modules?.some((m) => m.name?.toLowerCase().includes(q));
      return matchSector && matchCategory && matchQuery;
    });
    if (sortBy === 'name') {
      return [...list].sort((a, b) => (a.name || '').localeCompare(b.name || ''));
    }
    if (sortBy === 'modules') {
      return [...list].sort((a, b) => (b.modules?.length || 0) - (a.modules?.length || 0));
    }
    return list;
  }, [categories, sectorFilter, categoryFilter, sortBy, searchTerm]);

  const handleOpenAdd = () => {
    setEditingItem(null);
    setModalSection('basic');
    setShowAdvanced(false);
    setForm(createDefaultFormState());
    setIsModalOpen(true);
  };

  const handleOpenEdit = (cat) => {
    setEditingItem(cat);
    setModalSection('basic');
    setShowAdvanced(false);
    setForm({
      name: cat.name || '',
      slug: cat.slug || '',
      category: cat.category || 'Trade & Commerce',
      customCategory: '',
      icon: cat.icon || 'Boxes',
      image: cat.image || industryImages[cat.slug] || '',
      tagline: cat.tagline || '',
      shortDesc: cat.shortDesc || '',
      fullDesc: cat.fullDesc || '',
      modules: Array.isArray(cat.modules) && cat.modules.length > 0
        ? cat.modules.map((m) => ({ ...m }))
        : createDefaultFormState().modules,
      keyFeatures: Array.isArray(cat.keyFeatures) && cat.keyFeatures.length > 0
        ? cat.keyFeatures.map((f) => ({ ...f }))
        : createDefaultFormState().keyFeatures,
      benefits: Array.isArray(cat.benefits) && cat.benefits.length > 0
        ? [...cat.benefits]
        : createDefaultFormState().benefits,
      stats: Array.isArray(cat.stats) && cat.stats.length > 0
        ? cat.stats.map((s) => ({ ...s }))
        : createDefaultFormState().stats
    });
    setIsModalOpen(true);
  };

  const handleNameChange = (val) => {
    setForm((prev) => ({
      ...prev,
      name: val,
      slug: editingItem ? prev.slug : slugify(val)
    }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    const cleanName = form.name.trim();
    const cleanSlug = slugify(form.slug || cleanName) || `category-${Date.now()}`;
    if (!cleanName) {
      showNotification('Category name is required.');
      return;
    }

    const finalSector =
      form.category === '__custom__'
        ? form.customCategory.trim() || 'Services & Technology'
        : form.category;

    const duplicateSlug = categories.some(
      (c) =>
        c.slug === cleanSlug &&
        (!editingItem || c.slug !== editingItem.slug)
    );
    if (duplicateSlug) {
      showNotification(`Slug "${cleanSlug}" already exists. Please use a unique slug.`);
      return;
    }

    const cleanModules = form.modules
      .filter((m) => m.name.trim())
      .map((m) => ({
        name: m.name.trim(),
        code: (m.code || m.name.slice(0, 3)).toUpperCase().slice(0, 4),
        icon: m.icon || 'Boxes',
        desc: m.desc?.trim() || `${m.name.trim()} workflow module.`
      }));

    const cleanFeatures = form.keyFeatures
      .filter((f) => f.title.trim())
      .map((f) => ({
        title: f.title.trim(),
        desc: f.desc?.trim() || ''
      }));

    const cleanBenefits = form.benefits.map((b) => b.trim()).filter(Boolean);
    const cleanStats = form.stats
      .filter((s) => s.label.trim() && s.value.trim())
      .map((s) => ({ label: s.label.trim(), value: s.value.trim() }));

    if (editingItem) {
      const updated = categories.map((c) => {
        if (c.slug === editingItem.slug && c.id === editingItem.id) {
          return {
            ...c,
            name: cleanName,
            slug: cleanSlug,
            category: finalSector,
            icon: form.icon || 'Boxes',
            image: form.image.trim() || c.image || '',
            tagline: form.tagline.trim() || `Complete cloud ERP tailored for ${cleanName}.`,
            shortDesc: form.shortDesc.trim() || c.shortDesc,
            fullDesc: form.fullDesc.trim() || form.shortDesc.trim() || c.fullDesc,
            modules: cleanModules.length > 0 ? cleanModules : c.modules,
            keyFeatures: cleanFeatures.length > 0 ? cleanFeatures : c.keyFeatures,
            benefits: cleanBenefits.length > 0 ? cleanBenefits : c.benefits,
            stats: cleanStats.length > 0 ? cleanStats : c.stats
          };
        }
        return c;
      });
      setCategories(updated);
      saveStoredIndustries(updated);
      showNotification(`Category "${cleanName}" updated successfully!`);
    } else {
      const nextId =
        categories.reduce((max, c) => (c.id > max ? c.id : max), 0) + 1;
      const newCategory = {
        id: nextId,
        slug: cleanSlug,
        name: cleanName,
        category: finalSector,
        icon: form.icon || 'Boxes',
        image: form.image.trim() || '/sectors/industrial-manufacturing.jpg',
        shortDesc:
          form.shortDesc.trim() ||
          `Streamline operations, billing, inventory, and reporting for ${cleanName}.`,
        tagline:
          form.tagline.trim() ||
          `Complete cloud ERP platform tailored for ${cleanName}.`,
        fullDesc:
          form.fullDesc.trim() ||
          form.shortDesc.trim() ||
          `Engineered specifically for ${cleanName}, connecting billing, stock, compliance, and analytics in one unified ERP.`,
        stats: cleanStats,
        keyFeatures: cleanFeatures,
        modules: cleanModules,
        benefits: cleanBenefits,
        relatedSlugs: categories.slice(0, 4).map((c) => c.slug)
      };
      const updated = [newCategory, ...categories];
      setCategories(updated);
      saveStoredIndustries(updated);
      setSectorFilter('All');
      showNotification(`New category "${cleanName}" added!`);
    }

    setIsModalOpen(false);
  };

  const handleDelete = (cat) => {
    if (categories.length <= 1) {
      showNotification('At least 1 business category must remain active.');
      return;
    }
    if (!window.confirm(`Delete category "${cat.name}"? This will remove it from website & ERP dropdowns.`)) {
      return;
    }
    const updated = categories.filter((c) => c.slug !== cat.slug);
    setCategories(updated);
    saveStoredIndustries(updated);
    showNotification(`Category "${cat.name}" deleted.`);
  };

  const handleReset = () => {
    if (!window.confirm('Reset all categories back to the original 25 default industries?')) {
      return;
    }
    const defaults = resetStoredIndustries();
    setCategories(defaults);
    setSectorFilter('All');
    showNotification('Categories reset to original 25 industries.');
  };

  // Dynamic list helpers inside form
  const updateModuleRow = (idx, key, val) => {
    setForm((prev) => ({
      ...prev,
      modules: prev.modules.map((m, i) => (i === idx ? { ...m, [key]: val } : m))
    }));
  };

  const updateFeatureRow = (idx, key, val) => {
    setForm((prev) => ({
      ...prev,
      keyFeatures: prev.keyFeatures.map((f, i) => (i === idx ? { ...f, [key]: val } : f))
    }));
  };

  const updateStatRow = (idx, key, val) => {
    setForm((prev) => ({
      ...prev,
      stats: prev.stats.map((s, i) => (i === idx ? { ...s, [key]: val } : s))
    }));
  };

  return (
    <div className="space-y-6">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-white">Business Categories & Industries</h2>
            <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-sky-500/10 text-sky-400 border border-sky-400/20">
              {categories.length} Categories Active
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Add, edit, or delete business categories synced live with Website (<span className="text-sky-400 font-mono">/industries</span>) and ERP Onboarding
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            to="/industries"
            target="_blank"
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white text-xs font-semibold transition"
          >
            <span>View Live (/industries)</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>

          <button
            type="button"
            onClick={handleReset}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-amber-400 text-xs font-semibold transition cursor-pointer"
            title="Restore default 25 categories"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset 25 Defaults</span>
          </button>

          <button
            type="button"
            onClick={handleOpenAdd}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs transition cursor-pointer ${theme.buttons.primary}`}
          >
            <Plus className="w-4 h-4" />
            <span>Add Category</span>
          </button>
        </div>
      </div>

      {/* Sector Group Filter Pills + Category-wise Filter Dropdown */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-2 border-b border-slate-800">
        <div className="flex gap-2 overflow-x-auto pb-1 lg:pb-0">
          {sectorGroups.map((group) => {
            const count =
              group === 'All'
                ? categories.length
                : categories.filter((c) => c.category === group).length;
            return (
              <button
                key={group}
                type="button"
                onClick={() => { setSectorFilter(group); setCategoryFilter('All'); }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition whitespace-nowrap cursor-pointer ${
                  sectorFilter === group
                    ? 'bg-sky-500/20 text-sky-400 border border-sky-400/30'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900'
                }`}
              >
                {group} ({count})
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 shrink-0 text-xs">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5 text-slate-200 focus:outline-none focus:border-sky-500 cursor-pointer"
          >
            <option value="All">All Categories ({categories.length})</option>
            {categories.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5 text-slate-200 focus:outline-none focus:border-sky-500 cursor-pointer"
          >
            <option value="default">Sort: Default (#)</option>
            <option value="name">Sort: Name (A-Z)</option>
            <option value="modules">Sort: Most Modules</option>
          </select>
        </div>
      </div>

      {/* Category Cards Grid */}
      {filteredList.length === 0 ? (
        <div className={`p-10 rounded-2xl ${theme.card.bg} border ${theme.card.border} text-center space-y-2`}>
          <Layers className="w-8 h-8 text-slate-600 mx-auto" />
          <p className="text-sm font-semibold text-slate-300">No categories match your filter</p>
          <p className="text-xs text-slate-500">Try clearing search or click &quot;Add Category&quot; to create one.</p>
        </div>
      ) : (
        <div className="max-h-[calc(100vh-260px)] overflow-y-auto pr-1.5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredList.map((cat) => (
            <div
              key={cat.slug}
              className={`p-5 rounded-2xl ${theme.card.bg} border ${theme.card.border} ${theme.card.borderHover} ${theme.card.shadow} flex flex-col justify-between space-y-4 transition`}
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-11 h-11 rounded-2xl bg-sky-500/15 border border-sky-500/30 text-sky-400 flex items-center justify-center shrink-0">
                      <DynamicIcon name={cat.icon} className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] font-mono text-slate-500">#{cat.id}</span>
                        <span className="text-[10px] font-mono text-sky-400 truncate">/{cat.slug}</span>
                      </div>
                      <h3 className="font-bold text-sm text-white truncate">{cat.name}</h3>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-900 border border-slate-800 text-slate-300">
                    {cat.category}
                  </span>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                    {cat.modules?.length || 0} Modules
                  </span>
                </div>

                <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                  {cat.shortDesc}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-900 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => handleOpenEdit(cat)}
                    className="text-xs font-semibold px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 transition flex items-center gap-1 cursor-pointer"
                  >
                    <Edit className="w-3 h-3 text-sky-400" />
                    <span>Edit</span>
                  </button>

                  <Link
                    to={`/industries/${cat.slug}`}
                    target="_blank"
                    className="text-xs font-semibold px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition flex items-center gap-1"
                    title="View Category Page"
                  >
                    <ExternalLink className="w-3 h-3" />
                  </Link>
                </div>

                <button
                  type="button"
                  onClick={() => handleDelete(cat)}
                  className="text-xs font-semibold px-2.5 py-1.5 rounded-lg text-red-400 hover:bg-red-950/40 hover:text-red-300 transition flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ADD / EDIT CATEGORY MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className={`${theme.form.modalBg} border rounded-3xl w-full max-w-2xl p-6 space-y-5 shadow-2xl max-h-[90vh] overflow-y-auto`}>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-sky-400" />
                  <span>{editingItem ? `Edit Category: ${editingItem.name}` : 'Add New Business Category'}</span>
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Configure category info, ERP modules, features, and stats
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Internal Section Tabs (only visible in Advanced mode) */}
            {showAdvanced && (
              <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-2 text-xs">
                <div className="flex gap-2">
                  {[
                    { id: 'basic', label: '1. Basic Info & Descriptions' },
                    { id: 'modules', label: `2. ERP Modules (${form.modules.length})` },
                    { id: 'features', label: '3. Features, Benefits & Stats' }
                  ].map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setModalSection(t.id)}
                      className={`px-3 py-1.5 rounded-lg font-semibold transition cursor-pointer ${
                        modalSection === t.id
                          ? 'bg-sky-500/20 text-sky-400 border border-sky-400/30'
                          : 'text-slate-400 hover:text-white hover:bg-slate-900'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => { setShowAdvanced(false); setModalSection('basic'); }}
                  className="text-[11px] text-slate-400 hover:text-white underline cursor-pointer shrink-0"
                >
                  Simple View
                </button>
              </div>
            )}

            <form onSubmit={handleSave} className="space-y-4 text-xs">
              {modalSection === 'basic' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className={`${theme.form.label} block mb-1`}>Category Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Cold Storage & Warehousing"
                        value={form.name}
                        onChange={(e) => handleNameChange(e.target.value)}
                        className={`w-full ${theme.form.inputBg} border ${theme.form.inputBorder} rounded-xl px-3 py-2 ${theme.form.inputText} ${theme.form.inputFocus}`}
                      />
                    </div>
                    <div>
                      <label className={`${theme.form.label} block mb-1`}>URL Slug *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. cold-storage"
                        value={form.slug}
                        onChange={(e) => setForm({ ...form, slug: slugify(e.target.value) })}
                        className={`w-full ${theme.form.inputBg} border ${theme.form.inputBorder} rounded-xl px-3 py-2 ${theme.form.inputText} ${theme.form.inputFocus} font-mono`}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className={`${theme.form.label} block mb-1`}>Sector Group</label>
                      <select
                        value={form.category}
                        onChange={(e) => setForm({ ...form, category: e.target.value })}
                        className={`w-full ${theme.form.inputBg} border ${theme.form.inputBorder} rounded-xl px-3 py-2 ${theme.form.inputText} ${theme.form.inputFocus}`}
                      >
                        {sectorGroups
                          .filter((g) => g !== 'All')
                          .map((g) => (
                            <option key={g} value={g}>
                              {g}
                            </option>
                          ))}
                        <option value="__custom__">+ Add New Sector Group...</option>
                      </select>
                      {form.category === '__custom__' && (
                        <input
                          type="text"
                          placeholder="Enter new sector group name"
                          value={form.customCategory}
                          onChange={(e) => setForm({ ...form, customCategory: e.target.value })}
                          className={`mt-2 w-full ${theme.form.inputBg} border ${theme.form.inputBorder} rounded-xl px-3 py-2 ${theme.form.inputText} ${theme.form.inputFocus}`}
                        />
                      )}
                    </div>

                    <div>
                      <label className={`${theme.form.label} block mb-1`}>Display Icon</label>
                      <div className="flex items-center gap-2">
                        <div className="w-9 h-9 rounded-xl bg-sky-500/15 border border-sky-500/30 text-sky-400 flex items-center justify-center shrink-0">
                          <DynamicIcon name={form.icon} className="w-4 h-4" />
                        </div>
                        <select
                          value={form.icon}
                          onChange={(e) => setForm({ ...form, icon: e.target.value })}
                          className={`w-full ${theme.form.inputBg} border ${theme.form.inputBorder} rounded-xl px-3 py-2 ${theme.form.inputText} ${theme.form.inputFocus}`}
                        >
                          {ICON_OPTIONS.map((ic) => (
                            <option key={ic} value={ic}>
                              {ic}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className={`${theme.form.label} block mb-1`}>Short Description *</label>
                    <textarea
                      rows={2}
                      required
                      placeholder="Short summary shown on category cards..."
                      value={form.shortDesc}
                      onChange={(e) => setForm({ ...form, shortDesc: e.target.value })}
                      className={`w-full ${theme.form.inputBg} border ${theme.form.inputBorder} rounded-xl px-3 py-2 ${theme.form.inputText} ${theme.form.inputFocus}`}
                    />
                  </div>

                  {!showAdvanced && (
                    <button
                      type="button"
                      onClick={() => setShowAdvanced(true)}
                      className="w-full py-2 px-3 rounded-xl bg-slate-900/70 hover:bg-slate-900 border border-dashed border-slate-700 text-sky-400 text-xs font-semibold transition cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Advanced Options (Slug, Image, ERP Modules, Features & Stats)</span>
                    </button>
                  )}

                  {showAdvanced && (
                    <>
                      <div>
                        <label className={`${theme.form.label} block mb-1`}>Banner Image Path / URL (Optional)</label>
                        <input
                          type="text"
                          placeholder="/sectors/industrial-manufacturing.jpg or https://..."
                          value={form.image}
                          onChange={(e) => setForm({ ...form, image: e.target.value })}
                          className={`w-full ${theme.form.inputBg} border ${theme.form.inputBorder} rounded-xl px-3 py-2 ${theme.form.inputText} ${theme.form.inputFocus} font-mono`}
                        />
                      </div>

                      <div>
                        <label className={`${theme.form.label} block mb-1`}>Tagline (1-Line Headline)</label>
                        <input
                          type="text"
                          placeholder="e.g. Precision operations and temperature-logged warehousing."
                          value={form.tagline}
                          onChange={(e) => setForm({ ...form, tagline: e.target.value })}
                          className={`w-full ${theme.form.inputBg} border ${theme.form.inputBorder} rounded-xl px-3 py-2 ${theme.form.inputText} ${theme.form.inputFocus}`}
                        />
                      </div>

                      <div>
                        <label className={`${theme.form.label} block mb-1`}>Full Description</label>
                        <textarea
                          rows={3}
                          placeholder="Detailed overview shown on the industry solution page..."
                          value={form.fullDesc}
                          onChange={(e) => setForm({ ...form, fullDesc: e.target.value })}
                          className={`w-full ${theme.form.inputBg} border ${theme.form.inputBorder} rounded-xl px-3 py-2 ${theme.form.inputText} ${theme.form.inputFocus}`}
                        />
                      </div>
                    </>
                  )}
                </div>
              )}

              {modalSection === 'modules' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-300 font-semibold">ERP Modules for this Category</span>
                    <button
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({
                          ...prev,
                          modules: [...prev.modules, { name: '', code: 'MOD', icon: 'Boxes', desc: '' }]
                        }))
                      }
                      className="px-2.5 py-1 rounded-lg bg-sky-500/20 text-sky-400 border border-sky-400/30 font-semibold hover:bg-sky-500/30 cursor-pointer flex items-center gap-1"
                    >
                      <Plus className="w-3.5 h-3.5" /> Add Module
                    </button>
                  </div>

                  <div className="space-y-2.5 max-h-[340px] overflow-y-auto pr-1">
                    {form.modules.map((mod, idx) => (
                      <div key={idx} className="p-3 rounded-xl bg-slate-900/70 border border-slate-800 space-y-2">
                        <div className="grid grid-cols-12 gap-2 items-center">
                          <input
                            type="text"
                            placeholder="Module Name"
                            value={mod.name}
                            onChange={(e) => updateModuleRow(idx, 'name', e.target.value)}
                            className="col-span-5 bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-white"
                          />
                          <input
                            type="text"
                            placeholder="Code"
                            value={mod.code}
                            onChange={(e) => updateModuleRow(idx, 'code', e.target.value)}
                            className="col-span-2 bg-slate-950 border border-slate-800 rounded-lg px-2 py-1.5 text-white font-mono uppercase"
                          />
                          <select
                            value={mod.icon}
                            onChange={(e) => updateModuleRow(idx, 'icon', e.target.value)}
                            className="col-span-4 bg-slate-950 border border-slate-800 rounded-lg px-2 py-1.5 text-white"
                          >
                            {ICON_OPTIONS.map((ic) => (
                              <option key={ic} value={ic}>{ic}</option>
                            ))}
                          </select>
                          <button
                            type="button"
                            onClick={() =>
                              setForm((prev) => ({
                                ...prev,
                                modules: prev.modules.filter((_, i) => i !== idx)
                              }))
                            }
                            className="col-span-1 text-red-400 hover:text-red-300 flex justify-center cursor-pointer"
                            title="Remove module"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <input
                          type="text"
                          placeholder="Module description..."
                          value={mod.desc}
                          onChange={(e) => updateModuleRow(idx, 'desc', e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-slate-300"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {modalSection === 'features' && (
                <div className="space-y-4 max-h-[380px] overflow-y-auto pr-1">
                  {/* Key Features */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-300 font-semibold">Key Features</span>
                      <button
                        type="button"
                        onClick={() =>
                          setForm((prev) => ({
                            ...prev,
                            keyFeatures: [...prev.keyFeatures, { title: '', desc: '' }]
                          }))
                        }
                        className="px-2 py-1 rounded-lg bg-sky-500/20 text-sky-400 border border-sky-400/30 font-semibold cursor-pointer"
                      >
                        + Add Feature
                      </button>
                    </div>
                    {form.keyFeatures.map((feat, idx) => (
                      <div key={idx} className="p-2.5 rounded-xl bg-slate-900/70 border border-slate-800 space-y-1.5">
                        <div className="flex gap-2">
                          <input
                            type="text"
                            placeholder="Feature Title"
                            value={feat.title}
                            onChange={(e) => updateFeatureRow(idx, 'title', e.target.value)}
                            className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-white"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              setForm((prev) => ({
                                ...prev,
                                keyFeatures: prev.keyFeatures.filter((_, i) => i !== idx)
                              }))
                            }
                            className="text-red-400 hover:text-red-300 px-1 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <input
                          type="text"
                          placeholder="Feature Description"
                          value={feat.desc}
                          onChange={(e) => updateFeatureRow(idx, 'desc', e.target.value)}
                          className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2.5 py-1.5 text-slate-300"
                        />
                      </div>
                    ))}
                  </div>

                  {/* Benefits */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-300 font-semibold">Key Benefits</span>
                      <button
                        type="button"
                        onClick={() => setForm((prev) => ({ ...prev, benefits: [...prev.benefits, ''] }))}
                        className="px-2 py-1 rounded-lg bg-sky-500/20 text-sky-400 border border-sky-400/30 font-semibold cursor-pointer"
                      >
                        + Add Benefit
                      </button>
                    </div>
                    {form.benefits.map((b, idx) => (
                      <div key={idx} className="flex gap-2">
                        <input
                          type="text"
                          placeholder="Benefit statement..."
                          value={b}
                          onChange={(e) =>
                            setForm((prev) => ({
                              ...prev,
                              benefits: prev.benefits.map((item, i) => (i === idx ? e.target.value : item))
                            }))
                          }
                          className="flex-1 bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1.5 text-white"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setForm((prev) => ({
                              ...prev,
                              benefits: prev.benefits.filter((_, i) => i !== idx)
                            }))
                          }
                          className="text-red-400 hover:text-red-300 px-1 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Stats */}
                  <div className="space-y-2">
                    <span className="text-slate-300 font-semibold block">Benchmark Stats</span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {form.stats.map((st, idx) => (
                        <div key={idx} className="flex gap-1.5 bg-slate-900/70 p-2 rounded-xl border border-slate-800">
                          <input
                            type="text"
                            placeholder="Metric Label"
                            value={st.label}
                            onChange={(e) => updateStatRow(idx, 'label', e.target.value)}
                            className="flex-1 min-w-0 bg-slate-950 border border-slate-800 rounded-lg px-2 py-1 text-white"
                          />
                          <input
                            type="text"
                            placeholder="+35%"
                            value={st.value}
                            onChange={(e) => updateStatRow(idx, 'value', e.target.value)}
                            className="w-20 bg-slate-950 border border-slate-800 rounded-lg px-2 py-1 text-emerald-400 font-bold"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <div className="pt-3 border-t border-slate-800 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className={`px-5 py-2 rounded-xl text-xs cursor-pointer ${theme.buttons.primary}`}
                >
                  {editingItem ? 'Update Category' : 'Save Category'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CategoriesManager;
