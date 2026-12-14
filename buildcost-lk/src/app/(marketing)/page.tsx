'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  RotateCcw,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import {
  calculateBlockWall,
  calculateFloorTiling,
  calculatePainting,
  DEFAULT_SL_RATES,
} from '@/lib/calculations';
import { formatLKR } from '@/lib/utils';
import { CalculationResult } from '@/types/calculator';
import { BrandMark } from '@/components/ui/BrandMark';

type TabType = 'WALL' | 'TILE' | 'PAINT';

const TABS: { id: TabType; code: string; label: string }[] = [
  { id: 'WALL', code: '01', label: 'Block wall' },
  { id: 'TILE', code: '02', label: 'Floor tiling' },
  { id: 'PAINT', code: '03', label: 'Painting' },
];

function UnitNumberField({
  id,
  label,
  unit,
  value,
  onChange,
  min = 0,
  max,
  hint,
}: {
  id: string;
  label: string;
  unit: string;
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
  hint?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="label">
        {label}
      </label>
      <div className="relative mt-1.5">
        <input
          id={id}
          type="number"
          min={min}
          max={max}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="num block w-full rounded-md border border-[#dcd8cf] bg-white py-2 pl-3 pr-14 text-sm text-[#141a21] shadow-[0_1px_1px_rgba(15,41,66,0.03)] transition-colors hover:border-slate-400 focus:border-[#0f2942] focus:outline-none focus:ring-2 focus:ring-[#0f2942]/12"
        />
        <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center font-mono text-[11px] text-slate-400">
          {unit}
        </span>
      </div>
      {hint && <p className="mt-1 text-[11px] text-slate-500">{hint}</p>}
    </div>
  );
}

function ToggleRow({
  id,
  label,
  description,
  checked,
  onChange,
}: {
  id: string;
  label: string;
  description: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label
      htmlFor={id}
      className="flex cursor-pointer items-start justify-between gap-4 rounded-md border border-[#e5e2db] bg-[#faf9f7] px-3.5 py-3 transition-colors hover:border-[#cfc9be]"
    >
      <div>
        <span className="block text-[13px] font-medium text-[#141a21]">{label}</span>
        <span className="mt-0.5 block text-xs text-slate-500">{description}</span>
      </div>
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 accent-[#0f2942]"
      />
    </label>
  );
}

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<TabType>('WALL');
  const [showRates, setShowRates] = useState(false);

  // Wall inputs
  const [wallLength, setWallLength] = useState<number>(20);
  const [wallHeight, setWallHeight] = useState<number>(10);
  const [wallDeduction, setWallDeduction] = useState<number>(21);
  const [blockType, setBlockType] = useState<'4_INCH' | '6_INCH'>('4_INCH');
  const [includePlaster, setIncludePlaster] = useState<boolean>(true);

  // Tile inputs
  const [floorLength, setFloorLength] = useState<number>(15);
  const [floorWidth, setFloorWidth] = useState<number>(12);
  const [tileWastage, setTileWastage] = useState<number>(10);

  // Paint inputs
  const [paintArea, setPaintArea] = useState<number>(400);
  const [paintCoats, setPaintCoats] = useState<number>(2);
  const [includePutty, setIncludePutty] = useState<boolean>(true);

  const handleReset = () => {
    if (activeTab === 'WALL') {
      setWallLength(20);
      setWallHeight(10);
      setWallDeduction(21);
      setBlockType('4_INCH');
      setIncludePlaster(true);
    } else if (activeTab === 'TILE') {
      setFloorLength(15);
      setFloorWidth(12);
      setTileWastage(10);
    } else {
      setPaintArea(400);
      setPaintCoats(2);
      setIncludePutty(true);
    }
  };

  let result: CalculationResult;
  if (activeTab === 'WALL') {
    result = calculateBlockWall(
      {
        lengthFt: wallLength || 0,
        heightFt: wallHeight || 0,
        deductionSqFt: wallDeduction || 0,
        blockType,
        includePlastering: includePlaster,
      },
      DEFAULT_SL_RATES
    );
  } else if (activeTab === 'TILE') {
    result = calculateFloorTiling(
      {
        lengthFt: floorLength || 0,
        widthFt: floorWidth || 0,
        wastagePercent: tileWastage || 0,
      },
      DEFAULT_SL_RATES
    );
  } else {
    result = calculatePainting(
      {
        wallAreaSqFt: paintArea || 0,
        coats: paintCoats || 2,
        includePutty,
      },
      DEFAULT_SL_RATES
    );
  }

  const materialShare =
    result.grandTotal > 0
      ? Math.round((result.materialSubtotal / result.grandTotal) * 100)
      : 0;
  const laborShare = result.grandTotal > 0 ? 100 - materialShare : 0;
  const costPerSqFt =
    result.netAreaSqFt > 0 ? result.grandTotal / result.netAreaSqFt : 0;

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
        {/* Editorial Utility Header */}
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

        {/* Calculator Workspace Card */}
        <div className="card mt-7 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left: Inputs */}
            <section className="p-5 sm:p-6 lg:col-span-7">
              {/* BOQ Section Tabs + Reset */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e5e2db] pb-4">
                <div
                  className="inline-flex rounded-md border border-[#e5e2db] bg-[#f7f6f3] p-0.5"
                  role="tablist"
                  aria-label="Work division"
                >
                  {TABS.map((tab) => {
                    const active = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveTab(tab.id)}
                        className={`inline-flex items-center gap-1.5 rounded px-3 py-1.5 text-[13px] font-medium transition-all ${
                          active
                            ? 'bg-[#0f2942] text-white shadow-[0_1px_2px_rgba(15,41,66,0.18)]'
                            : 'text-slate-600 hover:text-[#0f2942]'
                        }`}
                      >
                        <span
                          className={`font-mono text-[11px] ${
                            active ? 'text-amber-300' : 'text-slate-400'
                          }`}
                        >
                          {tab.code}
                        </span>
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 rounded px-2 py-1 text-xs font-medium text-slate-500 transition-colors hover:bg-[#f1efe9] hover:text-[#0f2942]"
                >
                  <RotateCcw className="h-3 w-3" />
                  Reset
                </button>
              </div>

              {/* Active Form */}
              <div className="mt-5 space-y-5">
                {activeTab === 'WALL' && (
                  <>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                      <UnitNumberField
                        id="wall-length"
                        label="Length"
                        unit="ft"
                        value={wallLength}
                        onChange={setWallLength}
                        min={1}
                      />
                      <UnitNumberField
                        id="wall-height"
                        label="Height"
                        unit="ft"
                        value={wallHeight}
                        onChange={setWallHeight}
                        min={1}
                      />
                      <UnitNumberField
                        id="wall-deduction"
                        label="Openings"
                        unit="sq ft"
                        value={wallDeduction}
                        onChange={setWallDeduction}
                        hint="Doors & windows"
                      />
                    </div>

                    <div>
                      <span className="label">Block specification</span>
                      <div className="mt-1.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        {[
                          {
                            id: '4_INCH' as const,
                            title: '4" Hollow Block',
                            subtitle: 'Interior partitions',
                            rate: DEFAULT_SL_RATES.BLOCK_4_INCH.priceLkr,
                          },
                          {
                            id: '6_INCH' as const,
                            title: '6" Hollow Block',
                            subtitle: 'Exterior & load-bearing',
                            rate: DEFAULT_SL_RATES.BLOCK_6_INCH.priceLkr,
                          },
                        ].map((opt) => {
                          const selected = blockType === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => setBlockType(opt.id)}
                              className={`flex items-start justify-between rounded-md border px-3.5 py-3 text-left transition-all ${
                                selected
                                  ? 'border-[#0f2942] bg-[#eef3f8]/70 ring-1 ring-[#0f2942]'
                                  : 'border-[#dcd8cf] bg-white hover:border-slate-400'
                              }`}
                            >
                              <div>
                                <span className="block text-[13px] font-medium text-[#141a21]">
                                  {opt.title}
                                </span>
                                <span className="mt-0.5 block text-xs text-slate-500">
                                  {opt.subtitle}
                                </span>
                              </div>
                              <span className="num text-xs font-medium text-[#0f2942]">
                                LKR {opt.rate}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <ToggleRow
                      id="include-plaster"
                      label="Both-side cement plastering"
                      description="Adds cement, river sand, and plastering labour for interior and exterior faces."
                      checked={includePlaster}
                      onChange={setIncludePlaster}
                    />
                  </>
                )}

                {activeTab === 'TILE' && (
                  <>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                      <UnitNumberField
                        id="floor-length"
                        label="Room length"
                        unit="ft"
                        value={floorLength}
                        onChange={setFloorLength}
                        min={1}
                      />
                      <UnitNumberField
                        id="floor-width"
                        label="Room width"
                        unit="ft"
                        value={floorWidth}
                        onChange={setFloorWidth}
                        min={1}
                      />
                      <UnitNumberField
                        id="tile-wastage"
                        label="Cutting wastage"
                        unit="%"
                        value={tileWastage}
                        onChange={setTileWastage}
                        min={0}
                        max={30}
                        hint="10% standard allowance"
                      />
                    </div>

                    <div className="rounded-md border border-[#e5e2db] bg-[#faf9f7] px-3.5 py-3 text-xs text-slate-600">
                      Calculated using standard{' '}
                      <span className="font-medium text-[#141a21]">
                        2ft × 2ft porcelain floor tiles
                      </span>{' '}
                      and 25kg polymer tile adhesive bags.
                    </div>
                  </>
                )}

                {activeTab === 'PAINT' && (
                  <>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <UnitNumberField
                        id="paint-area"
                        label="Net wall area"
                        unit="sq ft"
                        value={paintArea}
                        onChange={setPaintArea}
                        min={1}
                      />
                      <div>
                        <label htmlFor="paint-coats" className="label">
                          Number of coats
                        </label>
                        <select
                          id="paint-coats"
                          value={paintCoats}
                          onChange={(e) => setPaintCoats(Number(e.target.value))}
                          className="input"
                        >
                          <option value={1}>1 coat — touch-up</option>
                          <option value={2}>2 coats — standard finish</option>
                          <option value={3}>3 coats — newly plastered wall</option>
                        </select>
                      </div>
                    </div>

                    <ToggleRow
                      id="include-putty"
                      label="Wall putty / skim coat"
                      description="Includes 20kg skim coat bags and surface preparation labour."
                      checked={includePutty}
                      onChange={setIncludePutty}
                    />
                  </>
                )}
              </div>
            </section>

            {/* Right: Live Breakdown */}
            <aside className="flex flex-col justify-between border-t border-[#e5e2db] bg-[#faf9f7] p-5 sm:p-6 lg:col-span-5 lg:border-l lg:border-t-0">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-slate-500">
                      Estimated Total
                    </p>
                    <p className="num mt-1 text-2xl font-semibold tracking-tight text-[#0f2942]">
                      {formatLKR(result.grandTotal)}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="num inline-block rounded border border-[#dcd8cf] bg-white px-2 py-0.5 text-xs font-medium text-[#0f2942]">
                      {result.netAreaSqFt} sq ft
                    </span>
                    <p className="num mt-1 text-[11px] text-slate-500">
                      {formatLKR(costPerSqFt)} / sq ft
                    </p>
                  </div>
                </div>

                {/* Material vs Labour Ratio Bar */}
                <div className="mt-4">
                  <div className="flex h-1.5 w-full overflow-hidden rounded-full bg-[#e5e2db]">
                    <div
                      className="bg-[#0f2942] transition-all duration-300"
                      style={{ width: `${materialShare}%` }}
                    />
                    <div
                      className="bg-[#b45309] transition-all duration-300"
                      style={{ width: `${laborShare}%` }}
                    />
                  </div>
                  <div className="mt-1.5 flex items-center justify-between text-[11px] text-slate-600">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#0f2942]" />
                      Materials ({materialShare}%)
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#b45309]" />
                      Labour ({laborShare}%)
                    </span>
                  </div>
                </div>

                {/* Itemized List */}
                <div className="mt-5 border-t border-[#e5e2db] pt-4">
                  <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-slate-500">
                    Material Schedule
                  </p>
                  <ul className="mt-2.5 divide-y divide-[#e5e2db]/80">
                    {result.materials.map((item) => (
                      <li
                        key={item.code}
                        className="flex items-start justify-between gap-3 py-2.5 first:pt-1"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-[13px] font-medium text-[#141a21]">
                            {item.name}
                          </p>
                          <p className="num mt-0.5 text-xs text-slate-500">
                            {item.quantity} {item.unit} × {formatLKR(item.unitPrice)}
                          </p>
                        </div>
                        <span className="num shrink-0 text-[13px] font-medium text-[#141a21]">
                          {formatLKR(item.totalPrice)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Subtotals */}
                <dl className="mt-3 space-y-1.5 border-t border-[#e5e2db] pt-3.5 text-[13px]">
                  <div className="flex justify-between text-slate-600">
                    <dt>Materials subtotal</dt>
                    <dd className="num font-medium text-[#141a21]">
                      {formatLKR(result.materialSubtotal)}
                    </dd>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <dt>Estimated labour</dt>
                    <dd className="num font-medium text-[#141a21]">
                      {formatLKR(result.estimatedLaborCost)}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Action Footer */}
              <div className="mt-6 border-t border-[#e5e2db] pt-4">
                <Link href="/projects/new" className="btn-primary w-full">
                  Build full BOQ project
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </aside>
          </div>
        </div>

        {/* Benchmark Rates Reference Drawer */}
        <section className="card mt-6 overflow-hidden">
          <button
            type="button"
            onClick={() => setShowRates((prev) => !prev)}
            className="flex w-full items-center justify-between px-5 py-3.5 text-left transition-colors hover:bg-[#faf9f7]"
          >
            <div>
              <span className="text-[13px] font-medium text-[#0f2942]">
                Benchmark unit rates used in this calculator
              </span>
              <span className="ml-2 font-mono text-xs text-slate-500">
                [{Object.keys(DEFAULT_SL_RATES).length} items]
              </span>
            </div>
            {showRates ? (
              <ChevronUp className="h-4 w-4 text-slate-500" />
            ) : (
              <ChevronDown className="h-4 w-4 text-slate-500" />
            )}
          </button>

          {showRates && (
            <div className="border-t border-[#e5e2db]">
              <div className="grid grid-cols-1 divide-y divide-[#efede7] sm:grid-cols-2 sm:divide-y-0">
                {Object.entries(DEFAULT_SL_RATES).map(([code, rate]) => (
                  <div
                    key={code}
                    className="flex items-center justify-between border-b border-[#efede7] px-5 py-2.5 text-[13px] sm:odd:border-r"
                  >
                    <span className="text-slate-700">{rate.name}</span>
                    <span className="num font-medium text-[#0f2942]">
                      {formatLKR(rate.priceLkr)}{' '}
                      <span className="font-sans text-xs font-normal text-slate-400">
                        / {rate.unit}
                      </span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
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
