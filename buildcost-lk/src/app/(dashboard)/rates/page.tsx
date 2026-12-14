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
      <div className="flex flex-col justify-between gap-4 border-b border-[#e5e2db] pb-5 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-[#0f2942] sm:text-2xl">
            Material rates
          </h1>
          <p className="mt-1 text-[13px] text-slate-500">
            Sri Lanka benchmark unit prices in LKR. Click any rate to adjust for your supplier.
          </p>
        </div>

        {hasCustomRates && (
          <button
            type="button"
            onClick={resetAll}
            className="btn-secondary self-start sm:self-auto"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset to defaults
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="mt-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="inline-flex self-start rounded-md border border-[#e5e2db] bg-white p-0.5">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded px-3 py-1 text-xs font-medium transition-all ${
                  active
                    ? 'bg-[#0f2942] text-white'
                    : 'text-slate-600 hover:text-[#0f2942]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Filter materials..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="block w-full rounded-md border border-[#dcd8cf] bg-white py-1.5 pl-8 pr-3 text-[13px] text-[#141a21] shadow-[0_1px_1px_rgba(15,41,66,0.03)] placeholder:text-slate-400 hover:border-slate-400 focus:border-[#0f2942] focus:outline-none focus:ring-2 focus:ring-[#0f2942]/12"
          />
        </div>
      </div>

      {/* Rates Table */}
      <div className="card mt-4 overflow-hidden">
        <div className="hidden grid-cols-12 gap-4 border-b border-[#e5e2db] bg-[#faf9f7] px-4 py-2.5 font-mono text-[11px] font-medium uppercase tracking-wider text-slate-500 sm:grid">
          <div className="col-span-5">Material</div>
          <div className="col-span-2">Category</div>
          <div className="col-span-2">Unit</div>
          <div className="col-span-3 text-right">Unit Rate (LKR)</div>
        </div>

        {filteredItems.length === 0 ? (
          <div className="px-4 py-10 text-center text-[13px] text-slate-500">
            No materials match &ldquo;{search}&rdquo;.
          </div>
        ) : (
          <div className="divide-y divide-[#efede7]">
            {filteredItems.map((item) => {
              const isModified = item.currentPrice !== item.defaultPrice;
              const isEditing = editingCode === item.code;

              return (
                <div
                  key={item.code}
                  className="grid grid-cols-1 items-center gap-2 px-4 py-3.5 transition-colors hover:bg-[#faf9f7] sm:grid-cols-12 sm:gap-4"
                >
                  <div className="min-w-0 sm:col-span-5">
                    <div className="flex items-center gap-2">
                      <p className="truncate text-sm font-medium text-[#141a21]">{item.name}</p>
                      {isModified && (
                        <span className="rounded bg-amber-50 px-1.5 py-0.5 text-[10px] font-medium text-[#b45309] ring-1 ring-inset ring-amber-600/20">
                          Custom
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 font-mono text-[11px] text-slate-400">{item.code}</p>
                  </div>

                  <div className="sm:col-span-2">
                    <span className="inline-flex rounded bg-[#f1efe9] px-2 py-0.5 text-[11px] font-medium text-slate-600">
                      {item.category}
                    </span>
                  </div>

                  <div className="text-xs text-slate-600 sm:col-span-2">Per {item.unit}</div>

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
                          className="num w-28 rounded border border-[#0f2942] bg-white px-2 py-1 text-right text-sm text-[#141a21] focus:outline-none focus:ring-2 focus:ring-[#0f2942]/12"
                        />
                        <button
                          type="button"
                          onClick={() => commitEdit(item.code)}
                          aria-label="Save rate"
                          className="inline-flex h-7 w-7 items-center justify-center rounded bg-[#0f2942] text-white hover:bg-[#173a5e]"
                        >
                          <Check className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => startEdit(item.code, item.currentPrice)}
                        className="num rounded px-2 py-1 text-sm font-medium text-[#0f2942] transition-colors hover:bg-[#eef3f8]"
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

      <p className="mt-3 text-xs text-slate-500">
        Benchmark rates are indicative Sri Lankan averages and may vary by district, transport,
        and supplier.
      </p>
    </div>
  );
}
