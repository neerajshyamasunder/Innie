import type { Metadata } from "next";
import Link from "next/link";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { Wordmark } from "@/components/brand/wordmark";
import { MonoLabel } from "@/components/ui/mono-label";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <main
      id="main"
      className="pattern-dots flex min-h-dvh items-center justify-center px-5 py-12"
    >
      <div className="w-full max-w-sm rounded-lg border border-line bg-canvas p-6 sm:p-8">
        <Link href="/" className="inline-block" aria-label="Innie home">
          <Wordmark />
        </Link>
        <MonoLabel className="mt-8 block">Access / 00</MonoLabel>
        <h1 className="mt-2 font-display text-2xl font-medium tracking-tight">
          Sign in to Innie
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">
          We&apos;ll email you a one-time link. No password to remember.
        </p>
        <LoginForm enabled={isSupabaseConfigured} />
        <p className="mt-6 text-xs leading-relaxed text-ink-soft">
          Innie is a self-reflection tool, not a therapy or diagnostic service.
        </p>
      </div>
    </main>
  );
}
