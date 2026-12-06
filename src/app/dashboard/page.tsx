import Link from "next/link";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { Wifi, Smartphone, Wallet, Clock3, ShieldCheck, ArrowUpRight, LogOut } from "lucide-react";
import { signOut } from "@/lib/auth";

export default async function Dashboard() {
  const session = await auth();
  if (!session?.user?.id) redirect("/login");
  const [wallet, transactions] = await Promise.all([
    prisma.wallet.findUnique({ where: { userId: session.user.id } }),
    prisma.transaction.findMany({ where: { userId: session.user.id }, orderBy: { createdAt: "desc" }, take: 5 })
  ]);
  const naira = (kobo: number) => new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 2 }).format(kobo / 100);
  return <main className="min-h-screen"><header className="border-b bg-white"><div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4"><Link className="font-black" href="/">BSM <span className="text-emerald-700">DATA SUBS</span></Link><form action={async()=>{ "use server"; await signOut({redirectTo:"/"}); }}><button className="flex items-center gap-2 text-sm font-semibold text-slate-600"><LogOut size={16}/> Sign out</button></form></div></header>
    <div className="mx-auto max-w-6xl px-5 py-8"><div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-sm text-slate-500">Your account</p><h1 className="mt-1 text-3xl font-black">Welcome{session.user.name ? `, ${session.user.name}` : " back"}</h1></div><Link href="/admin" className="text-sm font-semibold text-emerald-700">Admin portal</Link></div>
      <section className="mt-7 grid gap-4 md:grid-cols-3"><div className="rounded-2xl bg-emerald-800 p-6 text-white md:col-span-2"><div className="flex items-center justify-between"><span className="text-sm text-emerald-100">Wallet balance</span><Wallet size={20}/></div><p className="mt-3 text-4xl font-black">{naira(wallet?.balanceKobo ?? 0)}</p><p className="mt-2 text-sm text-emerald-100">Available for data and airtime orders</p><FundingForm/></div><div className="rounded-2xl border bg-white p-6"><p className="font-bold">Quick services</p><div className="mt-4 grid grid-cols-2 gap-3"><Link href="/services/data" className="rounded-xl bg-emerald-50 p-4 text-center text-sm font-bold text-emerald-800"><Wifi className="mx-auto mb-2"/>Buy data</Link><Link href="/services/airtime" className="rounded-xl bg-blue-50 p-4 text-center text-sm font-bold text-blue-800"><Smartphone className="mx-auto mb-2"/>Airtime</Link></div></div></section>
      <section className="mt-7 rounded-2xl border bg-white p-5 sm:p-6"><div className="flex items-center justify-between"><h2 className="text-lg font-black">Recent wallet activity</h2><Clock3 size={19} className="text-slate-400"/></div>{transactions.length ? <div className="mt-4 divide-y">{transactions.map(t=><div key={t.id} className="flex items-center justify-between gap-3 py-4"><div><p className="font-semibold">{t.description}</p><p className="mt-1 text-xs text-slate-500">{t.createdAt.toLocaleString("en-NG")}</p></div><div className="text-right"><p className="font-bold">{naira(t.amountKobo)}</p><p className="text-xs text-slate-500">{t.status.toLowerCase()}</p></div></div>)}</div> : <div className="py-10 text-center text-sm text-slate-500">No transactions yet. Fund your wallet to get started.</div>}</section>
      <div className="mt-5 flex items-center gap-2 text-xs text-slate-500"><ShieldCheck size={15}/> Payment confirmation is verified securely by our server.</div>
    </div></main>;
}
function FundingForm(){ return <form action="/api/payments/initialize" method="post" className="mt-5 flex max-w-md gap-2" onSubmit={undefined as never}><label className="sr-only" htmlFor="amount">Amount in naira</label><input id="amount" name="amountNaira" type="number" min="100" max="500000" placeholder="Amount (₦100 minimum)" className="min-w-0 flex-1 rounded-xl border border-white/30 bg-white/10 px-3 py-3 text-sm text-white placeholder:text-emerald-100"/><button className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-emerald-900">Fund <ArrowUpRight size={16}/></button></form>; }
