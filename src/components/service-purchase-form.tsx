"use client";

import Link from "next/link";
import { useState, FormEvent } from "react";
import { Wifi, Smartphone, ShieldCheck, Info } from "lucide-react";

const networks = ["MTN", "Airtel", "Glo", "9mobile"];
export function ServicePurchaseForm({ kind }: { kind: "DATA" | "AIRTIME" }) {
  const [network, setNetwork] = useState("MTN");
  const isData = kind === "DATA";
  function submit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); }
  return <div className="mx-auto max-w-2xl"><div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900"><Info className="mr-2 inline" size={17}/><strong>Purchases are not live yet.</strong> Connect a Nigerian VTU provider and configure its credentials before orders can be safely submitted or fulfilled. No wallet debit will be made here.</div>
    <form onSubmit={submit} className="mt-5 space-y-5 rounded-2xl border bg-white p-5 sm:p-7"><div className="flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-50 text-emerald-700">{isData ? <Wifi/> : <Smartphone/>}</span><div><h2 className="text-xl font-black">{isData ? "Data subscription" : "Airtime top-up"}</h2><p className="text-sm text-slate-500">Choose your network and enter the recipient details.</p></div></div>
      <label className="block text-sm font-semibold">Network<select value={network} onChange={event=>setNetwork(event.target.value)} className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3"><option value="MTN">MTN</option><option value="Airtel">Airtel</option><option value="Glo">Glo</option><option value="9mobile">9mobile</option></select></label>
      <label className="block text-sm font-semibold">Recipient phone number<input type="tel" inputMode="numeric" autoComplete="tel" placeholder="08012345678" pattern="0[789][01][0-9]{8}" maxLength={11} required className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3"/><span className="mt-1 block text-xs font-normal text-slate-500">Enter an 11-digit Nigerian mobile number.</span></label>
      {isData && <label className="block text-sm font-semibold">Data plan<input disabled placeholder="Plans will load when provider catalog is connected" className="mt-2 w-full cursor-not-allowed rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-500"/><span className="mt-1 block text-xs font-normal text-slate-500">Available plans and prices must come from the selected VTU provider; we do not show invented pricing.</span></label>}
      <label className="block text-sm font-semibold">{isData ? "Plan price" : "Airtime amount"}<div className="mt-2 flex rounded-xl border border-slate-300"><span className="grid place-items-center border-r px-4 text-slate-500">₦</span><input type="number" min={isData ? 1 : 50} max={isData ? 500000 : 100000} step="1" disabled={isData} placeholder={isData ? "Select a plan above" : "50"} className="w-full rounded-r-xl px-4 py-3 disabled:bg-slate-50"/></div></label>
      <button type="button" disabled className="w-full cursor-not-allowed rounded-xl bg-slate-300 px-4 py-3.5 font-bold text-slate-600">{isData ? "Data purchase unavailable" : "Airtime purchase unavailable"}</button><p className="flex items-center gap-2 text-xs leading-5 text-slate-500"><ShieldCheck size={15}/> This page cannot place or charge an order until provider fulfillment is implemented.</p>
    </form><p className="mt-5 text-center text-sm text-slate-500">Need to check your balance? <Link href="/dashboard" className="font-bold text-emerald-700">Go to dashboard</Link></p></div>;
}
