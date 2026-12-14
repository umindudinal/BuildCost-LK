'use client';

import React, { useMemo, useState } from 'react';
import { Search, RotateCcw, Check } from 'lucide-react';
import { DEFAULT_SL_RATES } from '@/lib/calculations';
import { formatLKR } from '@/lib/utils';

type Category = 'All' | 'Masonry' | 'Tiling' | 'Painting';

const CATEGORY_MAP: Record<string, Exclude<Category, 'All'>> = {
  CEMENT_50KG: 'Masonry',
  BLOCK_4_INCH: 'Masonry',
  BLOCK_6_INCH: 'Masonry',
  RIVER_SAND: 'Masonry',
  FLOOR_TILE_2X2: 'Tiling',
  TILE_ADHESIVE_25KG: 'Tiling',
  EMULSION_PAINT: 'Painting',
  WALL_PUTTY_20KG: 'Painting',
};

const CATEGORIES: Category[] = ['All', 'Masonry', 'Tiling', 'Painting'];

export default function RatesPage() {
  const [rates, setRates] = useState<Record<string, number>>(() =>
    Object.fromEntries(
      Object.entries(DEFAULT_SL_RATES).map(([code, item]) => [code, item.priceLkr])
    )
  );
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<Category>('All');
  const [editingCode, setEditingCode] = useState<string | null>(null);
  const [draftValue, setDraftValue] = useState<string>('');

  const hasCustomRates = useMemo(
    () =>
      Object.entries(DEFAULT_SL_RATES).some(
        ([code, item]) => rates[code] !== item.priceLkr
      ),
    [rates]
  );

  const filteredItems = useMemo(() => {
    const query = search.trim().toLowerCase();
    return Object.entries(DEFAULT_SL_RATES)
      .map(([code, item]) => ({
        code,
        name: item.name,
        unit: item.unit,
        defaultPrice: item.priceLkr,
        currentPrice: rates[code] ?? item.priceLkr,
        category: CATEGORY_MAP[code] ?? 'Masonry',
      }))
      .filter((item) => {
        if (category !== 'All' && item.category !== category) return false;
        if (
          query &&
          !item.name.toLowerCase().includes(query) &&
          !item.code.toLowerCase().includes(query) &&
          !item.unit.toLowerCase().includes(query)
        ) {
          return false;
        }
        return true;
      });
  }, [rates, search, category]);

  const startEdit = (code: string, currentPrice: number) => {
    setEditingCode(code);
    setDraftValue(String(currentPrice));
  };

  const commitEdit = (code: string) => {
    const parsed = Number(draftValue);
    if (!Number.isNaN(parsed) && parsed >= 0) {
      setRates((prev) => ({ ...prev, [code]: parsed }));
    }
    setEditingCode(null);
  };

  const resetAll = () => {
    setRates(
      Object.fromEntries(
        Object.entries(DEFAULT_SL_RATES).map(([code, item]) => [code, item.priceLkr])
      )
    );
    setEditingCode(null);
  };

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-zinc-950 sm:text-2xl">
            Material rates
          </h1>
          <p className="mt-1 text-[13px] text-zinc-500">
            Sri Lanka benchmark unit prices in LKR. Click any rate to adjust for your supplier.
          </p>
        </div>

        {hasCustomRates && (
          <button type="button" onClick={resetAll} className="btn-secondary self-start sm:self-auto">
            <RotateCcw className="h-3.5 w-3.5" />
            Reset to defaults
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="mt-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="inline-flex rounded-lg bg-zinc-100/90 p-1 self-start">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-md px-3 py-1 text-xs font-medium transition-all ${
                  active
                    ? 'bg-white text-zinc-950 shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                    : 'text-zinc-600 hover:text-zinc-950'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-400" />
          <input
            type="text"
            placeholder="Filter materials..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="block w-full rounded-lg border border-zinc-200 bg-white py-1.5 pl-8 pr-3 text-[13px] text-zinc-950 shadow-[0_1px_2px_rgba(0,0,0,0.03)] placeholder:text-zinc-400 hover:border-zinc-300 focus:border-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-900/10"
          />
        </div>
      </div>

      {/* Rates Table */}
      <div className="card mt-4 overflow-hidden">
        <div className="hidden grid-cols-12 gap-4 border-b border-zinc-200/80 bg-zinc-50/70 px-4 py-2.5 text-[11px] font-medium uppercase tracking-wider text-zinc-500 sm:grid">
          <div className="col-span-5">Material</div>
          <div className="col-span-2">Category</div>
          <div className="col-span-2">Unit</div>
          <div className="col-span-3 text-right">Unit Rate (LKR)</div>
        </div>

        {filteredItems.length === 0 ? (
          <div className="px-4 py-10 text-center text-[13px] text-zinc-500">
            No materials match &ldquo;{search}&rdquo;.
          </div>
        ) : (
          <div className="divide-y divide-zinc-200/70">
            {filteredItems.map((item) => {
              const isModified = item.currentPrice !== item.defaultPrice;
              const isEditing = editingCode === item.code;

              return (
                <div
                  key={item.code}
                  className="grid grid-cols-1 items-center gap-2 px-4 py-3.5 transition-colors hover:bg-zinc-50/60 sm:grid-cols-12 sm:gap-4"
                >
                  <div className="min-w-0 sm:col-span-5">
                    <div className="flex items-center gap-2">
                      <p className="truncate text-sm font-medium text-zinc-950">{item.name}</p>
                      {isModified && (
                        <span className="rounded bg-blue-50 px-1.5 py-0.5 text-[10px] font-medium text-blue-700 ring-1 ring-inset ring-blue-600/20">
                          Custom
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 font-mono text-[11px] text-zinc-400">{item.code}</p>
                  </div>

                  <div className="sm:col-span-2">
                    <span className="inline-flex rounded-md bg-zinc-100 px-2 py-0.5 text-[11px] font-medium text-zinc-600">
                      {item.category}
                    </span>
                  </div>

                  <div className="text-xs text-zinc-600 sm:col-span-2">Per {item.unit}</div>

                  <div className="flex items-center justify-end gap-2 sm:col-span-3">
                    {isEditing ? (
                      <div className="flex items-center gap-1.5">
                        <input
                          type="number"
                          min={0}
                          autoFocus
                          value={draftValue}
                          onChange={(e) => setDraftValue(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') commitEdit(item.code);
                            if (e.key === 'Escape') setEditingCode(null);
                          }}
                          className="num w-28 rounded-md border border-zinc-900 bg-white px-2 py-1 text-right text-sm text-zinc-950 focus:outline-none focus:ring-2 focus:ring-zinc-900/10"
                        />
                        <button
                          type="button"
                          onClick={() => commitEdit(item.code)}
                          aria-label="Save rate"
                          className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-zinc-900 text-white hover:bg-zinc-800"
                        >
                          <Check className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => startEdit(item.code, item.currentPrice)}
                        className="num rounded-md px-2 py-1 text-sm font-medium text-zinc-950 transition-colors hover:bg-zinc-100"
                        title="Click to edit rate"
                      >
                        {formatLKR(item.currentPrice)}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <p className="mt-3 text-xs text-zinc-500">
        Benchmark rates are indicative Sri Lankan averages and may vary by district, transport,
        and supplier.
      </p>
    </div>
  );
}
