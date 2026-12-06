import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { randomUUID } from "node:crypto";
import { z } from "zod";

const schema = z.object({ amountNaira: z.number().int().min(100).max(500000) });
export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ error: "Sign in to fund your wallet." }, { status: 401 });
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Funding amount must be ₦100–₦500,000." }, { status: 400 });
  if (!process.env.PAYSTACK_SECRET_KEY) return NextResponse.json({ error: "Payments are not configured yet." }, { status: 503 });
  const reference = `bsm_${randomUUID().replaceAll("-", "")}`;
  const amountKobo = parsed.data.amountNaira * 100;
  const transaction = await prisma.transaction.create({ data: { userId: session.user.id, reference, type: "WALLET_FUNDING", amountKobo, description: "Wallet funding" } });
  const response = await fetch("https://api.paystack.co/transaction/initialize", {
    method: "POST", headers: { Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ email: session.user.email, amount: amountKobo, reference, callback_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?funding=return`, metadata: { transactionId: transaction.id, userId: session.user.id } }), cache: "no-store"
  });
  const result = await response.json().catch(() => null);
  if (!response.ok || !result?.status || !result?.data?.authorization_url) {
    await prisma.transaction.update({ where: { id: transaction.id }, data: { status: "FAILED" } });
    return NextResponse.json({ error: "Could not start payment. Please try again." }, { status: 502 });
  }
  return NextResponse.json({ authorizationUrl: result.data.authorization_url });
}
