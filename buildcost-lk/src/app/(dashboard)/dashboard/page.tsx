import React, { Suspense } from 'react';
import Link from 'next/link';
import { Plus, MapPin, ChevronRight, FolderOpen, AlertCircle } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { formatLKR } from '@/lib/utils';

function statusBadgeClass(status?: string | null) {
  switch ((status || '').toLowerCase()) {
    case 'completed':
    case 'approved':
      return 'bg-emerald-50 text-emerald-800 ring-emerald-700/15';
    case 'in_progress':
    case 'active':
      return 'bg-[#eef3f8] text-[#0f2942] ring-[#0f2942]/15';
    default:
      return 'bg-[#f1efe9] text-slate-600 ring-slate-500/15';
  }
}

function formatStatusLabel(status?: string | null) {
  if (!status) return 'Draft';
  return status.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

async function ProjectsContent() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: projects, error } = await supabase
    .from('projects')
    .select('*')
    .eq('user_id', user?.id)
    .order('created_at', { ascending: false });

  if (error) {
    return (
      <div className="alert-error mt-6">
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
        <span>Could not load projects: {error.message}</span>
      </div>
    );
  }

  const projectRows = (projects ?? []).map((project) => {
    const baseCost =
      Number(project.total_material_cost || 0) + Number(project.total_labor_cost || 0);
    const contingency = baseCost * (Number(project.contingency_percent || 0) / 100);
    const grandTotal = baseCost + contingency;
    return { ...project, grandTotal };
  });

  const totalCount = projectRows.length;
  const combinedTotal = projectRows.reduce((sum, p) => sum + p.grandTotal, 0);
  const averageTotal = totalCount > 0 ? combinedTotal / totalCount : 0;

  if (totalCount === 0) {
    return (
      <div className="card mt-6 flex flex-col items-center justify-center px-6 py-14 text-center">
        <div className="flex h-10 w-10 items-center justify-center rounded-md border border-[#e5e2db] bg-[#f7f6f3] text-[#0f2942]">
          <FolderOpen className="h-5 w-5" strokeWidth={1.75} />
        </div>
        <h2 className="mt-3.5 text-sm font-semibold text-[#0f2942]">No projects yet</h2>
        <p className="mt-1 max-w-xs text-[13px] text-slate-500">
          Create your first project to organize rooms, calculate material quantities, and
          generate a BOQ.
        </p>
        <Link href="/projects/new" className="btn-primary mt-5">
          <Plus className="h-4 w-4" strokeWidth={2} />
          Create project
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="card px-4 py-3.5">
          <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
            Total projects
          </p>
          <p className="num mt-1 text-xl font-semibold tracking-tight text-[#0f2942]">
            {totalCount}
          </p>
        </div>
        <div className="card px-4 py-3.5">
          <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
            Combined estimate
          </p>
          <p className="num mt-1 text-xl font-semibold tracking-tight text-[#0f2942]">
            {formatLKR(combinedTotal)}
          </p>
        </div>
        <div className="card px-4 py-3.5">
          <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
            Average per project
          </p>
          <p className="num mt-1 text-xl font-semibold tracking-tight text-[#0f2942]">
            {formatLKR(averageTotal)}
          </p>
        </div>
      </div>

      <div className="card mt-6 overflow-hidden">
        <div className="hidden grid-cols-12 gap-4 border-b border-[#e5e2db] bg-[#faf9f7] px-4 py-2.5 font-mono text-[11px] font-medium uppercase tracking-wider text-slate-500 sm:grid">
          <div className="col-span-5">Project</div>
          <div className="col-span-2">Status</div>
          <div className="col-span-2">Created</div>
          <div className="col-span-3 text-right">Estimated Total</div>
        </div>

        <div className="divide-y divide-[#efede7]">
          {projectRows.map((project) => (
            <Link
              key={project.id}
              href={`/projects/${project.id}`}
              className="group grid grid-cols-1 items-center gap-2 px-4 py-3.5 transition-colors hover:bg-[#faf9f7] sm:grid-cols-12 sm:gap-4"
            >
              <div className="min-w-0 sm:col-span-5">
                <p className="truncate text-sm font-medium text-[#141a21] group-hover:text-[#0f2942]">
                  {project.title}
                </p>
                {project.location && (
                  <p className="mt-0.5 flex items-center gap-1 truncate text-xs text-slate-500">
                    <MapPin className="h-3 w-3 shrink-0 text-slate-400" />
                    {project.location}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2 sm:col-span-2">
                <span
                  className={`inline-flex items-center rounded px-2 py-0.5 text-[11px] font-medium ring-1 ring-inset ${statusBadgeClass(
                    project.status
                  )}`}
                >
                  {formatStatusLabel(project.status)}
                </span>
              </div>

              <div className="text-xs text-slate-500 sm:col-span-2">
                {new Date(project.created_at).toLocaleDateString('en-LK', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                })}
              </div>

              <div className="flex items-center justify-between gap-2 sm:col-span-3 sm:justify-end">
                <span className="num text-sm font-medium text-[#0f2942]">
                  {formatLKR(project.grandTotal)}
                </span>
                <ChevronRight className="h-4 w-4 text-slate-300 transition-transform group-hover:translate-x-0.5 group-hover:text-[#0f2942]" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}

function ProjectsSkeleton() {
  return (
    <div className="mt-6 space-y-6">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="card px-4 py-3.5">
            <div className="h-3 w-24 rounded bg-[#f1efe9]" />
            <div className="mt-2 h-6 w-32 rounded bg-[#f1efe9]" />
          </div>
        ))}
      </div>
      <div className="card divide-y divide-[#efede7]">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex items-center justify-between px-4 py-4">
            <div className="space-y-2">
              <div className="h-4 w-44 rounded bg-[#f1efe9]" />
              <div className="h-3 w-28 rounded bg-[#f1efe9]" />
            </div>
            <div className="h-4 w-24 rounded bg-[#f1efe9]" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <div>
      <div className="flex flex-col justify-between gap-4 border-b border-[#e5e2db] pb-5 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-[#0f2942] sm:text-2xl">
            Projects
          </h1>
          <p className="mt-1 text-[13px] text-slate-500">
            Manage your construction estimates and bills of quantities.
          </p>
        </div>
        <Link href="/projects/new" className="btn-primary self-start sm:self-auto">
          <Plus className="h-4 w-4" strokeWidth={2} />
          New project
        </Link>
      </div>

      <Suspense fallback={<ProjectsSkeleton />}>
        <ProjectsContent />
      </Suspense>
    </div>
  );
}
