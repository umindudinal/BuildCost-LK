import React from 'react';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { LogoutButton } from '@/components/ui/LogoutButton';

const NAV = [
  { href: '/dashboard', label: 'Projects' },
  { href: '/projects/new', label: 'New project' },
  { href: '/rates', label: 'Material rates' },
  { href: '/', label: 'Quick calculator' },
];

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  const fullName = user.user_metadata?.full_name || user.email?.split('@')[0] || 'User';

  return (
    <div className="flex min-h-screen">
      <aside className="hidden w-56 flex-col justify-between border-r border-stone-200 bg-white px-4 py-5 md:flex">
        <div>
          <Link href="/" className="px-2 text-base font-semibold tracking-tight">
            BuildCost LK
          </Link>

          <nav className="mt-6 space-y-0.5">
            {NAV.map((item) => (
              <Link
                key={item.href + item.label}
                href={item.href}
                className="block rounded-md px-2 py-1.5 text-sm text-stone-600 hover:bg-stone-100 hover:text-stone-900"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="border-t border-stone-200 pt-4">
          <div className="mb-3 px-2">
            <p className="truncate text-sm font-medium">{fullName}</p>
            <p className="truncate text-xs text-stone-500">{user.email}</p>
          </div>
          <LogoutButton />
        </div>
      </aside>

      <div className="flex flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-stone-200 bg-white px-4 py-3 md:hidden">
          <Link href="/" className="font-semibold tracking-tight">
            BuildCost LK
          </Link>
          <div className="w-28">
            <LogoutButton />
          </div>
        </header>

        <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-8">{children}</main>
      </div>
    </div>
  );
}
