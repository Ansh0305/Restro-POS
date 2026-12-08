'use client';

import React, { useState } from 'react';
import { categoryRevenueData } from '@/data/mockDashboardData';
import { CategoryRevenueItem } from '@/types/dashboard';

export default function CategoryRevenueChart() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const totalPercentage = categoryRevenueData.reduce((acc, item) => acc + item.percentage, 0);

  // SVG Geometry
  const size = 220;
  const center = size / 2;
  const outerRadius = 88;
  const innerRadius = 54;

  // Compute angles and paths for each slice
  let accumulatedAngle = -90; // Start at top (12 o'clock)

  const slices = categoryRevenueData.map((item, index) => {
    const angleSpan = (item.percentage / totalPercentage) * 360;
    const startAngle = accumulatedAngle;
    const endAngle = accumulatedAngle + angleSpan;
    accumulatedAngle += angleSpan;

    const startRad = (startAngle * Math.PI) / 180;
    const endRad = (endAngle * Math.PI) / 180;

    const x1 = center + outerRadius * Math.cos(startRad);
    const y1 = center + outerRadius * Math.sin(startRad);
    const x2 = center + outerRadius * Math.cos(endRad);
    const y2 = center + outerRadius * Math.sin(endRad);

    const x3 = center + innerRadius * Math.cos(endRad);
    const y3 = center + innerRadius * Math.sin(endRad);
    const x4 = center + innerRadius * Math.cos(startRad);
    const y4 = center + innerRadius * Math.sin(startRad);

    const largeArc = angleSpan > 180 ? 1 : 0;

    const pathData = `
      M ${x1} ${y1}
      A ${outerRadius} ${outerRadius} 0 ${largeArc} 1 ${x2} ${y2}
      L ${x3} ${y3}
      A ${innerRadius} ${innerRadius} 0 ${largeArc} 0 ${x4} ${y4}
      Z
    `;

    return {
      ...item,
      pathData,
      index,
    };
  });

  const activeCategory = hoveredIndex !== null ? categoryRevenueData[hoveredIndex] : null;

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs flex flex-col justify-between">
      {/* Header */}
      <div className="mb-2">
        <h2 className="text-base font-bold text-slate-900 tracking-tight">Revenue by Category</h2>
      </div>

      {/* Doughnut Canvas */}
      <div className="relative flex items-center justify-center my-auto py-2">
        <svg
          viewBox={`0 0 ${size} ${size}`}
          className="w-48 h-48 sm:w-52 sm:h-52 transform transition-transform duration-300"
        >
          {slices.map((slice) => {
            const isHovered = hoveredIndex === slice.index;
            return (
              <path
                key={slice.category}
                d={slice.pathData}
                fill={slice.color}
                className="transition-all duration-200 cursor-pointer"
                opacity={hoveredIndex === null || isHovered ? 1 : 0.6}
                stroke="#ffffff"
                strokeWidth="2.5"
                transform={
                  isHovered
                    ? `scale(1.04) translate(${-(center * 0.04)}, ${-(center * 0.04)})`
                    : undefined
                }
                onMouseEnter={() => setHoveredIndex(slice.index)}
                onMouseLeave={() => setHoveredIndex(null)}
              />
            );
          })}
        </svg>

        {/* Center Text (Dynamic on Hover) */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-center">
          {activeCategory ? (
            <>
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                {activeCategory.category}
              </span>
              <span className="text-xl font-bold text-slate-900 leading-tight">
                {activeCategory.percentage}%
              </span>
              <span className="text-[11px] font-medium text-slate-400">
                ${activeCategory.revenue.toLocaleString()}
              </span>
            </>
          ) : (
            <>
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                Total
              </span>
              <span className="text-xl font-bold text-slate-900 leading-tight">
                $24,580
              </span>
              <span className="text-[11px] font-medium text-emerald-600">
                100%
              </span>
            </>
          )}
        </div>
      </div>

      {/* Category Legend matching screenshot */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-2.5 gap-x-3 pt-4 border-t border-slate-100 text-xs">
        {categoryRevenueData.map((item: CategoryRevenueItem, index: number) => {
          const isHovered = hoveredIndex === index;
          return (
            <div
              key={item.category}
              className={`flex items-center gap-2 cursor-pointer transition-opacity ${
                hoveredIndex !== null && !isHovered ? 'opacity-40' : 'opacity-100'
              }`}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <span
                className="w-3.5 h-2.5 rounded-xs shrink-0"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-slate-700 font-medium truncate">{item.category}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
