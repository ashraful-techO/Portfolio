import type { Metadata } from "next";
import "./globals.css";
import { profile } from "@/lib/data";
import { Figtree } from "next/font/google";
import { cn } from "@/lib/utils";
import { Suspense } from "react";

const figtree = Figtree({ subsets: ["latin"], variable: "--font-sans" });

const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t!=='light'){document.documentElement.classList.add('dark');}}catch(e){document.documentElement.classList.add('dark');}})();`;

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-yjqq.onrender.com"),
  title: "Md. Ashraful Islam | Frontend Web Developer",
  description:
    "Portfolio of Md. Ashraful Islam, a frontend web developer specializing in React.js and Next.js.",
  openGraph: {
    title: "Md. Ashraful Islam | Frontend Web Developer",
    description:
      "Portfolio of Md. Ashraful Islam, a frontend web developer specializing in React.js and Next.js.",
    url: "https://portfolio-yjqq.onrender.com",
    siteName: "Md. Ashraful Islam Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Md. Ashraful Islam | Frontend Web Developer",
    description:
      "Portfolio of Md. Ashraful Islam, a frontend web developer specializing in React.js and Next.js.",
  },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense>
      <html
        lang="en"
        suppressHydrationWarning
        className={cn("font-sans", figtree.variable)}
      >
        <body>
          <script dangerouslySetInnerHTML={{ __html: themeScript }} />
          {children}
        </body>
      </html>
    </Suspense>
  );
}
