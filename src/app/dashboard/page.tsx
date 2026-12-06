import Link from "next/link";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { Wifi, Smartphone, Wallet, Clock3, ShieldCheck } from "lucide-react";
import { AppNav } from "@/components/app-nav";
import { WalletFundingForm } from "@/components/wallet-funding-form";

const money = (kobo: number) => new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN" }).format(kobo / 100);
export default async function Dashboard({ searchParams }: { searchParams: Promise<{ reference?: string; trxref?: string }> }) {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");
  const params = await searchParams;
  const [wallet, transactions, orders] = await Promise.all([
    prisma.wallet.findUnique({ where: { userId: session.user.id } }),
    prisma.transaction.findMany({ where: { userId: session.user.id }, orderBy: { createdAt: "desc" }, take: 10 }),
    prisma.order.findMany({ where: { userId: session.user.id }, orderBy: { createdAt: "desc" }, take: 10 })
  ]);
  const awaitingPayment = Boolean(params.reference || params.trxref);
  return <main className="min-h-screen"><AppNav role={session.user.role}/><div className="mx-auto max-w-6xl px-4 py-7 sm:px-5 sm:py-9"><div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-sm text-slate-500">Your account</p><h1 className="mt-1 text-3xl font-black">Welcome{session.user.name ? `, ${session.user.name}` : " back"}</h1><p className="mt-1 text-sm text-slate-500">Manage your wallet, services and activity.</p></div><span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-800">{session.user.email}</span></div>
    {awaitingPayment && <div role="status" className="mt-5 rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-900">Payment return received. We verify wallet funding through Paystack’s signed webhook; the balance updates when confirmation arrives.</div>}
    <section className="mt-6 grid gap-4 md:grid-cols-3"><div className="rounded-2xl bg-emerald-800 p-5 text-white sm:p-6 md:col-span-2"><div className="flex items-center justify-between"><span className="text-sm text-emerald-100">Wallet balance</span><Wallet size={20}/></div><p className="mt-3 text-4xl font-black">{money(wallet?.balanceKobo ?? 0)}</p><p className="mt-2 text-sm text-emerald-100">Available for services when fulfillment is enabled.</p><WalletFundingForm/></div><div className="rounded-2xl border bg-white p-5 sm:p-6"><p className="font-bold">Quick services</p><div className="mt-4 grid grid-cols-2 gap-3"><Link href="/services/data" className="rounded-xl bg-emerald-50 p-4 text-center text-sm font-bold text-emerald-800 hover:bg-emerald-100"><Wifi className="mx-auto mb-2"/>Buy data</Link><Link href="/services/airtime" className="rounded-xl bg-blue-50 p-4 text-center text-sm font-bold text-blue-800 hover:bg-blue-100"><Smartphone className="mx-auto mb-2"/>Airtime</Link></div><p className="mt-4 text-xs leading-5 text-slate-500">Purchases will activate after VTU provider integration and credentials are configured.</p></div></section>
    <section className="mt-6 rounded-2xl border bg-white p-5 sm:p-6"><div className="flex items-center justify-between"><div><h2 className="text-lg font-black">Transaction history</h2><p className="mt-1 text-sm text-slate-500">Wallet funding records</p></div><Clock3 size={19} className="text-slate-400"/></div>{transactions.length ? <div className="mt-3 divide-y">{transactions.map(t=><div key={t.id} className="flex flex-wrap items-center justify-between gap-2 py-4"><div><p className="font-semibold">{t.description}</p><p className="mt-1 text-xs text-slate-500">{t.reference} · {t.createdAt.toLocaleString("en-NG")}</p></div><div className="text-right"><p className="font-bold">{money(t.amountKobo)}</p><p className={`text-xs font-semibold ${t.status === "SUCCESSFUL" ? "text-emerald-700" : t.status === "FAILED" ? "text-red-600" : "text-amber-700"}`}>{t.status.toLowerCase()}</p></div></div>)}</div> : <div className="py-8 text-center text-sm text-slate-500">No transactions yet. Fund your wallet to get started.</div>}</section>
    <section className="mt-5 rounded-2xl border bg-white p-5 sm:p-6"><h2 className="font-black">Service order history</h2>{orders.length ? <div className="mt-3 divide-y">{orders.map(order=><div key={order.id} className="flex flex-wrap items-center justify-between gap-2 py-4"><div><p className="font-semibold">{order.kind} · {order.network} · {order.phone}</p><p className="mt-1 text-xs text-slate-500">{order.plan || "Airtime"} · {order.createdAt.toLocaleString("en-NG")}</p></div><div className="text-right"><p className="font-bold">{money(order.amountKobo)}</p><p className="text-xs text-slate-500">{order.status.toLowerCase()}</p></div></div>)}</div> : <p className="py-7 text-center text-sm text-slate-500">No service orders yet.</p>}</section>
    <div className="mt-5 flex items-center gap-2 text-xs text-slate-500"><ShieldCheck size={15}/> Payment confirmation is verified server-side; never share your password or payment details.</div>
  </div></main>;
}
