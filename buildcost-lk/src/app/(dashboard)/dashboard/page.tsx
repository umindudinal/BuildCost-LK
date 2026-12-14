import React, { Suspense } from 'react';
import Link from 'next/link';
import { Plus, MapPin, ChevronRight, FolderOpen, AlertCircle } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { formatLKR } from '@/lib/utils';

function statusBadgeClass(status?: string | null) {
  switch ((status || '').toLowerCase()) {
    case 'completed':
    case 'approved':
      return 'bg-emerald-50 text-emerald-700 ring-emerald-600/20';
    case 'in_progress':
    case 'active':
      return 'bg-blue-50 text-blue-700 ring-blue-600/20';
    default:
      return 'bg-zinc-100 text-zinc-600 ring-zinc-500/20';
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
        <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-500">
          <FolderOpen className="h-5 w-5" strokeWidth={1.75} />
        </div>
        <h2 className="mt-3.5 text-sm font-semibold text-zinc-950">No projects yet</h2>
        <p className="mt-1 max-w-xs text-[13px] text-zinc-500">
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
          <p className="text-xs font-medium text-zinc-500">Total projects</p>
          <p className="num mt-1 text-xl font-semibold tracking-tight text-zinc-950">
            {totalCount}
          </p>
        </div>
        <div className="card px-4 py-3.5">
          <p className="text-xs font-medium text-zinc-500">Combined estimate</p>
          <p className="num mt-1 text-xl font-semibold tracking-tight text-zinc-950">
            {formatLKR(combinedTotal)}
          </p>
        </div>
        <div className="card px-4 py-3.5">
          <p className="text-xs font-medium text-zinc-500">Average per project</p>
          <p className="num mt-1 text-xl font-semibold tracking-tight text-zinc-950">
            {formatLKR(averageTotal)}
          </p>
        </div>
      </div>

      <div className="card mt-6 overflow-hidden">
        <div className="hidden grid-cols-12 gap-4 border-b border-zinc-200/80 bg-zinc-50/70 px-4 py-2.5 text-[11px] font-medium uppercase tracking-wider text-zinc-500 sm:grid">
          <div className="col-span-5">Project</div>
          <div className="col-span-2">Status</div>
          <div className="col-span-2">Created</div>
          <div className="col-span-3 text-right">Estimated Total</div>
        </div>

        <div className="divide-y divide-zinc-200/70">
          {projectRows.map((project) => (
            <Link
              key={project.id}
              href={`/projects/${project.id}`}
              className="group grid grid-cols-1 items-center gap-2 px-4 py-3.5 transition-colors hover:bg-zinc-50/80 sm:grid-cols-12 sm:gap-4"
            >
              <div className="min-w-0 sm:col-span-5">
                <p className="truncate text-sm font-medium text-zinc-950">{project.title}</p>
                {project.location && (
                  <p className="mt-0.5 flex items-center gap-1 truncate text-xs text-zinc-500">
                    <MapPin className="h-3 w-3 shrink-0 text-zinc-400" />
                    {project.location}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2 sm:col-span-2">
                <span
                  className={`inline-flex items-center rounded-md px-2 py-0.5 text-[11px] font-medium ring-1 ring-inset ${statusBadgeClass(
                    project.status
                  )}`}
                >
                  {formatStatusLabel(project.status)}
                </span>
              </div>

              <div className="text-xs text-zinc-500 sm:col-span-2">
                {new Date(project.created_at).toLocaleDateString('en-LK', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                })}
              </div>

              <div className="flex items-center justify-between gap-2 sm:col-span-3 sm:justify-end">
                <span className="num text-sm font-medium text-zinc-950">
                  {formatLKR(project.grandTotal)}
                </span>
                <ChevronRight className="h-4 w-4 text-zinc-300 transition-transform group-hover:translate-x-0.5 group-hover:text-zinc-600" />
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
            <div className="h-3 w-24 rounded bg-zinc-100" />
            <div className="mt-2 h-6 w-32 rounded bg-zinc-100" />
          </div>
        ))}
      </div>
      <div className="card divide-y divide-zinc-200/70">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex items-center justify-between px-4 py-4">
            <div className="space-y-2">
              <div className="h-4 w-44 rounded bg-zinc-100" />
              <div className="h-3 w-28 rounded bg-zinc-100" />
            </div>
            <div className="h-4 w-24 rounded bg-zinc-100" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <div>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-zinc-950 sm:text-2xl">
            Projects
          </h1>
          <p className="mt-1 text-[13px] text-zinc-500">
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
