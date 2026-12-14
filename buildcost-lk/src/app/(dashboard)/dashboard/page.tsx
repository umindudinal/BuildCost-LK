import React from 'react';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import { formatLKR } from '@/lib/utils';

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: projects, error } = await supabase
    .from('projects')
    .select('*')
    .eq('user_id', user?.id)
    .order('created_at', { ascending: false });

  return (
    <div>
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Projects</h1>
          <p className="mt-1 text-sm text-stone-500">Your saved estimates and bills of quantities.</p>
        </div>
        <Link href="/projects/new" className="btn-primary">
          New project
        </Link>
      </div>

      {error && (
        <div className="alert-error mt-6">Could not load projects: {error.message}</div>
      )}

      {!error && (!projects || projects.length === 0) ? (
        <div className="card mt-8 p-10 text-center">
          <h2 className="font-medium">No projects yet</h2>
          <p className="mx-auto mt-1 max-w-sm text-sm text-stone-500">
            Create a project to estimate materials and labour for a build or renovation.
          </p>
          <Link href="/projects/new" className="btn-primary mt-5">
            Create your first project
          </Link>
        </div>
      ) : (
        <div className="card mt-8 divide-y divide-stone-200">
          {projects?.map((project) => {
            const baseCost =
              Number(project.total_material_cost || 0) + Number(project.total_labor_cost || 0);
            const contingency = baseCost * (Number(project.contingency_percent || 0) / 100);
            const grandTotal = baseCost + contingency;

            return (
              <Link
                key={project.id}
                href={`/projects/${project.id}`}
                className="flex items-center justify-between gap-4 px-4 py-3 hover:bg-stone-50"
              >
                <div className="min-w-0">
                  <p className="truncate font-medium">{project.title}</p>
                  <p className="mt-0.5 truncate text-xs text-stone-500">
                    {[project.location, project.status, new Date(project.created_at).toLocaleDateString('en-LK')]
                      .filter(Boolean)
                      .join(' · ')}
                  </p>
                </div>
                <p className="num shrink-0 text-sm font-medium">{formatLKR(grandTotal)}</p>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
