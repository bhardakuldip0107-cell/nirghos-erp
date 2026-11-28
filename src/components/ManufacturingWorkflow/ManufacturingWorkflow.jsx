import React, { useState } from 'react';
import {
  BarChart3,
  Laptop,
  Settings,
  Users,
  ShieldCheck,
  ShoppingCart,
  Boxes,
  Headphones,
  Wrench,
  Landmark,
  FileSpreadsheet
} from 'lucide-react';

const nodes = [
  {
    id: 'crm',
    title: 'CRM / Sales',
    bullets: ['Manage sales more effectively', '360-degree view of customers'],
    icon: BarChart3,
    color: 'from-blue-600 to-indigo-700',
    ring: 'ring-blue-100',
    x: 13,
    y: 16
  },
  {
    id: 'design',
    title: 'Design / Engineering',
    bullets: ['Easily expand multi-level of BOM', 'Auto-record pricing & quantities'],
    icon: Laptop,
    color: 'from-rose-600 to-red-700',
    ring: 'ring-rose-100',
    x: 38,
    y: 16
  },
  {
    id: 'planning',
    title: 'Planning / Production',
    bullets: ['Generate orders through MRP', 'Better procurement management'],
    icon: Settings,
    color: 'from-rose-500 to-rose-700',
    ring: 'ring-rose-100',
    x: 63,
    y: 16
  },
  {
    id: 'jobwork',
    title: 'Job-work / Sub-contract',
    bullets: ['Accurate third-party stock data', 'Analyse job work order status'],
    icon: Users,
    color: 'from-amber-500 to-orange-600',
    ring: 'ring-amber-100',
    x: 87,
    y: 16
  },
  {
    id: 'qc',
    title: 'Quality Control',
    bullets: ['Product meets all defined standards', 'Process inspection reports'],
    icon: ShieldCheck,
    color: 'from-sky-500 to-blue-700',
    ring: 'ring-sky-100',
    x: 26,
    y: 49
  },
  {
    id: 'purchase',
    title: 'Purchase',
    bullets: ['Reduces manual data entry', 'Reduces procurement process time'],
    icon: ShoppingCart,
    color: 'from-blue-600 to-indigo-700',
    ring: 'ring-blue-100',
    x: 50,
    y: 49
  },
  {
    id: 'inventory',
    title: 'Inventory',
    bullets: ['Better control & safety of stock', 'More organized warehouse / store'],
    icon: Boxes,
    color: 'from-sky-600 to-blue-800',
    ring: 'ring-sky-100',
    x: 75,
    y: 49
  },
  {
    id: 'erection',
    title: 'Erection & Commissioning',
    bullets: ['Complaint monitoring & analysis', 'Operation & Maintenance'],
    icon: Headphones,
    color: 'from-orange-500 to-amber-600',
    ring: 'ring-orange-100',
    x: 13,
    y: 83
  },
  {
    id: 'maintenance',
    title: 'Maintenance Management',
    bullets: ['Preventive task management', 'Breakdown task management'],
    icon: Wrench,
    color: 'from-rose-600 to-red-700',
    ring: 'ring-rose-100',
    x: 38,
    y: 83
  },
  {
    id: 'asset',
    title: 'Asset Management',
    bullets: ['Conduct audits to verify assets', 'Calculate & track depreciation'],
    icon: Landmark,
    color: 'from-rose-500 to-red-700',
    ring: 'ring-rose-100',
    x: 63,
    y: 83
  },
  {
    id: 'finance',
    title: 'Finance & Controlling',
    bullets: ['Control over financial reports', 'Profit / Loss tracking'],
    icon: FileSpreadsheet,
    color: 'from-blue-600 to-indigo-800',
    ring: 'ring-blue-100',
    x: 87,
    y: 83
  }
];

// Coordinates in 1000 x 520 SVG space matching the node percentages above
const arrows = [
  // Top horizontal flow
  { id: 'crm-design', d: 'M 178 62 L 332 62', bi: false, dur: '2.2s' },
  { id: 'design-plan', d: 'M 428 62 L 582 62', bi: false, dur: '2.2s' },
  { id: 'plan-job', d: 'M 678 62 L 822 62', bi: true, dur: '2.4s' },

  // Vertical left: CRM <-> Erection
  { id: 'crm-erec', d: 'M 130 112 L 130 385', bi: true, dur: '3.2s' },

  // Design -> QC & Planning <-> Purchase
  { id: 'design-qc', d: 'M 475 88 L 475 206 L 310 206', bi: true, dur: '3.0s' },
  { id: 'plan-purch', d: 'M 555 102 L 500 102 L 500 185', bi: true, dur: '2.6s' },

  // Middle horizontal: QC <-> Purchase <-> Inventory
  { id: 'qc-purch', d: 'M 310 232 L 452 232', bi: true, dur: '2.1s' },
  { id: 'purch-inv', d: 'M 548 232 L 702 232', bi: true, dur: '2.1s' },

  // Planning <-> Inventory & Job-work <-> Inventory
  { id: 'plan-inv', d: 'M 675 96 L 750 96 L 750 185', bi: true, dur: '2.8s' },
  { id: 'job-inv', d: 'M 870 112 L 870 222 L 798 222', bi: true, dur: '2.9s' },

  // Inventory -> Asset & Inventory -> Finance
  { id: 'inv-asset', d: 'M 702 260 L 630 260 L 630 385', bi: true, dur: '3.0s' },
  { id: 'inv-fin', d: 'M 798 250 L 870 250 L 870 385', bi: true, dur: '3.0s' },

  // Bottom horizontal: Maintenance <-> Asset <-> Finance
  { id: 'maint-asset', d: 'M 428 408 L 582 408', bi: true, dur: '2.3s' },
  { id: 'asset-fin', d: 'M 678 408 L 822 408', bi: true, dur: '2.3s' }
];

export const ManufacturingWorkflow = () => {
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <div className="rounded-3xl bg-white border border-slate-200/90 shadow-lg p-4 sm:p-6 overflow-x-auto">
      <div className="relative min-w-[820px] w-full aspect-[1000/520] select-none">
        {/* Subtle decorative background gears */}
        <div className="pointer-events-none absolute left-10 bottom-14 w-36 h-36 rounded-full border-4 border-dashed border-slate-100 animate-[spin_60s_linear_infinite]" />
        <div className="pointer-events-none absolute right-14 top-12 w-28 h-28 rounded-full border-4 border-dashed border-sky-100/70 animate-[spin_45s_linear_infinite_reverse]" />

        {/* Animated SVG Arrows Layer */}
        <svg
          viewBox="0 0 1000 520"
          className="absolute inset-0 w-full h-full pointer-events-none"
          fill="none"
        >
          <defs>
            <marker
              id="wf-arrow-end"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto"
            >
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#0047AB" />
            </marker>
            <marker
              id="wf-arrow-start"
              viewBox="0 0 10 10"
              refX="2"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto"
            >
              <path d="M 10 1.5 L 1.5 5 L 10 8.5 z" fill="#0047AB" />
            </marker>
          </defs>

          {arrows.map((a) => (
            <g key={a.id}>
              {/* Base solid subtle guide */}
              <path
                d={a.d}
                stroke="#cbd5e1"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Animated flowing dashed line in arrow direction */}
              <path
                d={a.d}
                stroke="#0047AB"
                strokeWidth="1.85"
                strokeDasharray="6 6"
                strokeLinecap="round"
                strokeLinejoin="round"
                markerEnd="url(#wf-arrow-end)"
                markerStart={a.bi ? 'url(#wf-arrow-start)' : undefined}
                className="animate-dash-flow opacity-85"
              />
              {/* Continuously moving glowing data pulse along the arrow */}
              <circle r="3.5" fill="#00AEEF">
                <animateMotion dur={a.dur} repeatCount="indefinite" path={a.d} />
              </circle>
            </g>
          ))}
        </svg>

        {/* 11 Interactive Department Nodes */}
        {nodes.map((node) => {
          const Icon = node.icon;
          const isHovered = hoveredId === node.id;
          return (
            <div
              key={node.id}
              onMouseEnter={() => setHoveredId(node.id)}
              onMouseLeave={() => setHoveredId(null)}
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 w-[195px] flex flex-col items-center text-center group cursor-default z-10"
            >
              <div
                className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${node.color} text-white flex items-center justify-center shadow-md ring-4 ${node.ring} transition-transform duration-300 ${
                  isHovered ? 'scale-110 -translate-y-1 shadow-lg' : ''
                }`}
              >
                <Icon className="w-5 h-5" />
              </div>
              <p className="mt-2 text-xs font-bold text-slate-900 leading-tight">
                {node.title}
              </p>
              <ul className="mt-1 space-y-0.5 text-[10px] text-slate-500 leading-snug">
                {node.bullets.map((b) => (
                  <li key={b}>• {b}</li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ManufacturingWorkflow;
