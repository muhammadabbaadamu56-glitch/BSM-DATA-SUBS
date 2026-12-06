import Link from "next/link";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ShieldCheck, Users, ReceiptText, ShoppingBag, ArrowLeft } from "lucide-react";
import { AppNav } from "@/components/app-nav";
const money = (kobo: number) => new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN" }).format(kobo / 100);
export default async function AdminPage() {
  const session = await auth(); if (!session?.user?.id) redirect("/login"); if (session.user.role !== "ADMIN") redirect("/dashboard");
  const [users, fundedKobo, pendingTransactions, transactions, orders] = await Promise.all([
    prisma.user.count(), prisma.transaction.aggregate({ where: { status: "SUCCESSFUL", type: "WALLET_FUNDING" }, _sum: { amountKobo: true } }),
    prisma.transaction.count({ where: { status: "PENDING" } }),
    prisma.transaction.findMany({ orderBy: { createdAt: "desc" }, take: 25, include: { user: { select: { email: true, name: true } } } }),
    prisma.order.findMany({ orderBy: { createdAt: "desc" }, take: 25, include: { user: { select: { email: true } } } })
  ]);
  return <main className="min-h-screen"><AppNav role="ADMIN"/><div className="mx-auto max-w-6xl px-4 py-8 sm:px-5"><div className="flex items-center gap-3"><ShieldCheck className="text-emerald-700"/><div><p className="text-sm text-slate-500">Administration · {session.user.email}</p><h1 className="text-3xl font-black">Platform overview</h1></div></div><div className="mt-3"><Link href="/dashboard" className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-700"><ArrowLeft size={15}/> User dashboard</Link></div>
    <section className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"><Metric icon={<Users/>} label="Registered users" value={users.toLocaleString("en-NG")}/><Metric icon={<ReceiptText/>} label="Successful wallet funding" value={money(fundedKobo._sum.amountKobo ?? 0)}/><Metric icon={<ShoppingBag/>} label="Service orders" value={orders.length.toLocaleString("en-NG")}/><Metric icon={<ShieldCheck/>} label="Pending transactions" value={pendingTransactions.toLocaleString("en-NG")}/></section>
    <section className="mt-6 rounded-2xl border bg-white p-5 sm:p-6"><h2 className="font-black">Latest transactions</h2>{transactions.length ? <div className="mt-3 divide-y">{transactions.map(t=><div key={t.id} className="flex flex-wrap justify-between gap-2 py-4 text-sm"><div><p className="font-semibold">{t.user.name || t.user.email}</p><p className="break-all text-xs text-slate-500">{t.reference} · {t.description}</p><p className="mt-1 text-xs text-slate-500">{t.createdAt.toLocaleString("en-NG")}</p></div><div className="text-right"><p className="font-bold">{money(t.amountKobo)}</p><p className={`text-xs font-semibold ${t.status === "SUCCESSFUL" ? "text-emerald-700" : t.status === "FAILED" ? "text-red-600" : "text-amber-700"}`}>{t.status.toLowerCase()}</p></div></div>)}</div> : <p className="py-8 text-sm text-slate-500">No transactions recorded.</p>}</section>
    <section className="mt-5 rounded-2xl border bg-white p-5 sm:p-6"><h2 className="font-black">Latest service orders</h2>{orders.length ? <div className="mt-3 divide-y">{orders.map(o=><div key={o.id} className="flex flex-wrap justify-between gap-2 py-4 text-sm"><div><p className="font-semibold">{o.kind} · {o.network} · {o.phone}</p><p className="text-xs text-slate-500">{o.user.email} · {o.plan || "Airtime"} · {o.createdAt.toLocaleString("en-NG")}</p></div><div className="text-right"><p className="font-bold">{money(o.amountKobo)}</p><p className="text-xs text-slate-500">{o.status.toLowerCase()}</p></div></div>)}</div> : <p className="py-8 text-sm text-slate-500">No service orders recorded.</p>}</section>
    <p className="mt-5 text-xs leading-5 text-slate-500">Admin access is determined by the database role. Do not assign roles from client-side input; promote an administrator through a controlled database operation.</p></div></main>;
}
function Metric({icon,label,value}:{icon:React.ReactNode;label:string;value:string}) { return <div className="rounded-2xl border bg-white p-5"><div className="text-emerald-700">{icon}</div><p className="mt-4 text-sm text-slate-500">{label}</p><p className="mt-1 break-words text-2xl font-black">{value}</p></div>; }
