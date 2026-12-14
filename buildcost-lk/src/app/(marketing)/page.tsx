'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  calculateBlockWall,
  calculateFloorTiling,
  calculatePainting,
  DEFAULT_SL_RATES,
} from '@/lib/calculations';
import { formatLKR } from '@/lib/utils';
import { CalculationResult } from '@/types/calculator';

type TabType = 'WALL' | 'TILE' | 'PAINT';

const TABS: { id: TabType; label: string }[] = [
  { id: 'WALL', label: 'Block wall' },
  { id: 'TILE', label: 'Floor tiling' },
  { id: 'PAINT', label: 'Painting' },
];

function NumberField({
  label,
  value,
  onChange,
  min = 0,
  max,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min?: number;
  max?: number;
}) {
  return (
    <div>
      <label className="label">{label}</label>
      <input
        type="number"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="input num"
      />
    </div>
  );
}

function CheckField({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-2 text-sm text-stone-700">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="h-4 w-4 accent-blue-700"
      />
      {label}
    </label>
  );
}

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<TabType>('WALL');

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

  const blockClass = (active: boolean) =>
    `rounded-md border px-3 py-2 text-left text-sm transition-colors ${
      active
        ? 'border-accent bg-blue-50 font-medium text-accent'
        : 'border-stone-300 bg-white text-stone-700 hover:bg-stone-100'
    }`;

  return (
    <div className="min-h-screen">
      <header className="border-b border-stone-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
          <span className="font-semibold tracking-tight">BuildCost LK</span>
          <nav className="flex items-center gap-2">
            <Link href="/login" className="btn-secondary">
              Sign in
            </Link>
            <Link href="/dashboard" className="btn-primary">
              Open dashboard
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-10">
        <h1 className="text-3xl font-semibold tracking-tight">Construction cost calculator</h1>
        <p className="mt-2 max-w-2xl text-stone-600">
          Estimate materials and cost for block walls, floor tiling and painting using Sri Lankan
          market rates. Sign in to save projects and export a full BOQ.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-5">
          <section className="card p-5 lg:col-span-3">
            <div className="flex gap-1 border-b border-stone-200">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`-mb-px border-b-2 px-3 py-2 text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'border-accent text-accent'
                      : 'border-transparent text-stone-600 hover:text-stone-900'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="mt-5 space-y-5">
              {activeTab === 'WALL' && (
                <>
                  <div className="grid grid-cols-3 gap-4">
                    <NumberField label="Length (ft)" value={wallLength} onChange={setWallLength} min={1} />
                    <NumberField label="Height (ft)" value={wallHeight} onChange={setWallHeight} min={1} />
                    <NumberField label="Openings (sq ft)" value={wallDeduction} onChange={setWallDeduction} />
                  </div>
                  <div>
                    <span className="label">Block size</span>
                    <div className="mt-1 grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setBlockType('4_INCH')}
                        className={blockClass(blockType === '4_INCH')}
                      >
                        4&quot; hollow block
                        <span className="block text-xs font-normal text-stone-500">Interior walls</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setBlockType('6_INCH')}
                        className={blockClass(blockType === '6_INCH')}
                      >
                        6&quot; hollow block
                        <span className="block text-xs font-normal text-stone-500">Exterior walls</span>
                      </button>
                    </div>
                  </div>
                  <CheckField
                    label="Include plastering on both sides"
                    checked={includePlaster}
                    onChange={setIncludePlaster}
                  />
                </>
              )}

              {activeTab === 'TILE' && (
                <div className="grid grid-cols-3 gap-4">
                  <NumberField label="Length (ft)" value={floorLength} onChange={setFloorLength} min={1} />
                  <NumberField label="Width (ft)" value={floorWidth} onChange={setFloorWidth} min={1} />
                  <NumberField label="Wastage (%)" value={tileWastage} onChange={setTileWastage} max={30} />
                </div>
              )}

              {activeTab === 'PAINT' && (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <NumberField label="Net wall area (sq ft)" value={paintArea} onChange={setPaintArea} min={1} />
                    <div>
                      <label className="label">Coats</label>
                      <select
                        value={paintCoats}
                        onChange={(e) => setPaintCoats(Number(e.target.value))}
                        className="input"
                      >
                        <option value={1}>1 coat (touch-up)</option>
                        <option value={2}>2 coats (standard)</option>
                        <option value={3}>3 coats (new wall)</option>
                      </select>
                    </div>
                  </div>
                  <CheckField
                    label="Include wall putty / skim coat"
                    checked={includePutty}
                    onChange={setIncludePutty}
                  />
                </>
              )}
            </div>
          </section>

          <section className="card p-5 lg:col-span-2">
            <h2 className="text-sm font-medium text-stone-500">Estimate</h2>
            <p className="mt-0.5 text-sm text-stone-600">
              Net area: <span className="num font-medium text-stone-900">{result.netAreaSqFt} sq ft</span>
            </p>

            <ul className="mt-4 divide-y divide-stone-200 border-y border-stone-200">
              {result.materials.map((item) => (
                <li key={item.code} className="flex items-start justify-between gap-3 py-2.5">
                  <div>
                    <p className="text-sm">{item.name}</p>
                    <p className="num text-xs text-stone-500">
                      {item.quantity} {item.unit} × {formatLKR(item.unitPrice)}
                    </p>
                  </div>
                  <span className="num text-sm">{formatLKR(item.totalPrice)}</span>
                </li>
              ))}
            </ul>

            <dl className="mt-4 space-y-1.5 text-sm">
              <div className="flex justify-between text-stone-600">
                <dt>Materials</dt>
                <dd className="num">{formatLKR(result.materialSubtotal)}</dd>
              </div>
              <div className="flex justify-between text-stone-600">
                <dt>Labour (est.)</dt>
                <dd className="num">{formatLKR(result.estimatedLaborCost)}</dd>
              </div>
              <div className="flex justify-between border-t border-stone-200 pt-2 text-base font-semibold">
                <dt>Total</dt>
                <dd className="num">{formatLKR(result.grandTotal)}</dd>
              </div>
            </dl>
          </section>
        </div>
      </main>
    </div>
  );
}
