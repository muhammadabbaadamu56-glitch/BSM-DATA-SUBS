"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import { FormEvent, useState } from "react";

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const registering = mode === "register";
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError("");
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") || "").trim().toLowerCase();
    const password = String(form.get("password") || "");
    try {
      if (registering) {
        const response = await fetch("/api/register", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: String(form.get("name") || "").trim(), email, password }) });
        const data = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(data.error || "Could not create your account. Please try again.");
      }
      const result = await signIn("credentials", { email, password, redirect: false });
      if (result?.error) throw new Error(registering ? "Account created, but sign-in failed. Please sign in." : "Email or password is incorrect.");
      router.replace("/dashboard"); router.refresh();
    } catch (reason) { setError(reason instanceof Error ? reason.message : "Something went wrong. Please try again."); }
    finally { setBusy(false); }
  }
  return <main className="grid min-h-screen place-items-center px-4 py-10"><section className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"><Link href="/" className="text-sm font-bold text-emerald-700">← BSM DATA SUBS</Link><h1 className="mt-6 text-3xl font-black">{registering ? "Create your account" : "Welcome back"}</h1><p className="mt-2 text-sm leading-6 text-slate-500">{registering ? "Create an account to manage your wallet and services." : "Sign in to your wallet and dashboard."}</p>
    <form className="mt-7 space-y-4" onSubmit={submit}>{registering && <label className="block text-sm font-semibold">Full name<input name="name" required minLength={2} maxLength={80} autoComplete="name" className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 font-normal outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100" placeholder="Your name"/></label>}<label className="block text-sm font-semibold">Email address<input name="email" type="email" required maxLength={254} autoComplete="email" className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 font-normal outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100" placeholder="you@example.com"/></label><label className="block text-sm font-semibold">Password<input name="password" type="password" required minLength={registering ? 10 : 1} maxLength={72} autoComplete={registering ? "new-password" : "current-password"} className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 font-normal outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100" placeholder={registering ? "At least 10 characters" : "Your password"}/></label>{error && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}<button disabled={busy} className="w-full rounded-xl bg-emerald-700 px-4 py-3.5 font-bold text-white hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-60">{busy ? "Please wait…" : registering ? "Create account" : "Sign in"}</button></form><p className="mt-6 text-center text-sm text-slate-600">{registering ? "Already have an account?" : "New to BSM DATA SUBS?"} <Link className="font-bold text-emerald-700" href={registering ? "/login" : "/register"}>{registering ? "Sign in" : "Create account"}</Link></p>
    </section></main>;
}
