import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { BrandMark } from '@/components/ui/BrandMark';

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#f7f6f3]">
      <header className="sticky top-0 z-20 border-b border-[#e5e2db] bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:px-6">
          <Link href="/">
            <BrandMark />
          </Link>
          <nav className="flex items-center gap-2">
            <Link href="/login" className="btn-ghost">
              Sign in
            </Link>
            <Link href="/dashboard" className="btn-primary">
              Dashboard
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 sm:px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 transition-colors hover:text-[#0f2942]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to calculator
        </Link>

        <p className="mt-6 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#b45309]">
          About
        </p>
        <h1 className="mt-1.5 text-2xl font-semibold tracking-tight text-[#0f2942] sm:text-3xl">
          Built for Sri Lankan construction estimating
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          BuildCost LK helps homeowners, contractors, and quantity surveyors in Sri Lanka
          quickly estimate material quantities, labour costs, and bills of quantities (BOQs) in
          LKR using local construction units and benchmark market rates.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="card p-4">
            <p className="font-mono text-[11px] text-[#b45309]">01</p>
            <h2 className="mt-1 text-sm font-semibold text-[#0f2942]">Local units</h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">
              Built around Sri Lankan measurements including sq ft, cubes of river sand, 50kg
              cement bags, and 4&quot; / 6&quot; hollow blocks.
            </p>
          </div>
          <div className="card p-4">
            <p className="font-mono text-[11px] text-[#b45309]">02</p>
            <h2 className="mt-1 text-sm font-semibold text-[#0f2942]">Transparent rates</h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">
              Every material quantity and unit price is broken down line by line so you can verify
              quotes with suppliers.
            </p>
          </div>
          <div className="card p-4">
            <p className="font-mono text-[11px] text-[#b45309]">03</p>
            <h2 className="mt-1 text-sm font-semibold text-[#0f2942]">Project BOQs</h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">
              Save multiple projects, apply contingency buffers, and keep estimates organized in
              one workspace.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
