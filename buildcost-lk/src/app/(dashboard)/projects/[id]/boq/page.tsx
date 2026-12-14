import React, { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, AlertCircle } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { formatLKR } from '@/lib/utils';

async function ProjectBoqContent({ params }: { params: Promise<{ id: string }> }) {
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
        <span>Could not load BOQ: {error.message}</span>
      </div>
    );
  }

  const materialCost = Number(project.total_material_cost || 0);
  const laborCost = Number(project.total_labor_cost || 0);
  const subtotal = materialCost + laborCost;
  const contingencyPercent = Number(project.contingency_percent || 0);
  const contingencyAmount = subtotal * (contingencyPercent / 100);
  const grandTotal = subtotal + contingencyAmount;

  return (
    <>
      <Link
        href={`/projects/${project.id}`}
        className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 transition-colors hover:text-[#0f2942]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to project
      </Link>

      <div className="card mt-4 overflow-hidden">
        <div className="border-b border-[#e5e2db] bg-[#faf9f7] px-6 py-5">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-[#b45309]">
            Bill of Quantities Summary
          </p>
          <h1 className="mt-1 text-xl font-semibold tracking-tight text-[#0f2942]">
            {project.title}
          </h1>
          {project.location && (
            <p className="mt-0.5 text-xs text-slate-500">{project.location}</p>
          )}
        </div>

        <div className="p-6">
          <dl className="divide-y divide-[#efede7] text-sm">
            <div className="flex justify-between py-3">
              <dt className="text-slate-600">Total material cost</dt>
              <dd className="num font-medium text-[#141a21]">{formatLKR(materialCost)}</dd>
            </div>
            <div className="flex justify-between py-3">
              <dt className="text-slate-600">Total estimated labour</dt>
              <dd className="num font-medium text-[#141a21]">{formatLKR(laborCost)}</dd>
            </div>
            <div className="flex justify-between py-3">
              <dt className="text-slate-600">Base subtotal</dt>
              <dd className="num font-medium text-[#141a21]">{formatLKR(subtotal)}</dd>
            </div>
            <div className="flex justify-between py-3">
              <dt className="text-slate-600">Contingency ({contingencyPercent}%)</dt>
              <dd className="num font-medium text-[#141a21]">
                {formatLKR(contingencyAmount)}
              </dd>
            </div>
            <div className="flex justify-between pt-4 text-base font-semibold">
              <dt className="text-[#0f2942]">Grand Total</dt>
              <dd className="num text-[#0f2942]">{formatLKR(grandTotal)}</dd>
            </div>
          </dl>
        </div>
      </div>
    </>
  );
}

function BoqSkeleton() {
  return (
    <div className="card mt-8 space-y-4 p-6">
      <div className="h-5 w-48 rounded bg-[#f1efe9]" />
      <div className="h-4 w-full rounded bg-[#f1efe9]" />
      <div className="h-4 w-full rounded bg-[#f1efe9]" />
      <div className="h-4 w-3/4 rounded bg-[#f1efe9]" />
    </div>
  );
}

export default function ProjectBoqPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <div className="mx-auto max-w-3xl">
      <Suspense fallback={<BoqSkeleton />}>
        <ProjectBoqContent params={params} />
      </Suspense>
    </div>
  );
}
