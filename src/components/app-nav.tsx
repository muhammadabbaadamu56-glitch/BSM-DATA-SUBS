"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { signOut } from "next-auth/react";
import { LayoutDashboard, Shield, Wifi, Smartphone, LogOut, Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/services/data", label: "Buy data", icon: Wifi },
  { href: "/services/airtime", label: "Buy airtime", icon: Smartphone },
  { href: "/admin", label: "Admin", icon: Shield, adminOnly: true }
];

export function AppNav({ role }: { role: "USER" | "ADMIN" }) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  return <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
    <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-5">
      <Link href="/dashboard" className="flex items-center gap-2 font-black tracking-tight"><span className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-700 text-white">B</span><span>BSM <span className="text-emerald-700">DATA SUBS</span></span></Link>
      <nav className="hidden items-center gap-1 md:flex">{links.filter(link => !link.adminOnly || role === "ADMIN").map(({ href, label, icon: Icon }) => <Link key={href} href={href} className={`inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold ${pathname === href ? "bg-emerald-50 text-emerald-800" : "text-slate-600 hover:bg-slate-50"}`}><Icon size={16}/>{label}</Link>)}<button onClick={async()=>{await signOut({redirect:false});router.push("/");router.refresh();}} className="ml-2 inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-slate-500 hover:bg-slate-50"><LogOut size={16}/>Sign out</button></nav>
      <button type="button" className="grid h-10 w-10 place-items-center rounded-xl border text-slate-700 md:hidden" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} onClick={()=>setOpen(!open)}>{open ? <X size={20}/> : <Menu size={20}/>}</button>
    </div>
    {open && <nav className="border-t px-4 py-3 md:hidden">{links.filter(link => !link.adminOnly || role === "ADMIN").map(({ href, label, icon: Icon }) => <Link key={href} href={href} onClick={()=>setOpen(false)} className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold ${pathname === href ? "bg-emerald-50 text-emerald-800" : "text-slate-600"}`}><Icon size={18}/>{label}</Link>)}<button onClick={async()=>{await signOut({redirect:false});router.push("/");router.refresh();}} className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-semibold text-slate-600"><LogOut size={18}/>Sign out</button></nav>}
  </header>;
}
