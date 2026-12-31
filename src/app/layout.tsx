import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { Providers } from "./providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nouman Khan - Full Stack Developer",
  description: "Full Stack Developer specializing in MERN stack, Next.js, and scalable web applications. Available for freelance and full-time opportunities.",
  keywords: ["Full Stack AI Engineer", "FastAPI", "LLM RAG", "Agentic RAG", "LangChain", "pgvector", "Qdrant", "React", "Next.js", "Node.js", "Python", "Docker", "PostgreSQL", "MySQL", "Hostinger VPS"],
  authors: [{ name: "Nouman Khan" }],
  icons: {
    icon: "/monogram.png",
    shortcut: "/monogram.png",
    apple: "/monogram.png",
  },
  openGraph: {
    title: "Nouman Khan - Full Stack Developer",
    description: "Full Stack Developer specializing in MERN stack, Next.js, and scalable web applications.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="bg-[#fafaf7] text-[#16171b] min-h-screen flex flex-col">
        <Providers>
          <Navigation />
          <main className="flex-1 pt-16">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
