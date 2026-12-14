'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Loader2, AlertCircle } from 'lucide-react';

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

      // Redirect directly to the newly created project's BOQ workspace
      router.push(`/projects/${result.project.id}`);
      router.refresh();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl">
      <Link href="/dashboard" className="text-sm text-stone-600 hover:text-stone-900">
        ← Back to projects
      </Link>

      <h1 className="mt-4 text-2xl font-semibold tracking-tight">New project</h1>
      <p className="mt-1 text-sm text-stone-500">
        Enter the basics, then add work items to build the BOQ.
      </p>

      {error && (
        <div className="alert-error mt-5">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        <div>
          <label className="label" htmlFor="title">Project title</label>
          <input
            id="title"
            type="text"
            required
            placeholder="Kitchen and bathroom renovation"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="input"
          />
        </div>

        <div>
          <label className="label" htmlFor="location">Location</label>
          <input
            id="location"
            type="text"
            placeholder="Colombo"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="input"
          />
        </div>

        <div>
          <label className="label" htmlFor="contingency">Contingency (%)</label>
          <input
            id="contingency"
            type="number"
            min="0"
            max="30"
            value={contingencyPercent}
            onChange={(e) => setContingencyPercent(Number(e.target.value))}
            className="input w-28"
          />
          <p className="mt-1 text-xs text-stone-500">
            A buffer for price changes. 10% is typical.
          </p>
        </div>

        <div>
          <label className="label" htmlFor="notes">Notes</label>
          <textarea
            id="notes"
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="input"
          />
        </div>

        <div className="flex items-center gap-3 border-t border-stone-200 pt-5">
          <button type="submit" disabled={loading} className="btn-primary">
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            {loading ? 'Creating...' : 'Create project'}
          </button>
          <Link href="/dashboard" className="btn-secondary">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
