import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "BSM DATA SUBS | Data, Airtime & Digital Services", description: "Fast, reliable and affordable Nigerian data and airtime services." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
