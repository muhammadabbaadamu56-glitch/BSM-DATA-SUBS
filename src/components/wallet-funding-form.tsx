"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight } from "lucide-react";

export function WalletFundingForm() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError("");
    const amountNaira = Number(new FormData(event.currentTarget).get("amountNaira"));
    try {
      const response = await fetch("/api/payments/initialize", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ amountNaira }) });
      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.authorizationUrl) throw new Error(data.error || "Payment could not be started. Please try again.");
      window.location.assign(data.authorizationUrl);
    } catch (reason) { setError(reason instanceof Error ? reason.message : "Payment request failed."); setBusy(false); }
  }
  return <form onSubmit={submit} className="mt-5 max-w-lg"><div className="flex gap-2"><label className="sr-only" htmlFor="amountNaira">Funding amount in naira</label><input id="amountNaira" name="amountNaira" type="number" min="100" max="500000" step="1" required placeholder="Amount (₦100–₦500,000)" className="min-w-0 flex-1 rounded-xl border border-white/30 bg-white/10 px-3 py-3 text-sm text-white placeholder:text-emerald-100 focus:outline-none focus:ring-2 focus:ring-white"/><button disabled={busy} className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-emerald-900 disabled:opacity-60">{busy ? "Starting…" : "Fund wallet"}<ArrowUpRight size={16}/></button></div>{error && <p role="alert" className="mt-3 rounded-lg bg-red-100/15 px-3 py-2 text-sm text-white">{error}</p>}<p className="mt-2 text-xs text-emerald-100">Secure checkout powered by Paystack. Your balance updates after verified confirmation.</p><button type="button" onClick={()=>router.refresh()} className="sr-only">Refresh wallet balance</button></form>;
}
