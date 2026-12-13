'use client';

import React, { useState } from 'react';
import {
  Calculator,
  BrickWall,
  Grid,
  PaintBucket,
  HardHat,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import {
  calculateBlockWall,
  calculateFloorTiling,
  calculatePainting,
  DEFAULT_SL_RATES,
} from '@/lib/calculations';
import { formatLKR } from '@/lib/utils';
import { CalculationResult } from '@/types/calculator';

type TabType = 'WALL' | 'TILE' | 'PAINT';

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<TabType>('WALL');

  // Wall Inputs
  const [wallLength, setWallLength] = useState<number>(20);
  const [wallHeight, setWallHeight] = useState<number>(10);
  const [wallDeduction, setWallDeduction] = useState<number>(21);
  const [blockType, setBlockType] = useState<'4_INCH' | '6_INCH'>('4_INCH');
  const [includePlaster, setIncludePlaster] = useState<boolean>(true);

  // Tile Inputs
  const [floorLength, setFloorLength] = useState<number>(15);
  const [floorWidth, setFloorWidth] = useState<number>(12);
  const [tileWastage, setTileWastage] = useState<number>(10);

  // Paint Inputs
  const [paintArea, setPaintArea] = useState<number>(400);
  const [paintCoats, setPaintCoats] = useState<number>(2);
  const [includePutty, setIncludePutty] = useState<boolean>(true);

  // Live Calculation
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

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Navbar */}
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500 text-white shadow-sm">
              <HardHat className="h-6 w-6" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-slate-900">
                BuildCost<span className="text-amber-600">LK</span>
              </span>
              <p className="text-[11px] font-medium text-slate-500">
                Smart Construction & BOQ Estimator
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="/login"
              className="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100"
            >
              Sign In
            </a>
            <a
              href="/dashboard"
              className="flex items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
            >
              Create Full BOQ <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="mx-auto max-w-6xl px-4 py-10">
        <div className="mb-10 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
            <Calculator className="h-3.5 w-3.5" /> Sri Lankan Market Rates (2026)
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            ඉදිකිරීම් වියදම නිවැරදිව{' '}
            <span className="text-amber-600">තත්පර කිහිපයකින්</span> ගණනය කරන්න
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base text-slate-600">
            බිත්ති බැඳීම, ටයිල් ඇල්ලීම සහ තීන්ත ආලේප කිරීම සඳහා අවශ්‍ය අමුද්‍රව්‍ය ප්‍රමාණය
            සහ ඇස්තමේන්තුගත වියදම පහතින් පරීක්ෂා කරන්න.
          </p>
        </div>

        {/* Calculator Card */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Panel: Inputs */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-7">
            {/* Work Type Tabs */}
            <div className="mb-6 grid grid-cols-3 gap-2 rounded-xl bg-slate-100 p-1.5">
              <button
                onClick={() => setActiveTab('WALL')}
                className={`flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-semibold transition ${
                  activeTab === 'WALL'
                    ? 'bg-white text-amber-600 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <BrickWall className="h-4 w-4" /> බිත්ති (Wall)
              </button>
              <button
                onClick={() => setActiveTab('TILE')}
                className={`flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-semibold transition ${
                  activeTab === 'TILE'
                    ? 'bg-white text-amber-600 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Grid className="h-4 w-4" /> ටයිල් (Tiling)
              </button>
              <button
                onClick={() => setActiveTab('PAINT')}
                className={`flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-semibold transition ${
                  activeTab === 'PAINT'
                    ? 'bg-white text-amber-600 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <PaintBucket className="h-4 w-4" /> තීන්ත (Paint)
              </button>
            </div>

            {/* Tab 1: Wall Calculator */}
            {activeTab === 'WALL' && (
              <div className="space-y-5">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label className="block text-xs font-semibold uppercase text-slate-500">
                      දිග (Length - ft)
                    </label>
                    <input
                      type="number"
                      min="1"
                      value={wallLength}
                      onChange={(e) => setWallLength(Number(e.target.value))}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium focus:border-amber-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase text-slate-500">
                      උස (Height - ft)
                    </label>
                    <input
                      type="number"
                      min="1"
                      value={wallHeight}
                      onChange={(e) => setWallHeight(Number(e.target.value))}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium focus:border-amber-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase text-slate-500">
                      දොර/ජනෙල් (Sq.ft)
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={wallDeduction}
                      onChange={(e) => setWallDeduction(Number(e.target.value))}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium focus:border-amber-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-slate-500">
                    බ්ලොක් ගල් ප්‍රමාණය (Block Size)
                  </label>
                  <div className="mt-2 grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setBlockType('4_INCH')}
                      className={`rounded-lg border p-3 text-left text-sm transition ${
                        blockType === '4_INCH'
                          ? 'border-amber-500 bg-amber-50 font-semibold text-amber-900'
                          : 'border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      4&quot; Hollow Block (ඇතුළත බිත්ති)
                    </button>
                    <button
                      type="button"
                      onClick={() => setBlockType('6_INCH')}
                      className={`rounded-lg border p-3 text-left text-sm transition ${
                        blockType === '6_INCH'
                          ? 'border-amber-500 bg-amber-50 font-semibold text-amber-900'
                          : 'border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      6&quot; Hollow Block (පිටත බිත්ති)
                    </button>
                  </div>
                </div>

                <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-slate-200 p-3.5 hover:bg-slate-50">
                  <input
                    type="checkbox"
                    checked={includePlaster}
                    onChange={(e) => setIncludePlaster(e.target.checked)}
                    className="h-4 w-4 rounded accent-amber-600"
                  />
                  <span className="text-sm font-medium text-slate-700">
                    දෙපැත්ත කපරාරු කිරීම ඇතුළත් කරන්න (Include Both-Side Plastering)
                  </span>
                </label>
              </div>
            )}

            {/* Tab 2: Tiling Calculator */}
            {activeTab === 'TILE' && (
              <div className="space-y-5">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div>
                    <label className="block text-xs font-semibold uppercase text-slate-500">
                      දිග (Length - ft)
                    </label>
                    <input
                      type="number"
                      min="1"
                      value={floorLength}
                      onChange={(e) => setFloorLength(Number(e.target.value))}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium focus:border-amber-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase text-slate-500">
                      පළල (Width - ft)
                    </label>
                    <input
                      type="number"
                      min="1"
                      value={floorWidth}
                      onChange={(e) => setFloorWidth(Number(e.target.value))}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium focus:border-amber-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase text-slate-500">
                      අපතේ යාම (Wastage %)
                    </label>
                    <input
                      type="number"
                      min="0"
                      max="30"
                      value={tileWastage}
                      onChange={(e) => setTileWastage(Number(e.target.value))}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium focus:border-amber-500 focus:outline-none"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Tab 3: Painting Calculator */}
            {activeTab === 'PAINT' && (
              <div className="space-y-5">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold uppercase text-slate-500">
                      මුළු බිත්ති වර්ගඵලය (Net Area - Sq.ft)
                    </label>
                    <input
                      type="number"
                      min="1"
                      value={paintArea}
                      onChange={(e) => setPaintArea(Number(e.target.value))}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium focus:border-amber-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase text-slate-500">
                      තීන්ත කෝට් ගණන (Coats)
                    </label>
                    <select
                      value={paintCoats}
                      onChange={(e) => setPaintCoats(Number(e.target.value))}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium focus:border-amber-500 focus:outline-none"
                    >
                      <option value={1}>1 Coat (Touch-up)</option>
                      <option value={2}>2 Coats (Standard)</option>
                      <option value={3}>3 Coats (New Wall)</option>
                    </select>
                  </div>
                </div>

                <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-slate-200 p-3.5 hover:bg-slate-50">
                  <input
                    type="checkbox"
                    checked={includePutty}
                    onChange={(e) => setIncludePutty(e.target.checked)}
                    className="h-4 w-4 rounded accent-amber-600"
                  />
                  <span className="text-sm font-medium text-slate-700">
                    Wall Putty / Skim Coat ඇතුළත් කරන්න
                  </span>
                </label>
              </div>
            )}
          </div>

          {/* Right Panel: Live BOQ Summary */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-900 p-6 text-white shadow-lg lg:col-span-5">
            <div>
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                    Estimated BOQ Breakdown
                  </p>
                  <p className="mt-0.5 text-sm text-slate-400">
                    Net Area: <span className="font-semibold text-white">{result.netAreaSqFt} Sq.ft</span>
                  </p>
                </div>
                <CheckCircle2 className="h-6 w-6 text-emerald-400" />
              </div>

              {/* Materials List */}
              <div className="mt-5 space-y-3">
                {result.materials.map((item) => (
                  <div
                    key={item.code}
                    className="flex items-center justify-between rounded-xl bg-slate-800/70 px-4 py-3"
                  >
                    <div>
                      <p className="text-sm font-medium text-white">{item.name}</p>
                      <p className="text-xs text-slate-400">
                        {item.quantity} {item.unit} × {formatLKR(item.unitPrice)}
                      </p>
                    </div>
                    <span className="text-sm font-semibold text-amber-400">
                      {formatLKR(item.totalPrice)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Totals */}
            <div className="mt-6 border-t border-slate-800 pt-4">
              <div className="flex justify-between text-sm text-slate-400">
                <span>අමුද්‍රව්‍ය වියදම (Materials)</span>
                <span className="font-medium text-white">{formatLKR(result.materialSubtotal)}</span>
              </div>
              <div className="mt-2 flex justify-between text-sm text-slate-400">
                <span>ඇස්තමේන්තුගත කුලිය (Est. Labor)</span>
                <span className="font-medium text-white">{formatLKR(result.estimatedLaborCost)}</span>
              </div>
              <div className="mt-4 flex items-baseline justify-between rounded-xl bg-amber-500/10 p-3.5 border border-amber-500/20">
                <span className="text-sm font-semibold text-amber-300">මුළු ඇස්තමේන්තුව</span>
                <span className="text-2xl font-extrabold text-amber-400">
                  {formatLKR(result.grandTotal)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}