import React, { Suspense } from 'react';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { LogoutButton } from '@/components/ui/LogoutButton';
import { BrandMark } from '@/components/ui/BrandMark';
import { SidebarNav, MobileNav } from '@/components/dashboard/SidebarNav';

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

async function SidebarUserFooter() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  const fullName = user.user_metadata?.full_name || user.email?.split('@')[0] || 'User';
  const initials = getInitials(fullName) || 'U';

  return (
    <div className="border-t border-zinc-200/80 pt-3">
      <div className="mb-2 flex items-center gap-2.5 px-2 py-1">
        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-zinc-100 text-[11px] font-semibold text-zinc-700 ring-1 ring-inset ring-zinc-200">
          {initials}
        </div>
        <div className="min-w-0">
          <p className="truncate text-[13px] font-medium text-zinc-950">{fullName}</p>
          <p className="truncate text-[11px] text-zinc-500">{user.email}</p>
        </div>
      </div>
      <LogoutButton />
    </div>
  );
}

function SidebarUserSkeleton() {
  return (
    <div className="border-t border-zinc-200/80 pt-3">
      <div className="mb-2 flex items-center gap-2.5 px-2 py-1">
        <div className="h-7 w-7 shrink-0 rounded-full bg-zinc-100" />
        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="h-3 w-20 rounded bg-zinc-100" />
          <div className="h-2.5 w-28 rounded bg-zinc-100" />
        </div>
      </div>
      <div className="h-8 w-full rounded-lg bg-zinc-100/70" />
    </div>
  );
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-zinc-50 text-zinc-950">
      {/* Desktop Sidebar */}
      <aside className="sticky top-0 hidden h-screen w-60 shrink-0 flex-col justify-between border-r border-zinc-200/80 bg-white px-3.5 py-4 md:flex">
        <div>
          <div className="px-2 py-1">
            <Link href="/">
              <BrandMark size="sm" />
            </Link>
          </div>
          <Suspense fallback={null}>
            <SidebarNav />
          </Suspense>
        </div>

        <Suspense fallback={<SidebarUserSkeleton />}>
          <SidebarUserFooter />
        </Suspense>
      </aside>

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile Header */}
        <header className="flex h-14 items-center justify-between border-b border-zinc-200/80 bg-white px-4 md:hidden">
          <Link href="/">
            <BrandMark size="sm" />
          </Link>
          <LogoutButton compact />
        </header>
        <Suspense fallback={null}>
          <MobileNav />
        </Suspense>

        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-7 sm:px-8 sm:py-9">
          {children}
        </main>
      </div>
    </div>
  );
}
