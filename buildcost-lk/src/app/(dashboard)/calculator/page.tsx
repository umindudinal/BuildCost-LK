import React from 'react';
import Link from 'next/link';
import { QuickCalculator } from '@/components/calculators/QuickCalculator';

export default function DashboardCalculatorPage() {
  return (
    <div>
      <div className="flex flex-col justify-between gap-4 border-b border-[#e5e2db] pb-5 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-[#0f2942] sm:text-2xl">
            Quick calculator
          </h1>
          <p className="mt-1 text-[13px] text-slate-500">
            Run fast material and labour estimates without leaving your workspace.
          </p>
        </div>
        <Link href="/rates" className="btn-secondary self-start sm:self-auto">
          View material rates
        </Link>
      </div>

      <div className="mt-6">
        <QuickCalculator
          ctaLabel="Create BOQ project"
          ctaHref="/projects/new"
          showRatesDrawer={false}
        />
      </div>
    </div>
  );
}
