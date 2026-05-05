"use client";

import { AuthShell } from "@/components/astro/AuthShell";
import { Field, Input } from "@/components/astro/Field";
import { Button } from "@/components/astro/Button";
import { useJourneyStore } from "@/lib/store";
import { t, tr } from "@/lib/i18n";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function RegisterPage() {
  const locale = useJourneyStore((s) => s.locale);
  const setBirth = useJourneyStore((s) => s.setBirth);
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    // Pre-fill journey state with the basics, real Supabase wiring next pass
    setBirth({ fullName: name, phone });
    router.push("/journey/birth");
  }

  function onGoogle() {
    router.push("/journey/birth");
  }

  return (
    <AuthShell
      title={tr(t.auth.createAccount, locale)}
      sub={tr(t.auth.registerSub, locale)}
      footer={
        <span>
          {tr(t.auth.haveAccount, locale)}{" "}
          <Link href="/login" className="font-medium text-maroon underline-offset-4 hover:underline">
            {tr(t.auth.signIn, locale)}
          </Link>
        </span>
      }
    >
      <Button type="button" variant="outline" size="lg" className="w-full" onClick={onGoogle}>
        <GoogleIcon />
        {tr(t.auth.continueGoogle, locale)}
      </Button>

      <div className="my-6 flex items-center gap-3 text-xs uppercase tracking-wider text-muted">
        <div className="h-px flex-1 bg-gold/20" />
        <span>{tr(t.auth.or, locale)}</span>
        <div className="h-px flex-1 bg-gold/20" />
      </div>

      <form onSubmit={onSubmit} className="flex flex-col gap-4">
        <Field label={tr(t.auth.name, locale)} required>
          <Input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ramesh Kumar"
            required
          />
        </Field>

        <Field label={tr(t.auth.email, locale)} required>
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
          />
        </Field>

        <Field label={tr(t.auth.phone, locale)}>
          <Input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98765 43210"
          />
        </Field>

        <Field label={tr(t.auth.password, locale)} required>
          <Input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            required
            minLength={6}
          />
        </Field>

        <Button type="submit" size="lg" className="mt-2 w-full">
          {tr(t.auth.signUp, locale)}
        </Button>
      </form>
    </AuthShell>
  );
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
  );
}
