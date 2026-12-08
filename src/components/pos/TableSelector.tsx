import React from 'react';
import { Users, AlertCircle } from 'lucide-react';
import { TableInfo } from '@/types/pos';
import { MOCK_TABLES } from '@/data/mockPosData';

interface TableSelectorProps {
  selectedTableId: string | null;
  onSelectTable: (tableId: string) => void;
  validationError?: string | null;
}

export default function TableSelector({
  selectedTableId,
  onSelectTable,
  validationError,
}: TableSelectorProps) {
  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between text-xs">
        <label className="font-semibold text-slate-700 flex items-center gap-1.5">
          <span>Select Table</span>
          <span className="text-orange-500 font-bold">*</span>
        </label>
        <div className="flex items-center gap-3 text-[11px] text-slate-500">
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            Free
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-slate-300" />
            Occupied
          </span>
        </div>
      </div>

      {/* Grid of tables */}
      <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 max-h-40 overflow-y-auto p-1 scrollbar-thin">
        {MOCK_TABLES.map((table: TableInfo) => {
          const isSelected = selectedTableId === table.id;
          const isDisabled = table.isOccupied;

          return (
            <button
              key={table.id}
              type="button"
              disabled={isDisabled}
              onClick={() => onSelectTable(table.id)}
              className={`p-2 rounded-xl text-center border transition-all duration-150 flex flex-col items-center justify-center gap-0.5 cursor-pointer ${
                isDisabled
                  ? 'bg-slate-100/80 border-slate-200 text-slate-400 cursor-not-allowed opacity-60'
                  : isSelected
                  ? 'bg-orange-500 border-orange-500 text-white shadow-xs font-bold scale-[1.02]'
                  : 'bg-white border-slate-200/90 hover:border-orange-300 hover:bg-orange-50/40 text-slate-700'
              }`}
            >
              <span className="text-xs font-bold leading-none">{table.tableNumber}</span>
              <div
                className={`flex items-center gap-0.5 text-[9px] ${
                  isSelected ? 'text-white/90' : 'text-slate-400'
                }`}
              >
                <Users className="w-2.5 h-2.5" />
                <span>{table.capacity}</span>
              </div>
            </button>
          );
        })}
      </div>

      {validationError && (
        <p className="text-xs text-rose-500 flex items-center gap-1 font-medium mt-1">
          <AlertCircle className="w-3.5 h-3.5" />
          <span>{validationError}</span>
        </p>
      )}
    </div>
  );
}
