"use client";

import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/Button";

export function Header() {
  const { isAuthenticated, user, signOut, isLoading } = useAuth();

  // Prevent auth flash
  if (isLoading) {
    return (
      <header className="sticky top-0 z-50 border-b border-zinc-200/60 dark:border-zinc-800/60 bg-white/80 dark:bg-zinc-900/80 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16">
            <Link
              href="/"
              className="text-xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100"
            >
              Todo<span className="text-blue-600">.</span>
            </Link>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200/60 dark:border-zinc-800/60 bg-white/80 dark:bg-zinc-900/80 backdrop-blur">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link
            href={isAuthenticated ? "/dashboard" : "/"}
            className="text-xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100 hover:opacity-90 transition"
          >
            Todo<span className="text-blue-600">.</span>
          </Link>

          {/* Navigation */}
          <nav className="flex items-center gap-3 sm:gap-4">
            {isAuthenticated ? (
              <>
                <Link
                  href="/dashboard"
                  className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 transition"
                >
                  Dashboard
                </Link>

                {user?.email && (
                  <span className="hidden sm:inline-flex items-center rounded-full border border-zinc-200 dark:border-zinc-700 px-3 py-1 text-xs font-medium text-zinc-600 dark:text-zinc-300 bg-zinc-50 dark:bg-zinc-800">
                    {user.email}
                  </span>
                )}

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={signOut}
                  className="hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-900/20 dark:hover:text-red-400 transition"
                >
                  Sign Out
                </Button>
              </>
            ) : (
              <>
                <Link
                  href="/auth/signin"
                  className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 transition"
                >
                  Sign In
                </Link>

                <Link
                  href="/auth/signup"
                  className="inline-flex items-center justify-center px-4 py-1.5 text-sm font-semibold rounded-xl bg-blue-600 text-white shadow-sm hover:shadow-md hover:bg-blue-700 transition-all"
                >
                  Sign Up
                </Link>
              </>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}
