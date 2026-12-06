import { createHmac, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  const secret = process.env.PAYSTACK_SECRET_KEY;
  const signature = request.headers.get("x-paystack-signature");
  if (!secret || !signature) return NextResponse.json({ error: "Invalid webhook." }, { status: 401 });
  const rawBody = await request.text();
  const expected = createHmac("sha512", secret).update(rawBody).digest("hex");
  const a = Buffer.from(signature); const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return NextResponse.json({ error: "Invalid signature." }, { status: 401 });
  let event: { event?: string; data?: { status?: string; reference?: string; amount?: number; currency?: string } };
  try { event = JSON.parse(rawBody); } catch { return NextResponse.json({ error: "Invalid payload." }, { status: 400 }); }
  if (event.event !== "charge.success" || !event.data?.reference) return NextResponse.json({ received: true });
  const reference = event.data.reference;
  const transaction = await prisma.transaction.findUnique({ where: { reference } });
  if (!transaction || transaction.type !== "WALLET_FUNDING" || transaction.amountKobo !== event.data.amount || event.data.currency !== "NGN") return NextResponse.json({ received: true });
  await prisma.$transaction(async (db) => {
    const claimed = await db.transaction.updateMany({ where: { id: transaction.id, status: "PENDING" }, data: { status: "SUCCESSFUL" } });
    if (claimed.count === 1) await db.wallet.upsert({ where: { userId: transaction.userId }, create: { userId: transaction.userId, balanceKobo: transaction.amountKobo }, update: { balanceKobo: { increment: transaction.amountKobo } } });
  });
  return NextResponse.json({ received: true });
}
