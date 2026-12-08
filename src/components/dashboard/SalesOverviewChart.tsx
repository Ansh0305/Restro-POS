'use client';

import React, { useState } from 'react';
import { salesOverviewData } from '@/data/mockDashboardData';
import { SalesPeriod, SalesDataPoint } from '@/types/dashboard';

export default function SalesOverviewChart() {
  const [period, setPeriod] = useState<SalesPeriod>('weekly');
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(0);

  const data: SalesDataPoint[] = salesOverviewData[period];

  // Axis maximums based on dataset
  const maxRevenue = period === 'monthly' ? 140000 : period === 'weekly' ? 30000 : 7000;
  const maxOrders = period === 'monthly' ? 7000 : period === 'weekly' ? 1400 : 350;

  // Chart dimensions in viewBox coordinates
  const svgWidth = 660;
  const svgHeight = 270;
  const paddingLeft = 55;
  const paddingRight = 50;
  const paddingTop = 25;
  const paddingBottom = 40;

  const chartWidth = svgWidth - paddingLeft - paddingRight;
  const chartHeight = svgHeight - paddingTop - paddingBottom;

  const gridSteps = 6;
  const yTicks = Array.from({ length: gridSteps + 1 }, (_, i) => i);

  // Compute coordinates for data points
  const points = data.map((d, index) => {
    const x = paddingLeft + (index + 0.5) * (chartWidth / data.length);
    const yRevenue = paddingTop + chartHeight - (d.revenue / maxRevenue) * chartHeight;
    const barHeight = (d.orders / maxOrders) * chartHeight;
    const yBar = paddingTop + chartHeight - barHeight;
    return { x, yRevenue, barHeight, yBar, data: d };
  });

  // Generate smooth SVG Bezier curve path for revenue
  const createSmoothPath = (pts: { x: number; yRevenue: number }[]) => {
    if (pts.length === 0) return '';
    if (pts.length === 1) return `M ${pts[0].x} ${pts[0].yRevenue}`;

    let d = `M ${pts[0].x} ${pts[0].yRevenue}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i === 0 ? i : i - 1];
      const p1 = pts[i];
      const p2 = pts[i + 1];
      const p3 = pts[i + 2] || p2;

      const cp1x = p1.x + (p2.x - p0.x) / 6;
      const cp1y = p1.yRevenue + (p2.yRevenue - p0.yRevenue) / 6;

      const cp2x = p2.x - (p3.x - p1.x) / 6;
      const cp2y = p2.yRevenue - (p3.yRevenue - p1.yRevenue) / 6;

      d += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2.x} ${p2.yRevenue}`;
    }
    return d;
  };

  const linePath = createSmoothPath(points);

  // Area under line
  const areaPath =
    points.length > 0
      ? `${linePath} L ${points[points.length - 1].x} ${paddingTop + chartHeight} L ${
          points[0].x
        } ${paddingTop + chartHeight} Z`
      : '';

  const activePoint = hoveredIndex !== null && points[hoveredIndex] ? points[hoveredIndex] : null;

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs flex flex-col justify-between">
      {/* Chart Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
        <div>
          <h2 className="text-base font-bold text-slate-900 tracking-tight">Sales Overview</h2>
        </div>

        {/* Period Selector Tabs */}
        <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200/60 self-start sm:self-auto">
          {(['daily', 'weekly', 'monthly'] as SalesPeriod[]).map((tab) => {
            const isActive = period === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  setPeriod(tab);
                  setHoveredIndex(0);
                }}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg capitalize transition-all duration-150 cursor-pointer ${
                  isActive
                    ? 'bg-slate-700 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      {/* Chart Canvas */}
      <div className="relative w-full aspect-16/9 sm:aspect-21/9 min-h-[260px]">
        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          className="w-full h-full overflow-visible select-none"
        >
          <defs>
            <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f97316" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#f97316" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Horizontal Gridlines & Left/Right Axis Labels */}
          {yTicks.map((tick) => {
            const y = paddingTop + (chartHeight / gridSteps) * (gridSteps - tick);
            const leftVal = Math.round((maxRevenue / gridSteps) * tick);
            const rightVal = Math.round((maxOrders / gridSteps) * tick);

            return (
              <g key={tick}>
                <line
                  x1={paddingLeft}
                  y1={y}
                  x2={svgWidth - paddingRight}
                  y2={y}
                  stroke="#e2e8f0"
                  strokeWidth="1"
                  strokeDasharray="none"
                />
                {/* Left Y Axis (Revenue) */}
                <text
                  x={paddingLeft - 8}
                  y={y + 3.5}
                  textAnchor="end"
                  fill="#94a3b8"
                  fontSize="11"
                  fontFamily="system-ui"
                >
                  {leftVal.toLocaleString()}
                </text>
                {/* Right Y Axis (Orders) */}
                <text
                  x={svgWidth - paddingRight + 8}
                  y={y + 3.5}
                  textAnchor="start"
                  fill="#94a3b8"
                  fontSize="11"
                  fontFamily="system-ui"
                >
                  {rightVal.toLocaleString()}
                </text>
              </g>
            );
          })}

          {/* Vertical Order Bars */}
          {points.map((pt, i) => {
            const barWidth = Math.min(54, chartWidth / data.length - 16);
            const isHovered = hoveredIndex === i;

            return (
              <g
                key={i}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <rect
                  x={pt.x - barWidth / 2}
                  y={pt.yBar}
                  width={barWidth}
                  height={pt.barHeight}
                  rx="4"
                  fill={isHovered ? '#94a3b8' : '#cbd5e1'}
                  opacity={isHovered ? 0.6 : 0.35}
                  className="transition-all duration-200"
                />
                {/* Invisible hover trigger area spanning entire column */}
                <rect
                  x={pt.x - (chartWidth / data.length) / 2}
                  y={paddingTop}
                  width={chartWidth / data.length}
                  height={chartHeight}
                  fill="transparent"
                />
              </g>
            );
          })}

          {/* Revenue Area Fill */}
          <path d={areaPath} fill="url(#revenueGradient)" />

          {/* Revenue Spline Line */}
          <path
            d={linePath}
            fill="none"
            stroke="#ea580c"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Revenue Data Points / Nodes */}
          {points.map((pt, i) => {
            const isHovered = hoveredIndex === i;
            return (
              <g
                key={i}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredIndex(i)}
              >
                <circle
                  cx={pt.x}
                  cy={pt.yRevenue}
                  r={isHovered ? 6 : 4}
                  fill="#ffffff"
                  stroke="#ea580c"
                  strokeWidth="2.5"
                  className="transition-all duration-150"
                />
              </g>
            );
          })}

          {/* Bottom X Axis Labels */}
          {points.map((pt, i) => (
            <text
              key={i}
              x={pt.x}
              y={svgHeight - 12}
              textAnchor="middle"
              fill="#64748b"
              fontSize="12"
              fontWeight="500"
              fontFamily="system-ui"
            >
              {pt.data.label}
            </text>
          ))}
        </svg>

        {/* Floating Tooltip matching FoodTown screenshot */}
        {activePoint && (
          <div
            className="absolute pointer-events-none transition-all duration-150 z-20"
            style={{
              left: `${(activePoint.x / svgWidth) * 100}%`,
              top: `${Math.max(10, (activePoint.yRevenue / svgHeight) * 100 - 35)}%`,
              transform: 'translate(-50%, -100%)',
            }}
          >
            <div className="bg-slate-900/90 text-white text-xs rounded-xl shadow-xl px-3 py-2 border border-slate-700/80 backdrop-blur-xs min-w-[140px] space-y-1">
              <div className="font-bold text-slate-200 border-b border-slate-700/60 pb-1 text-[11px]">
                {activePoint.data.label}
              </div>
              <div className="flex items-center justify-between text-[11px] gap-3">
                <span className="flex items-center gap-1.5 text-orange-400">
                  <span className="w-2 h-2 rounded-full bg-orange-500" />
                  Revenue ($):
                </span>
                <span className="font-semibold text-white">
                  ${activePoint.data.revenue.toLocaleString()}
                </span>
              </div>
              <div className="flex items-center justify-between text-[11px] gap-3">
                <span className="flex items-center gap-1.5 text-slate-300">
                  <span className="w-2 h-2 rounded-xs bg-slate-400" />
                  Orders:
                </span>
                <span className="font-semibold text-white">
                  {activePoint.data.orders.toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Chart Legend */}
      <div className="flex items-center justify-center gap-6 pt-3 mt-1 border-t border-slate-100 text-xs font-medium text-slate-600">
        <div className="flex items-center gap-2">
          <span className="w-4 h-2.5 rounded-xs border-2 border-orange-500 bg-orange-100/40 inline-block" />
          <span>Revenue ($)</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-4 h-2.5 rounded-xs bg-slate-300 inline-block" />
          <span>Orders</span>
        </div>
      </div>
    </div>
  );
}
