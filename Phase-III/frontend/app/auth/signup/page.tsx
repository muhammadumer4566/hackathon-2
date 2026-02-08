"use client";

import { useRedirectIfAuthenticated } from "@/hooks/useAuth";
import { SignUpForm } from "@/components/auth/SignUpForm";

export default function SignUpPage() {
  useRedirectIfAuthenticated();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-zinc-50 via-white to-zinc-100 dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950 px-4">
      <div className="w-full max-w-md">
        <div className="relative overflow-hidden rounded-2xl border border-zinc-200/60 dark:border-zinc-800/60 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl shadow-xl p-8 sm:p-10">
          
          {/* glow accent */}
          <div className="absolute inset-0 -z-10 bg-gradient-to-tr from-blue-500/10 via-transparent to-purple-500/10" />

          <div className="text-center mb-8">
            <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100">
              Create your account 🚀
            </h1>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-2">
              Start organizing your tasks and boost productivity
            </p>
          </div>

          <SignUpForm />
        </div>

        {/* footer note */}
        <p className="text-center text-xs text-zinc-500 dark:text-zinc-500 mt-6">
          Free forever • No credit card required
        </p>
      </div>
    </div>
  );
}
