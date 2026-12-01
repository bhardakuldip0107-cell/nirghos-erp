import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Boxes, 
  Search, 
  ArrowUpRight,
  Filter, 
  CheckCircle2, 
  SlidersHorizontal,
  ChevronRight,
  Layers
} from 'lucide-react';
import useIndustries from '../../hooks/useIndustries';
import DynamicIcon from '../../components/common/DynamicIcon';
import { useDemo } from '../../context/DemoContext';

const industryPreviewImages = {
  manufacturing: '/sectors/industrial-manufacturing.jpg',
  trading: '/industries/trading.jpg',
  retail: '/sectors/trade-commerce.jpg',
  construction: '/industries/construction.jpg',
  automobile: '/industries/automobile.jpg',
  textile: '/industries/textile.jpg',
  pharma: '/sectors/healthcare-life-sciences.jpg',
  'food-beverage': '/industries/food-beverage.jpg',
  logistics: '/industries/logistics.jpg',
  education: '/industries/education.jpg',
  hospital: '/industries/hospital.jpg',
  'hotel-restaurant': '/sectors/institutional-hospitality.jpg',
  'it-software': '/sectors/services-technology.jpg',
  'service-maintenance': '/industries/service-maintenance.jpg',
  agriculture: '/industries/agriculture.jpg',
  jewellery: '/industries/jewellery.jpg',
  chemical: '/industries/chemical.jpg',
  electronics: '/industries/electronics.jpg',
  printing: '/industries/printing.jpg',
  furniture: '/industries/furniture.jpg',
  ecommerce: '/industries/ecommerce.jpg',
  'export-import': '/industries/export-import.jpg',
  'oil-gas': '/sectors/energy-resources.jpg',
  'security-facility': '/industries/security-facility.jpg',
  'professional-services': '/sectors/accounting-erp.jpg'
};

export const Industries = () => {
  const { industries: industriesData, categories: industryCategories } = useIndustries();
  const { isAuthenticated, profile } = useDemo();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('id'); // 'id' | 'name' | 'category'
  const [activeSlug, setActiveSlug] = useState('manufacturing');

  // Filter and sort industries
  const filteredIndustries = useMemo(() => {
    const list = industriesData
      .filter((ind) => {
        const matchesCategory = selectedCategory === 'All' || ind.category === selectedCategory;
        const matchesSearch = searchQuery.trim() === '' || 
          ind.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          ind.shortDesc.toLowerCase().includes(searchQuery.toLowerCase()) ||
          ind.modules?.some(m => m.name.toLowerCase().includes(searchQuery.toLowerCase()));
        return matchesCategory && matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === 'name') return a.name.localeCompare(b.name);
        if (sortBy === 'category') return a.category.localeCompare(b.category);
        return a.id - b.id;
      });

    // If registered, pin their registered category to the top of the grid!
    if (isAuthenticated && profile?.slug) {
      return [...list].sort((a, b) => {
        if (a.slug === profile.slug) return -1;
        if (b.slug === profile.slug) return 1;
        return 0;
      });
    }

    return list;
  }, [industriesData, selectedCategory, searchQuery, sortBy, isAuthenticated, profile?.slug]);

  useEffect(() => {
    if (filteredIndustries.length > 0 && !filteredIndustries.some((i) => i.slug === activeSlug)) {
      setActiveSlug(filteredIndustries[0].slug);
    }
  }, [filteredIndustries, activeSlug]);

  const activeIndustry = filteredIndustries.find((i) => i.slug === activeSlug) || filteredIndustries[0];

  return (
    <div className="space-y-8 pt-10 pb-28">
      {/* Main Content Area */}
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 space-y-8">
        {/* Controls: Category Filter Tabs & Sorting Bar */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 p-4 sm:p-5 bg-white rounded-3xl border-2 border-slate-200/90 shadow-xl shadow-slate-200/70">
          
          {/* Categories Horizontal Scroll */}
          <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-1 md:pb-0">
            {industryCategories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all duration-200 border cursor-pointer ${
                  selectedCategory === category
                    ? 'bg-nirghos-gradient text-white border-nirghos-primary shadow-md shadow-sky-500/25'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-sky-300 hover:text-nirghos-primary'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Sorting Dropdown & Counter */}
          <div className="flex items-center justify-between md:justify-end gap-3 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-slate-100">
            <span className="text-xs text-slate-500 font-semibold">
              <strong>{filteredIndustries.length}</strong> of {industriesData.length} Solutions
            </span>

            <div className="flex items-center gap-1.5 text-xs text-slate-600 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200">
              <SlidersHorizontal className="w-3.5 h-3.5 text-slate-400" />
              <span className="font-semibold">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent font-bold text-navy-900 focus:outline-none cursor-pointer"
              >
                <option value="id">Official Number (1-25)</option>
                <option value="name">Alphabetical (A-Z)</option>
                <option value="category">Category</option>
              </select>
            </div>
          </div>

        </div>

        {/* 25 Industries Split Text-List + Live Preview (Option 4 - Card-Free) */}
        {filteredIndustries.length > 0 && activeIndustry && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-fadeIn">
            
            {/* Left Column: Clean Vertical Text List */}
            <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden">
              <div className="px-5 py-3.5 border-b border-slate-100 bg-slate-50/70 flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Select Industry ({filteredIndustries.length})
                </span>
                <span className="text-[11px] text-slate-400">Hover or click to preview</span>
              </div>
              <ul className="divide-y divide-slate-100 max-h-[580px] overflow-y-auto">
                {filteredIndustries.map((industry, idx) => {
                  const isActive = industry.slug === activeIndustry.slug;
                  return (
                    <li key={industry.slug}>
                      <Link
                        to={`/industries/${industry.slug}`}
                        onMouseEnter={() => setActiveSlug(industry.slug)}
                        onFocus={() => setActiveSlug(industry.slug)}
                        className={`w-full text-left px-5 py-3.5 flex items-center justify-between gap-3 transition-all cursor-pointer border-l-4 ${
                          isActive
                            ? 'bg-sky-50/80 border-nirghos-primary text-nirghos-primary'
                            : 'bg-white border-transparent hover:bg-slate-50 text-slate-700'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="font-mono text-[11px] text-slate-400 w-5 shrink-0">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span
                            className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                              isActive ? 'bg-nirghos-gradient text-white' : 'bg-slate-100 text-slate-500'
                            }`}
                          >
                            <DynamicIcon name={industry.icon} className="w-4 h-4" />
                          </span>
                          <span className={`text-sm truncate ${isActive ? 'font-bold' : 'font-medium'}`}>
                            {industry.name}
                          </span>
                        </div>
                        <ChevronRight className={`w-4 h-4 shrink-0 transition-transform ${isActive ? 'text-nirghos-primary translate-x-0.5' : 'text-slate-300'}`} />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Right Column: Live Sticky Preview Panel */}
            <div className="lg:col-span-7 lg:sticky lg:top-28 bg-white rounded-3xl border border-slate-200/90 shadow-lg overflow-hidden">
              <div className="relative aspect-[16/9] bg-slate-100 overflow-hidden">
                <img
                  key={activeIndustry.slug}
                  src={activeIndustry.image || industryPreviewImages[activeIndustry.slug] || '/sectors/industrial-manufacturing.jpg'}
                  alt={activeIndustry.name}
                  className="w-full h-full object-cover animate-fadeIn"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/20 to-transparent" />
                <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-end justify-between gap-4 text-white">
                  <div>
                    <span className="inline-block px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-[11px] font-bold uppercase tracking-wider mb-2">
                      {activeIndustry.category}
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                      {activeIndustry.name}
                    </h2>
                  </div>
                  {activeIndustry.stats?.[0] && (
                    <div className="rounded-xl bg-white/95 backdrop-blur-md text-slate-900 px-3.5 py-2 shadow-md">
                      <span className="text-sm font-bold text-emerald-600">{activeIndustry.stats[0].value}</span>{' '}
                      <span className="text-xs font-medium text-slate-600">{activeIndustry.stats[0].label}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 sm:gap-6">
                  <p className="text-slate-600 text-sm sm:text-base leading-relaxed flex-1">
                    {activeIndustry.fullDesc || activeIndustry.shortDesc}
                  </p>

                  <Link
                    to={`/industries/${activeIndustry.slug}`}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-nirghos-gradient hover:opacity-95 text-white font-bold text-sm shadow-md transition shrink-0 self-start"
                  >
                    <span>Explore {activeIndustry.name}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>

                {activeIndustry.modules?.length > 0 && (
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400 mb-3">
                      Core Modules Included
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {activeIndustry.modules.slice(0, 4).map((m) => (
                        <div key={m.code || m.name} className="flex items-center gap-2.5 text-sm text-slate-700 bg-slate-50 rounded-xl px-3.5 py-2.5 border border-slate-100">
                          <CheckCircle2 className="w-4 h-4 text-nirghos-primary shrink-0" />
                          <span className="font-medium truncate">{m.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

          </div>
        )}

        {/* Empty State */}
        {filteredIndustries.length === 0 && (
          <div className="text-center py-20 bg-white rounded-3xl border border-slate-200 p-8 space-y-4">
            <div className="w-16 h-16 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mx-auto">
              <Search className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-bold text-navy-900">No Industries Found</h3>
            <p className="text-sm text-slate-500 max-w-md mx-auto">
              No business vertical matched your criteria "{searchQuery}". Try clearing filters or search terms.
            </p>
            <button
              onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
              className="px-6 py-2.5 rounded-xl bg-navy-900 text-white text-xs font-bold hover:bg-navy-800 transition"
            >
              Reset All Filters
            </button>
          </div>
        )}

      </div>

    </div>
  );
};

export default Industries;
