"use client";

import { Lock, ShieldAlert } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Container } from "@/components/ui/Container";

export function AdminLoginClient() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = (await res.json()) as { error?: string };

      if (!res.ok) {
        setError(data.error ?? "Access denied. Invalid credentials.");
        setSubmitting(false);
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("Unable to verify credentials right now. Please try again.");
      setSubmitting(false);
    }
  }

  return (
    <main className="flex-1 bg-cream">
      <Container className="flex min-h-[70vh] items-center justify-center py-16">
        <div className="w-full max-w-md rounded-3xl border border-border-subtle bg-surface p-8 shadow-card sm:p-10">
          <div className="flex flex-col items-center text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-espresso text-orange">
              <Lock className="h-5 w-5" />
            </div>
            <p className="mt-4 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-red">
              Restricted Area
            </p>
            <h1 className="mt-2 font-serif text-3xl font-semibold text-espresso">
              ZESTORA Admin Sign In
            </h1>
            <p className="mt-2 font-sans text-sm text-espresso-soft">
              Authorized administrators only. Public registration is disabled.
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="mt-6 flex items-start gap-2.5 rounded-2xl border border-red/30 bg-red/10 px-4 py-3 font-sans text-xs font-medium text-red"
            >
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div>
              <label
                htmlFor="admin-email"
                className="block font-sans text-xs font-semibold uppercase tracking-wider text-espresso-soft"
              >
                Admin Email
              </label>
              <input
                id="admin-email"
                name="email"
                type="email"
                required
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@example.com"
                className="mt-2 w-full rounded-xl border border-border-subtle bg-cream px-4 py-3 font-sans text-sm text-espresso placeholder:text-espresso-soft/45 focus:border-espresso focus:outline-none focus:ring-2 focus:ring-espresso/10"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block font-sans text-xs font-semibold uppercase tracking-wider text-espresso-soft"
              >
                Password
              </label>
              <input
                id="admin-password"
                name="password"
                type="password"
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="mt-2 w-full rounded-xl border border-border-subtle bg-cream px-4 py-3 font-sans text-sm text-espresso placeholder:text-espresso-soft/45 focus:border-espresso focus:outline-none focus:ring-2 focus:ring-espresso/10"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-full bg-espresso py-3.5 font-sans text-sm font-semibold text-cream transition-colors hover:bg-espresso/85 disabled:opacity-60 cursor-pointer"
            >
              {submitting ? "Verifying..." : "Sign In to Admin Studio"}
            </button>
          </form>

          <div className="mt-6 border-t border-border-subtle pt-5 text-center">
            <Link
              href="/"
              className="font-sans text-xs font-medium text-espresso-soft hover:text-espresso hover:underline underline-offset-4"
            >
              Return to ZESTORA Storefront
            </Link>
          </div>
        </div>
      </Container>
    </main>
  );
}
