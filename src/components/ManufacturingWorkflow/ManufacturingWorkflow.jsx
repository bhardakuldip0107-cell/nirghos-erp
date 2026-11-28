import React, { useState } from 'react';

const nodes = [
  {
    id: 'crm',
    title: 'CRM / Sales',
    bullets: ['Manage sales more effectively', '360-degree view of customers'],
    img: '/workflow/crm.png',
    x: 12.5,
    y: 16
  },
  {
    id: 'design',
    title: 'Design / Engineering',
    bullets: ['Easily expand multi-level of BOM', 'Automatically record pricing and quantities for the product'],
    img: '/workflow/design.png',
    x: 37.5,
    y: 16
  },
  {
    id: 'planning',
    title: 'Planning / Production',
    bullets: ['Generate orders through MRP', 'Better procurement management'],
    img: '/workflow/planning.png',
    x: 63,
    y: 16
  },
  {
    id: 'jobwork',
    title: 'Job-work / Sub-contract',
    bullets: ['Provide accurate data of third party stock', 'Analyse the job work order status'],
    img: '/workflow/jobwork.png',
    x: 87.5,
    y: 16
  },
  {
    id: 'qc',
    title: 'Quality Control',
    bullets: ['Manufactured product meets all the standards defined', 'Process Inspection reports'],
    img: '/workflow/qc.png',
    x: 26,
    y: 49
  },
  {
    id: 'purchase',
    title: 'Purchase',
    bullets: ['Reduces the manual data entry', 'Reduces the procurement process time'],
    img: '/workflow/purchase.png',
    x: 50,
    y: 49
  },
  {
    id: 'inventory',
    title: 'Inventory',
    bullets: ['Better control and safety of your inventory', 'A More Organized Warehouse / Store'],
    img: '/workflow/inventory.png',
    x: 75,
    y: 49
  },
  {
    id: 'erection',
    title: 'Erection and Commissioning',
    bullets: ['Customer complaint monitoring and analysis', 'Operation & Maintenance'],
    img: '/workflow/erection.png',
    x: 12.5,
    y: 83
  },
  {
    id: 'maintenance',
    title: 'Maintenance Management',
    bullets: ['Preventive task management', 'Breakdown task management'],
    img: '/workflow/maintenance.png',
    x: 37.5,
    y: 83
  },
  {
    id: 'asset',
    title: 'Asset Management',
    bullets: ['Conduct audits to verify asset', 'Calculate and track depreciation'],
    img: '/workflow/asset.png',
    x: 63,
    y: 83
  },
  {
    id: 'finance',
    title: 'Finance & Controlling',
    bullets: ['Control over financial reports', 'Profit / Loss Tracking'],
    img: '/workflow/finance.png',
    x: 87.5,
    y: 83
  }
];

// Coordinates in 1100 x 580 SVG space matching the 11-node layout
const arrows = [
  // Row 1 horizontal
  { id: 'crm-design', d: 'M 192 66 L 348 66', bi: false, dur: '2.2s' },
  { id: 'design-plan', d: 'M 472 66 L 625 66', bi: false, dur: '2.2s' },
  { id: 'plan-job', d: 'M 758 66 L 898 66', bi: true, dur: '2.4s' },

  // Vertical left: CRM <-> Erection
  { id: 'crm-erec', d: 'M 138 148 L 138 418', bi: true, dur: '3.2s' },

  // Design/Planning <-> Quality Control & Purchase (rounded stepped connectors)
  { id: 'plan-qc', d: 'M 615 92 L 520 92 Q 508 92 508 104 L 508 214 Q 508 226 496 226 L 352 226', bi: true, dur: '3.4s' },
  { id: 'plan-purch', d: 'M 615 112 L 562 112 Q 550 112 550 124 L 550 208', bi: true, dur: '2.6s' },

  // Row 2 horizontal: QC <-> Purchase <-> Inventory
  { id: 'qc-purch', d: 'M 352 258 L 486 258', bi: true, dur: '2.1s' },
  { id: 'purch-inv', d: 'M 614 258 L 760 258', bi: true, dur: '2.1s' },

  // Planning <-> Inventory & Job-work <-> Inventory
  { id: 'plan-inv', d: 'M 752 104 L 825 104 Q 837 104 837 116 L 837 208', bi: true, dur: '2.8s' },
  { id: 'job-inv', d: 'M 962 148 L 962 246 Q 962 258 950 258 L 890 258', bi: true, dur: '2.9s' },

  // Inventory <-> Asset & Inventory <-> Finance
  { id: 'inv-asset', d: 'M 760 296 L 705 296 Q 693 296 693 308 L 693 418', bi: true, dur: '3.0s' },
  { id: 'inv-fin', d: 'M 890 282 L 950 282 Q 962 282 962 294 L 962 418', bi: true, dur: '3.0s' },

  // Row 3 horizontal: Maintenance <-> Asset <-> Finance
  { id: 'maint-asset', d: 'M 476 458 L 625 458', bi: true, dur: '2.3s' },
  { id: 'asset-fin', d: 'M 758 458 L 898 458', bi: true, dur: '2.3s' }
];

export const ManufacturingWorkflow = () => {
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <div className="rounded-3xl bg-white border border-slate-200/90 shadow-lg p-4 sm:p-6 overflow-x-auto">
      <div className="relative min-w-[880px] w-full aspect-[1100/580] select-none">
        {/* Subtle decorative background gears */}
        <div className="pointer-events-none absolute left-10 bottom-20 w-40 h-40 rounded-full border-4 border-dashed border-slate-100 animate-[spin_60s_linear_infinite]" />
        <div className="pointer-events-none absolute right-14 top-12 w-32 h-32 rounded-full border-4 border-dashed border-sky-100/70 animate-[spin_45s_linear_infinite_reverse]" />

        {/* Animated SVG Arrows Layer */}
        <svg
          viewBox="0 0 1100 580"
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
              <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#1e3a8a" />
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
              <path d="M 10 1.5 L 1.5 5 L 10 8.5 z" fill="#1e3a8a" />
            </marker>
          </defs>

          {arrows.map((a) => (
            <g key={a.id}>
              {/* Soft base guide */}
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
                stroke="#1e3a8a"
                strokeWidth="1.9"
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

        {/* 11 Isometric 3D Nodes */}
        {nodes.map((node) => {
          const isHovered = hoveredId === node.id;
          return (
            <div
              key={node.id}
              onMouseEnter={() => setHoveredId(node.id)}
              onMouseLeave={() => setHoveredId(null)}
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 w-[215px] flex flex-col items-center text-center group cursor-default z-10"
            >
              <img
                src={node.img}
                alt={node.title}
                className={`w-24 sm:w-28 h-auto object-contain drop-shadow-sm transition-transform duration-300 ${
                  isHovered ? 'scale-110 -translate-y-1' : ''
                }`}
              />
              <p className="mt-1 text-xs sm:text-[13px] font-bold text-[#1e3a8a] leading-tight">
                {node.title}
              </p>
              <ul className="mt-1 space-y-0.5 text-[10px] text-slate-600 leading-snug">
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
