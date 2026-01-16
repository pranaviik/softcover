import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import Sidebar from "@/components/Sidebar";

import Link from "next/link";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Softcover",
  description: "Book Tracker App",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (

      <div className="flex"> <Sidebar />
      <main className="flex-1">{children}</main>
      <Link href="/session">
      <button className="fixed right-10 bottom-10 bg-primary text-background rounded-3xl px-10 py-3" >Start Reading</button>
       </Link>
       </div>

  );
}
