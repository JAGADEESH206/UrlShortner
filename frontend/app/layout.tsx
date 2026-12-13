
import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "./context/AuthContext";

export const metadata: Metadata = {
  title: "Linkly — Scalable URL Infrastructure & Real-Time Analytics",
  description:
    "Lightning-fast URL shortening, custom branded aliases, automated expiration policies, dynamic QR codes, and sub-10ms global edge redirects.",
  keywords: [
    "Linkly",
    "URL shortener",
    "short link",
    "vanity url",
    "click analytics",
    "QR codes",
    "edge redirect",
    "Redis",
  ],
  authors: [{ name: "Linkly" }],
  openGraph: {
    title: "Linkly — Scalable URL Infrastructure & Real-Time Analytics",
    description:
      "Lightning-fast URL shortening, custom branded aliases, automated expiration policies, dynamic QR codes, and sub-10ms global edge redirects.",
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
      className="dark h-full antialiased"
    >
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-[#09090b] text-[#f4f4f5] font-sans selection:bg-indigo-600 selection:text-white"
      >
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
