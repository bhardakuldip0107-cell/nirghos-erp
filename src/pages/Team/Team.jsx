import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Users, 
  Sparkles, 
  ChevronRight, 
  ArrowRight, 
  CheckCircle2, 
  Briefcase, 
  Mail, 
  Award,
  ShieldCheck,
  Zap,
  Building2
} from 'lucide-react';
import DemoModal from '../../components/common/DemoModal';
import { getTeamMembers } from '../../data/teamData';

export const Team = () => {
  const [selectedDept, setSelectedDept] = useState('All');
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const [teamMembers, setTeamMembers] = useState(() => getTeamMembers());

  useEffect(() => {
    const handleUpdate = () => {
      setTeamMembers(getTeamMembers());
    };
    window.addEventListener('nirghos_team_updated', handleUpdate);
    window.addEventListener('storage', handleUpdate);
    return () => {
      window.removeEventListener('nirghos_team_updated', handleUpdate);
      window.removeEventListener('storage', handleUpdate);
    };
  }, []);

  const departments = ['All', 'Leadership', 'Engineering & AI', 'ERP Implementation', 'Customer Success & Consulting', 'Sales & Marketing'];

  const filteredTeam = selectedDept === 'All'
    ? teamMembers
    : teamMembers.filter(m => m.dept === selectedDept);

  return (
    <div className="space-y-20 pb-28">
      
      {/* ========================================================================= */}
      {/* 1. HERO BANNER (Clean Light Sky Split Theme)                              */}
      {/* ========================================================================= */}
      <section className="relative bg-gradient-to-b from-sky-50/80 via-white to-white pt-12 pb-20 sm:pt-14 sm:pb-24 border-b border-slate-200/80 overflow-hidden">
        <div className="absolute inset-0 opacity-45 bg-grid-pattern pointer-events-none"></div>
        <div className="absolute -top-24 right-0 w-[500px] h-[350px] bg-sky-200/25 rounded-full blur-3xl pointer-events-none"></div>

        <div className="relative max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-xs text-slate-500 mb-6">
            <Link to="/" className="hover:text-nirghos-primary transition">Home</Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-nirghos-primary font-semibold">Team Nirghos</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-50 border border-sky-200/80 text-nirghos-primary text-xs font-bold uppercase tracking-wider">
                <Users className="w-3.5 h-3.5" />
                <span>Team Nirghos</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 leading-[1.12]">
                A Team of <span className="text-nirghos-primary">Believers, Thinkers</span> &amp; Creators.
              </h1>

              <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl">
                We are a passionate collective of ERP architects, deeptech software engineers, industry domain veterans, and customer champions united by one audacious mission: making enterprise operations effortlessly intelligent.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  to="/careers"
                  className="px-7 py-3.5 rounded-full bg-nirghos-gradient text-white font-bold text-sm hover:opacity-95 shadow-lg shadow-sky-500/25 transition-all flex items-center gap-2"
                >
                  <span>Join Our Team</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => setIsDemoModalOpen(true)}
                  className="px-7 py-3.5 rounded-full bg-white hover:bg-sky-50 text-nirghos-primary font-bold text-sm border border-sky-200 transition-all flex items-center gap-2 cursor-pointer"
                >
                  <span>Book a Demo</span>
                  <Sparkles className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden border border-slate-200/90 shadow-xl bg-white p-2">
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden">
                  <img
                    src="/about-team.jpg"
                    alt="Team Nirghos Leadership and Engineers"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/75 via-slate-900/15 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 text-white">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-sky-300">25+ Years Experience</p>
                      <p className="text-base font-bold">ERP Architects &amp; Domain Experts</p>
                    </div>
                    <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-semibold border border-white/20">
                      120+ Members
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 2. TEAM STATS & OVERVIEW                                                  */}
      {/* ========================================================================= */}
      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 -mt-10 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-xl">
          <div className="text-center p-4 border-r last:border-none border-slate-100">
            <div className="text-3xl sm:text-4xl font-black text-nirghos-primary">120+</div>
            <div className="text-xs text-slate-500 font-semibold mt-1">Engineers & Creators</div>
          </div>
          <div className="text-center p-4 border-r last:border-none border-slate-100">
            <div className="text-3xl sm:text-4xl font-black text-sky-600">25+</div>
            <div className="text-xs text-slate-500 font-semibold mt-1">Industry Blueprints</div>
          </div>
          <div className="text-center p-4 border-r last:border-none border-slate-100">
            <div className="text-3xl sm:text-4xl font-black text-emerald-600">40%</div>
            <div className="text-xs text-slate-500 font-semibold mt-1">Women in Leadership</div>
          </div>
          <div className="text-center p-4">
            <div className="text-3xl sm:text-4xl font-black text-indigo-600">12+ Yrs</div>
            <div className="text-xs text-slate-500 font-semibold mt-1">Avg Enterprise Domain Exp</div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. TEAM MEMBERS DIRECTORY WITH DEPT FILTERS                               */}
      {/* ========================================================================= */}
      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12 space-y-10">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="text-xs font-black uppercase tracking-wider text-nirghos-primary mb-2">
              People Behind Nirghos
            </div>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900">
              Meet Our Specialists
            </h2>
          </div>

          {/* Department Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-2xl bg-slate-100 border border-slate-200">
            {departments.map((dept) => (
              <button
                key={dept}
                type="button"
                onClick={() => setSelectedDept(dept)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  selectedDept === dept
                    ? 'bg-nirghos-gradient text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white'
                }`}
              >
                {dept}
              </button>
            ))}
          </div>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredTeam.map((member) => (
            <div
              key={member.name}
              className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between group space-y-4"
            >
              <div className="space-y-4">
                {/* Initials Avatar */}
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${member.avatarBg} text-white font-black text-xl flex items-center justify-center shadow-md group-hover:scale-105 transition-transform`}>
                  {member.initials}
                </div>

                <div>
                  <h3 className="text-lg font-black text-slate-900 group-hover:text-nirghos-primary transition-colors">
                    {member.name}
                  </h3>
                  <div className="text-xs font-bold text-nirghos-primary mt-0.5">
                    {member.role}
                  </div>
                  <div className="text-[11px] font-semibold text-slate-400 mt-0.5">
                    {member.exp}
                  </div>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed line-clamp-3 break-words overflow-hidden">
                  {member.bio}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 text-[10px] font-bold">
                  {member.dept}
                </span>
                <span className="text-nirghos-primary font-bold hover:underline cursor-pointer flex items-center gap-1">
                  <span>Connect</span>
                  <ArrowRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          ))}
        </div>

      </section>

      {/* ========================================================================= */}
      {/* 4. CAREERS CALLOUT                                                        */}
      {/* ========================================================================= */}
      <section className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-12">
        <div className="p-10 sm:p-14 rounded-3xl bg-gradient-to-r from-slate-900 via-navy-950 to-slate-900 text-white flex flex-col md:flex-row items-center justify-between gap-8 border border-slate-800 shadow-xl">
          <div className="space-y-3 max-w-2xl text-center md:text-left">
            <span className="text-xs font-black uppercase tracking-wider text-nirghos-primary px-3.5 py-1 rounded-full bg-white/10 border border-white/20">
              We Are Hiring
            </span>
            <h3 className="text-2xl sm:text-4xl font-black">
              Want to Build the Future of ERP With Us?
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              We are expanding across Engineering, Distributed Systems, AI Research, ERP Solutions Consulting, and Product Design.
            </p>
          </div>

          <div className="shrink-0">
            <Link
              to="/careers"
              className="px-8 py-4 rounded-full bg-nirghos-gradient hover:opacity-95 text-white font-bold text-sm shadow-md transition-all flex items-center gap-2"
            >
              <span>View Open Roles</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Demo Modal */}
      <DemoModal
        isOpen={isDemoModalOpen}
        onClose={() => setIsDemoModalOpen(false)}
        type="book-demo"
      />

    </div>
  );
};

export default Team;
