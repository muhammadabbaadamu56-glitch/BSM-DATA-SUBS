import Link from "next/link";
import { ArrowRight, BadgeCheck, Wifi, Smartphone, WalletCards, ShieldCheck } from "lucide-react";

const services = [
  { icon: Wifi, title: "Data bundles", detail: "Browse more for less with all major networks.", color: "bg-emerald-50 text-emerald-700" },
  { icon: Smartphone, title: "Airtime top-up", detail: "Quick airtime recharge, available around the clock.", color: "bg-blue-50 text-blue-700" },
  { icon: WalletCards, title: "Secure wallet", detail: "Manage your balance and track every transaction.", color: "bg-amber-50 text-amber-700" }
];
export default function Home() {
  return <main className="min-h-screen overflow-hidden">
    <header className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 lg:px-8">
      <Link href="/" className="flex items-center gap-2 font-black tracking-tight"><span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-600 text-white">B</span><span>BSM <span className="text-emerald-700">DATA SUBS</span></span></Link>
      <nav className="flex items-center gap-3"><Link className="hidden rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-700 sm:block" href="/login">Sign in</Link><Link className="rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800" href="/register">Create account</Link></nav>
    </header>
    <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-10 md:grid-cols-2 lg:px-8 lg:pb-28 lg:pt-20">
      <div><div className="mb-6 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-800"><BadgeCheck size={15}/> YOUR EVERYDAY DIGITAL ESSENTIALS</div><h1 className="max-w-xl text-5xl font-black leading-[1.08] tracking-tight sm:text-6xl">Stay connected.<br/><span className="text-emerald-700">Spend smarter.</span></h1><p className="mt-6 max-w-lg text-lg leading-8 text-slate-600">A simple way to manage data, airtime and wallet funding in one place. Made for everyday life in Nigeria.</p><div className="mt-8 flex flex-wrap gap-3"><Link href="/register" className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-3.5 font-bold text-white hover:bg-emerald-800">Get started <ArrowRight size={18}/></Link><Link href="/login" className="rounded-xl border border-slate-200 bg-white px-5 py-3.5 font-bold text-slate-700 hover:bg-slate-50">I have an account</Link></div><div className="mt-8 flex items-center gap-2 text-sm text-slate-500"><ShieldCheck size={17} className="text-emerald-700"/> Wallet funding protected by Paystack checkout</div></div>
      <div className="relative"><div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-emerald-200/50 blur-3xl"/><div className="relative rounded-3xl border border-white bg-white p-6 shadow-xl shadow-emerald-950/5 sm:p-8"><div className="flex items-center justify-between"><div><p className="text-sm font-medium text-slate-500">Your services, one place</p><p className="mt-1 text-2xl font-black">BSM dashboard</p></div><span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">Simple & secure</span></div><div className="mt-6 space-y-3">{services.map(({icon: Icon,title,detail,color})=><div key={title} className="flex items-center gap-4 rounded-2xl border border-slate-100 p-4"><span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl ${color}`}><Icon size={22}/></span><div><h2 className="font-bold">{title}</h2><p className="mt-1 text-sm leading-5 text-slate-500">{detail}</p></div><ArrowRight size={17} className="ml-auto shrink-0 text-slate-400"/></div>)}</div><div className="mt-5 rounded-2xl bg-emerald-900 p-5 text-white"><p className="text-sm text-emerald-100">Built for convenience</p><p className="mt-1 text-xl font-bold">Fast. Reliable. Affordable.</p></div></div></div>
    </section>
    <footer className="border-t border-slate-200 bg-white"><div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-sm text-slate-500 sm:flex-row sm:justify-between lg:px-8"><span>© {new Date().getFullYear()} BSM DATA SUBS</span><span>Data and airtime services for Nigeria</span></div></footer>
  </main>;
}
