import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { BrandMark } from '@/components/ui/BrandMark';
import { QuickCalculator } from '@/components/calculators/QuickCalculator';

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#f7f6f3]">
      {/* Top Bar */}
      <header className="sticky top-0 z-20 border-b border-[#e5e2db] bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:px-6">
          <Link href="/">
            <BrandMark />
          </Link>

          <nav className="flex items-center gap-2">
            <Link href="/about" className="btn-ghost hidden sm:inline-flex">
              About
            </Link>
            <Link href="/login" className="btn-ghost">
              Sign in
            </Link>
            <Link href="/dashboard" className="btn-primary">
              Dashboard
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
            </Link>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10 sm:px-6 sm:py-12">
        <div className="border-b border-[#e5e2db] pb-6">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#b45309]">
            BOQ Quick Estimator · Sri Lanka (LKR)
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-[#0f2942] sm:text-3xl">
            Construction cost &amp; material calculator
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-slate-600">
            Estimate quantities and labour costs for block masonry, floor tiling, and interior
            painting using local unit rates.
          </p>
        </div>

        <div className="mt-7">
          <QuickCalculator />
        </div>
      </main>

      {/* Minimal Footer */}
      <footer className="border-t border-[#e5e2db] bg-white">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-slate-500 sm:flex-row sm:px-6">
          <span>BuildCost LK — Construction Cost &amp; BOQ Estimator</span>
          <span>Estimates are indicative and vary by district &amp; supplier.</span>
        </div>
      </footer>
    </div>
  );
}
