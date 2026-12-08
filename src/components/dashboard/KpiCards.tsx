import React from 'react';
import {
  DollarSign,
  Receipt,
  ShoppingBag,
  Users,
  Hourglass,
  Banknote,
  TrendingUp,
  AlertCircle,
} from 'lucide-react';
import { kpiMetrics } from '@/data/mockDashboardData';
import { KpiMetric } from '@/types/dashboard';

const KPI_ICONS: Record<string, React.ElementType> = {
  DollarSign,
  Receipt,
  ShoppingBag,
  Users,
  Hourglass,
  Banknote,
};

export default function KpiCards() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-3 sm:gap-4 w-full min-w-0">
      {kpiMetrics.map((kpi: KpiMetric) => {
        const IconComponent = KPI_ICONS[kpi.iconName] || DollarSign;

        return (
          <div
            key={kpi.id}
            className="bg-white rounded-2xl border border-slate-200/80 p-3.5 sm:p-5 shadow-2xs hover:shadow-xs transition-all duration-200 flex flex-col justify-between group min-w-0"
          >
            {/* Top Icon */}
            <div className="w-10 h-10 rounded-xl bg-orange-50/90 border border-orange-100 flex items-center justify-center text-orange-500 mb-3 group-hover:scale-105 transition-transform duration-200 shrink-0">
              <IconComponent className="w-5 h-5 text-orange-500" />
            </div>

            {/* Label and Value */}
            <div className="min-w-0">
              <p className="text-xs font-medium text-slate-500 mb-1 truncate">
                {kpi.title}
              </p>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight leading-tight truncate">
                {kpi.value}
              </h2>
            </div>

            {/* Bottom Trend / Alert Indicator */}
            <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center text-[11px] sm:text-xs font-semibold truncate">
              {kpi.change && (
                <div className="flex items-center gap-1 text-emerald-600 truncate">
                  <TrendingUp className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{kpi.change}</span>
                </div>
              )}
              {kpi.alert && (
                <div className="flex items-center gap-1 text-amber-700 truncate">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                  <span className="truncate">{kpi.alert}</span>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
