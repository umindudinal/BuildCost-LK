import React, { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, MapPin, Calendar, FileText, Calculator, AlertCircle } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { formatLKR } from '@/lib/utils';

async function ProjectDetailContent({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: project, error } = await supabase
    .from('projects')
    .select('*')
    .eq('id', id)
    .eq('user_id', user?.id)
    .single();

  if (error?.code === 'PGRST116' || (!error && !project)) {
    notFound();
  }

  if (error) {
    return (
      <div className="alert-error mt-6">
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
        <span>Could not load project: {error.message}</span>
      </div>
    );
  }

  const materialCost = Number(project.total_material_cost || 0);
  const laborCost = Number(project.total_labor_cost || 0);
  const baseCost = materialCost + laborCost;
  const contingencyPercent = Number(project.contingency_percent || 0);
  const contingencyAmount = baseCost * (contingencyPercent / 100);
  const grandTotal = baseCost + contingencyAmount;

  return (
    <>
      <div className="mt-4 flex flex-col justify-between gap-4 border-b border-[#e5e2db] pb-5 sm:flex-row sm:items-start">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-xl font-semibold tracking-tight text-[#0f2942] sm:text-2xl">
              {project.title}
            </h1>
            <span className="inline-flex rounded bg-[#eef3f8] px-2 py-0.5 text-[11px] font-medium capitalize text-[#0f2942] ring-1 ring-inset ring-[#0f2942]/15">
              {String(project.status || 'active').replace(/_/g, ' ')}
            </span>
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-slate-500">
            {project.location && (
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-slate-400" />
                {project.location}
              </span>
            )}
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5 text-slate-400" />
              Created{' '}
              {new Date(project.created_at).toLocaleDateString('en-LK', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              })}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link href="/calculator" className="btn-secondary">
            <Calculator className="h-3.5 w-3.5" />
            Quick calculator
          </Link>
          <Link href={`/projects/${project.id}/boq`} className="btn-primary">
            <FileText className="h-3.5 w-3.5" />
            View BOQ
          </Link>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="card px-4 py-3.5">
          <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
            Materials
          </p>
          <p className="num mt-1 text-lg font-semibold text-[#0f2942]">
            {formatLKR(materialCost)}
          </p>
        </div>
        <div className="card px-4 py-3.5">
          <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
            Estimated labour
          </p>
          <p className="num mt-1 text-lg font-semibold text-[#0f2942]">
            {formatLKR(laborCost)}
          </p>
        </div>
        <div className="card px-4 py-3.5">
          <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
            Contingency ({contingencyPercent}%)
          </p>
          <p className="num mt-1 text-lg font-semibold text-[#0f2942]">
            {formatLKR(contingencyAmount)}
          </p>
        </div>
        <div className="rounded-lg border border-[#0f2942] bg-[#0f2942] px-4 py-3.5 text-white shadow-[0_1px_2px_rgba(15,41,66,0.18)]">
          <p className="font-mono text-[11px] uppercase tracking-wider text-slate-300">
            Grand total
          </p>
          <p className="num mt-1 text-lg font-semibold text-white">
            {formatLKR(grandTotal)}
          </p>
        </div>
      </div>

      {project.description && (
        <div className="card mt-6 p-5">
          <h2 className="font-mono text-[11px] font-medium uppercase tracking-wider text-slate-500">
            Scope notes
          </h2>
          <p className="mt-2 whitespace-pre-line text-sm text-slate-700">
            {project.description}
          </p>
        </div>
      )}

      <div className="card mt-6 p-6 text-center">
        <h2 className="text-sm font-semibold text-[#0f2942]">BOQ work items</h2>
        <p className="mx-auto mt-1 max-w-md text-[13px] text-slate-500">
          Line-item calculators for masonry, tiling, concrete, and painting will appear here once
          the project items API is connected.
        </p>
        <div className="mt-4 flex items-center justify-center gap-2">
          <Link href={`/projects/${project.id}/boq`} className="btn-secondary">
            Open BOQ summary
          </Link>
        </div>
      </div>
    </>
  );
}

function ProjectDetailSkeleton() {
  return (
    <div className="mt-4 space-y-6">
      <div className="space-y-2">
        <div className="h-7 w-56 rounded bg-[#f1efe9]" />
        <div className="h-4 w-40 rounded bg-[#f1efe9]" />
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="card px-4 py-3.5">
            <div className="h-3 w-20 rounded bg-[#f1efe9]" />
            <div className="mt-2 h-6 w-28 rounded bg-[#f1efe9]" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <div>
      <Link
        href="/dashboard"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 transition-colors hover:text-[#0f2942]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to projects
      </Link>

      <Suspense fallback={<ProjectDetailSkeleton />}>
        <ProjectDetailContent params={params} />
      </Suspense>
    </div>
  );
}
