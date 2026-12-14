'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FolderKanban, PlusCircle, Banknote, Calculator } from 'lucide-react';

const WORKSPACE_NAV = [
  { href: '/dashboard', label: 'Projects', icon: FolderKanban },
  { href: '/projects/new', label: 'New project', icon: PlusCircle },
  { href: '/rates', label: 'Material rates', icon: Banknote },
];

const TOOLS_NAV = [{ href: '/', label: 'Quick calculator', icon: Calculator }];

function isRouteActive(pathname: string, href: string) {
  if (href === '/') return pathname === '/';
  if (href === '/dashboard') {
    return (
      pathname === '/dashboard' ||
      (pathname.startsWith('/projects/') && pathname !== '/projects/new')
    );
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <div className="mt-6 space-y-6">
      <div>
        <p className="px-2.5 text-[11px] font-medium uppercase tracking-wider text-zinc-400">
          Workspace
        </p>
        <nav className="mt-1.5 space-y-0.5">
          {WORKSPACE_NAV.map((item) => {
            const Icon = item.icon;
            const active = isRouteActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] transition-colors ${
                  active
                    ? 'bg-zinc-100 font-medium text-zinc-950'
                    : 'text-zinc-600 hover:bg-zinc-100/70 hover:text-zinc-950'
                }`}
              >
                <Icon
                  className={`h-4 w-4 ${active ? 'text-zinc-900' : 'text-zinc-400'}`}
                  strokeWidth={1.75}
                />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      <div>
        <p className="px-2.5 text-[11px] font-medium uppercase tracking-wider text-zinc-400">
          Tools
        </p>
        <nav className="mt-1.5 space-y-0.5">
          {TOOLS_NAV.map((item) => {
            const Icon = item.icon;
            const active = isRouteActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] transition-colors ${
                  active
                    ? 'bg-zinc-100 font-medium text-zinc-950'
                    : 'text-zinc-600 hover:bg-zinc-100/70 hover:text-zinc-950'
                }`}
              >
                <Icon
                  className={`h-4 w-4 ${active ? 'text-zinc-900' : 'text-zinc-400'}`}
                  strokeWidth={1.75}
                />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}

export function MobileNav() {
  const pathname = usePathname();
  const items = [...WORKSPACE_NAV, ...TOOLS_NAV];

  return (
    <nav className="flex gap-1 overflow-x-auto border-b border-zinc-200/80 bg-white px-4 py-2 md:hidden">
      {items.map((item) => {
        const active = isRouteActive(pathname, item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`shrink-0 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
              active
                ? 'bg-zinc-900 text-white'
                : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950'
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
