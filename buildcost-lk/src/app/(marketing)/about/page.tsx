import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { BrandMark } from '@/components/ui/BrandMark';

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col bg-zinc-50">
      <header className="sticky top-0 z-20 border-b border-zinc-200/80 bg-white/85 backdrop-blur-md">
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
          className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 transition-colors hover:text-zinc-950"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to calculator
        </Link>

        <h1 className="mt-4 text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
          About BuildCost LK
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-zinc-600">
          BuildCost LK helps homeowners, contractors, and quantity surveyors in Sri Lanka
          quickly estimate material quantities, labour costs, and bills of quantities (BOQs) in
          LKR using local construction units and benchmark market rates.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="card p-4">
            <h2 className="text-sm font-semibold text-zinc-950">Local units</h2>
            <p className="mt-1 text-xs leading-relaxed text-zinc-500">
              Built around Sri Lankan measurements including sq ft, cubes of river sand, 50kg
              cement bags, and 4&quot; / 6&quot; hollow blocks.
            </p>
          </div>
          <div className="card p-4">
            <h2 className="text-sm font-semibold text-zinc-950">Transparent rates</h2>
            <p className="mt-1 text-xs leading-relaxed text-zinc-500">
              Every material quantity and unit price is broken down line by line so you can verify
              quotes with suppliers.
            </p>
          </div>
          <div className="card p-4">
            <h2 className="text-sm font-semibold text-zinc-950">Project BOQs</h2>
            <p className="mt-1 text-xs leading-relaxed text-zinc-500">
              Save multiple projects, apply contingency buffers, and keep estimates organized in
              one workspace.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
