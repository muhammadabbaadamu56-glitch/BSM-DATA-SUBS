import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { AppNav } from "@/components/app-nav";
import { ServicePurchaseForm } from "@/components/service-purchase-form";
export default async function AirtimePage() { const session = await auth(); if (!session?.user?.id) redirect("/login"); return <main className="min-h-screen"><AppNav role={session.user.role}/><div className="px-4 py-8 sm:px-5"><ServicePurchaseForm kind="AIRTIME"/></div></main>; }
