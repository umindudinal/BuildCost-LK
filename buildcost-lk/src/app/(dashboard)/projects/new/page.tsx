'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Loader2, AlertCircle } from 'lucide-react';

const CONTINGENCY_PRESETS = [5, 10, 15];

export default function NewProjectPage() {
  const router = useRouter();

  const [title, setTitle] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [contingencyPercent, setContingencyPercent] = useState<number>(10);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          location,
          description,
          contingency_percent: contingencyPercent,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Could not create the project.');
      }

      router.push(`/projects/${result.project.id}`);
      router.refresh();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl">
      <Link
        href="/dashboard"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 transition-colors hover:text-[#0f2942]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to projects
      </Link>

      <div className="mt-4">
        <h1 className="text-xl font-semibold tracking-tight text-[#0f2942] sm:text-2xl">
          New project
        </h1>
        <p className="mt-1 text-[13px] text-slate-500">
          Set up your project details and contingency buffer to start building your BOQ.
        </p>
      </div>

      {error && (
        <div className="alert-error mt-5">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="card mt-6 overflow-hidden">
        <div className="space-y-5 p-5 sm:p-6">
          <div>
            <label className="label" htmlFor="title">
              Project title <span className="text-[#b45309]">*</span>
            </label>
            <input
              id="title"
              type="text"
              required
              placeholder="e.g. Two-storey residence — Maharagama"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="input"
            />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="location">
                Location / district
              </label>
              <input
                id="location"
                type="text"
                placeholder="e.g. Colombo, Kandy, Galle"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="input"
              />
            </div>

            <div>
              <label className="label" htmlFor="contingency">
                Contingency allowance
              </label>
              <div className="mt-1.5 flex items-center gap-2">
                <div className="relative w-28">
                  <input
                    id="contingency"
                    type="number"
                    min={0}
                    max={30}
                    value={contingencyPercent}
                    onChange={(e) => setContingencyPercent(Number(e.target.value))}
                    className="num block w-full rounded-md border border-[#dcd8cf] bg-white py-2 pl-3 pr-8 text-sm text-[#141a21] shadow-[0_1px_1px_rgba(15,41,66,0.03)] transition-colors hover:border-slate-400 focus:border-[#0f2942] focus:outline-none focus:ring-2 focus:ring-[#0f2942]/12"
                  />
                  <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center font-mono text-xs text-slate-400">
                    %
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  {CONTINGENCY_PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setContingencyPercent(preset)}
                      className={`num rounded px-2 py-1.5 text-xs font-medium transition-colors ${
                        contingencyPercent === preset
                          ? 'bg-[#0f2942] text-white'
                          : 'bg-[#f1efe9] text-slate-600 hover:bg-[#e5e2db] hover:text-[#0f2942]'
                      }`}
                    >
                      {preset}%
                    </button>
                  ))}
                </div>
              </div>
              <p className="mt-1.5 text-xs text-slate-500">
                Buffer for material price fluctuations. 10% is standard.
              </p>
            </div>
          </div>

          <div>
            <label className="label" htmlFor="notes">
              Scope notes
            </label>
            <textarea
              id="notes"
              rows={3}
              placeholder="Optional notes on structure, specifications, or site access..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="input"
            />
          </div>
        </div>

        <div className="flex items-center justify-end gap-2.5 border-t border-[#e5e2db] bg-[#faf9f7] px-5 py-3.5 sm:px-6">
          <Link href="/dashboard" className="btn-secondary">
            Cancel
          </Link>
          <button type="submit" disabled={loading} className="btn-primary">
            {loading && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
            {loading ? 'Creating...' : 'Create project'}
          </button>
        </div>
      </form>
    </div>
  );
}
