'use client';

import React, { useState } from 'react';
import { Settings, X } from 'lucide-react';

export default function FloatingSettings() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Floating Gear Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Quick customizer settings"
        className="fixed right-0 top-1/2 -translate-y-1/2 z-40 bg-orange-500 hover:bg-orange-600 text-white p-2.5 rounded-l-xl shadow-lg transition-all duration-200 hover:pr-3 cursor-pointer group"
      >
        <Settings className="w-5 h-5 transition-transform duration-500 group-hover:rotate-90" />
      </button>

      {/* Settings Drawer Modal */}
      {isOpen && (
        <>
          <div
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-50 transition-opacity"
            aria-hidden="true"
          />
          <div className="fixed right-0 top-0 bottom-0 w-80 bg-white z-50 shadow-2xl p-6 flex flex-col justify-between border-l border-slate-200 animate-in slide-in-from-right duration-200">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-200">
                <h3 className="font-bold text-slate-900 text-lg">Theme Settings</h3>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="py-6 space-y-5">
                <div>
                  <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-2">
                    Primary Brand Color
                  </label>
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-orange-500 ring-2 ring-offset-2 ring-orange-500 cursor-pointer shadow-xs" />
                    <span className="w-8 h-8 rounded-full bg-blue-600 cursor-pointer shadow-xs hover:opacity-80" />
                    <span className="w-8 h-8 rounded-full bg-emerald-600 cursor-pointer shadow-xs hover:opacity-80" />
                    <span className="w-8 h-8 rounded-full bg-purple-600 cursor-pointer shadow-xs hover:opacity-80" />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider block mb-2">
                    Navigation Style
                  </label>
                  <div className="grid grid-cols-2 gap-2 text-xs font-medium text-slate-700">
                    <div className="p-3 rounded-lg border-2 border-orange-500 bg-orange-50/40 text-center cursor-pointer">
                      Dark Navy
                    </div>
                    <div className="p-3 rounded-lg border border-slate-200 hover:border-slate-300 text-center cursor-pointer">
                      Light Sidebar
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="w-full py-2.5 bg-orange-500 hover:bg-orange-600 text-white font-medium text-sm rounded-xl transition-colors shadow-sm"
            >
              Apply Changes
            </button>
          </div>
        </>
      )}
    </>
  );
}
