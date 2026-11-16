import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200/80 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 shrink-0">
      <div>
        <p>© 2026 FoodTown. All Rights Reserved.</p>
      </div>
      <div className="flex items-center gap-6">
        <Link
          href="/docs"
          className="hover:text-orange-600 transition-colors"
        >
          Documentation
        </Link>
        <Link
          href="/support"
          className="hover:text-orange-600 transition-colors"
        >
          Support
        </Link>
        <Link
          href="/privacy"
          className="hover:text-orange-600 transition-colors"
        >
          Privacy
        </Link>
        <Link
          href="/terms"
          className="hover:text-orange-600 transition-colors"
        >
          Terms
        </Link>
      </div>
    </footer>
  );
}
