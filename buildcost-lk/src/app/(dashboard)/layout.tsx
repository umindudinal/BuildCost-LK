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
    <div className="border-t border-[#e5e2db] pt-3">
      <div className="mb-2 flex items-center gap-2.5 px-2 py-1">
        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#eef3f8] text-[11px] font-semibold text-[#0f2942] ring-1 ring-inset ring-[#0f2942]/15">
          {initials}
        </div>
        <div className="min-w-0">
          <p className="truncate text-[13px] font-medium text-[#141a21]">{fullName}</p>
          <p className="truncate text-[11px] text-slate-500">{user.email}</p>
        </div>
      </div>
      <LogoutButton />
    </div>
  );
}

function SidebarUserSkeleton() {
  return (
    <div className="border-t border-[#e5e2db] pt-3">
      <div className="mb-2 flex items-center gap-2.5 px-2 py-1">
        <div className="h-7 w-7 shrink-0 rounded-full bg-[#f1efe9]" />
        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="h-3 w-20 rounded bg-[#f1efe9]" />
          <div className="h-2.5 w-28 rounded bg-[#f1efe9]" />
        </div>
      </div>
      <div className="h-8 w-full rounded-md bg-[#f1efe9]/70" />
    </div>
  );
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-[#f7f6f3] text-[#141a21]">
      {/* Desktop Sidebar */}
      <aside className="sticky top-0 hidden h-screen w-60 shrink-0 flex-col justify-between border-r border-[#e5e2db] bg-white px-3.5 py-4 md:flex">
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
        <header className="flex h-14 items-center justify-between border-b border-[#e5e2db] bg-white px-4 md:hidden">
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
