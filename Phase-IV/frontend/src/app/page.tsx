// T105: Landing page with branding and auth CTAs

import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function LandingPage() {
  return (
    <div className="min-h-screen relative overflow-hidden bg-zinc-950 text-zinc-100">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-cyan-500/10" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.15),transparent_50%)]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="py-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Todo App
          </h1>

          <div className="flex items-center gap-3">
            <Link href="/signin">
              <Button variant="ghost" size="sm">
                Sign In
              </Button>
            </Link>
            <Link href="/signup">
              <Button size="sm">Get Started</Button>
            </Link>
          </div>
        </header>

        {/* Hero */}
        <section className="py-24 md:py-32 text-center">
          <span className="inline-block mb-6 px-4 py-1.5 rounded-full text-sm font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20">
            Modern Task Management
          </span>

          <h2 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
            Organize your work <br />
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              without the chaos
            </span>
          </h2>

          <p className="max-w-2xl mx-auto text-lg text-zinc-400 mb-10">
            A fast, minimal and secure todo app to help you focus on what
            actually matters.
          </p>

          <div className="flex justify-center gap-4 flex-wrap">
            <Link href="/signup">
              <Button size="lg">Start for Free</Button>
            </Link>
            <Link href="/signin">
              <Button variant="secondary" size="lg">
                Sign In →
              </Button>
            </Link>
          </div>
        </section>

        {/* Features */}
        <section className="py-16 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {[
            {
              title: "Quick Tasks",
              desc: "Create and manage tasks instantly with a clean interface.",
              icon: (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4"
                />
              ),
            },
            {
              title: "Fully Responsive",
              desc: "Works perfectly on desktop, tablet and mobile.",
              icon: (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 18h.01M8 21h8"
                />
              ),
            },
            {
              title: "Secure by Design",
              desc: "Your data is protected with modern authentication.",
              icon: (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m5-5a9 9 0 11-18 0"
                />
              ),
            },
          ].map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-6 backdrop-blur hover:border-zinc-700 transition"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400">
                <svg
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  {item.icon}
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-zinc-400">
                {item.desc}
              </p>
            </div>
          ))}
        </section>

        {/* Footer */}
        <footer className="py-10 text-center text-sm text-zinc-500 border-t border-zinc-800">
          © 2026 Todo App — Built with Next.js & FastAPI
        </footer>
      </div>
    </div>
  );
}
