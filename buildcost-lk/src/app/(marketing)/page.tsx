'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BrickWall,
  Grid2X2,
  PaintRoller,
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

const TABS: { id: TabType; label: string; icon: React.ElementType }[] = [
  { id: 'WALL', label: 'Block wall', icon: BrickWall },
  { id: 'TILE', label: 'Floor tiling', icon: Grid2X2 },
  { id: 'PAINT', label: 'Painting', icon: PaintRoller },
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
          className="num block w-full rounded-lg border border-zinc-200 bg-white py-2 pl-3 pr-14 text-sm text-zinc-950 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-colors hover:border-zinc-300 focus:border-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-900/10"
        />
        <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center font-mono text-[11px] text-zinc-400">
          {unit}
        </span>
      </div>
      {hint && <p className="mt-1 text-[11px] text-zinc-500">{hint}</p>}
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
      className="flex cursor-pointer items-start justify-between gap-4 rounded-lg border border-zinc-200/90 bg-zinc-50/50 px-3.5 py-3 transition-colors hover:border-zinc-300 hover:bg-zinc-50"
    >
      <div>
        <span className="block text-[13px] font-medium text-zinc-900">{label}</span>
        <span className="mt-0.5 block text-xs text-zinc-500">{description}</span>
      </div>
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 h-4 w-4 shrink-0 rounded border-zinc-300 accent-zinc-900"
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
    <div className="flex min-h-screen flex-col bg-zinc-50">
      {/* Top Bar */}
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
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
            </Link>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10 sm:px-6 sm:py-12">
        {/* Compact Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-2.5 py-0.5 text-[11px] font-medium text-zinc-600 shadow-[0_1px_1px_rgba(0,0,0,0.02)]">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Sri Lanka benchmark rates · LKR
            </div>
            <h1 className="mt-3 text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
              Construction cost estimator
            </h1>
            <p className="mt-1.5 max-w-xl text-sm text-zinc-600">
              Calculate material quantities and estimated labour for masonry, tiling, and
              painting. Save multi-item BOQ projects from your dashboard.
            </p>
          </div>
        </div>

        {/* Calculator Workspace Card */}
        <div className="card mt-8 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left: Inputs */}
            <section className="p-5 sm:p-6 lg:col-span-7">
              {/* Tab Bar + Reset */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200/80 pb-4">
                <div
                  className="inline-flex rounded-lg bg-zinc-100/90 p-1"
                  role="tablist"
                  aria-label="Work category"
                >
                  {TABS.map((tab) => {
                    const Icon = tab.icon;
                    const active = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveTab(tab.id)}
                        className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-[13px] font-medium transition-all ${
                          active
                            ? 'bg-white text-zinc-950 shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                            : 'text-zinc-600 hover:text-zinc-950'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" strokeWidth={1.75} />
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium text-zinc-500 transition-colors hover:bg-zinc-100 hover:text-zinc-800"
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
                              className={`flex items-start justify-between rounded-lg border px-3.5 py-3 text-left transition-all ${
                                selected
                                  ? 'border-zinc-900 bg-zinc-50/70 ring-1 ring-zinc-900'
                                  : 'border-zinc-200 bg-white hover:border-zinc-300'
                              }`}
                            >
                              <div>
                                <span className="block text-[13px] font-medium text-zinc-950">
                                  {opt.title}
                                </span>
                                <span className="mt-0.5 block text-xs text-zinc-500">
                                  {opt.subtitle}
                                </span>
                              </div>
                              <span className="num text-xs font-medium text-zinc-600">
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

                    <div className="rounded-lg border border-zinc-200/80 bg-zinc-50/60 px-3.5 py-3 text-xs text-zinc-600">
                      Calculated using standard <span className="font-medium text-zinc-900">2ft × 2ft porcelain floor tiles</span> and 25kg polymer tile adhesive bags.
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
            <aside className="flex flex-col justify-between border-t border-zinc-200/80 bg-zinc-50/60 p-5 sm:p-6 lg:col-span-5 lg:border-l lg:border-t-0">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                      Estimated Total
                    </p>
                    <p className="num mt-1 text-2xl font-semibold tracking-tight text-zinc-950">
                      {formatLKR(result.grandTotal)}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="num inline-block rounded-md bg-white px-2 py-1 text-xs font-medium text-zinc-700 ring-1 ring-inset ring-zinc-200/90">
                      {result.netAreaSqFt} sq ft
                    </span>
                    <p className="num mt-1 text-[11px] text-zinc-500">
                      {formatLKR(costPerSqFt)} / sq ft
                    </p>
                  </div>
                </div>

                {/* Material vs Labour Ratio Bar */}
                <div className="mt-4">
                  <div className="flex h-1.5 w-full overflow-hidden rounded-full bg-zinc-200">
                    <div
                      className="bg-zinc-900 transition-all duration-300"
                      style={{ width: `${materialShare}%` }}
                    />
                    <div
                      className="bg-zinc-400 transition-all duration-300"
                      style={{ width: `${laborShare}%` }}
                    />
                  </div>
                  <div className="mt-1.5 flex items-center justify-between text-[11px] text-zinc-500">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-zinc-900" />
                      Materials ({materialShare}%)
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-zinc-400" />
                      Labour ({laborShare}%)
                    </span>
                  </div>
                </div>

                {/* Itemized List */}
                <div className="mt-5 border-t border-zinc-200/80 pt-4">
                  <p className="text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                    Material breakdown
                  </p>
                  <ul className="mt-2.5 divide-y divide-zinc-200/70">
                    {result.materials.map((item) => (
                      <li
                        key={item.code}
                        className="flex items-start justify-between gap-3 py-2.5 first:pt-1"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-[13px] font-medium text-zinc-900">
                            {item.name}
                          </p>
                          <p className="num mt-0.5 text-xs text-zinc-500">
                            {item.quantity} {item.unit} × {formatLKR(item.unitPrice)}
                          </p>
                        </div>
                        <span className="num shrink-0 text-[13px] font-medium text-zinc-900">
                          {formatLKR(item.totalPrice)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Subtotals */}
                <dl className="mt-3 space-y-1.5 border-t border-zinc-200/80 pt-3.5 text-[13px]">
                  <div className="flex justify-between text-zinc-600">
                    <dt>Materials subtotal</dt>
                    <dd className="num font-medium text-zinc-900">
                      {formatLKR(result.materialSubtotal)}
                    </dd>
                  </div>
                  <div className="flex justify-between text-zinc-600">
                    <dt>Estimated labour</dt>
                    <dd className="num font-medium text-zinc-900">
                      {formatLKR(result.estimatedLaborCost)}
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Action Footer */}
              <div className="mt-6 border-t border-zinc-200/80 pt-4">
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
            className="flex w-full items-center justify-between px-5 py-3.5 text-left transition-colors hover:bg-zinc-50/80"
          >
            <div>
              <span className="text-[13px] font-medium text-zinc-900">
                Benchmark unit rates used in this calculator
              </span>
              <span className="ml-2 text-xs text-zinc-500">
                ({Object.keys(DEFAULT_SL_RATES).length} materials)
              </span>
            </div>
            {showRates ? (
              <ChevronUp className="h-4 w-4 text-zinc-500" />
            ) : (
              <ChevronDown className="h-4 w-4 text-zinc-500" />
            )}
          </button>

          {showRates && (
            <div className="border-t border-zinc-200/80">
              <div className="grid grid-cols-1 divide-y divide-zinc-100 sm:grid-cols-2 sm:divide-y-0">
                {Object.entries(DEFAULT_SL_RATES).map(([code, rate]) => (
                  <div
                    key={code}
                    className="flex items-center justify-between border-b border-zinc-100 px-5 py-2.5 text-[13px] sm:odd:border-r"
                  >
                    <span className="text-zinc-700">{rate.name}</span>
                    <span className="num font-medium text-zinc-950">
                      {formatLKR(rate.priceLkr)}{' '}
                      <span className="font-sans text-xs font-normal text-zinc-400">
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
      <footer className="border-t border-zinc-200/80 bg-white">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-zinc-500 sm:flex-row sm:px-6">
          <span>BuildCost LK — Construction Cost &amp; BOQ Estimator</span>
          <span>Estimates are indicative and vary by district &amp; supplier.</span>
        </div>
      </footer>
    </div>
  );
}
