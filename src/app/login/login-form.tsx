"use client";

import { useState, type FormEvent } from "react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";

type Status = "idle" | "sending" | "sent" | "error";

export function LoginForm({ enabled }: { enabled: boolean }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!enabled) return;
    setStatus("sending");
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
    });
    setStatus(error ? "error" : "sent");
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-3" noValidate>
      <label htmlFor="email" className="block text-sm font-medium">
        Email
      </label>
      <input
        id="email"
        type="email"
        autoComplete="email"
        required
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        disabled={!enabled || status === "sending"}
        className="h-11 w-full rounded-md border border-muted bg-canvas px-3 text-base text-ink placeholder:text-ink-soft focus-visible:border-primary disabled:opacity-60"
        placeholder="you@example.com"
      />
      <Button
        type="submit"
        className="w-full"
        disabled={!enabled || status === "sending" || !email}
      >
        {status === "sending" ? "Sending…" : "Email me a link"}
      </Button>
      <p role="status" aria-live="polite" className="min-h-5 text-sm text-ink-soft">
        {!enabled &&
          "Sign-in isn't connected in this environment yet. You can still explore with sample data."}
        {status === "sent" && "Check your inbox for a sign-in link."}
        {status === "error" && "That didn't work. Please check the address and try again."}
      </p>
    </form>
  );
}
