'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Loader2, AlertCircle, Eye, EyeOff, ArrowLeft } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { BrandMark } from '@/components/ui/BrandMark';

export default function RegisterPage() {
  const router = useRouter();
  const supabase = createClient();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState<'homeowner' | 'contractor'>('homeowner');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // 1. Sign up with Supabase Auth
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName,
            role,
          },
        },
      });

      if (authError) throw authError;

      // 2. Insert profile record into public.users table
      if (authData.user) {
        const { error: profileError } = await supabase.from('users').insert({
          id: authData.user.id,
          email,
          full_name: fullName,
          role,
        });

        if (profileError) {
          console.error('Profile creation error:', profileError.message);
        }
      }

      router.push('/dashboard');
      router.refresh();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Could not create the account.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-zinc-50 px-4 py-8">
      <div className="mx-auto w-full max-w-sm">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 transition-colors hover:text-zinc-900"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to calculator
        </Link>
      </div>

      <div className="mx-auto my-auto w-full max-w-sm py-8">
        <div className="mb-6">
          <Link href="/">
            <BrandMark />
          </Link>
        </div>

        <div className="card p-6 sm:p-7">
          <h1 className="text-lg font-semibold tracking-tight text-zinc-950">
            Create an account
          </h1>
          <p className="mt-1 text-[13px] text-zinc-500">
            Save projects, customize rates, and generate BOQs.
          </p>

          {error && (
            <div className="alert-error mt-5">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleRegister} className="mt-5 space-y-4">
            <div>
              <label className="label" htmlFor="name">
                Full name
              </label>
              <input
                id="name"
                type="text"
                autoComplete="name"
                required
                placeholder="John Perera"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="input"
              />
            </div>

            <div>
              <label className="label" htmlFor="email">
                Email address
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                required
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input"
              />
            </div>

            <div>
              <label className="label" htmlFor="password">
                Password
              </label>
              <div className="relative mt-1.5">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  required
                  minLength={6}
                  placeholder="Minimum 6 characters"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full rounded-lg border border-zinc-200 bg-white py-2 pl-3 pr-10 text-sm text-zinc-950 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-colors placeholder:text-zinc-400 hover:border-zinc-300 focus:border-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-900/10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute inset-y-0 right-0 flex items-center px-3 text-zinc-400 transition-colors hover:text-zinc-700"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" strokeWidth={1.75} />
                  ) : (
                    <Eye className="h-4 w-4" strokeWidth={1.75} />
                  )}
                </button>
              </div>
            </div>

            <div>
              <span className="label">Account type</span>
              <div className="mt-1.5 grid grid-cols-2 gap-2.5">
                {[
                  { id: 'homeowner' as const, title: 'Homeowner', desc: 'Personal builds' },
                  { id: 'contractor' as const, title: 'Contractor', desc: 'Client BOQs' },
                ].map((opt) => {
                  const active = role === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setRole(opt.id)}
                      className={`rounded-lg border px-3 py-2.5 text-left transition-all ${
                        active
                          ? 'border-zinc-900 bg-zinc-50 ring-1 ring-zinc-900'
                          : 'border-zinc-200 bg-white hover:border-zinc-300'
                      }`}
                    >
                      <span className="block text-[13px] font-medium text-zinc-950">
                        {opt.title}
                      </span>
                      <span className="block text-[11px] text-zinc-500">{opt.desc}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn-primary mt-2 w-full">
              {loading && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
              {loading ? 'Creating account...' : 'Create account'}
            </button>
          </form>
        </div>

        <p className="mt-5 text-center text-[13px] text-zinc-500">
          Already have an account?{' '}
          <Link href="/login" className="font-medium text-zinc-950 hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
